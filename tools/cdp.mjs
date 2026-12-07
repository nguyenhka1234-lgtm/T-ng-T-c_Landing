// Kiểm tra và chụp trang giới thiệu sản phẩm Tông Tốc (index.html, cuộn dọc) qua Chrome DevTools Protocol.
// Không cần Playwright hay Puppeteer: dùng WebSocket có sẵn trong Node 22+. Mỗi lần chạy dùng một hồ sơ Chrome tạm.
// Bản slide dự phòng (slides.html) dùng tools/cdp-slides.mjs.
//
//   node tools/cdp.mjs audit                                   tràn ngang ở 390, 820, 1024, 1440, 1920; chữ đè nhau;
//                                                              phím tắt đi hết các đoạn; đoạn ghim đổi đủ 4 ảnh; số chữ mỗi màn hình
//   node tools/cdp.mjs page  <out.png> <w> [mobile]            chụp nguyên trang (giảm chuyển động: mọi khối hiện sẵn)
//   node tools/cdp.mjs keys  <outdir> <w> <h>                  bấm → từ đầu tới cuối trang, chụp mỗi điểm dừng
//   node tools/cdp.mjs beats <outdir> <w> <h> [mobile] [id..]  cuộn tới đầu từng đoạn và chụp khung nhìn
//   node tools/cdp.mjs pdf   <out.pdf>                         bản PDF dự phòng (khổ 1440 x 1000 px)
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const INDEX = pathToFileURL(join(ROOT, 'index.html')).href;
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
async function open(url, w, h, mobile = false, reduced = false) {
  await S('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile });
  await S('Emulation.setTouchEmulationEnabled', { enabled: mobile });
  await S('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reduced ? 'reduce' : 'no-preference' }] });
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
async function key(k, code, vk, modifiers = 0) {
  const base = { key: k, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk, modifiers };
  await S('Input.dispatchKeyEvent', { type: 'rawKeyDown', ...base });
  if (k.length === 1) await S('Input.dispatchKeyEvent', { type: 'char', text: k, ...base });
  await S('Input.dispatchKeyEvent', { type: 'keyUp', ...base });
}
async function screenshot(file, clip) {
  const r = await S('Page.captureScreenshot', clip ? { format: 'png', captureBeyondViewport: true, clip: { ...clip, scale: 1 } } : { format: 'png' });
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, Buffer.from(r.data, 'base64'));
}
/* Chờ trang cuộn xong (cuộn mượt) rồi chờ thêm cho hiệu ứng hiện dần */
async function settle(extra = 750) {
  let last = -1;
  for (let i = 0; i < 40; i++) {
    const y = await js('scrollY');
    if (y === last) break;
    last = y;
    await sleep(120);
  }
  await sleep(extra);
}

/* Đoạn đang đọc, số chữ đang nằm trọn trong khung nhìn */
const STATE = `(() => {
  const navH = document.getElementById('nav').offsetHeight, H = innerHeight;
  const beats = [...document.querySelectorAll('[data-beat]')];
  let cur = beats[0];
  for (const b of beats) { if (b.getBoundingClientRect().top <= navH + H * 0.3) cur = b; }
  const w = document.createTreeWalker(document.getElementById('main'), NodeFilter.SHOW_TEXT);
  const r = document.createRange();
  let words = 0;
  for (let t = w.nextNode(); t; t = w.nextNode()) {
    if (!t.textContent.trim() || t.parentElement.closest('.notes, [aria-hidden="true"], .visually-hidden')) continue;
    const st = getComputedStyle(t.parentElement);
    if (st.display === 'none' || st.visibility === 'hidden') continue;
    r.selectNodeContents(t);
    const b = r.getBoundingClientRect();
    if (!b.height || b.top < navH - 4 || b.bottom > H + 4) continue;
    words += t.textContent.trim().split(/\\s+/).filter((w) => /[\\p{L}\\p{N}]/u.test(w)).length;
  }
  return { y: Math.round(scrollY), beat: cur.id, words };
})()`;

/* Chữ đè lên chữ: so từng dòng chữ của các phần tử khác nhau trong cùng một đoạn */
const OVERLAP = `(() => {
  const out = [];
  const r = document.createRange();
  for (const beat of document.querySelectorAll('[data-beat]')) {
    const items = [];
    for (const el of beat.querySelectorAll('*')) {
      if (el.closest('.notes, .visually-hidden')) continue;
      const st = getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden') continue;
      const rects = [];
      for (const c of el.childNodes) {
        if (c.nodeType !== 3 || !c.textContent.trim()) continue;
        r.selectNodeContents(c);
        for (const b of r.getClientRects()) if (b.width > 1 && b.height > 1) rects.push(b);
      }
      if (rects.length) items.push({ el, rects });
    }
    for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
      const A = items[i], B = items[j];
      if (A.el.contains(B.el) || B.el.contains(A.el)) continue;
      let hit = false;
      for (const a of A.rects) { for (const b of B.rects) {
        const ow = Math.min(a.right, b.right) - Math.max(a.left, b.left);
        const oh = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        if (ow > 4 && oh > 0.35 * Math.min(a.height, b.height)) { hit = true; break; }
      } if (hit) break; }
      if (hit) {
        const name = (el) => el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\\s+/)[0] : '') + ' "' + el.textContent.trim().slice(0, 24) + '"';
        out.push(beat.id + ': ' + name(A.el) + ' ↔ ' + name(B.el));
      }
    }
  }
  return out.slice(0, 20);
})()`;

/* Tương phản chữ theo WCAG AA: 4.5:1, chữ lớn (từ 24 px, hoặc từ 18.66 px và đậm 700) 3:1.
   Nền dải màu: lấy điểm màu tệ nhất của dải. Trả về các chỗ không đạt. */
const CONTRAST = `(() => {
  const parse = (s) => [...String(s).matchAll(/rgba?\\(([^)]+)\\)/g)].map((m) => { const p = m[1].split(/[ ,\\/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; });
  const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const lum = (c) => 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const bgs = (el) => {
    for (let e = el; e; e = e.parentElement) {
      const st = getComputedStyle(e);
      const solid = parse(st.backgroundColor)[0];
      if (solid && solid.a > 0.5) return [solid];
      if (st.backgroundImage !== 'none') { const stops = parse(st.backgroundImage).filter((c) => c.a > 0.5); if (stops.length) return stops; return null; }
    }
    return [{ r: 255, g: 255, b: 255, a: 1 }];
  };
  const out = [], unknown = new Set();
  for (const el of document.querySelectorAll('main *, footer *')) {
    if (el.closest('.notes, .visually-hidden, [aria-hidden="true"]')) continue;
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
    const st = getComputedStyle(el);
    if (st.display === 'none' || st.visibility === 'hidden') continue;
    const fg = parse(st.color)[0];
    const list = bgs(el);
    if (!list) { unknown.add(el.className || el.tagName); continue; }
    const size = parseFloat(st.fontSize), bold = parseInt(st.fontWeight, 10) >= 700;
    const need = size >= 24 || (size >= 18.66 && bold) ? 3 : 4.5;
    const worst = Math.min(...list.map((b) => ratio(fg, b)));
    if (worst < need) out.push((el.className || el.tagName) + ' "' + el.textContent.trim().slice(0, 20) + '" ' + worst.toFixed(2) + ':1 < ' + need);
  }
  return { fail: [...new Set(out)].slice(0, 12), unknown: [...unknown].slice(0, 6) };
})()`;

/* Phần tử tràn ra ngoài mép phải hoặc trái (bỏ qua vùng cuộn ngang có chủ đích) */
const OVERFLOW = `(() => {
  const W = innerWidth;
  const bad = [...document.querySelectorAll('body *')].filter((el) => {
    if (el.closest('.gantt-wrap, .hoq-wrap, .reel, .nav nav, .notes, .notes-panel, .visually-hidden')) return false;
    const st = getComputedStyle(el);
    if (st.position === 'fixed' || st.display === 'none') return false;
    const r = el.getBoundingClientRect();
    return r.width && (r.right > W + 1 || r.left < -1);
  }).slice(0, 6).map((el) => el.tagName.toLowerCase() + '.' + String(el.className).split(' ')[0]);
  return { W, sw: document.documentElement.scrollWidth, bad };
})()`;

const cmd = process.argv[2];
try {
  if (cmd === 'audit') {
    const report = [];
    // 1. Tràn ngang và chữ đè nhau ở 5 khổ màn hình
    for (const [w, h, mob] of [[390, 844, true], [820, 1180, true], [1024, 768, false], [1440, 900, false], [1920, 1080, false]]) {
      await open(INDEX, w, h, mob, true);
      const o = await js(OVERFLOW);
      const ov = await js(OVERLAP);
      const ct = await js(CONTRAST);
      report.push(`${w}x${h}: rộng ${o.W}, scrollWidth ${o.sw}${o.bad.length ? ', TRÀN: ' + o.bad.join(', ') : ', không tràn'}${ov.length ? '\n  CHỮ ĐÈ: ' + ov.join('\n  CHỮ ĐÈ: ') : ', không có chữ đè'}` +
        `${ct.fail.length ? '\n  TƯƠNG PHẢN: ' + ct.fail.join('\n  TƯƠNG PHẢN: ') : ', tương phản đạt'}${ct.unknown.length ? ' (không đọc được nền: ' + ct.unknown.join(', ') + ')' : ''}`);
    }
    // 2. Phím → đi hết trang ở 1440 x 900
    await open(INDEX, 1440, 900, false, false);
    const seen = [];
    let lastY = -1;
    for (let i = 0; i < 80; i++) {
      await key('ArrowRight', 'ArrowRight', 39);
      await settle(150);
      const s = await js(STATE);
      if (s.y === lastY) break;
      lastY = s.y;
      seen.push(s);
    }
    const order = [...new Set(seen.map((s) => s.beat))];
    const all = await js(`[...document.querySelectorAll('[data-beat]')].map((b) => b.id)`);
    const missing = all.filter((id) => id !== 'top' && !order.includes(id));
    report.push(`Phím →: ${seen.length} điểm dừng, ${order.length} đoạn${missing.length ? ', THIẾU: ' + missing.join(', ') : ', đủ mọi đoạn'}, thứ tự ${JSON.stringify(order) === JSON.stringify(all.filter((id) => order.includes(id))) ? 'đúng' : 'SAI'}`);
    report.push('  Số chữ mỗi điểm dừng: ' + seen.map((s) => `${s.beat} ${s.words}`).join(' | '));
    await key('ArrowLeft', 'ArrowLeft', 37); await settle(150);
    const back = await js(STATE);
    await key('3', 'Digit3', 51); await settle(150);
    const c3 = await js(STATE);
    await key('n', 'KeyN', 78); await sleep(150);
    await key('t', 'KeyT', 84); await sleep(150);
    const ui = await js(`[document.getElementById('notes-panel').classList.contains('is-open'), document.getElementById('notes-panel').querySelector('.notes-panel__k')?.textContent, document.getElementById('timer').classList.contains('is-on')]`);
    await key('Escape', 'Escape', 27); await sleep(150);
    const esc = await js(`document.getElementById('notes-panel').classList.contains('is-open')`);
    report.push(`Phím ← ở cuối → ${back.beat}. Phím 3 → ${c3.beat} (cần tested). N → ghi chú ${ui[0]} "${ui[1]}". T → đồng hồ ${ui[2]}. Esc → ghi chú ${esc ? 'VẪN MỞ' : 'đóng'}`);
    // 3. Đoạn ghim đổi đủ 4 ảnh
    const pins = [];
    for (let k = 1; k <= 4; k++) {
      await js(`(() => { const s = document.querySelector('.pin__step[data-k="${k}"]'); const r = s.getBoundingClientRect(); window.scrollTo({ top: scrollY + r.top + r.height / 2 - innerHeight / 2, behavior: 'instant' }); })()`);
      await sleep(450);
      pins.push(await js(`[document.querySelector('.pin__img.is-on')?.dataset.k, document.querySelector('.pin__step.is-active')?.dataset.k, getComputedStyle(document.querySelector('.pin__media')).position]`));
    }
    report.push('Đoạn ghim (ảnh, nỗi sợ, position): ' + pins.map((p) => p.join('/')).join(' → '));
    // 4. Thanh điều hướng
    const navs = await js(`[document.getElementById('nav').classList.contains('is-solid'), document.querySelector('.nav__link[aria-current]')?.textContent]`);
    report.push(`Thanh điều hướng khi ở đoạn ghim: nền trắng ${navs[0]}, chương đang xem ${navs[1]}`);
    // 5. Số chữ trong mọi khung 900 px (trượt từng 100 px) ở 1440, luật 58 của Hallmark: khoảng 80 chữ
    await open(INDEX, 1440, 900, false, true);
    const maxY = await js('document.documentElement.scrollHeight - innerHeight');
    const wins = [];
    for (let y = 0; y <= maxY; y += 100) {
      await js(`window.scrollTo({ top: ${y}, behavior: 'instant' })`);
      await sleep(40);
      wins.push(await js(STATE));
    }
    wins.sort((a, b) => b.words - a.words);
    report.push('Khung 900 px nhiều chữ nhất: ' + wins.slice(0, 8).map((s) => `${s.words} chữ ở y=${s.y} (${s.beat})`).join(' | '));
    console.log(report.join('\n'));
  } else if (cmd === 'page') {
    const [out, w, mob] = [process.argv[3], +process.argv[4], process.argv[5] === 'mobile'];
    await open(INDEX, w, mob ? 844 : 900, mob, true);
    const H = await js(`document.documentElement.scrollHeight`);
    await screenshot(resolve(out), { x: 0, y: 0, width: w, height: H });
    console.log(`OK ${out} ${w}x${H}`);
  } else if (cmd === 'keys') {
    const [outdir, w, h] = [process.argv[3], +process.argv[4], +process.argv[5]];
    await open(INDEX, w, h, false, false);
    await screenshot(join(resolve(outdir), 'k00-top.png'));
    let lastY = 0;
    for (let i = 1; i <= 80; i++) {
      await key('ArrowRight', 'ArrowRight', 39);
      await settle(900);
      const s = await js(STATE);
      if (s.y === lastY) break;
      lastY = s.y;
      const f = join(resolve(outdir), `k${String(i).padStart(2, '0')}-${s.beat}.png`);
      await screenshot(f);
      console.log(`OK ${f} y=${s.y} chữ=${s.words}`);
    }
  } else if (cmd === 'beats') {
    const [outdir, w, h] = [process.argv[3], +process.argv[4], +process.argv[5]];
    const mob = process.argv[6] === 'mobile';
    let ids = process.argv.slice(mob ? 7 : 6);
    await open(INDEX, w, h, mob, false);
    if (!ids.length) ids = await js(`[...document.querySelectorAll('[data-beat]')].map((b) => b.id)`);
    for (const id of ids) {
      await js(`(() => { const b = document.getElementById('${id}'); const nav = document.getElementById('nav').offsetHeight; const pt = parseFloat(getComputedStyle(b).paddingTop) || 0; window.scrollTo({ top: Math.max(0, b.getBoundingClientRect().top + scrollY + Math.max(0, pt - 56) - nav), behavior: 'instant' }); })()`);
      await sleep(1300);
      const f = join(resolve(outdir), `${id}.png`);
      await screenshot(f);
      console.log('OK ' + f);
    }
  } else if (cmd === 'eval') {
    // node tools/cdp.mjs eval <w> <h> [mobile] "<biểu thức JS>"  (gỡ lỗi nhanh)
    const [w, h] = [+process.argv[3], +process.argv[4]];
    const mob = process.argv[5] === 'mobile';
    await open(INDEX, w, h, mob, false);
    console.log(JSON.stringify(await js(process.argv[mob ? 6 : 5]), null, 1));
  } else if (cmd === 'nojs') {
    // node tools/cdp.mjs nojs <out.png> <w> [mobile]: tắt JavaScript, chuyển động bình thường; chữ và biểu đồ phải hiện đủ
    const [out, w, mob] = [process.argv[3], +process.argv[4], process.argv[5] === 'mobile'];
    await S('Emulation.setScriptExecutionDisabled', { value: true });
    await open(INDEX, w, mob ? 844 : 900, mob, false);
    const r = await js(`(() => {
      const skip = '.notes, .visually-hidden, .notes-panel, .timer, [aria-hidden="true"], script, style';
      const look = (el) => { let op = 1, gone = false; for (let e = el; e && e !== document.documentElement; e = e.parentElement) { const cs = getComputedStyle(e); op *= +cs.opacity; if (cs.display === 'none' || cs.visibility === 'hidden') gone = true; } return { op, gone }; };
      const name = (el) => (typeof el.className === 'string' && el.className ? el.className.trim().split(/\\s+/)[0] : el.tagName.toLowerCase());
      const text = [], flat = [];
      for (const el of document.body.querySelectorAll('*')) {
        if (el.closest(skip)) continue;
        if ([...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) {
          const v = look(el);
          if (v.gone || v.op < 0.99) text.push(name(el) + ' "' + el.textContent.trim().slice(0, 28) + '" ' + (v.gone ? 'ẩn' : 'mờ ' + v.op.toFixed(2)));
        }
        const m = /matrix\\(([^,]+), ([^,]+), ([^,]+), ([^,]+),/.exec(getComputedStyle(el).transform);
        const rc = el.getBoundingClientRect();
        if ((m && (Math.hypot(+m[1], +m[2]) < 0.01 || Math.hypot(+m[3], +m[4]) < 0.01)) || (el.closest('main') && rc.width === 0 && rc.height > 0 && !look(el).gone && getComputedStyle(el).position !== 'absolute')) flat.push(name(el));
      }
      const imgs = [...document.querySelectorAll('main img')].map((i) => { const v = look(i); return (v.gone ? 'ẩn ' : v.op < 0.99 ? 'mờ ' : 'hiện ') + i.getAttribute('src').split('/').pop() + (i.className ? ' (.' + i.className.split(' ')[0] + ')' : ''); });
      return { js: document.documentElement.classList.contains('js'), text, flat: [...new Set(flat)], imgs, H: document.documentElement.scrollHeight };
    })()`);
    console.log(`Không JavaScript, rộng ${w}: class js ${r.js ? 'CÓ (sai)' : 'không có'}`);
    console.log(`  Chữ bị ẩn hoặc mờ: ${r.text.length ? r.text.join(' | ') : 'không có'}`);
    console.log(`  Phần tử bị co về 0: ${r.flat.length ? r.flat.join(', ') : 'không có'}`);
    console.log(`  Ảnh: ${r.imgs.join(' | ')}`);
    await screenshot(resolve(out), { x: 0, y: 0, width: w, height: r.H });
    console.log(`OK ${out} ${w}x${r.H}`);
  } else if (cmd === 'pdf') {
    const out = resolve(process.argv[3]);
    await open(INDEX, 1440, 1000, false, true);
    // Khổ giấy phải bằng @page (1440 x 1000 px): Chrome tính media query theo khổ giấy, không theo @page
    const r = await S('Page.printToPDF', { printBackground: true, preferCSSPageSize: true, paperWidth: 1440 / 96, paperHeight: 1000 / 96, displayHeaderFooter: false, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0 });
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, Buffer.from(r.data, 'base64'));
    console.log('OK ' + out);
  } else {
    console.error('Lệnh: audit | page | keys | beats | nojs | pdf');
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
