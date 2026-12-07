/* Trang giới thiệu sản phẩm Tông Tốc ONE: cuộn dọc như một website, kèm công cụ cho người thuyết trình.
   - Thanh điều hướng: nền trắng khi đã cuộn, gạch chân chương đang xem, vạch tiến độ mảnh.
   - Mỗi khối có data-reveal hiện dần một lần khi cuộn tới. Không có JavaScript thì mọi thứ hiện sẵn.
   - Đoạn ghim "Four fears, four promises": ảnh dép đổi theo nỗi sợ đang đọc (màn hình từ 960 px).
   - Phím: → ← PageDown PageUp Space tới đoạn kế hoặc đoạn trước, 1–6 tới chương,
     N ghi chú người nói, T đồng hồ, Shift+T đặt lại đồng hồ, F toàn màn hình, Esc đóng ghi chú.
   Script thường (không module, không fetch) để mở trực tiếp bằng file:// vẫn chạy. */
(function () {
  'use strict';

  var doc = document;
  var html = doc.documentElement;
  html.classList.add('js');

  var slice = Array.prototype.slice;
  var beats = slice.call(doc.querySelectorAll('[data-beat]'));
  var n = beats.length;
  if (!n) return;

  var chapters = slice.call(doc.querySelectorAll('.chapter[data-part]'));
  var nav = doc.getElementById('nav');
  var navScroller = nav ? nav.querySelector('nav') : null;
  var links = slice.call(doc.querySelectorAll('.nav__link'));
  var bar = nav ? nav.querySelector('.nav__bar') : null;
  var live = doc.getElementById('live');
  var notesPanel = doc.getElementById('notes-panel');
  var timerEl = doc.getElementById('timer');
  var pinMedia = doc.querySelector('.pin__media');
  var pinImgs = pinMedia ? slice.call(pinMedia.querySelectorAll('.pin__img')) : [];
  var pinSteps = slice.call(doc.querySelectorAll('.pin__step'));
  var reveals = slice.call(doc.querySelectorAll('[data-reveal]'));
  var reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

  /* Kế hoạch 20 phút: mốc kết thúc (giây) theo data-part 0–7, khớp Bảng 1.3 của spec */
  var PLAN = [60, 180, 330, 510, 720, 960, 1140, 1200];

  var curBeat = 0;
  var curPart = -1;
  var notesOpen = false;
  var timerOn = false;
  var t0 = 0;
  var tick = null;
  var raf = 0;
  var pending = -1;
  var pendingAt = 0;

  function pad(x) { return (x < 10 ? '0' : '') + x; }
  function fmt(sec) { sec = Math.max(0, Math.round(sec)); return pad(Math.floor(sec / 60)) + ':' + pad(sec % 60); }
  function titleOf(i) { return beats[i].getAttribute('data-title') || ''; }
  function partOf(i) { return parseInt(beats[i].getAttribute('data-part'), 10) || 0; }
  function navH() { return nav ? nav.offsetHeight : 0; }
  function maxScroll() { return Math.max(0, html.scrollHeight - window.innerHeight); }
  function clamp(y) { return Math.max(0, Math.min(maxScroll(), y)); }
  function topOf(el) { return el.getBoundingClientRect().top + window.pageYOffset; }
  function padOf(el, side) { return parseFloat(window.getComputedStyle(el)[side]) || 0; }

  /* ---------- Điểm dừng khi bấm phím ---------- */
  /* Đầu mỗi đoạn: tiêu đề nằm dưới thanh điều hướng, chừa 56 px khoảng trắng phía trên */
  function beatStop(b) { return clamp(topOf(b) + Math.max(0, padOf(b, 'paddingTop') - 56) - navH()); }
  function contentBottom(b) { return topOf(b) + b.offsetHeight - padOf(b, 'paddingBottom'); }
  function pinActive() { return !!pinMedia && window.getComputedStyle(pinMedia).display !== 'none'; }

  function stops() {
    var list = beats.map(function (b, i) { return { y: beatStop(b), beat: i }; });
    if (pinActive()) {
      /* Đoạn ghim: mỗi nỗi sợ là một điểm dừng, đặt giữa màn hình */
      var view = window.innerHeight - navH();
      pinSteps.forEach(function (s) {
        list.push({ y: clamp(topOf(s) + s.offsetHeight / 2 - navH() - view / 2), beat: -1 });
      });
    }
    list.sort(function (a, b) { return a.y - b.y; });
    return list;
  }

  function beatAt(y) {
    var idx = 0;
    for (var i = 0; i < n; i++) { if (beatStop(beats[i]) <= y + 4) idx = i; else break; }
    return idx;
  }

  /* Khi đang cuộn mượt tới một điểm, lần bấm kế tiếp tính từ điểm đó */
  function basePos() {
    var y = window.pageYOffset;
    if (pending >= 0 && Date.now() - pendingAt < 1000 && Math.abs(y - pending) > 2) return pending;
    return y;
  }

  function scrollToY(y) {
    pending = y;
    pendingAt = Date.now();
    window.scrollTo({ top: y, behavior: reduce.matches ? 'auto' : 'smooth' });
  }

  function say(text) { if (live) live.textContent = text; }

  /* Tới điểm dừng kế hoặc trước. Đoạn cao hơn màn hình thì lật từng màn hình trước khi sang đoạn mới. */
  function step(dir) {
    var list = stops();
    var b = basePos();
    var view = window.innerHeight - navH();
    var page = Math.max(200, view - 96);
    var target;
    var hit = -1;
    var i;
    if (dir > 0) {
      var next = null;
      for (i = 0; i < list.length; i++) { if (list[i].y > b + 4) { next = list[i]; break; } }
      var cur = beatAt(b);
      var hidden = contentBottom(beats[cur]) > b + window.innerHeight + 40;
      if (!next) target = maxScroll();
      else if (hidden && next.y - b > page) target = b + page;
      else { target = next.y; hit = next.beat; }
    } else {
      var prev = null;
      for (i = list.length - 1; i >= 0; i--) { if (list[i].y < b - 4) { prev = list[i]; break; } }
      if (!prev) target = 0;
      else if (b - prev.y > page + 160) target = b - page;
      else { target = prev.y; hit = prev.beat; }
    }
    target = clamp(target);
    if (Math.abs(target - b) < 2) return;
    scrollToY(target);
    if (hit >= 0) say(titleOf(hit));
  }

  function goChapter(k) {
    var c = chapters[k - 1];
    if (!c) return;
    var first = c.querySelector('[data-beat]');
    if (!first) return;
    scrollToY(beatStop(first));
    var link = links[k - 1];
    say('Chapter ' + k + (link ? ', ' + link.textContent : ''));
  }

  /* ---------- Hiện dần một lần ---------- */
  function revealAll() { reveals.forEach(function (el) { el.classList.add('is-seen'); }); }
  if ('IntersectionObserver' in window && !reduce.matches) {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-seen'); rio.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { rio.observe(el); });
  } else {
    revealAll();
  }

  /* ---------- Đoạn ghim: đổi ảnh theo nỗi sợ ở giữa màn hình ---------- */
  function setPin(k) {
    k = String(k);
    pinSteps.forEach(function (s) { s.classList.toggle('is-active', s.getAttribute('data-k') === k); });
    pinImgs.forEach(function (im) { im.classList.toggle('is-on', im.getAttribute('data-k') === k); });
  }
  if (pinSteps.length) {
    setPin(1);
    if ('IntersectionObserver' in window) {
      var pio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) setPin(en.target.getAttribute('data-k')); });
      }, { rootMargin: '-50% 0px -50% 0px', threshold: 0 });
      pinSteps.forEach(function (s) { pio.observe(s); });
    }
  }

  /* ---------- Ghi chú người nói ---------- */
  function renderNotes() {
    if (!notesPanel) return;
    var src = beats[curBeat].querySelector('.notes');
    notesPanel.textContent = '';
    var head = doc.createElement('p');
    head.className = 'notes-panel__k';
    head.textContent = 'Section ' + (curBeat + 1) + ' of ' + n + ': ' + titleOf(curBeat);
    var body = doc.createElement('div');
    body.className = 'notes-panel__body';
    if (src) slice.call(src.children).forEach(function (c) { body.appendChild(c.cloneNode(true)); });
    var next = doc.createElement('p');
    next.className = 'notes-panel__next';
    next.textContent = curBeat < n - 1 ? 'Next: ' + titleOf(curBeat + 1) : 'Last section';
    var keys = doc.createElement('p');
    keys.className = 'notes-panel__keys';
    [['Right, Left', 'next or previous'], ['1–6', 'chapters'], ['N', 'notes'], ['T', 'timer'], ['Shift+T', 'reset timer'], ['F', 'full screen']].forEach(function (pair) {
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

  /* ---------- Đồng hồ 20 phút: chạy khi rời phần mở đầu ---------- */
  function updateTimer() {
    if (!timerEl) return;
    var elapsed = t0 ? (Date.now() - t0) / 1000 : 0;
    var end = PLAN[Math.min(partOf(curBeat), PLAN.length - 1)];
    var over = elapsed - end;
    timerEl.querySelector('.timer__el').textContent = fmt(elapsed);
    timerEl.querySelector('.timer__plan').textContent = over > 0 ? '+' + fmt(over) + ' over plan' : 'Plan ' + fmt(end);
    timerEl.classList.toggle('is-over', over > 0);
  }
  function startTimer() { if (t0) return; t0 = Date.now(); if (!tick) tick = setInterval(updateTimer, 1000); updateTimer(); }
  function resetTimer() { t0 = curBeat > 0 ? Date.now() : 0; updateTimer(); }
  function toggleTimer() { timerOn = !timerOn; if (timerEl) timerEl.classList.toggle('is-on', timerOn); updateTimer(); }

  function toggleFullscreen() {
    if (doc.fullscreenElement) { if (doc.exitFullscreen) doc.exitFullscreen(); }
    else if (html.requestFullscreen) html.requestFullscreen();
  }

  /* ---------- Cuộn: thanh điều hướng, chương đang xem, đoạn đang đọc ---------- */
  function setPart(p) {
    curPart = p;
    var active = null;
    links.forEach(function (a) {
      if (parseInt(a.getAttribute('data-part'), 10) === p) { a.setAttribute('aria-current', 'true'); active = a; }
      else a.removeAttribute('aria-current');
    });
    /* Điện thoại: dải tên chương cuộn ngang, giữ chương đang xem trong tầm nhìn */
    if (active && navScroller && navScroller.scrollWidth > navScroller.clientWidth + 1) {
      var r = active.getBoundingClientRect();
      var s = navScroller.getBoundingClientRect();
      navScroller.scrollLeft += (r.left - s.left) - (s.width - r.width) / 2;
    }
  }

  function update() {
    raf = 0;
    var y = window.pageYOffset;
    var max = maxScroll();
    var line = navH() + window.innerHeight * 0.3;
    var part = 0;
    chapters.forEach(function (c) {
      var r = c.getBoundingClientRect();
      if (r.top <= line && r.bottom > line) part = parseInt(c.getAttribute('data-part'), 10) || 0;
    });
    var bi = 0;
    for (var i = 0; i < n; i++) { if (beats[i].getBoundingClientRect().top <= line) bi = i; else break; }

    if (bar) bar.style.setProperty('--pr', (max > 0 ? Math.min(1, y / max) : 0).toFixed(4));
    if (nav) nav.classList.toggle('is-solid', y > 8);
    if (part !== curPart) setPart(part);
    if (bi !== curBeat) {
      curBeat = bi;
      if (notesOpen) renderNotes();
      updateTimer();
    }
    if (!t0 && curBeat > 0) startTimer();
  }
  function onScroll() { if (!raf) raf = window.requestAnimationFrame(update); }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  /* ---------- Bàn phím ---------- */
  doc.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
    var t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(t.tagName))) return;
    var k = e.key;
    var handled = true;
    if (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && !e.shiftKey)) step(1);
    else if (k === 'ArrowLeft' || k === 'PageUp' || (k === ' ' && e.shiftKey)) step(-1);
    else if (/^[1-6]$/.test(k)) goChapter(parseInt(k, 10));
    else if (k === 'n' || k === 'N') { if (notesOpen) closeNotes(); else openNotes(); }
    else if (k === 't') toggleTimer();
    else if (k === 'T') resetTimer();
    else if (k === 'f' || k === 'F') toggleFullscreen();
    else if (k === 'Escape' && notesOpen) closeNotes();
    else handled = false;
    if (handled) e.preventDefault();
  });

  window.addEventListener('beforeprint', revealAll);

  /* ---------- Khởi động ---------- */
  update();
  updateTimer();
}());
