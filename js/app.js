/* Step-by-step security checklist engine.
   Plain JavaScript, no libraries. All wording lives in content/content.js (window.SITE).
   Saves only: chosen name, button answers, and task progress, in this browser on this device. */
(function () {
  'use strict';
  var S = window.SITE;
  var main = document.getElementById('main');
  var KEY = S.storageKey;

  /* ---------- saved data ---------- */
  var store = load();
  function blank() { return { current: null, people: {} }; }
  function load() {
    try { var d = JSON.parse(localStorage.getItem(KEY)); return d && d.people ? d : blank(); }
    catch (e) { return blank(); }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* storage blocked: app still works this visit */ } }
  function me() {
    if (!store.current) return null;
    if (!store.people[store.current]) store.people[store.current] = { answers: {}, tasks: {} };
    return store.people[store.current];
  }
  function status(id) { var p = me(); return p && p.tasks[id] ? p.tasks[id].s : null; }
  function setStatus(id, s) {
    var p = me(); if (!p) return;
    if (s) p.tasks[id] = { s: s, d: new Date().toISOString().slice(0, 10) }; else delete p.tasks[id];
    save();
  }

  /* ---------- helpers ---------- */
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  // Light formatting for content text: **bold**, [tel:13 2221] tap-to-call, [link text](https://...) official links, blank line = new paragraph.
  function fmt(t) {
    if (Array.isArray(t)) return t.map(fmt).join('');
    var h = esc(t);
    h = h.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    h = h.replace(/\[tel:([+0-9 ]+)\]/g, function (m, n) { return telLink(n); });
    h = h.replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, function (m, txt, url) { return '<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + txt + '<span class="sr"> (opens official website)</span></a>'; });
    h = h.replace(/\[([^\]]+)\]\(((?:#\/|emergency\.html)[^)\s]*)\)/g, '<a href="$2">$1</a>');
    return h.split(/\n\n+/).map(function (p) {
      var lines = p.split('\n');
      if (lines.every(function (l) { return /^- /.test(l); })) return '<ul>' + lines.map(function (l) { return '<li>' + l.slice(2) + '</li>'; }).join('') + '</ul>';
      return '<p>' + p.replace(/\n/g, '<br>') + '</p>';
    }).join('');
  }
  function telLink(n) { var digits = n.replace(/[^+0-9]/g, ''); return '<a class="tel" href="tel:' + digits + '">' + esc(n.trim()) + '</a>'; }
  function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }
  function answers() { var p = me(); return p ? p.answers : {}; }
  function q(id) { for (var i = 0; i < S.questions.length; i++) if (S.questions[i].id === id) return S.questions[i]; }
  function cat(id) { for (var i = 0; i < S.categories.length; i++) if (S.categories[i].id === id) return S.categories[i]; }
  function task(id) { for (var i = 0; i < S.tasks.length; i++) if (S.tasks[i].id === id) return S.tasks[i]; }
  // A task or snippet shows if every condition matches the person's answers. {email:['gmail','icloud']}
  function matches(cond) {
    if (!cond) return true;
    var a = answers();
    return Object.keys(cond).every(function (k) {
      var v = a[k]; var want = cond[k];
      if (v == null) return false;
      var have = Array.isArray(v) ? v : [v];
      return have.some(function (x) { return want.indexOf(x) !== -1; });
    });
  }
  function tasksIn(catId) { return S.tasks.filter(function (t) { return t.cat === catId && matches(t.show); }); }
  function counted(catId) { return tasksIn(catId).filter(function (t) { return !t.optional; }); }
  function catProgress(catId) {
    var list = counted(catId); var done = list.filter(function (t) { var s = status(t.id); return s === 'done' || (t.ifApplies && s === 'skipped'); }).length;
    return { done: done, total: list.length };
  }
  function nextTask() {
    var all = [];
    S.categories.forEach(function (c) { all = all.concat(tasksIn(c.id)); });
    var fresh = all.filter(function (t) { return !status(t.id); });
    if (fresh.length) return fresh[0];
    var later = all.filter(function (t) { return status(t.id) === 'later'; });
    return later[0] || null;
  }
  function setupComplete() {
    var a = answers();
    return S.questions.every(function (qq) { return !matches(qq.show) || (a[qq.id] != null && (!Array.isArray(a[qq.id]) || a[qq.id].length)); });
  }
  function standalone() { return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true; }
  function pick(v) { // content may vary by answer: {gmail:'..', icloud:'..', default:'..'} or plain
    if (v == null || typeof v !== 'object' || Array.isArray(v)) return v;
    if (v.byAnswer) {
      var a = answers()[v.byAnswer]; var keys = Array.isArray(a) ? a : [a];
      var out = keys.filter(function (k) { return k != null && v[k] != null; }).map(function (k) { return v[k]; })
        .filter(function (x, i, arr) { return arr.indexOf(x) === i; });
      return out.length ? out.join('\n\n') : v['default'];
    }
    return v;
  }

  /* ---------- page frame ---------- */
  function page(html, opts) {
    opts = opts || {};
    document.title = (opts.title ? opts.title + ' – ' : '') + S.appName;
    main.innerHTML = html;
    var h = main.querySelector('h1');
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    window.scrollTo(0, 0);
    var helpBtn = document.getElementById('helpBtn');
    if (helpBtn) helpBtn.hidden = !!opts.hideHelp;
    var homeBtn = document.getElementById('homeBtn');
    if (homeBtn) homeBtn.hidden = !store.current || !setupComplete() || !!opts.hideHome;
  }
  function btn(label, hash, cls, extra) { return '<a class="btn ' + (cls || '') + '" href="' + hash + '"' + (extra || '') + '>' + label + '</a>'; }
  function actionBtn(label, act, cls, data) { return '<button type="button" class="btn ' + (cls || '') + '" data-act="' + act + '"' + (data ? ' data-v="' + esc(data) + '"' : '') + '>' + label + '</button>'; }
  function sourceBlock(t) {
    if (!t.sources || !t.sources.length) return '';
    return '<details class="sources"><summary>Where this information comes from</summary><ul>' + t.sources.map(function (s) {
      return '<li><a href="' + s.url + '" target="_blank" rel="noopener noreferrer">' + esc(s.label) + '</a></li>';
    }).join('') + '</ul><p class="small">Checked ' + esc(t.checked || S.checked) + '. Screens can change after updates.</p></details>';
  }
  function paidLink(t) { return t.paid ? '<p class="small paidlink"><a href="#/freepaid">' + esc(S.text.paidLink) + '</a></p>' : ''; }

  /* ---------- screens ---------- */
  var screens = {};

  screens.welcome = function () {
    page('<h1>' + esc(S.text.welcomeTitle) + '</h1>' + fmt(S.text.welcomeBody) +
      '<div class="stack">' + btn(standalone() ? S.text.startBtn : S.text.installFirstBtn, standalone() ? '#/who' : '#/install', 'primary') + '</div>', { hideHome: true });
  };

  screens.install = function () {
    page('<h1>' + esc(S.text.installTitle) + '</h1>' + fmt(S.text.installWhy) +
      '<ol class="steps-list">' + S.text.installSteps.map(function (s) { return '<li>' + fmt(s) + '</li>'; }).join('') + '</ol>' +
      fmt(S.text.installAfter) +
      '<details class="different"><summary>My screen looks different</summary>' + fmt(S.text.installDifferent) + '</details>' +
      '<div class="stack">' + btn(S.text.installSkipBtn, '#/who', 'secondary') + '</div>', { title: S.text.installTitle, hideHome: true });
  };

  screens.who = function () {
    var html = '<h1>' + esc(S.text.whoTitle) + '</h1>' + fmt(S.text.whoBody) + '<div class="stack">';
    S.people.forEach(function (name) {
      var p = store.people[name]; var extra = '';
      if (p && p.tasks) { var n = Object.keys(p.tasks).filter(function (k) { return p.tasks[k].s === 'done'; }).length; if (n) extra = '<span class="sub">' + n + ' done so far</span>'; }
      html += actionBtn(esc(S.text.iAm.replace('{name}', name)) + extra, 'person', 'primary big', name);
    });
    html += '</div>' + fmt(S.text.whoNote);
    page(html, { title: S.text.whoTitle, hideHome: true });
  };

  screens.setup = function (args) {
    var i = parseInt(args[0] || '0', 10);
    var list = S.questions.filter(function (qq) { return matches(qq.show); });
    if (i >= list.length) { go('#/home'); return; }
    var qq = list[i]; var a = answers(); var cur = a[qq.id];
    var html = '<p class="eyebrow">Question ' + (i + 1) + ' of ' + list.length + '</p><h1>' + esc(qq.q) + '</h1>' + (qq.help ? fmt(qq.help) : '');
    html += '<div class="stack" role="group" aria-label="' + esc(qq.q) + '">';
    qq.options.forEach(function (o) {
      var on = qq.multi ? (Array.isArray(cur) && cur.indexOf(o.v) !== -1) : cur === o.v;
      html += '<button type="button" class="btn choice' + (on ? ' on' : '') + '" data-act="' + (qq.multi ? 'toggle' : 'answer') + '" data-q="' + qq.id + '" data-v="' + o.v + '" data-i="' + i + '"' +
        (qq.multi ? ' aria-pressed="' + on + '"' : '') + '>' + esc(o.label) + (o.hint ? '<span class="sub">' + esc(o.hint) + '</span>' : '') + '</button>';
    });
    html += '</div>';
    if (qq.multi) html += '<div class="stack">' + actionBtn('Next', 'next-q', 'primary', String(i)) + '</div>';
    if (i > 0) html += '<p><a href="#/setup/' + (i - 1) + '" class="back">‹ Back</a></p>';
    page(html, { title: qq.q, hideHome: !setupComplete() });
  };

  screens.home = function () {
    var p = me(); if (!p) { go('#/who'); return; }
    if (!setupComplete()) { go('#/setup/0'); return; }
    var nt = nextTask();
    var html = '<h1>' + esc(S.text.homeTitle.replace('{name}', store.current)) + '</h1>';
    var started = Object.keys(p.tasks).length > 0;
    html += fmt(started ? S.text.homeBodyReturning : S.text.homeBodyNew);
    if (nt) html += '<div class="stack">' + btn((started ? 'Continue: ' : 'Start: ') + esc(nt.title), '#/task/' + nt.id + '/0', 'primary big') + '</div>';
    else html += '<div class="card good">' + fmt(S.text.allDone) + '</div>';
    html += '<h2>' + esc(S.text.homeListTitle) + '</h2><ul class="cards">';
    S.categories.forEach(function (c, idx) {
      var pr = catProgress(c.id); if (!tasksIn(c.id).length) return;
      var full = pr.total && pr.done === pr.total;
      html += '<li><a class="catcard' + (full ? ' complete' : '') + '" href="#/cat/' + c.id + '"><span class="num" aria-hidden="true">' + (full ? '✓' : idx + 1) + '</span><span class="ct"><span class="t">' + esc(c.title) + '</span><span class="m">About ' + c.minutes + ' minutes · ' +
        (pr.total ? pr.done + ' of ' + pr.total + ' done' : 'Optional') + '</span></span></a></li>';
    });
    html += '</ul><div class="minor">' +
      '<a href="#/freepaid">' + esc(S.text.freePaidLink) + '</a>' +
      '<a href="emergency.html">' + esc(S.text.sheetLink) + '</a>' +
      '<a href="#/restore">' + esc(S.text.restoreLink) + '</a>' +
      '<a href="#/settings">' + esc(S.text.settingsLink) + '</a></div>';
    page(html, { title: 'Home', hideHome: true });
  };

  screens.cat = function (args) {
    var c = cat(args[0]); if (!c) { go('#/home'); return; }
    var list = tasksIn(c.id);
    var html = '<p class="eyebrow">About ' + c.minutes + ' minutes</p><h1>' + esc(c.title) + '</h1>' + fmt(c.intro) + '<ul class="tasklist">';
    list.forEach(function (t) {
      var s = status(t.id);
      html += '<li><a href="#/task/' + t.id + '/0"><span class="st st-' + (s || 'todo') + '">' + esc(S.text.status[s || 'todo']) + '</span> ' + esc(t.title) + (t.optional ? ' <span class="badge">' + esc(S.text.optionalBadge) + '</span>' : '') + '</a></li>';
    });
    html += '</ul>';
    var first = list.filter(function (t) { return status(t.id) !== 'done'; })[0];
    html += '<div class="stack">' + (first ? btn(status(first.id) ? 'Carry on' : 'Start', '#/task/' + first.id + '/0', 'primary') : btn('See summary', '#/summary/' + c.id, 'primary')) + btn('Back to home', '#/home', 'secondary') + '</div>';
    page(html, { title: c.title });
  };

  function taskFooter(t) {
    return '<div class="taskbar">' + btn("I'm stuck", '#/stuck/' + t.id, 'secondary') + actionBtn('Do this later', 'later', 'secondary', t.id) + '</div>';
  }

  screens.task = function (args) {
    var t = task(args[0]); if (!t) { go('#/home'); return; }
    if (!me()) { go('#/who'); return; }
    var step = args[1] || '0';
    var steps = (pick(t.steps) || []).filter(function (s) { return matches(s.show); });
    var c = cat(t.cat);
    var head = '<p class="eyebrow">' + esc(c.title) + '</p>';
    if (step === '0') {
      var html = head + '<h1>' + esc(t.title) + '</h1>' +
        '<p class="meta">' + esc(pick(t.device) || '') + (pick(t.device) ? ' · ' : '') + 'About ' + t.minutes + ' minutes</p>' +
        '<div class="why">' + fmt(pick(t.why)) + '</div>';
      if (t.optional) html += '<div class="card note"><p><strong>' + esc(S.text.optionalBadge) + '.</strong></p>' + fmt(t.optional) + '</div>';
      if (t.ifApplies) html += '<div class="card note">' + fmt(t.ifApplies) + '</div>';
      if (t.before) html += fmt(pick(t.before));
      html += paidLink(t);
      var startHash = t.ready ? '#/ready/' + t.id : (steps.length ? '#/task/' + t.id + '/1' : '#/task/' + t.id + '/check');
      html += '<div class="stack">' + btn(status(t.id) === 'done' ? 'Go through it again' : 'Start', startHash, 'primary') +
        (t.optional ? actionBtn('Skip for now', 'skip', 'secondary', t.id) : '') + (t.ifApplies ? actionBtn(esc(S.text.notForMe || 'This doesn’t apply to me'), 'skip', 'secondary', t.id) : '') + '</div>' + taskFooter(t) + sourceBlock(t);
      page(html, { title: t.title });
      return;
    }
    if (step === 'check') {
      var html2 = head + '<h1>' + esc(S.text.checkTitle) + '</h1>' + fmt(pick(t.check)) +
        '<div class="stack">' + actionBtn(esc(S.text.doneBtn), 'done', 'primary', t.id) + btn("No, I'm stuck", '#/stuck/' + t.id, 'secondary') + '</div>' +
        (steps.length ? '<p><a class="back" href="#/task/' + t.id + '/' + steps.length + '">‹ Back</a></p>' : '') + sourceBlock(t);
      page(html2, { title: S.text.checkTitle });
      return;
    }
    var n = parseInt(step, 10); var s = steps[n - 1];
    if (!s) { go('#/task/' + t.id + '/check'); return; }
    var html3 = head + '<p class="eyebrow">' + esc(t.title) + ' · Step ' + n + ' of ' + steps.length + '</p>' +
      '<h1 class="step">' + fmt(pick(s.do)).replace(/^<p>|<\/p>$/g, '') + '</h1>';
    if (s.more) html3 += fmt(pick(s.more));
    if (s.see) html3 += '<div class="card see"><p class="label">What you should see next</p>' + fmt(pick(s.see)) + '</div>';
    html3 += '<details class="different"><summary>My screen looks different</summary>' + fmt(pick(s.different) || S.text.genericDifferent) + '</details>';
    html3 += '<div class="stack">' + btn(n < steps.length ? 'Next' : 'Next: check it worked', '#/task/' + t.id + '/' + (n < steps.length ? n + 1 : 'check'), 'primary') + '</div>' +
      '<p><a class="back" href="#/task/' + t.id + '/' + (n - 1) + '">‹ Back</a></p>' + taskFooter(t);
    page(html3, { title: t.title + ' step ' + n });
  };

  screens.ready = function (args) {
    var t = task(args[0]); if (!t) { go('#/home'); return; }
    var items = S.text.readyItems;
    var html = '<p class="eyebrow">' + esc(t.title) + '</p><h1>' + esc(S.text.readyTitle) + '</h1>' + fmt(S.text.readyBody) + '<div class="stack" role="group" aria-label="Ready checklist">';
    items.forEach(function (it, i) {
      html += '<button type="button" class="btn choice" data-act="ready" aria-pressed="false" data-i="' + i + '">' + esc(it) + '</button>';
    });
    html += '</div><p class="small" id="readyNote" aria-live="polite">' + esc(S.text.readyNote) + '</p><div class="stack">' +
      '<a class="btn primary disabled" id="readyGo" aria-disabled="true" href="#/task/' + t.id + '/1">' + esc(S.text.readyGo) + '</a>' +
      actionBtn(esc(S.text.readyNotYet), 'later', 'secondary', t.id) + '</div>' +
      '<p><a class="back" href="#/task/' + t.id + '/0">‹ Back</a></p>';
    page(html, { title: S.text.readyTitle });
  };

  screens.stuck = function (args) {
    var t = task(args[0]); if (!t) { go('#/home'); return; }
    var st = pick(t.stuck) || {};
    var html = '<p class="eyebrow">' + esc(t.title) + '</p><h1>' + esc(S.text.stuckTitle) + '</h1>' +
      '<div class="card"><p class="label">' + esc(S.text.stuckTry) + '</p>' + fmt(st.fix || S.text.genericFix) + '</div>' +
      '<div class="stack">' + actionBtn(esc(S.text.stuckRetry), 'back', 'primary') + '</div>' +
      '<h2>' + esc(S.text.stopTitle) + '</h2>' + fmt(st.stop || S.text.genericStop) + fmt(S.text.stopReassure);
    if (S.text.callHelper) html += '<div class="card call">' + fmt(S.text.callHelper) + '</div>';
    html += '<div class="stack">' + actionBtn(esc(S.text.stopBtn), 'later', 'secondary', t.id) + '</div>';
    page(html, { title: S.text.stuckTitle });
  };

  screens.summary = function (args) {
    var c = cat(args[0]); if (!c) { go('#/home'); return; }
    var idx = S.categories.indexOf(c); var nextC = null;
    for (var i = idx + 1; i < S.categories.length; i++) if (tasksIn(S.categories[i].id).length) { nextC = S.categories[i]; break; }
    var pr = catProgress(c.id);
    var html = '<p class="eyebrow">' + esc(c.title) + '</p><h1>' + esc(pr.done === pr.total ? S.text.summaryDone : S.text.summaryPart) + '</h1>' + fmt(c.summary) +
      '<div class="card good">' + fmt(S.text.goodPlaceToStop) + '</div><div class="stack">' + btn('Back to home', '#/home', 'primary') +
      (nextC ? btn('Next: ' + esc(nextC.title), '#/cat/' + nextC.id, 'secondary') : '') + '</div>';
    page(html, { title: c.title + ' summary' });
  };

  screens.help = function () {
    var E = S.emergency;
    var html = '<h1>' + esc(E.title) + '</h1>' + fmt(E.intro);
    E.sections.forEach(function (sec) {
      html += '<h2>' + esc(sec.title) + '</h2><ol class="steps-list">' + sec.steps.filter(function (s) { return matches(s.show); }).map(function (s) { return '<li>' + fmt(s.text) + '</li>'; }).join('') + '</ol>';
    });
    html += '<h2>' + esc(E.numbersTitle) + '</h2><ul class="numbers">';
    E.numbers.filter(function (n) { return !store.current || matches(n.show) || !n.show; }).forEach(function (n) {
      html += '<li><span class="who">' + esc(n.who) + '</span>' + (n.tel ? telLink(n.tel) : '') + '<span class="sub">' + esc(n.note) + '</span></li>';
    });
    html += '</ul>' + fmt(E.after) + '<div class="stack">' + btn(esc(S.text.sheetLink), 'emergency.html', 'secondary') + (store.current && setupComplete() ? btn('Back to home', '#/home', 'secondary') : '') + '</div>' +
      '<p class="small">Numbers checked ' + esc(S.checked) + ' on each organisation\'s official website.</p>';
    page(html, { title: E.title, hideHelp: true });
  };

  screens.freepaid = function () {
    var F = S.freePaid;
    var html = '<h1>' + esc(F.title) + '</h1>' + fmt(F.intro);
    F.items.forEach(function (it) {
      html += '<section class="card fp"><h2>' + esc(it.type) + '</h2><p class="verdict v-' + it.verdictKey + '">' + esc(it.verdict) + '</p><dl>' +
        '<dt>Free choice</dt><dd>' + fmt(it.free) + '</dd><dt>Paid choice</dt><dd>' + fmt(it.paid) + '</dd><dt>What paying adds</dt><dd>' + fmt(it.adds) +
        '</dd><dt>Price</dt><dd>' + fmt(it.price) + '</dd><dt>Who it suits</dt><dd>' + fmt(it.suits) + '</dd></dl></section>';
    });
    html += '<h2>' + esc(F.trialsTitle) + '</h2>' + fmt(F.trials) + '<div class="stack">' + actionBtn('Back', 'back', 'secondary') + '</div>';
    page(html, { title: F.title });
  };

  screens.restore = function () {
    if (!me()) { go('#/who'); return; }
    var html = '<h1>' + esc(S.text.restoreTitle) + '</h1>' + fmt(S.text.restoreBody);
    S.categories.forEach(function (c) {
      var list = tasksIn(c.id); if (!list.length) return;
      html += '<h2>' + esc(c.title) + '</h2><div class="stack">';
      list.forEach(function (t) {
        var on = status(t.id) === 'done';
        html += '<button type="button" class="btn choice' + (on ? ' on' : '') + '" data-act="restore" data-v="' + t.id + '" aria-pressed="' + on + '">' + esc(t.title) + '</button>';
      });
      html += '</div>';
    });
    html += '<div class="stack">' + btn('Back to home', '#/home', 'primary') + '</div>';
    page(html, { title: S.text.restoreTitle });
  };

  screens.settings = function () {
    var html = '<h1>' + esc(S.text.settingsTitle) + '</h1>' + (store.current ? '<p>' + esc(S.text.settingsYouAre.replace('{name}', store.current)) + '</p>' : '') +
      '<div class="stack">' + btn(esc(S.text.switchPerson), '#/who', 'secondary') + btn(esc(S.text.changeAnswers), '#/setup/0', 'secondary') +
      btn(esc(S.text.installAgain), '#/install', 'secondary') + actionBtn(esc(S.text.clearMine), 'clear', 'secondary danger') + '</div>' + fmt(S.text.privacy) +
      '<div class="stack">' + btn('Back to home', '#/home', 'primary') + '</div>';
    page(html, { title: S.text.settingsTitle });
  };

  /* ---------- actions ---------- */
  main.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b) return;
    var act = b.getAttribute('data-act'); var v = b.getAttribute('data-v');
    if (act === 'back') { if (history.length > 1) history.back(); else go('#/home'); }
    else if (act === 'person') { store.current = v; me(); save(); go(setupComplete() ? '#/home' : '#/setup/0'); }
    else if (act === 'answer') { answers()[b.getAttribute('data-q')] = v; save(); go('#/setup/' + (parseInt(b.getAttribute('data-i'), 10) + 1)); }
    else if (act === 'toggle') {
      var a = answers(); var k = b.getAttribute('data-q'); var arr = Array.isArray(a[k]) ? a[k] : [];
      var excl = (q(k).exclusive || []);
      if (arr.indexOf(v) !== -1) arr = arr.filter(function (x) { return x !== v; });
      else if (excl.indexOf(v) !== -1) arr = [v];
      else { arr = arr.filter(function (x) { return excl.indexOf(x) === -1; }); arr.push(v); }
      a[k] = arr; save(); render();
      var again = main.querySelector('[data-v="' + v + '"]'); if (again) again.focus();
    }
    else if (act === 'next-q') {
      var i = parseInt(v, 10); var list = S.questions.filter(function (qq) { return matches(qq.show); });
      var cur = answers()[list[i].id];
      if (!Array.isArray(cur) || !cur.length) { alertMsg(S.text.pickOne); return; }
      go('#/setup/' + (i + 1));
    }
    else if (act === 'done') { setStatus(v, 'done'); afterTask(v); }
    else if (act === 'later') { setStatus(v, 'later'); afterTask(v, true); }
    else if (act === 'skip') { setStatus(v, 'skipped'); afterTask(v, true); }
    else if (act === 'restore') { setStatus(v, status(v) === 'done' ? null : 'done'); render(); var r = main.querySelector('[data-v="' + v + '"]'); if (r) r.focus(); }
    else if (act === 'ready') {
      var on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', String(on)); b.classList.toggle('on', on);
      var all = main.querySelectorAll('[data-act="ready"]'); var ok = Array.prototype.every.call(all, function (x) { return x.getAttribute('aria-pressed') === 'true'; });
      var goBtn = document.getElementById('readyGo'); goBtn.classList.toggle('disabled', !ok); goBtn.setAttribute('aria-disabled', String(!ok));
      document.getElementById('readyNote').textContent = ok ? S.text.readyAllSet : S.text.readyNote;
    }
    else if (act === 'clear') {
      if (window.confirm(S.text.clearConfirm.replace('{name}', store.current || ''))) { delete store.people[store.current]; store.current = null; save(); go('#/who'); }
    }
  });
  main.addEventListener('click', function (e) { var a = e.target.closest('a.disabled'); if (a) { e.preventDefault(); alertMsg(S.text.readyNote); } }, true);

  function alertMsg(t) { var n = document.getElementById('live'); n.textContent = ''; setTimeout(function () { n.textContent = t; }, 50); var box = document.getElementById('toast'); box.textContent = t; box.hidden = false; setTimeout(function () { box.hidden = true; }, 4000); }
  function afterTask(id, skipped) {
    var t = task(id); var list = tasksIn(t.cat); var pos = list.indexOf(t);
    var rest = list.slice(pos + 1).filter(function (x) { return status(x.id) !== 'done'; });
    if (!skipped || rest.length === 0) {
      if (rest.length) go('#/task/' + rest[0].id + '/0'); else go('#/summary/' + t.cat);
    } else go('#/task/' + rest[0].id + '/0');
  }

  /* ---------- router ---------- */
  function render() {
    var parts = location.hash.replace(/^#\/?/, '').split('/');
    var name = parts[0];
    if (!name) {
      if (store.current && setupComplete()) name = 'home';
      else name = 'welcome';
    }
    var fn = screens[name] || screens.home;
    if (['task', 'ready', 'stuck', 'restore', 'home', 'cat', 'summary'].indexOf(name) !== -1 && !store.current) fn = screens.welcome;
    fn(parts.slice(1));
  }
  window.addEventListener('hashchange', render);
  document.getElementById('homeBtn').addEventListener('click', function () { go('#/home'); });
  document.getElementById('helpBtn').addEventListener('click', function () { go('#/help'); });
  render();

  /* ---------- offline support ---------- */
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js', { scope: './' }).catch(function () { }); });
  }
})();
