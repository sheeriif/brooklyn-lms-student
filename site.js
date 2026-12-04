/* Brooklyn Business School — Student LMS (preview build, sample data only) */
(function () {
  'use strict';

  /* ---------- shared nav highlight ---------- */
  function markActive() {
    var here = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      var targets = (a.getAttribute('data-nav') || '').split(',');
      if (targets.indexOf(here) !== -1) { a.classList.add('active'); a.setAttribute('aria-current','page'); }
    });
  }

  /* ---------- sign-in (preview) ---------- */
  function initLogin() {
    var form = document.getElementById('signin');
    if (!form) return;
    var note = document.getElementById('previewNote');
    var say = function (msg) {
      if (!note) return;
      note.textContent = msg;
      note.classList.add('show');
    };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var num = (document.getElementById('studentNumber') || {}).value || '';
      var pw = (document.getElementById('password') || {}).value || '';
      say('Preview build: no real sign-in. Opening the sample student dashboard...');
      setTimeout(function () { location.href = 'courses.html'; }, 500);
    });
    var g = document.getElementById('googleBtn');
    if (g) g.addEventListener('click', function () {
      say('Preview build: no real Google sign-in. Opening the sample student dashboard...');
      setTimeout(function () { location.href = 'courses.html'; }, 500);
    });
  }

  /* ---------- lecture tabs ---------- */
  function initTabs() {
    var tabs = document.querySelectorAll('[data-tab]');
    if (!tabs.length) return;
    tabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        tabs.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        document.querySelectorAll('[data-panel]').forEach(function (p) {
          p.hidden = p.getAttribute('data-panel') !== btn.getAttribute('data-tab');
        });
      });
    });
  }

  /* ---------- study assistant demo ---------- */
  function initAssistant() {
    var form = document.getElementById('askForm');
    if (!form) return;
    var thread = document.getElementById('thread');
    var input = document.getElementById('askInput');
    var replies = [
      'From Lecture 2, around 14:20: the five forces are used as a structure for industry attractiveness, not as a checklist of competitors.',
      'The lecture notes summarise this in the Week 2 handout, page 3: substitute pressure rises when switching costs are low.',
      'In this preview the assistant answers with sample text. The real build answers only from the lecture transcript and slides.'
    ];
    var i = 0;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = (input.value || '').trim();
      if (!q) return;
      var mine = document.createElement('div');
      mine.className = 'bubble me';
      mine.textContent = q;
      thread.appendChild(mine);
      input.value = '';
      setTimeout(function () {
        var r = document.createElement('div');
        r.className = 'bubble';
        r.textContent = replies[i % replies.length];
        i += 1;
        thread.appendChild(r);
        thread.scrollTop = thread.scrollHeight;
      }, 420);
    });
  }


  /* ---------- preview-only buttons ---------- */
  function toast(msg) {
    var t = document.getElementById('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }
  function initPreviewButtons() {
    document.querySelectorAll('.btn[type="button"]').forEach(function (b) {
      if (/Download/.test(b.textContent)) b.addEventListener('click', function () { toast('Preview only: no real file. In the live system this downloads the PDF.'); });
    });
    var play = document.querySelector('.play-btn');
    if (play) {
      var bar = document.getElementById('seekBar'), cur = document.getElementById('curT');
      var mini = document.getElementById('miniPlay'), pct = 34, timer = null, speed = 1;
      var pi = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5l11 7-11 7z"/></svg>';
      var pa = '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/></svg>';
      var stage = document.querySelector('.player .stage');
      function paint() {
        if (bar) bar.style.width = pct + '%';
        var s = Math.round(24 * 60 * pct / 100);
        if (cur) cur.textContent = ('0' + Math.floor(s / 60)).slice(-2) + ':' + ('0' + (s % 60)).slice(-2);
      }
      function toggle() {
        if (timer) { clearInterval(timer); timer = null; play.innerHTML = pi; if (mini) mini.innerHTML = pi; if (stage) stage.style.opacity = 1; return; }
        play.innerHTML = pa; if (mini) mini.innerHTML = pa; if (stage) stage.style.opacity = .35;
        timer = setInterval(function () { pct = pct >= 100 ? 0 : pct + 0.4 * speed; paint(); }, 250);
      }
      play.addEventListener('click', toggle);
      if (mini) mini.addEventListener('click', toggle);
      var seek = document.querySelector('.controls .seek');
      if (seek) seek.addEventListener('click', function (e) { var r = seek.getBoundingClientRect(); pct = Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100)); paint(); });
      var sp = document.getElementById('speedBtn');
      if (sp) sp.addEventListener('click', function () { var o = [1, 1.25, 1.5, 2]; speed = o[(o.indexOf(speed) + 1) % o.length]; sp.textContent = speed + 'x'; });
      var cc = document.getElementById('ccBtn');
      if (cc) cc.addEventListener('click', function () { cc.classList.toggle('on'); var c = document.querySelector('.player .caption'); if (c) c.style.display = cc.classList.contains('on') ? 'none' : ''; });
      var fs = document.getElementById('fsBtn');
      if (fs) fs.addEventListener('click', function () { var p = document.querySelector('.player'); if (p.requestFullscreen) p.requestFullscreen(); });
      paint();
    }
  }
  function initTeachers() {
    var tb = document.querySelectorAll('[data-teacher]');
    tb.forEach(function (b) {
      b.addEventListener('click', function () {
        tb.forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        document.querySelectorAll('[data-tpanel]').forEach(function (p) { p.hidden = p.getAttribute('data-tpanel') !== b.getAttribute('data-teacher'); });
      });
    });
  }

  /* ---------- quiz engine ---------- */
  function initQuiz() {
    var root = document.getElementById('quiz');
    if (!root) return;
    var data;
    try { data = JSON.parse(document.getElementById('quizData').textContent); } catch (e) { return; }

    var idx = 0, score = 0, answered = false;
    var qnum = document.getElementById('qnum');
    var dots = document.getElementById('dots');
    var qtext = document.getElementById('qtext');
    var opts = document.getElementById('opts');
    var fb = document.getElementById('feedback');
    var next = document.getElementById('nextBtn');
    var body = document.getElementById('quizBody');
    var result = document.getElementById('quizResult');

    function renderDots() {
      dots.innerHTML = '';
      data.questions.forEach(function (_, i) {
        var d = document.createElement('span');
        d.className = 'dot' + (i < idx ? ' done' : i === idx ? ' now' : '');
        dots.appendChild(d);
      });
    }

    function render() {
      answered = false;
      var q = data.questions[idx];
      qnum.textContent = 'Question ' + (idx + 1) + ' of ' + data.questions.length;
      qtext.textContent = q.q;
      fb.className = 'feedback';
      fb.hidden = true;
      fb.innerHTML = '';
      next.hidden = true;
      opts.innerHTML = '';
      q.options.forEach(function (text, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'opt';
        b.innerHTML = '<span class="key">' + 'ABCD'[i] + '</span><span>' + text + '</span>';
        b.addEventListener('click', function () { choose(i, b); });
        opts.appendChild(b);
      });
      renderDots();
    }

    function choose(i, btn) {
      if (answered) return;
      answered = true;
      var q = data.questions[idx];
      var right = i === q.answer;
      if (right) score += 1;
      Array.prototype.forEach.call(opts.children, function (el, n) {
        el.disabled = true;
        if (n === q.answer) el.classList.add('correct');
        else if (n === i) el.classList.add('wrong');
      });
      fb.hidden = false;
      fb.className = 'feedback ' + (right ? 'ok' : 'no');
      fb.innerHTML = '<b>' + (right ? 'Correct' : 'Not quite') + '</b>' + q.explain;
      next.hidden = false;
      next.textContent = idx === data.questions.length - 1 ? 'See score' : 'Next question';
    }

    next.addEventListener('click', function () {
      if (idx === data.questions.length - 1) {
        body.hidden = true;
        result.hidden = false;
        var pct = Math.round((score / data.questions.length) * 100);
        document.getElementById('scoreBig').textContent = score + '/' + data.questions.length;
        document.getElementById('scoreSub').textContent = pct + '% · ' + (pct >= 80 ? 'Strong pass' : pct >= 60 ? 'Pass' : 'Review the lecture and retry');
      } else {
        idx += 1;
        render();
      }
    });

    var regen = document.getElementById('regenBtn');
    if (regen) regen.addEventListener('click', function () {
      idx = 0; score = 0;
      body.hidden = false; result.hidden = true;
      render();
    });

    render();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initPreviewButtons();
    initTeachers();
    markActive();
    initLogin();
    initTabs();
    initAssistant();
    initQuiz();
  });
})();
