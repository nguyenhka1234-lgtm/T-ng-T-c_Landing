// Kiểm tra và chụp bản slide dự phòng (slides.html) qua Chrome DevTools Protocol (không cần Playwright hay Puppeteer).
// Dùng WebSocket có sẵn trong Node 22+. Mỗi lần chạy dùng một hồ sơ Chrome tạm.
//
//   node tools/cdp.mjs audit                        kiểm tra: chữ tràn từng slide (1920x1080), tràn ngang ở 390 và 820,
//                                                    phím tắt, ghi chú, đồng hồ, số chữ mỗi slide
//   node tools/cdp.mjs page <out.png> <w> [mobile]  chụp nguyên trang ở chế độ cuộn dọc (giả lập điện thoại nếu có "mobile")
//   node tools/cdp.mjs stage <outdir> <w> <h> [n..] chụp từng slide ở chế độ trình chiếu với khung nhìn đúng w x h
//   node tools/cdp.mjs pdf <out.pdf>                PDF mỗi slide một trang 16:9 (index.html?print)
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const INDEX = pathToFileURL(join(ROOT, 'slides.html')).href;   // bản slide dự phòng
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find((p) => existsSync(p));
if (!CHROME) { console.error('Không tìm thấy Chrome hoặc Edge'); process.exit(1); }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const prof = mkdtempSync(join(tmpdir(), 'tt-cdp-'));
const proc = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', `--user-data-dir=${prof}`, '--remote-debugging-port=0', 'about:blank']);
const wsUrl = await new Promise((res, rej) => {
  let buf = '';
  proc.stderr.on('data', (d) => { buf += d; const m = /DevTools listening on (ws:\/\/\S+)/.exec(buf); if (m) res(m[1]); });
  setTimeout(() => rej(new Error('Chrome không mở cổng DevTools')), 20000);
});
const ws = new WebSocket(wsUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let seq = 0;
const pending = new Map();
const listeners = new Set();
ws.addEventListener('message', (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { res, rej } = pending.get(msg.id); pending.delete(msg.id);
    if (msg.error) rej(new Error(msg.error.message)); else res(msg.result);
  } else if (msg.method) { for (const l of listeners) l(msg); }
});
const send = (method, params = {}, sessionId) => new Promise((res, rej) => {
  const id = ++seq; pending.set(id, { res, rej }); ws.send(JSON.stringify({ id, method, params, sessionId }));
});
const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
const S = (m, p) => send(m, p, sessionId);
await S('Page.enable');
await S('Runtime.enable');

function waitEvent(name, ms = 20000) {
  return new Promise((res, rej) => {
    const t = setTimeout(() => { listeners.delete(l); rej(new Error('hết giờ chờ ' + name)); }, ms);
    const l = (msg) => { if (msg.method === name && msg.sessionId === sessionId) { clearTimeout(t); listeners.delete(l); res(msg.params); } };
    listeners.add(l);
  });
}
async function open(url, w, h, mobile = false) {
  await S('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile });
  await S('Emulation.setTouchEmulationEnabled', { enabled: mobile });
  const loaded = waitEvent('Page.loadEventFired');
  await S('Page.navigate', { url });
  await loaded;
  await sleep(900);
}
async function js(expr) {
  const r = await S('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || 'lỗi JavaScript');
  return r.result.value;
}
async function key(k, code, vk) {
  const base = { key: k, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk };
  await S('Input.dispatchKeyEvent', { type: 'rawKeyDown', ...base });
  if (k.length === 1) await S('Input.dispatchKeyEvent', { type: 'char', text: k, ...base });
  await S('Input.dispatchKeyEvent', { type: 'keyUp', ...base });
  await sleep(120);
}
async function screenshot(file, clip) {
  const r = await S('Page.captureScreenshot', clip ? { format: 'png', captureBeyondViewport: true, clip: { ...clip, scale: 1 } } : { format: 'png' });
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, Buffer.from(r.data, 'base64'));
}

/* Đo một slide đang hiện (chế độ trình chiếu): phần tử nào chạm dòng nguồn hoặc dải chân, phần tử nào tràn khung */
const MEASURE = `(() => {
  const s = document.querySelector('.slide.is-active');
  const sr = s.getBoundingClientRect();
  const sc = sr.width / 1920;
  const band = s.querySelector('.band'), src = s.querySelector(':scope > .src');
  const floor = (src ? src.getBoundingClientRect().top : band ? band.getBoundingClientRect().top : sr.bottom) - 2 * sc;
  const issues = [];
  for (const el of s.querySelectorAll('*')) {
    if (el.closest('.band, .notes, svg') || el === src || (src && src.contains(el)) || el.classList.contains('body')) continue;   // .body tự giãn tới dòng nguồn
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const st = getComputedStyle(el);
    if (st.visibility === 'hidden' || st.display === 'none') continue;
    const name = el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/).join('.') : '');
    if (r.bottom > floor + 0.5) issues.push('chạm đáy ' + name + ' +' + Math.round((r.bottom - floor) / sc) + 'px');
    if (r.right > sr.right - 1 || r.left < sr.left - 1) issues.push('tràn ngang ' + name);
    if (el.scrollWidth > el.clientWidth + 2 && st.overflowX !== 'auto' && el.children.length === 0 && el.clientWidth) issues.push('chữ tràn ' + name);
  }
  const words = (s.innerText || '').split(/\\s+/).filter(Boolean).length;
  return { id: s.id, words, issues: [...new Set(issues)].slice(0, 6) };
})()`;

const cmd = process.argv[2];
try {
  if (cmd === 'audit') {
    const report = [];
    await open(INDEX + '#s1', 1920, 1080);
    report.push('Chế độ ở 1920x1080: ' + await js(`document.documentElement.className`));
    for (let i = 1; i <= 20; i++) {
      await js(`location.hash = '#s${i}'`);
      await sleep(1000);
      const m = await js(MEASURE);
      report.push(`${m.id.padEnd(4)} ${String(m.words).padStart(3)} chữ  ${m.issues.length ? 'LỖI: ' + m.issues.join(' | ') : 'ok'}`);
    }
    // Phím tắt
    await js(`location.hash = '#s1'`); await sleep(600);
    await key('ArrowRight', 'ArrowRight', 39); await key('ArrowRight', 'ArrowRight', 39); await key('ArrowRight', 'ArrowRight', 39);
    const a = await js(`document.querySelector('.slide.is-active').id`);
    await key('5', 'Digit5', 53); const b = await js(`document.querySelector('.slide.is-active').id`);
    await key('End', 'End', 35); const c = await js(`document.querySelector('.slide.is-active').id`);
    await key('Home', 'Home', 36); const d = await js(`document.querySelector('.slide.is-active').id`);
    await key('ArrowRight', 'ArrowRight', 39); await key('n', 'KeyN', 78); await key('t', 'KeyT', 84);
    const e = await js(`[document.getElementById('notes-panel').classList.contains('is-open'), document.getElementById('timer').classList.contains('is-on'), location.hash]`);
    report.push(`Phím: 3 lần → ${a} (cần s4), phím 5 → ${b} (cần s14), End → ${c} (cần s20), Home → ${d} (cần s1), N/T → ghi chú ${e[0]}, đồng hồ ${e[1]}, hash ${e[2]}`);
    // Tràn ngang khi cuộn dọc
    for (const [w, h, mob] of [[390, 844, true], [820, 1180, true], [1366, 768, false]]) {
      await open(INDEX, w, h, mob);
      // Chỉ xét tràn ngang ở chế độ cuộn dọc; ở chế độ trình chiếu khung 16:9 tự cắt phần ngoài (overflow: clip)
      const r = await js(`(() => { const W = innerWidth; const flow = document.documentElement.classList.contains('mode-flow'); const bad = flow ? [...document.querySelectorAll('body *')].filter((el) => { const r = el.getBoundingClientRect(); return r.width && r.right > W + 1 && !el.closest('.gantt-wrap, .notes') && getComputedStyle(el).position !== 'fixed'; }).slice(0, 5).map((el) => el.tagName.toLowerCase() + '.' + String(el.className).split(' ')[0]) : []; return { mode: document.documentElement.className, W, sw: document.documentElement.scrollWidth, bad }; })()`);
      report.push(`${w}x${h}: ${r.mode}, rộng ${r.W}, scrollWidth ${r.sw}${r.bad.length ? ', tràn: ' + r.bad.join(', ') : ''}`);
    }
    console.log(report.join('\n'));
  } else if (cmd === 'page') {
    const [out, w, mob] = [process.argv[3], +process.argv[4], process.argv[5] === 'mobile'];
    await open(INDEX, w, 900, mob);
    const H = await js(`document.documentElement.scrollHeight`);
    await screenshot(resolve(out), { x: 0, y: 0, width: w, height: H });
    console.log(`OK ${out} ${w}x${H}`);
  } else if (cmd === 'stage') {
    const [outdir, w, h] = [process.argv[3], +process.argv[4], +process.argv[5]];
    const list = process.argv.slice(6).map(Number);
    await open(INDEX + '#s1', w, h);
    for (const i of (list.length ? list : Array.from({ length: 20 }, (_, k) => k + 1))) {
      await js(`location.hash = '#s${i}'`);
      await sleep(1100);
      const f = join(resolve(outdir), `slide-${String(i).padStart(2, '0')}.png`);
      await screenshot(f);
      console.log('OK ' + f);
    }
  } else if (cmd === 'pdf') {
    const out = resolve(process.argv[3]);
    await open(INDEX + '?print', 1920, 1080);
    const r = await S('Page.printToPDF', { printBackground: true, preferCSSPageSize: true, displayHeaderFooter: false, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0 });
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, Buffer.from(r.data, 'base64'));
    console.log('OK ' + out);
  } else {
    console.error('Lệnh: audit | page | stage | pdf');
    process.exitCode = 2;
  }
} finally {
  try { await send('Browser.close'); } catch {}
  ws.close();
  setTimeout(() => {
    proc.kill();
    setTimeout(() => { try { rmSync(prof, { recursive: true, force: true }); } catch {} }, 700);   // chỉ xóa hồ sơ Chrome tạm do script tạo
  }, 500);
}
