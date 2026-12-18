/* Exam arcade engine: hub, progress, and the game modes.
 * Reads window.CONTENT (a content pack, see games/<exam>/content/pack.js).
 * window.Shell (shell.js) is needed only by packs that include Terminal Lab missions. */
(function () {
  'use strict';
  var C = window.CONTENT, TOPICS = C.topics, view = document.getElementById('view');
  ['typed', 'tf', 'pairs', 'tree', 'missions', 'scenarios', 'sorters', 'builds'].forEach(function (k) { C[k] = C[k] || []; });
  C.meta.games = C.meta.games || ['lab', 'quest', 'blitz', 'match', 'tree'];
  var KEY = C.meta.storageKey;
  var BANK = { mc: [], tf: [] }, bankError = false;
  var cleanup = function () {};

  /* ---------- state ---------- */
  function blank() { return { xp: 0, hist: {}, missions: {}, best: {} }; }
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && typeof s === 'object') return Object.assign(blank(), s); } catch (e) {}
    return blank();
  }
  var S = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function addXP(n) { S.xp += n; save(); renderTop(); }
  function record(topic, ok) {
    if (!topic) return;
    var a = (S.hist[topic] || []).concat(ok ? 1 : 0); S.hist[topic] = a.slice(-30); save();
  }
  function readiness(t) {
    var a = S.hist[t] || [];
    if (a.length < 5) return null;
    return Math.round(100 * a.reduce(function (s, v) { return s + v; }, 0) / a.length);
  }
  function setBest(k, v) { var isNew = v > (S.best[k] || 0); if (isNew) { S.best[k] = v; save(); } return isNew; }

  var RANKS = [[0, 'Fresh install'], [150, 'Shell scout'], [400, 'Terminal tinkerer'], [800, 'Junior sysadmin'], [1500, 'Root candidate'], [2600, 'Kernel whisperer']];
  function rankInfo() {
    var i = 0; RANKS.forEach(function (r, k) { if (S.xp >= r[0]) i = k; });
    var next = RANKS[i + 1];
    return { name: RANKS[i][1], from: RANKS[i][0], to: next ? next[0] : null, nextName: next ? next[1] : null };
  }

  /* ---------- helpers ---------- */
  function el(tag, props) {
    var e = document.createElement(tag), kids = Array.prototype.slice.call(arguments, 2), k;
    props = props || {};
    for (k in props) {
      if (k === 'class') e.className = props[k];
      else if (k === 'html') e.innerHTML = props[k];
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), props[k]);
      else if (props[k] === true) e.setAttribute(k, '');
      else if (props[k] !== false && props[k] != null) e.setAttribute(k, props[k]);
    }
    (function add(list) {
      list.forEach(function (c) {
        if (c == null || c === false) return;
        if (Array.isArray(c)) add(c); else e.appendChild(c.nodeType ? c : document.createTextNode(c));
      });
    })(kids);
    return e;
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function fmt(s) { return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\n/g, '<br>'); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function forTopic(arr, t) { return t ? arr.filter(function (x) { return x.t === t; }) : arr; }
  function topicName(id) { var t = TOPICS.filter(function (x) { return x.id === id; })[0]; return t ? t.name : ''; }
  function listen(target, type, fn) { target.addEventListener(type, fn); var old = cleanup; cleanup = function () { target.removeEventListener(type, fn); old(); }; }
  function every(ms, fn) { var id = setInterval(fn, ms), old = cleanup; cleanup = function () { clearInterval(id); old(); }; }
  function later(ms, fn) { var id = setTimeout(fn, ms), old = cleanup; cleanup = function () { clearTimeout(id); old(); }; }
  function norm(s) { return String(s).trim().replace(/\s+/g, ' ').replace(/\/(?=\s|$)/g, function (m, off, str) { return off === 0 ? m : ''; }); }
  function pct(a, b) { return b ? Math.round(100 * a / b) : 0; }
  function go(h) { if (location.hash === '#' + h) route(); else location.hash = h; }

  /* ---------- top bar ---------- */
  function renderTop() {
    var r = rankInfo(), box = document.getElementById('rank');
    if (!box) return;
    var span = r.to ? (S.xp - r.from) / (r.to - r.from) : 1;
    box.innerHTML = '<span class="rank-name">' + esc(r.name) + '</span><span class="rank-xp">' + S.xp + ' XP' + (r.to ? ' / ' + r.to : '') + '</span>' +
      '<span class="xpbar" role="img" aria-label="Progress to ' + esc(r.nextName || 'top rank') + '"><i style="width:' + Math.round(span * 100) + '%"></i></span>';
  }

  /* ---------- routing ---------- */
  var ALL = { lab: labList, quest: questStart, blitz: blitzStart, match: matchStart, tree: treeStart, scenario: scenarioStart, sorter: sorterStart, build: buildStart };
  var ROUTES = { home: home };
  C.meta.games.forEach(function (g) { ROUTES[g] = ALL[g]; });
  function route() {
    cleanup(); cleanup = function () {};
    var r = (location.hash || '#home').slice(1);
    (ROUTES[r] || home)();
    window.scrollTo(0, 0);
    document.title = (r === 'home' || !ROUTES[r] ? '' : GAMES[r].title + ' - ') + C.meta.title;
    renderTop();
  }
  window.addEventListener('hashchange', route);

  /* ---------- game catalogue ---------- */
  var GAMES = {
    lab: { cmd: 'lab(1)', title: 'Terminal Lab', blurb: 'A real-feeling shell. Finish missions by changing the filesystem, then the lab checks the result, not your exact keystrokes.', tag: function () { return C.missions.length + ' missions'; }, wide: true },
    quest: { cmd: 'quest(1)', title: 'Quiz Quest', blurb: 'Ten questions, three lives, streak bonuses. Single answer, select-all and type-it questions like the real exam.', tag: function () { return (BANK.mc.length + C.typed.length) + ' questions'; } },
    blitz: { cmd: 'blitz(1)', title: 'True/False Blitz', blurb: 'Sixty seconds on the clock. Right answers build a streak, wrong ones cost five seconds.', tag: function () { return (BANK.tf.length + C.tf.length) + ' statements'; } },
    match: { cmd: 'match(1)', title: 'Match Rush', blurb: 'Pair each command or term with what it does. Three rounds against the clock.', tag: function () { return C.pairs.length + ' pairs'; } },
    tree: { cmd: 'tree(1)', title: 'Tree Hunt', blurb: 'Which directory holds it? Fifteen seconds a question to learn the filesystem layout.', tag: function () { return C.tree.length + ' places'; } },
    scenario: { cmd: 'scenario(1)', title: 'Pick the Service', blurb: 'A short real-world situation and four possible answers. Choose what fits before the timer runs out.', tag: function () { return C.scenarios.length + ' scenarios'; } },
    sorter: { cmd: 'sort(1)', title: 'Sorter', blurb: 'Drop each item into the right bucket, fast. Builds the instant recognition the exam rewards.', tag: function () { return sorterItems().length + ' items'; } },
    build: { cmd: 'build(1)', title: 'Build It', blurb: 'Design a small architecture by choosing the right service for every layer, then see what each choice gets right.', tag: function () { return C.builds.length + ' designs'; } }
  };
  Object.keys(C.meta.gameText || {}).forEach(function (k) { if (GAMES[k]) Object.assign(GAMES[k], C.meta.gameText[k]); });
  var NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];

  /* ---------- hub ---------- */
  function home() {
    var rows = TOPICS.map(function (t) {
      var r = readiness(t.id);
      return el('div', { class: 'ready-row' },
        el('div', { class: 'ready-name' }, el('b', null, t.name), el('span', null, t.long)),
        el('div', { class: 'meter', role: 'img', 'aria-label': t.name + ' readiness ' + (r == null ? 'not enough data' : r + ' percent') }, el('i', { class: r == null ? '' : r >= 80 ? 'ok' : r >= 60 ? 'mid' : 'low', style: 'width:' + (r == null ? 0 : r) + '%' })),
        el('div', { class: 'ready-val' }, r == null ? 'no data' : r + '%'));
    });
    var cards = C.meta.games.map(function (id) {
      var g = GAMES[id];
      return el('a', { class: 'card' + (g.wide ? ' wide' : ''), href: '#' + id },
        el('span', { class: 'cmd' }, g.cmd),
        el('h3', null, g.title),
        el('p', null, g.blurb),
        el('span', { class: 'card-foot' }, el('span', { class: 'tag' }, g.tag()), el('span', { class: 'go' }, 'Play')));
    });
    view.replaceChildren(
      el('section', { class: 'hero' },
        el('p', { class: 'manhead', 'aria-hidden': 'true' }, el('span', null, 'ARCADE(7)'), el('span', null, C.meta.exam), el('span', null, 'ARCADE(7)')),
        el('h1', null, 'Drill the exam ' + NUM[C.meta.games.length] + ' different ways'),
        el('p', { class: 'lede' }, 'Pick whichever game suits your mood. Every answer feeds the readiness bars, so you can see which of the ' + NUM[TOPICS.length] + ' exam ' + (C.meta.topicWord || 'topics') + ' still needs work.')),
      el('section', { class: 'panel' },
        el('h2', null, 'Readiness by topic'),
        el('div', { class: 'ready' }, rows),
        el('p', { class: 'note' }, 'Based on your last 30 answers per topic. A bar appears after five answers. Aim for 80% or more in every ' + (C.meta.topicWord === 'domains' ? 'domain' : 'topic') + '.')),
      el('section', { class: 'cards', 'aria-label': 'Games' }, cards),
      el('footer', { class: 'foot' },
        el('span', null, 'Progress is saved in this browser only.'),
        resetButton()));
  }
  function resetButton() {
    var armed = false, b = el('button', { class: 'ghost', type: 'button' }, 'Reset progress');
    b.addEventListener('click', function () {
      if (!armed) { armed = true; b.textContent = 'Click again to erase everything'; b.classList.add('danger'); setTimeout(function () { armed = false; b.textContent = 'Reset progress'; b.classList.remove('danger'); }, 3500); return; }
      S = blank(); save(); route();
    });
    return b;
  }

  /* ---------- shared start screen ---------- */
  function startScreen(id, o) {
    var g = GAMES[id], topic = 0;
    var chips = [{ id: 0, name: 'All topics' }].concat(TOPICS).map(function (t) {
      var b = el('button', { class: 'chip' + (t.id === 0 ? ' on' : ''), type: 'button', 'aria-pressed': t.id === 0 ? 'true' : 'false' }, t.name);
      b.addEventListener('click', function () {
        topic = t.id;
        chips.forEach(function (c) { c.classList.remove('on'); c.setAttribute('aria-pressed', 'false'); });
        b.classList.add('on'); b.setAttribute('aria-pressed', 'true'); upd();
      });
      return b;
    });
    var info = el('p', { class: 'note' });
    function upd() { var n = o.count(topic); info.textContent = n + ' ' + o.unit + ' in this selection' + (S.best[id] ? '. Your best: ' + S.best[id] + '.' : '.'); startBtn.disabled = n < o.min; }
    var startBtn = el('button', { class: 'btn', type: 'button', onclick: function () { o.begin(topic); } }, 'Start');
    view.replaceChildren(
      el('a', { class: 'back', href: '#home' }, '\u2190 All games'),
      el('section', { class: 'panel start' },
        el('span', { class: 'cmd' }, g.cmd),
        el('h1', null, g.title),
        el('p', { class: 'lede' }, g.blurb),
        el('ul', { class: 'rules' }, o.rules.map(function (r) { return el('li', null, r); })),
        el('h2', { class: 'small' }, 'Topic'),
        el('div', { class: 'chips', role: 'group', 'aria-label': 'Topic filter' }, chips),
        info,
        startBtn));
    upd();
    startBtn.focus();
  }

  /* ---------- multiple-choice engine (Quest and Tree Hunt) ---------- */
  function buildItem(x, kind) {
    if (kind === 'typed') return { kind: 'typed', t: x.t, q: x.q, ok: x.ok, why: x.why };
    var order = x.o.map(function (_, i) { return i; });
    if (!x.fx) order = shuffle(order);
    return { kind: x.a.length > 1 ? 'multi' : 'single', t: x.t, q: x.q, opts: order.map(function (i) { return x.o[i]; }), right: order.map(function (i) { return x.a.indexOf(i) > -1; }), why: x.why };
  }
  function runChoice(cfg) {
    var N = cfg.items.length, st = { i: 0, lives: cfg.lives, streak: 0, best: 0, ok: 0, xp: 0, missed: [] };
    var locked = false, tickT = 0, t0 = 0, qOff = [];
    function offQ() { qOff.forEach(function (f) { f(); }); qOff = []; clearInterval(tickT); }
    function qlisten(t, type, fn) { t.addEventListener(type, fn); qOff.push(function () { t.removeEventListener(type, fn); }); }
    var prevCleanup = cleanup; cleanup = function () { offQ(); prevCleanup(); };

    function hud() {
      var h = el('div', { class: 'hud' }, el('span', { class: 'pill' }, 'Question ' + (st.i + 1) + ' of ' + N));
      if (cfg.lives) { var hearts = el('span', { class: 'hearts', 'aria-label': st.lives + ' lives left' }); for (var k = 0; k < cfg.lives; k++) hearts.appendChild(el('i', { class: k < st.lives ? 'on' : '' })); h.appendChild(hearts); }
      h.appendChild(el('span', { class: 'pill streak' + (st.streak >= 3 ? ' hot' : '') }, 'Streak ' + st.streak));
      h.appendChild(el('span', { class: 'pill' }, '+' + st.xp + ' XP'));
      return h;
    }

    function ask() {
      offQ(); locked = false;
      var it = cfg.items[st.i], chosen = [], answerBtn = null, input = null, fb = el('div', { class: 'fb', hidden: true, role: 'status' }), timerBar = null;
      var optsBox = el('div', { class: 'opts' + (cfg.mono ? ' mono' : '') });
      var wrap = el('section', { class: 'panel qpanel' }, hud());
      if (cfg.perQ) { timerBar = el('div', { class: 'timer' }, el('i')); wrap.appendChild(timerBar); }
      wrap.appendChild(el('h2', { class: 'q', html: fmt(it.q) }));
      var hint = it.kind === 'multi' ? 'Select all that apply (' + it.right.filter(Boolean).length + ' correct).' : it.kind === 'typed' ? 'Type your answer exactly, then press Enter.' : '';
      if (hint) wrap.appendChild(el('p', { class: 'note' }, hint));

      function finish(correct, userText) {
        if (locked) return; locked = true; clearInterval(tickT);
        if (correct) { st.ok++; st.streak++; st.best = Math.max(st.best, st.streak); }
        else { st.streak = 0; if (cfg.lives) st.lives--; st.missed.push({ it: it, user: userText }); }
        record(it.t, correct);
        var gain = correct ? cfg.xp(st, t0 ? Math.max(0, cfg.perQ - (Date.now() - t0) / 1000) : 0) : 0;
        st.xp += gain; if (gain) addXP(gain);
        var right = it.kind === 'typed' ? it.ok[0] : it.opts.filter(function (_, i) { return it.right[i]; }).join('  +  ').replace(/`/g, '');
        fb.hidden = false; fb.className = 'fb ' + (correct ? 'good' : 'bad');
        fb.innerHTML = '<b>' + (correct ? 'Correct' + (gain ? ' +' + gain + ' XP' : '') : (userText === '' || userText == null ? 'Time is up' : 'Not quite')) + '</b>' +
          (correct ? '' : '<span class="ans">Answer: ' + (it.kind === 'typed' || cfg.mono ? '<code>' + esc(right) + '</code>' : esc(right)) + '</span>') +
          (it.why ? '<span class="why">' + fmt(it.why) + '</span>' : '');
        var dead = cfg.lives && st.lives <= 0, last = st.i === N - 1;
        var nb = el('button', { class: 'btn', type: 'button', onclick: next }, dead || last ? 'See results' : 'Next question');
        fb.appendChild(nb); nb.focus();
        function next() { if (dead || last) return done(dead); st.i++; ask(); }
        var armedAt = e0stamp(); qlisten(document, 'keydown', function h(e) { if (e.key === 'Enter' && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'INPUT' && e.timeStamp > armedAt) { e.preventDefault(); next(); } });
        Array.prototype.forEach.call(optsBox.children, function (b) { b.disabled = true; });
        if (answerBtn) answerBtn.disabled = true;
        if (input) input.disabled = true;
        // refresh HUD numbers
        wrap.replaceChild(hud(), wrap.firstChild);
      }

      if (it.kind === 'typed') {
        input = el('input', { class: 'typed', type: 'text', id: 'typed-answer', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Your answer' });
        answerBtn = el('button', { class: 'btn', type: 'button' }, 'Check');
        var submit = function () { var v = norm(input.value); if (!v) return; finish(it.ok.some(function (o) { return norm(o) === v; }), v); };
        answerBtn.addEventListener('click', submit);
        input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
        wrap.appendChild(el('div', { class: 'typed-row' }, input, answerBtn));
        setTimeout(function () { input.focus(); }, 0);
      } else {
        it.opts.forEach(function (text, i) {
          var b = el('button', { class: 'opt', type: 'button', 'aria-pressed': it.kind === 'multi' ? 'false' : null },
            el('kbd', null, String(i + 1)), el('span', { html: cfg.mono ? '<code>' + esc(text) + '</code>' : fmt(text) }));
          b.addEventListener('click', function () { pick(i); });
          optsBox.appendChild(b);
        });
        wrap.appendChild(optsBox);
        if (it.kind === 'multi') {
          answerBtn = el('button', { class: 'btn', type: 'button', disabled: true, onclick: function () { grade(); } }, 'Check answer');
          wrap.appendChild(answerBtn);
        }
        qlisten(document, 'keydown', function (e) {
          if (locked || e.target.tagName === 'INPUT') return;
          var n = parseInt(e.key, 10);
          if (n >= 1 && n <= it.opts.length) { e.preventDefault(); pick(n - 1); }
          else if (e.key === 'Enter' && it.kind === 'multi' && chosen.length) { e.preventDefault(); grade(); }
        });
      }
      function pick(i) {
        if (locked) return;
        if (it.kind === 'single') { mark([i]); finish(it.right[i], it.opts[i]); return; }
        var at = chosen.indexOf(i); if (at > -1) chosen.splice(at, 1); else chosen.push(i);
        Array.prototype.forEach.call(optsBox.children, function (b, k) { var on = chosen.indexOf(k) > -1; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
        answerBtn.disabled = !chosen.length;
      }
      function mark(sel) {
        Array.prototype.forEach.call(optsBox.children, function (b, k) {
          if (it.right[k]) b.classList.add('right'); else if (sel.indexOf(k) > -1) b.classList.add('wrong');
        });
      }
      function grade() {
        if (!chosen.length) return;
        mark(chosen);
        var ok = it.right.every(function (r, k) { return r === (chosen.indexOf(k) > -1); });
        finish(ok, chosen.map(function (k) { return it.opts[k]; }).join(' + '));
      }
      if (cfg.perQ) {
        t0 = Date.now();
        tickT = setInterval(function () {
          var left = cfg.perQ - (Date.now() - t0) / 1000;
          timerBar.firstChild.style.width = Math.max(0, left / cfg.perQ * 100) + '%';
          timerBar.classList.toggle('low', left < 5);
          if (left <= 0) { mark([]); finish(false, ''); }
        }, 100);
      }
      view.replaceChildren(wrap, fb);
    }

    function done(dead) {
      offQ();
      var perfect = st.ok === N, bonus = perfect ? 20 : 0;
      if (bonus) addXP(bonus);
      var score = st.ok * 10 + st.best * 2;
      var isBest = setBest(cfg.key, score);
      var missed = st.missed.map(function (m) {
        var right = m.it.kind === 'typed' ? m.it.ok[0] : m.it.opts.filter(function (_, i) { return m.it.right[i]; }).join('  +  ').replace(/`/g, '');
        return el('li', null, el('div', { class: 'mq', html: fmt(m.it.q) }), el('div', { class: 'ma' }, 'Answer: ', el('code', null, right)), m.it.why ? el('div', { class: 'mw', html: fmt(m.it.why) }) : null);
      });
      view.replaceChildren(el('section', { class: 'panel result' },
        el('span', { class: 'cmd' }, dead ? 'out of lives' : perfect ? 'perfect run' : 'run complete'),
        el('h1', null, st.ok + ' of ' + N + ' correct'),
        el('div', { class: 'stats' },
          stat('XP earned', '+' + (st.xp + bonus)), stat('Best streak', st.best), stat('Score', score + (isBest ? ' (new best)' : ''))),
        bonus ? el('p', { class: 'note' }, 'Perfect run bonus: +20 XP.') : null,
        missed.length ? el('div', null, el('h2', { class: 'small' }, 'Review what you missed'), el('ol', { class: 'review' }, missed)) : null,
        el('div', { class: 'actions' }, el('button', { class: 'btn', type: 'button', onclick: route }, 'Play again'), el('a', { class: 'btn alt', href: '#home' }, 'All games'))));
      window.scrollTo(0, 0);
    }
    ask();
  }
  function e0stamp() { return (window.performance && performance.now) ? performance.now() + 50 : 0; }
  function stat(k, v) { return el('div', { class: 'stat' }, el('b', null, String(v)), el('span', null, k)); }

  /* ---------- Quiz Quest ---------- */
  function questStart() {
    startScreen('quest', {
      unit: 'questions', min: 4,
      rules: ['Ten questions drawn from your chosen topic.', 'Three lives. A wrong answer costs one.', 'Keys 1 to 4 pick an answer, Enter moves on.', 'A perfect run earns a 20 XP bonus.'],
      count: function (t) { return forTopic(BANK.mc, t).length + forTopic(C.typed, t).length; },
      begin: function (t) {
        var typed = shuffle(forTopic(C.typed, t)).slice(0, 2), mc = shuffle(forTopic(BANK.mc, t));
        var items = shuffle(mc.slice(0, 10 - typed.length).map(function (x) { return buildItem(x); }).concat(typed.map(function (x) { return buildItem(x, 'typed'); })));
        runChoice({ key: 'quest', items: items, lives: 3, perQ: 0, xp: function (st) { return 10 + Math.min(st.streak, 5) * 2; } });
      }
    });
  }

  /* ---------- Tree Hunt ---------- */
  function treeStart() {
    startScreen('tree', {
      unit: 'places', min: 4,
      rules: ['Ten prompts. Pick the directory that holds the thing described.', 'Fifteen seconds each. Faster answers earn more XP.', 'Wrong or late answers break your streak.'],
      count: function (t) { return forTopic(C.tree, t).length; },
      begin: function (t) {
        var items = shuffle(forTopic(C.tree, t)).slice(0, 10).map(function (x) {
          return buildItem({ t: x.t, q: x.q, o: x.a, a: [0], why: x.why, fx: 0 });
        });
        runChoice({ key: 'tree', items: items, lives: 0, perQ: 15, mono: true, xp: function (st, left) { return 8 + Math.round(7 * left / 15); } });
      }
    });
  }

  /* ---------- True/False Blitz ---------- */
  function blitzStart() {
    startScreen('blitz', {
      unit: 'statements', min: 8,
      rules: ['Sixty seconds. Judge each statement true or false.', 'Press T or the left arrow for true, F or the right arrow for false.', 'A wrong answer costs five seconds and breaks your streak.'],
      count: function (t) { return forTopic(BANK.tf, t).length + forTopic(C.tf, t).length; },
      begin: function (t) {
        var pool = shuffle(forTopic(BANK.tf, t).concat(forTopic(C.tf, t))), i = 0, left = 60, ok = 0, bad = 0, streak = 0, best = 0, missed = [], over = false, last = null;
        var qBox = el('h2', { class: 'q big' }), clock = el('span', { class: 'pill clock' }), info = el('span', { class: 'pill' }), strk = el('span', { class: 'pill streak' }),
          flash = el('div', { class: 'flash', role: 'status' }), bar = el('div', { class: 'timer' }, el('i'));
        var bT = el('button', { class: 'bigbtn tr', type: 'button', onclick: function () { answer(true); } }, el('kbd', null, 'T'), 'True');
        var bF = el('button', { class: 'bigbtn fl', type: 'button', onclick: function () { answer(false); } }, el('kbd', null, 'F'), 'False');
        view.replaceChildren(el('section', { class: 'panel qpanel' }, el('div', { class: 'hud' }, clock, info, strk), bar, qBox, el('div', { class: 'tfrow' }, bT, bF), flash));
        function show() { var it = pool[i % pool.length]; qBox.innerHTML = fmt(it.q); }
        function hudu() {
          clock.textContent = Math.max(0, left).toFixed(1) + 's'; info.textContent = ok + ' correct'; strk.textContent = 'Streak ' + streak; strk.classList.toggle('hot', streak >= 3);
          bar.firstChild.style.width = Math.max(0, left) / 60 * 100 + '%'; bar.classList.toggle('low', left < 10);
        }
        function answer(v) {
          if (over) return;
          var it = pool[i % pool.length], good = it.a === v;
          record(it.t, good);
          if (good) { ok++; streak++; best = Math.max(best, streak); flash.className = 'flash good'; flash.textContent = 'Correct'; }
          else { bad++; streak = 0; left -= 5; missed.push(it); flash.className = 'flash bad'; flash.innerHTML = 'Wrong. It is <b>' + (it.a ? 'true' : 'false') + '</b>.' + (it.why ? ' ' + esc(it.why) : ''); }
          i++; show(); hudu();
        }
        listen(document, 'keydown', function (e) {
          var k = e.key.toLowerCase();
          if (k === 't' || k === 'arrowleft') { e.preventDefault(); answer(true); }
          else if (k === 'f' || k === 'arrowright') { e.preventDefault(); answer(false); }
        });
        var t0 = Date.now(), base = 60;
        every(100, function () {
          left = left - 0.1; hudu();
          if (left <= 0 && !over) end();
        });
        show(); hudu();
        function end() {
          over = true; cleanup(); cleanup = function () {};
          var xp = ok * 4 + best, isBest = setBest('blitz', ok);
          addXP(xp);
          var seen = {}, list = missed.filter(function (m) { if (seen[m.q]) return false; seen[m.q] = 1; return true; }).map(function (m) {
            return el('li', null, el('div', { class: 'mq', html: fmt(m.q) }), el('div', { class: 'ma' }, 'Answer: ', el('code', null, m.a ? 'True' : 'False')), m.why ? el('div', { class: 'mw', html: fmt(m.why) }) : null);
          });
          view.replaceChildren(el('section', { class: 'panel result' },
            el('span', { class: 'cmd' }, 'time'), el('h1', null, ok + ' correct' + (isBest ? ' (new best)' : '')),
            el('div', { class: 'stats' }, stat('XP earned', '+' + xp), stat('Best streak', best), stat('Accuracy', pct(ok, ok + bad) + '%')),
            list.length ? el('div', null, el('h2', { class: 'small' }, 'Review what you missed'), el('ol', { class: 'review' }, list)) : null,
            el('div', { class: 'actions' }, el('button', { class: 'btn', type: 'button', onclick: route }, 'Play again'), el('a', { class: 'btn alt', href: '#home' }, 'All games'))));
          window.scrollTo(0, 0);
        }
      }
    });
  }

  /* ---------- Match Rush ---------- */
  function matchStart() {
    startScreen('match', {
      unit: 'pairs', min: 6,
      rules: ['Six terms and six meanings per round, three rounds.', 'Click a term, then the meaning that fits it.', 'Each wrong pairing adds a two-second penalty.'],
      count: function (t) { return forTopic(C.pairs, t).length; },
      begin: function (t) {
        var pool = shuffle(forTopic(C.pairs, t)), round = 0, totalXp = 0, mistakesAll = 0, bestRound = 0;
        function nextRound() {
          var pairs = pool.slice(round * 6, round * 6 + 6);
          if (pairs.length < 6) pairs = shuffle(forTopic(C.pairs, t)).slice(0, 6);
          var left = null, matched = 0, miss = 0, firstTry = {}, t0 = Date.now(), over = false;
          var timeEl = el('span', { class: 'pill clock' }), missEl = el('span', { class: 'pill' }, '0 misses');
          var lc = el('div', { class: 'mcol' }), rc = el('div', { class: 'mcol' });
          var rights = shuffle(pairs);
          pairs.forEach(function (p, i) { lc.appendChild(mk(p, 'l', C.meta.matchMono !== false)); });
          rights.forEach(function (p) { rc.appendChild(mk(p, 'r', false)); });
          function mk(p, side, mono) {
            var b = el('button', { class: 'mitem' + (mono ? ' mono' : ''), type: 'button', 'data-side': side, 'data-l': p.l }, p.l.length && side === 'l' ? p.l : p.r);
            b.addEventListener('click', function () { click(b, p, side); });
            return b;
          }
          function click(b, p, side) {
            if (over || b.classList.contains('done')) return;
            if (side === 'l') {
              if (left) left.classList.remove('sel'); left = b; b.classList.add('sel'); return;
            }
            if (!left) { missEl.textContent = 'Pick a term first'; return; }
            var term = left.getAttribute('data-l');
            if (term === p.l) {
              left.classList.remove('sel'); left.classList.add('done'); b.classList.add('done');
              if (!(term in firstTry)) { firstTry[term] = true; record(p.t, true); }
              left = null; matched++; missEl.textContent = miss + ' misses';
              if (matched === pairs.length) finishRound();
            } else {
              miss++; mistakesAll++; if (!(term in firstTry)) { firstTry[term] = false; record(pairs.filter(function (q) { return q.l === term; })[0].t, false); }
              b.classList.add('shake'); setTimeout(function () { b.classList.remove('shake'); }, 400);
              missEl.textContent = miss + ' misses';
            }
          }
          function secs() { return (Date.now() - t0) / 1000 + miss * 2; }
          function finishRound() {
            over = true; clearInterval(tm);
            var s = secs(), xp = Math.max(10, Math.round(60 - s) + 10); totalXp += xp; addXP(xp);
            round++;
            var more = round < 3;
            view.replaceChildren(el('section', { class: 'panel result' },
              el('span', { class: 'cmd' }, 'round ' + round + ' of 3'), el('h1', null, 'Cleared in ' + s.toFixed(1) + 's'),
              el('div', { class: 'stats' }, stat('XP earned', '+' + xp), stat('Misses', miss), stat('Total this run', '+' + totalXp)),
              el('div', { class: 'actions' },
                more ? el('button', { class: 'btn', type: 'button', onclick: nextRound }, 'Next round') : el('button', { class: 'btn', type: 'button', onclick: route }, 'Play again'),
                el('a', { class: 'btn alt', href: '#home' }, 'All games'))));
            if (!more) { setBest('match', Math.max(0, 300 - mistakesAll * 10 - Math.round(s))); }
          }
          var tm = setInterval(function () { timeEl.textContent = secs().toFixed(1) + 's'; }, 100);
          var old = cleanup; cleanup = function () { clearInterval(tm); old(); };
          view.replaceChildren(el('section', { class: 'panel' },
            el('div', { class: 'hud' }, el('span', { class: 'pill' }, 'Round ' + (round + 1) + ' of 3'), timeEl, missEl),
            el('div', { class: 'mgrid' }, lc, rc)));
          timeEl.textContent = '0.0s';
        }
        nextRound();
      }
    });
  }

  /* ---------- Pick the Service (scenarios) ---------- */
  function scenarioStart() {
    startScreen('scenario', {
      unit: 'scenarios', min: 4,
      rules: ['Ten situations. Choose the answer that fits best.', 'Twenty-five seconds each. Faster answers earn more XP.', 'Keys 1 to 4 pick an answer.'],
      count: function (t) { return forTopic(C.scenarios, t).length; },
      begin: function (t) {
        var items = shuffle(forTopic(C.scenarios, t)).slice(0, 10).map(function (x) { return buildItem({ t: x.t, q: x.q, o: x.a, a: [0], why: x.why, fx: 0 }); });
        runChoice({ key: 'scenario', items: items, lives: 0, perQ: 25, xp: function (st, left) { return 8 + Math.round(7 * left / 25); } });
      }
    });
  }

  /* ---------- Sorter ---------- */
  function sorterItems() {
    var out = [];
    C.sorters.forEach(function (set) {
      set.items.forEach(function (it) { out.push({ t: set.t, q: (set.prompt ? set.prompt + '\n' : '') + it[0], o: set.buckets, a: [it[1]], why: it[2] || '', fx: 1 }); });
    });
    return out;
  }
  function sorterStart() {
    startScreen('sorter', {
      unit: 'items', min: 4,
      rules: ['Ten items. Pick the bucket each one belongs in.', 'Twelve seconds each. Faster answers earn more XP.', 'Keys 1 to 4 pick a bucket.'],
      count: function (t) { return forTopic(sorterItems(), t).length; },
      begin: function (t) {
        var items = shuffle(forTopic(sorterItems(), t)).slice(0, 10).map(function (x) { return buildItem(x); });
        runChoice({ key: 'sorter', items: items, lives: 0, perQ: 12, xp: function (st, left) { return 8 + Math.round(7 * left / 12); } });
      }
    });
  }

  /* ---------- Build It ---------- */
  function buildStart() {
    startScreen('build', {
      unit: 'designs', min: 1,
      rules: ['Up to three small designs. Each has several layers to fill.', 'Choose one service per layer, then check the design.', 'Each correct layer earns 10 XP, a flawless design earns 15 more.'],
      count: function (t) { return forTopic(C.builds, t).length; },
      begin: function (t) {
        var list = shuffle(forTopic(C.builds, t)).slice(0, 3), idx = 0, totalXp = 0, perfect = 0;
        function show() {
          var b = list[idx], picks = {}, locked = false;
          var checkBtn = el('button', { class: 'btn', type: 'button', disabled: true }, 'Check design');
          var rows = b.slots.map(function (sl, si) {
            var correct = sl.a[0], opts = shuffle(sl.a), chips = [];
            var why = el('div', { class: 'slot-why', hidden: true });
            opts.forEach(function (o) {
              var c = el('button', { class: 'chip', type: 'button', 'aria-pressed': 'false' }, o);
              c.addEventListener('click', function () {
                if (locked) return;
                picks[si] = o;
                chips.forEach(function (x) { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
                c.classList.add('on'); c.setAttribute('aria-pressed', 'true');
                checkBtn.disabled = Object.keys(picks).length < b.slots.length;
              });
              chips.push(c);
            });
            return { el: el('div', { class: 'slot' }, el('div', { class: 'slot-label' }, sl.label), el('div', { class: 'chips' }, chips), why), chips: chips, correct: correct, why: why, sl: sl };
          });
          var flow = el('div', { class: 'flow' });
          rows.forEach(function (r, i) { if (i) flow.appendChild(el('div', { class: 'arrow', 'aria-hidden': 'true' }, '\u2193')); flow.appendChild(r.el); });
          var result = el('div', { class: 'fb', hidden: true, role: 'status' });
          checkBtn.addEventListener('click', function () {
            if (locked) return; locked = true; checkBtn.hidden = true;
            var ok = 0;
            rows.forEach(function (r, si) {
              var good = picks[si] === r.correct; if (good) ok++;
              record(b.t, good);
              r.chips.forEach(function (c) { c.disabled = true; if (c.textContent === r.correct) c.classList.add('right'); else if (c.classList.contains('on')) c.classList.add('wrong'); });
              r.why.hidden = false; r.why.innerHTML = (good ? '<b class="g">Right.</b> ' : '<b class="r">Better choice: ' + esc(r.correct) + '.</b> ') + fmt(r.sl.why || '');
            });
            var xp = ok * 10 + (ok === rows.length ? 15 : 0); totalXp += xp; addXP(xp); if (ok === rows.length) perfect++;
            var last = idx === list.length - 1;
            result.hidden = false; result.className = 'fb ' + (ok === rows.length ? 'good' : 'bad');
            result.innerHTML = '<b>' + ok + ' of ' + rows.length + ' layers right +' + xp + ' XP</b>';
            var nb = el('button', { class: 'btn', type: 'button', onclick: function () { if (last) finish(); else { idx++; show(); } } }, last ? 'See results' : 'Next design');
            result.appendChild(nb); nb.focus();
          });
          view.replaceChildren(el('section', { class: 'panel qpanel' },
            el('div', { class: 'hud' }, el('span', { class: 'pill' }, 'Design ' + (idx + 1) + ' of ' + list.length), el('span', { class: 'pill' }, topicName(b.t))),
            el('h2', { class: 'q' }, b.title), el('p', { class: 'lede', html: fmt(b.brief) }), flow, checkBtn), result);
          window.scrollTo(0, 0);
        }
        function finish() {
          var isBest = setBest('build', totalXp);
          view.replaceChildren(el('section', { class: 'panel result' },
            el('span', { class: 'cmd' }, 'designs complete'), el('h1', null, perfect + ' of ' + list.length + ' flawless'),
            el('div', { class: 'stats' }, stat('XP earned', '+' + totalXp), stat('Flawless designs', perfect), stat('Score', totalXp + (isBest ? ' (new best)' : ''))),
            el('div', { class: 'actions' }, el('button', { class: 'btn', type: 'button', onclick: route }, 'Play again'), el('a', { class: 'btn alt', href: '#home' }, 'All games'))));
          window.scrollTo(0, 0);
        }
        show();
      }
    });
  }

  /* ---------- Terminal Lab ---------- */
  function labList() {
    var done = Object.keys(S.missions).filter(function (k) { return S.missions[k].done; }).length;
    var grid = C.missions.map(function (m, idx) {
      var d = S.missions[m.id] && S.missions[m.id].done;
      return el('button', { class: 'mission' + (d ? ' done' : ''), type: 'button', onclick: function () { labMission(idx); } },
        el('span', { class: 'mno' }, String(idx + 1).padStart(2, '0')),
        el('span', { class: 'mbody' }, el('b', null, m.title), el('span', null, topicName(m.t) + ' \u00b7 objective ' + m.obj)),
        el('span', { class: 'mstate' }, d ? 'Cleared' : 'Open'));
    });
    view.replaceChildren(
      el('a', { class: 'back', href: '#home' }, '\u2190 All games'),
      el('section', { class: 'panel start' },
        el('span', { class: 'cmd' }, GAMES.lab.cmd),
        el('h1', null, GAMES.lab.title),
        el('p', { class: 'lede' }, GAMES.lab.blurb),
        el('ul', { class: 'rules' }, [
          'Each mission gives you a small filesystem and a goal. Any command that reaches the goal counts.',
          'Tab completes names, Up recalls history, type help to list commands.',
          'A mission pays 100 XP. Every hint you open costs 25 XP, down to a minimum of 25.']),
        el('p', { class: 'note' }, done + ' of ' + C.missions.length + ' missions cleared.')),
      el('div', { class: 'missions' }, grid));
  }

  function labMission(idx) {
    cleanup(); cleanup = function () {};
    var m = C.missions[idx], sess = Shell.createSession(m.spec, { cwd: m.cwd }), hintsUsed = 0, solved = false, hi = -1, histBuf = '';
    var out = el('div', { class: 'tout', role: 'log', 'aria-live': 'polite' });
    var promptEl = el('span', { class: 'prompt' }), input = el('input', { class: 'tin', type: 'text', id: 'tin', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', 'aria-label': 'Terminal input' });
    var hintBox = el('ol', { class: 'hints' }), winBox = el('div', { class: 'win', hidden: true });
    var hintBtn = el('button', { class: 'btn alt', type: 'button' }, 'Show a hint (-25 XP)');
    function setPrompt() { var p = sess.prompt(); promptEl.innerHTML = '<span class="pu">' + esc(p.user) + '</span>:<span class="pp">' + esc(p.path) + '</span>$ '; }
    function line(cls, text) { var d = el('div', { class: 'tl ' + cls }); d.textContent = text; out.appendChild(d); }
    function scroll() { out.scrollTop = out.scrollHeight; }
    line('sys', 'Welcome to linux-lab. Type help to list commands. Tab completes, Up recalls.');
    setPrompt();
    hintBtn.addEventListener('click', function () {
      if (hintsUsed >= m.hints.length) return;
      var h = m.hints[hintsUsed++];
      hintBox.appendChild(el('li', null, el('span', { html: fmt(h) })));
      if (hintsUsed >= m.hints.length) { hintBtn.disabled = true; hintBtn.textContent = 'No more hints'; }
      else hintBtn.textContent = 'Show another hint (-25 XP)';
      input.focus();
    });
    function submit() {
      var cmd = input.value; input.value = ''; hi = -1;
      var d = el('div', { class: 'tl cmdline' }); d.innerHTML = promptEl.innerHTML; d.appendChild(document.createTextNode(cmd)); out.appendChild(d);
      var res = sess.run(cmd);
      res.forEach(function (c) {
        if (c.k === 'clear') { out.textContent = ''; return; }
        var t = c.t.replace(/\n$/, ''); line(c.k === 'e' ? 'err' : 'o', t);
      });
      setPrompt(); scroll();
      if (!solved) {
        var ok = false; try { ok = !!m.check(sess.api); } catch (e) { ok = false; }
        if (ok) win();
      }
    }
    function win() {
      solved = true;
      var prev = S.missions[m.id], first = !(prev && prev.done), xp = first ? Math.max(25, 100 - 25 * hintsUsed) : 0;
      S.missions[m.id] = { done: true, best: Math.max(xp, prev ? prev.best || 0 : 0) }; save();
      record(m.t, hintsUsed === 0);
      if (xp) addXP(xp);
      var nextIdx = idx + 1 < C.missions.length ? idx + 1 : -1;
      winBox.hidden = false;
      winBox.innerHTML = '<b>Mission complete' + (xp ? ' +' + xp + ' XP' : '') + '</b><span>' + (first ? (hintsUsed ? 'You used ' + hintsUsed + ' hint' + (hintsUsed > 1 ? 's' : '') + '.' : 'No hints used.') : 'Already cleared before, so no new XP.') + '</span>';
      var row = el('div', { class: 'actions' });
      if (nextIdx > -1) row.appendChild(el('button', { class: 'btn', type: 'button', onclick: function () { labMission(nextIdx); } }, 'Next mission'));
      winBox.appendChild(row);
      line('winline', 'Goal reached. You can keep exploring or move on.');
      scroll();
    }
    input.addEventListener('keydown', function (e) {
      var h = sess.history;
      if (e.key === 'Enter') { e.preventDefault(); submit(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); if (hi === -1) { histBuf = input.value; hi = h.length; } if (hi > 0) { hi--; input.value = h[hi]; } }
      else if (e.key === 'ArrowDown') { e.preventDefault(); if (hi === -1) return; hi++; if (hi >= h.length) { hi = -1; input.value = histBuf; } else input.value = h[hi]; }
      else if (e.key === 'Tab') {
        e.preventDefault(); var r = sess.complete(input.value); input.value = r.buf;
        if (r.options.length) { var d = el('div', { class: 'tl cmdline' }); d.innerHTML = promptEl.innerHTML; d.appendChild(document.createTextNode(input.value)); out.appendChild(d); line('o', r.options.join('  ')); scroll(); }
      }
      else if (e.key === 'l' && e.ctrlKey) { e.preventDefault(); out.textContent = ''; }
    });
    var term = el('div', { class: 'terminal', onclick: function () { if (!window.getSelection().toString()) input.focus(); } },
      el('div', { class: 'tbar' }, el('span', { class: 'dots', 'aria-hidden': 'true' }, el('i'), el('i'), el('i')), el('span', null, 'tux@linux-lab: bash')),
      out, el('label', { class: 'tinrow', for: 'tin' }, promptEl, input));
    var side = el('aside', { class: 'brief panel' },
      el('span', { class: 'cmd' }, 'mission ' + String(idx + 1).padStart(2, '0')),
      el('h1', null, m.title),
      el('p', { class: 'tags' }, el('span', { class: 'tag' }, topicName(m.t)), el('span', { class: 'tag' }, 'Objective ' + m.obj)),
      el('p', { class: 'goal', html: fmt(m.brief) }),
      hintBtn, hintBox, winBox,
      el('div', { class: 'actions' },
        el('button', { class: 'ghost', type: 'button', onclick: function () { labMission(idx); } }, 'Reset mission'),
        el('button', { class: 'ghost', type: 'button', onclick: labList }, 'All missions')));
    view.replaceChildren(el('div', { class: 'lab' }, side, term));
    input.focus();
    window.scrollTo(0, 0);
  }

  /* ---------- boot ---------- */
  function boot() {
    var bt = document.querySelector('.brand-text');
    if (C.meta.brand && bt) bt.innerHTML = esc(C.meta.brand[0]) + ' <b>' + esc(C.meta.brand[1]) + '</b>';
    renderTop();
    var loader = C.bank ? Promise.resolve(C.bank) : fetch(C.meta.bankUrl).then(function (r) { if (!r.ok) throw new Error('bank'); return r.json(); });
    loader
      .then(function (b) { BANK = { mc: b.mc || [], tf: b.tf || [] }; })
      .catch(function () { bankError = true; })
      .then(function () {
        if (bankError) { var n = el('p', { class: 'banner' }, 'The question bank did not load, so Quiz Quest and True/False Blitz have fewer questions. Reload the page to try again.'); document.getElementById('app').insertBefore(n, view); }
        route();
      });
  }
  boot();
})();
