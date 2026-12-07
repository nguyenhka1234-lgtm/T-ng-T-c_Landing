/* Điều khiển trang slide Tông Tốc.
   - Màn hình rộng và nằm ngang: khung 16:9, mỗi lần một slide (html.mode-stage).
   - Màn hình nhỏ hoặc dựng dọc: cuộn dọc (html.mode-flow).
   - Thêm ?print vào địa chỉ, hoặc khi in: mỗi slide một trang (html.mode-print).
   Script thường (không module, không fetch) để mở trực tiếp bằng file:// vẫn chạy. */
(function () {
  'use strict';

  var doc = document;
  var html = doc.documentElement;
  var slides = Array.prototype.slice.call(doc.querySelectorAll('.slide'));
  var n = slides.length;
  if (!n) return;

  var stage = doc.querySelector('.stage');
  var progress = doc.querySelector('.progress');
  var dots = Array.prototype.slice.call(doc.querySelectorAll('.partdots button'));
  var prevBtn = doc.querySelector('[data-go="prev"]');
  var nextBtn = doc.querySelector('[data-go="next"]');
  var live = doc.getElementById('live');
  var notesPanel = doc.getElementById('notes-panel');
  var timerEl = doc.getElementById('timer');
  var flowbar = doc.querySelector('.flowbar');
  var flowPart = flowbar ? flowbar.querySelector('.flowbar__part') : null;
  var flowCount = flowbar ? flowbar.querySelector('.flowbar__count') : null;

  /* Kế hoạch 20 phút: slide đầu và mốc kết thúc (giây) của từng phần, khớp Bảng 1.3 của spec */
  var PARTS = [
    { name: 'Opening', first: 1, end: 60 },
    { name: 'Idea and PIC', first: 3, end: 180 },
    { name: 'Opportunity and concepts', first: 5, end: 330 },
    { name: 'Concept evaluation', first: 8, end: 510 },
    { name: 'Product development', first: 11, end: 720 },
    { name: 'Launch strategy', first: 14, end: 960 },
    { name: 'Launch control and quality', first: 17, end: 1140 },
    { name: 'Questions', first: 20, end: 1200 }
  ];

  var forcePrint = /(^|[?&])print(=|&|$)/.test(location.search.slice(1));
  var mq = window.matchMedia('(min-width: 1024px) and (min-aspect-ratio: 6/5)');
  var mode = '';
  var current = 0;
  var notesOpen = false;
  var timerOn = false;
  var t0 = 0;
  var tick = null;
  var raf = 0;
  var beforePrint = '';

  html.classList.add('js');

  function partOf(i) { return parseInt(slides[i].getAttribute('data-part'), 10) || 0; }
  function titleOf(i) { return slides[i].getAttribute('data-title') || ''; }
  function pad(x) { return (x < 10 ? '0' : '') + x; }
  function fmt(sec) { sec = Math.max(0, Math.round(sec)); return pad(Math.floor(sec / 60)) + ':' + pad(sec % 60); }

  function indexFromHash() {
    var m = /^#\/?s?(\d+)$/.exec(location.hash);
    return m ? Math.max(0, Math.min(n - 1, parseInt(m[1], 10) - 1)) : 0;
  }

  /* ---------- Chế độ ---------- */
  function fit() {
    if (mode !== 'stage') return;
    var s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    stage.style.setProperty('--stage-scale', s.toFixed(5));
  }

  function setMode(m) {
    if (m === mode) return;
    /* Tắt hiệu ứng trong lúc đổi chế độ để các slide không mờ dần chồng lên nhau */
    html.classList.add('no-anim');
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () { html.classList.remove('no-anim'); });
    });
    html.classList.remove('mode-stage', 'mode-flow', 'mode-print');
    html.classList.add('mode-' + m);
    mode = m;
    if (m === 'stage') {
      fit();
      show(current, false);
    } else {
      slides.forEach(function (s) {
        s.classList.remove('is-active', 'is-before');
        s.removeAttribute('inert');
        s.removeAttribute('aria-hidden');
      });
      html.classList.remove('on-cover');
      closeNotes();
      if (m === 'flow') updateFlow();
    }
  }

  function pickMode() {
    if (beforePrint) return;
    setMode(forcePrint ? 'print' : (mq.matches ? 'stage' : 'flow'));
  }

  /* ---------- Hiện một slide (chế độ trình chiếu) ---------- */
  function show(i, announce) {
    current = Math.max(0, Math.min(n - 1, i));
    if (mode !== 'stage') return;
    for (var k = 0; k < n; k++) {
      var s = slides[k];
      var on = k === current;
      s.classList.toggle('is-active', on);
      s.classList.toggle('is-before', k < current);
      if (on) { s.removeAttribute('inert'); s.removeAttribute('aria-hidden'); }
      else { s.setAttribute('inert', ''); s.setAttribute('aria-hidden', 'true'); }
    }
    html.classList.toggle('on-cover', current === 0);
    if (progress) progress.style.setProperty('--pr', (n > 1 ? current / (n - 1) : 1).toFixed(4));
    var p = partOf(current);
    dots.forEach(function (d) {
      if (parseInt(d.getAttribute('data-part'), 10) === p) d.setAttribute('aria-current', 'step');
      else d.removeAttribute('aria-current');
    });
    if (prevBtn) prevBtn.disabled = current === 0;
    if (nextBtn) nextBtn.disabled = current === n - 1;
    if (history.replaceState) history.replaceState(null, '', '#s' + (current + 1));
    if (announce && live) live.textContent = 'Slide ' + (current + 1) + ' of ' + n + ': ' + titleOf(current);
    if (current > 0 && !t0) startTimer();
    if (notesOpen) renderNotes();
    updateTimer();
  }

  function go(d) { show(current + d, true); }
  function goPart(p) { if (PARTS[p]) show(PARTS[p].first - 1, true); }

  /* ---------- Ghi chú người nói ---------- */
  function renderNotes() {
    if (!notesPanel) return;
    var src = slides[current].querySelector('.notes');
    notesPanel.textContent = '';
    var head = doc.createElement('p');
    head.className = 'notes-panel__k';
    head.textContent = 'Slide ' + (current + 1) + ' of ' + n + ': ' + titleOf(current);
    var body = doc.createElement('div');
    body.className = 'notes-panel__body';
    if (src) {
      Array.prototype.forEach.call(src.children, function (c) { body.appendChild(c.cloneNode(true)); });
    }
    var next = doc.createElement('p');
    next.className = 'notes-panel__next';
    next.textContent = current < n - 1 ? 'Next: ' + titleOf(current + 1) : 'Last slide';
    var keys = doc.createElement('p');
    keys.className = 'notes-panel__keys';
    [['N', 'notes'], ['T', 'timer'], ['Shift+T', 'reset timer'], ['F', 'full screen'], ['1–6', 'jump to a part']].forEach(function (pair) {
      var s = doc.createElement('span');
      var kb = doc.createElement('kbd');
      kb.textContent = pair[0];
      s.appendChild(kb);
      s.appendChild(doc.createTextNode(' ' + pair[1]));
      keys.appendChild(s);
    });
    notesPanel.appendChild(head);
    notesPanel.appendChild(body);
    notesPanel.appendChild(next);
    notesPanel.appendChild(keys);
  }
  function openNotes() { notesOpen = true; renderNotes(); if (notesPanel) notesPanel.classList.add('is-open'); }
  function closeNotes() { notesOpen = false; if (notesPanel) notesPanel.classList.remove('is-open'); }

  /* ---------- Đồng hồ 20 phút ---------- */
  function startTimer() { t0 = Date.now(); if (!tick) tick = setInterval(updateTimer, 1000); }
  function resetTimer() { t0 = current > 0 ? Date.now() : 0; updateTimer(); }
  function updateTimer() {
    if (!timerEl) return;
    var elapsed = t0 ? (Date.now() - t0) / 1000 : 0;
    var end = PARTS[Math.min(partOf(current), PARTS.length - 1)].end;
    var over = elapsed - end;
    timerEl.querySelector('.timer__el').textContent = fmt(elapsed);
    timerEl.querySelector('.timer__plan').textContent = over > 0 ? '+' + fmt(over) + ' over plan' : 'Plan ' + fmt(end);
    timerEl.classList.toggle('is-over', over > 0);
  }
  function toggleTimer() { timerOn = !timerOn; if (timerEl) timerEl.classList.toggle('is-on', timerOn); updateTimer(); }

  function toggleFullscreen() {
    if (doc.fullscreenElement) { if (doc.exitFullscreen) doc.exitFullscreen(); }
    else if (html.requestFullscreen) html.requestFullscreen();
  }

  /* ---------- Bàn phím ---------- */
  doc.addEventListener('keydown', function (e) {
    if (mode !== 'stage' || e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    var k = e.key;
    var handled = true;
    if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown' || (k === ' ' && !e.shiftKey)) go(1);
    else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp' || (k === ' ' && e.shiftKey)) go(-1);
    else if (k === 'Home') show(0, true);
    else if (k === 'End') show(n - 1, true);
    else if (/^[1-6]$/.test(k)) goPart(parseInt(k, 10));
    else if (k === 'f' || k === 'F') toggleFullscreen();
    else if (k === 'n' || k === 'N') { if (notesOpen) closeNotes(); else openNotes(); }
    else if (k === 't') toggleTimer();
    else if (k === 'T') resetTimer();
    else if (k === 'Escape' && notesOpen) closeNotes();
    else handled = false;
    if (handled) e.preventDefault();
  });

  /* ---------- Chuột: nút trước/sau, chấm phần, link #s8 ---------- */
  doc.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    var btn = e.target.closest('[data-go], .partdots button');
    if (btn) {
      if (btn.hasAttribute('data-go')) go(btn.getAttribute('data-go') === 'next' ? 1 : -1);
      else goPart(parseInt(btn.getAttribute('data-part'), 10));
      return;
    }
    var a = e.target.closest('a[href^="#s"]');
    if (a && mode === 'stage') {
      var m = /^#s(\d+)$/.exec(a.getAttribute('href'));
      if (m) { e.preventDefault(); show(parseInt(m[1], 10) - 1, true); }
    }
  });

  /* ---------- Vuốt trên màn hình cảm ứng ---------- */
  var sx = 0, sy = 0, tracking = false;
  doc.addEventListener('pointerdown', function (e) {
    if (mode === 'stage' && e.pointerType !== 'mouse') { sx = e.clientX; sy = e.clientY; tracking = true; }
  });
  doc.addEventListener('pointerup', function (e) {
    if (!tracking) return;
    tracking = false;
    var dx = e.clientX - sx;
    var dy = e.clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) go(dx < 0 ? 1 : -1);
  });
  doc.addEventListener('pointercancel', function () { tracking = false; });

  /* ---------- Cuộn dọc: thanh trên cùng ---------- */
  function updateFlow() {
    raf = 0;
    if (mode !== 'flow' || !flowbar) return;
    var y = window.scrollY + 120;
    var idx = 0;
    for (var k = 0; k < n; k++) { if (slides[k].offsetTop <= y) idx = k; else break; }
    var max = html.scrollHeight - window.innerHeight;
    flowbar.style.setProperty('--pr', (max > 0 ? Math.min(1, window.scrollY / max) : 0).toFixed(4));
    var p = partOf(idx);
    if (flowPart) flowPart.textContent = p >= 1 && p <= 6 ? 'Part 0' + p + ': ' + PARTS[p].name : 'Tông Tốc';
    if (flowCount) flowCount.textContent = (idx + 1) + ' / ' + n;
    current = idx;
  }
  window.addEventListener('scroll', function () {
    if (mode === 'flow' && !raf) raf = window.requestAnimationFrame(updateFlow);
  }, { passive: true });

  /* ---------- Sự kiện cửa sổ ---------- */
  window.addEventListener('resize', function () { pickMode(); fit(); });
  if (mq.addEventListener) mq.addEventListener('change', pickMode);
  else if (mq.addListener) mq.addListener(pickMode);
  doc.addEventListener('fullscreenchange', fit);
  window.addEventListener('hashchange', function () { if (mode === 'stage') show(indexFromHash(), true); });
  window.addEventListener('beforeprint', function () { if (mode !== 'print') { beforePrint = mode; setMode('print'); } });
  window.addEventListener('afterprint', function () {
    if (beforePrint) { var m = beforePrint; beforePrint = ''; setMode(m); }
  });

  /* ---------- Khởi động ---------- */
  current = indexFromHash();
  pickMode();
  if (mode === 'flow' && /^#\/\d+$/.test(location.hash)) slides[current].scrollIntoView();
  updateTimer();
}());
