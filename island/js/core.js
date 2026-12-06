/* Isla Liwanag - core engine.
   Plain ES5 on purpose: this must run on old iPads (iOS 9 Safari and up).
   No let/const, arrow functions, template strings, fetch, modules or libraries.
   See ../BUILDING.md for how areas plug in. */
(function (window, document) {
  'use strict';

  var SAVE_KEY = 'isla-liwanag-save-v1';
  var app = null;
  var actions = {};
  var current = null; // function that redraws the current screen

  var Island = {
    areas: {},
    order: ['reading', 'math', 'science', 'village', 'studio', 'plaza'],
    state: null,
    sceneTypes: {},
    art: {}
  };

  /* ---------- text ---------- */
  var L = {
    title: { en: 'Isla Liwanag', fil: 'Isla Liwanag' },
    tagline: { en: 'Bring the colors back to the island!', fil: 'Ibalik ang mga kulay ng isla!' },
    start: { en: 'Start the adventure', fil: 'Simulan ang pakikipagsapalaran' },
    cont: { en: 'Continue', fil: 'Ituloy' },
    next: { en: 'Next', fil: 'Susunod' },
    listen: { en: 'Listen', fil: 'Pakinggan' },
    back: { en: 'Back to the island', fil: 'Bumalik sa isla' },
    again: { en: 'Almost! Listen and try again.', fil: 'Malapit na! Pakinggan at subukan ulit.' },
    great: { en: 'You did it!', fil: 'Nagawa mo!' },
    asleep: { en: 'This part of the island is still asleep. Come back soon!', fil: 'Natutulog pa ang bahaging ito ng isla. Balik ka ulit!' },
    chapter: { en: 'Chapter', fil: 'Kabanata' },
    grown: { en: 'For grown-ups', fil: 'Para sa matatanda' },
    nameAsk: { en: 'What is your explorer\'s name?', fil: 'Ano ang pangalan ng iyong manlalakbay?' },
    namePh: { en: 'Type a name', fil: 'I-type ang pangalan' },
    look: { en: 'Choose your look', fil: 'Piliin ang iyong itsura' },
    ready: { en: 'I am ready!', fil: 'Handa na ako!' },
    explorer: { en: 'explorer', fil: 'kaibigan' },
    colorBack: { en: 'Color is coming back to', fil: 'Bumabalik ang kulay sa' },
    nextCh: { en: 'Next chapter', fil: 'Susunod na kabanata' },
    build: { en: 'Tap the pieces to build the word.', fil: 'Pindutin ang mga piraso para mabuo ang salita.' },
    mapHint: { en: 'Tap a place to visit it.', fil: 'Pindutin ang lugar na gusto mong puntahan.' },
    restored: { en: 'Places with color', fil: 'Mga lugar na may kulay' }
  };
  Island.L = L;

  function t(v) {
    if (v === null || v === undefined) { return ''; }
    if (typeof v === 'string') { return fill(v); }
    return fill(v[Island.state.lang] || v.en || '');
  }
  function fill(s) {
    var hero = Island.state && Island.state.hero;
    var name = (hero && hero.name) ? hero.name : (L.explorer[Island.state.lang] || 'explorer');
    return String(s).split('{name}').join(name);
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function shuffle(list) {
    var a = list.slice(0), i, j, x;
    for (i = a.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      x = a[i]; a[i] = a[j]; a[j] = x;
    }
    return a;
  }
  Island.t = t; Island.esc = esc; Island.shuffle = shuffle;

  /* ---------- saving (on this device only) ---------- */
  function freshState() {
    return { lang: 'en', hero: null, done: {}, data: {}, introSeen: false };
  }
  Island.load = function () {
    var s = null;
    try { s = JSON.parse(window.localStorage.getItem(SAVE_KEY)); } catch (e) { s = null; }
    if (!s || typeof s !== 'object') { s = freshState(); }
    if (!s.done) { s.done = {}; }
    if (!s.data) { s.data = {}; }
    if (s.lang !== 'fil') { s.lang = 'en'; }
    Island.state = s;
  };
  Island.save = function () {
    // If storage is full or blocked the game still plays; it just will not remember.
    try { window.localStorage.setItem(SAVE_KEY, JSON.stringify(Island.state)); } catch (e) {}
  };
  // A private, saved object for each area to keep its own extra progress in.
  Island.areaData = function (areaId) {
    if (!Island.state.data[areaId]) { Island.state.data[areaId] = {}; }
    return Island.state.data[areaId];
  };
  Island.starsFor = function (areaId) {
    var d = Island.state.done[areaId] || {}, k, n = 0;
    for (k in d) { if (d.hasOwnProperty(k)) { n += d[k]; } }
    return n;
  };
  Island.chaptersDone = function (areaId) {
    var d = Island.state.done[areaId] || {}, k, n = 0;
    for (k in d) { if (d.hasOwnProperty(k)) { n++; } }
    return n;
  };

  /* ---------- voice ----------
     Island.say(text, lang, opts)
       lang: 'en' or 'fil'
       opts.say : a spelling the English voice can pronounce (for Filipino, e.g. 'bah-tah')
       opts.clip: path to a recorded sound file; used first when given            */
  function findVoice(lang) {
    var list = [], i, v, want = (lang === 'fil') ? ['fil', 'tl'] : ['en'];
    try { list = window.speechSynthesis.getVoices() || []; } catch (e) { list = []; }
    for (i = 0; i < list.length; i++) {
      v = list[i];
      if (v && v.lang && (v.lang.toLowerCase().indexOf(want[0]) === 0 || (want[1] && v.lang.toLowerCase().indexOf(want[1]) === 0))) {
        if (lang !== 'en' || v.lang.toLowerCase().indexOf('en-us') === 0 || v.lang.toLowerCase().indexOf('en_us') === 0) { return v; }
      }
    }
    if (lang === 'en') {
      for (i = 0; i < list.length; i++) { if (list[i].lang && list[i].lang.toLowerCase().indexOf('en') === 0) { return list[i]; } }
    }
    return null;
  }
  function speak(text, lang, opts) {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) { return false; }
    try {
      var voice = findVoice(lang), words = text, u;
      if (lang === 'fil' && !voice) { words = (opts && opts.say) || text; voice = findVoice('en'); }
      window.speechSynthesis.cancel();
      u = new window.SpeechSynthesisUtterance(words);
      u.lang = (voice && voice.lang) ? voice.lang : 'en-US';
      if (voice) { u.voice = voice; }
      u.rate = 0.85;
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }
  Island.say = function (text, lang, opts) {
    opts = opts || {};
    lang = lang || Island.state.lang;
    if (opts.clip && window.Audio) {
      try {
        var a = new window.Audio(opts.clip);
        a.onerror = function () { speak(text, lang, opts); };
        var p = a.play();
        if (p && p['catch']) { p['catch'](function () { speak(text, lang, opts); }); }
        return true;
      } catch (e) {}
    }
    return speak(text, lang, opts);
  };
  Island.hasFilipinoVoice = function () { return !!findVoice('fil'); };

  /* ---------- screens ---------- */
  Island.show = function (html, acts) {
    actions = acts || {};
    app.innerHTML = html;
    try { window.scrollTo(0, 0); } catch (e) {}
  };
  function langButton() {
    return '<button class="btn small lang" data-act="lang">' + (Island.state.lang === 'en' ? 'Filipino' : 'English') + '</button>';
  }
  function bar(title, color, backAct) {
    return '<div class="bar" style="background:' + (color || '#35618f') + '">' +
      (backAct ? '<button class="btn small back" data-act="' + backAct + '">&#9664;</button>' : '<span class="barpad"></span>') +
      '<span class="bartitle">' + esc(title) + '</span>' + langButton() + '</div>';
  }
  Island.bar = bar;

  var globalActions = {
    lang: function () {
      Island.state.lang = (Island.state.lang === 'en') ? 'fil' : 'en';
      Island.save();
      if (current) { current(); }
    },
    map: function () { Island.goMap(); },
    title: function () { Island.goTitle(); }
  };

  /* ---------- hero ---------- */
  var SKINS = ['#f3c9a0', '#d9a066', '#a8703f'];
  var SHIRTS = ['#e05a7a', '#2f9bd6', '#3fa66b', '#e8853a', '#7b5cc4', '#d6a62f'];
  var HAIRS = ['short', 'pony', 'pigtails'];
  Island.heroSvg = function (hero, size) {
    hero = hero || { skin: 0, shirt: 0, hair: 0 };
    var skin = SKINS[hero.skin] || SKINS[0], shirt = SHIRTS[hero.shirt] || SHIRTS[0];
    var hair = HAIRS[hero.hair] || 'short', h = '#2b1b12', extra = '';
    if (hair === 'pony') { extra = '<ellipse cx="78" cy="42" rx="9" ry="20" fill="' + h + '" transform="rotate(-20 78 42)"/>'; }
    if (hair === 'pigtails') { extra = '<circle cx="22" cy="48" r="10" fill="' + h + '"/><circle cx="78" cy="48" r="10" fill="' + h + '"/>'; }
    return '<svg class="art" width="' + size + '" height="' + size + '" viewBox="0 0 100 100">' +
      extra +
      '<path d="M26 100 Q26 68 50 68 Q74 68 74 100 Z" fill="' + shirt + '"/>' +
      '<circle cx="50" cy="42" r="24" fill="' + skin + '"/>' +
      '<path d="M26 40 Q28 14 50 16 Q72 14 74 40 Q62 26 50 28 Q38 26 26 40 Z" fill="' + h + '"/>' +
      '<circle cx="41" cy="44" r="3" fill="#222"/><circle cx="59" cy="44" r="3" fill="#222"/>' +
      '<path d="M41 53 Q50 61 59 53" stroke="#7a3b2e" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
      '</svg>';
  };

  /* Tala the tarsier, the guide. */
  Island.art.tala = '<svg class="art" width="150" height="150" viewBox="0 0 100 100">' +
    '<circle cx="20" cy="30" r="13" fill="#a9713d"/><circle cx="80" cy="30" r="13" fill="#a9713d"/>' +
    '<circle cx="20" cy="30" r="7" fill="#e8b98c"/><circle cx="80" cy="30" r="7" fill="#e8b98c"/>' +
    '<ellipse cx="50" cy="52" rx="34" ry="32" fill="#b97f48"/>' +
    '<circle cx="36" cy="48" r="15" fill="#fff"/><circle cx="64" cy="48" r="15" fill="#fff"/>' +
    '<circle cx="36" cy="48" r="10" fill="#e09a1f"/><circle cx="64" cy="48" r="10" fill="#e09a1f"/>' +
    '<circle cx="36" cy="48" r="5.5" fill="#1d1d1d"/><circle cx="64" cy="48" r="5.5" fill="#1d1d1d"/>' +
    '<circle cx="38" cy="45" r="2" fill="#fff"/><circle cx="66" cy="45" r="2" fill="#fff"/>' +
    '<ellipse cx="50" cy="64" rx="4" ry="3" fill="#5a3418"/>' +
    '<path d="M42 71 Q50 78 58 71" stroke="#5a3418" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
    '</svg>';
  Island.art.emoji = function (ch) { return '<span class="emoji">' + ch + '</span>'; };

  /* ---------- title and hero maker ---------- */
  Island.goTitle = function () {
    current = Island.goTitle;
    var hasHero = !!Island.state.hero;
    Island.show(
      '<div class="screen title">' +
      '<div class="toplang">' + langButton() + '</div>' +
      '<h1 class="logo">' + esc(t(L.title)) + '</h1>' +
      '<div class="stage">' + Island.art.tala + '</div>' +
      '<p class="tag">' + esc(t(L.tagline)) + '</p>' +
      '<button class="btn big go" data-act="begin">' + esc(t(hasHero ? L.cont : L.start)) + ' &#9654;</button>' +
      '<p><button class="btn link" data-act="grown">' + esc(t(L.grown)) + '</button></p>' +
      '</div>',
      {
        begin: function () { if (hasHero) { Island.goMap(); } else { Island.goCreate(); } },
        grown: function () { Island.goGrown(); }
      });
  };

  Island.goCreate = function () {
    var hero = Island.state.hero || { name: '', skin: 1, shirt: 0, hair: 1 };
    function draw() {
      var i, html = '<div class="screen create">' + bar(t(L.look), '#35618f', 'title') +
        '<div class="stage" id="heroPreview">' + Island.heroSvg(hero, 170) + '</div>' +
        '<p class="ask">' + esc(t(L.nameAsk)) + '</p>' +
        '<p><input id="heroName" class="field" type="text" maxlength="14" autocomplete="off" autocorrect="off" placeholder="' + esc(t(L.namePh)) + '" value="' + esc(hero.name) + '"></p>' +
        '<div class="pick">';
      for (i = 0; i < SKINS.length; i++) { html += '<button class="dot' + (hero.skin === i ? ' on' : '') + '" style="background:' + SKINS[i] + '" data-act="skin" data-i="' + i + '"></button>'; }
      html += '</div><div class="pick">';
      for (i = 0; i < SHIRTS.length; i++) { html += '<button class="dot' + (hero.shirt === i ? ' on' : '') + '" style="background:' + SHIRTS[i] + '" data-act="shirt" data-i="' + i + '"></button>'; }
      html += '</div><div class="pick">';
      for (i = 0; i < HAIRS.length; i++) { html += '<button class="dot hair' + (hero.hair === i ? ' on' : '') + '" data-act="hair" data-i="' + i + '">' + Island.heroSvg({ skin: hero.skin, shirt: hero.shirt, hair: i }, 54) + '</button>'; }
      html += '</div><button class="btn big go" data-act="ready">' + esc(t(L.ready)) + ' &#9654;</button></div>';
      Island.show(html, {
        skin: function (el) { keep(); hero.skin = +el.getAttribute('data-i'); draw(); },
        shirt: function (el) { keep(); hero.shirt = +el.getAttribute('data-i'); draw(); },
        hair: function (el) { keep(); hero.hair = +el.getAttribute('data-i'); draw(); },
        ready: function () {
          keep();
          Island.state.hero = hero;
          Island.save();
          if (Island.state.introSeen) { Island.goMap(); } else { Island.goIntro(); }
        }
      });
    }
    function keep() {
      var f = document.getElementById('heroName');
      if (f) { hero.name = String(f.value || '').replace(/^\s+|\s+$/g, '').substring(0, 14); }
    }
    current = function () { keep(); draw(); };
    draw();
  };

  Island.goIntro = function () {
    var scenes = [
      { type: 'story', who: 'Tala', text: { en: 'Hello, {name}! I am Tala the tarsier. Welcome to Isla Liwanag!', fil: 'Kumusta, {name}! Ako si Tala, ang tarsier. Maligayang pagdating sa Isla Liwanag!' } },
      { type: 'story', who: 'Tala', art: Island.art.emoji('&#127965;'), text: { en: 'Oh no. The colors of our island are gone. The songs are gone too.', fil: 'Naku. Nawala ang mga kulay ng ating isla. Nawala rin ang mga awit.' } },
      { type: 'story', who: 'Tala', text: { en: 'Only a brave explorer can bring them back. Will you help me?', fil: 'Isang matapang na manlalakbay lang ang makapagbabalik nito. Tutulungan mo ba ako?' } },
      { type: 'story', who: 'Tala', art: Island.art.emoji('&#128218;'), text: { en: 'Tap a place on the map. Let us start at the Library Tree!', fil: 'Pindutin ang isang lugar sa mapa. Magsimula tayo sa Punong Aklatan!' } }
    ];
    Island.runScenes(scenes, {
      title: t(L.title), color: '#35618f', backAct: 'title',
      onDone: function () { Island.state.introSeen = true; Island.save(); Island.goMap(); }
    });
  };

  /* ---------- the map ---------- */
  var SPOTS = {
    reading: [27, 30], math: [64, 27], science: [82, 56],
    village: [50, 52], studio: [20, 66], plaza: [55, 80]
  };
  Island.goMap = function () {
    current = Island.goMap;
    var i, id, a, awake = 0, spots = '', total = 0, lit;
    for (i = 0; i < Island.order.length; i++) { if (Island.chaptersDone(Island.order[i]) > 0) { awake++; } }
    for (i = 0; i < Island.order.length; i++) {
      id = Island.order[i]; a = Island.areas[id];
      if (!a) { continue; }
      total++;
      lit = Island.chaptersDone(id) > 0;
      spots += '<button class="spot' + (lit ? ' lit' : '') + '" data-act="area" data-id="' + id + '" style="left:' + SPOTS[id][0] + '%;top:' + SPOTS[id][1] + '%;' + (lit ? 'background:' + a.color : '') + '">' +
        '<span class="spoticon">' + a.icon + '</span><span class="spotname">' + esc(t(a.name)) + '</span>' +
        (Island.starsFor(id) ? '<span class="spotstars">&#11088; ' + Island.starsFor(id) + '</span>' : '') + '</button>';
    }
    var greens = ['#aab3a6', '#9dbb98', '#8cc487', '#7bcc78', '#69d267', '#5ad65a', '#4fdc55'];
    var sands = ['#cfcfc7', '#e6dcae'];
    var seas = ['#b9c3c9', '#7fd0ea'];
    Island.show(
      '<div class="screen mapscreen">' + bar(t(L.title), '#35618f', 'title') +
      '<p class="hint">' + esc(t(L.mapHint)) + ' &nbsp; ' + esc(t(L.restored)) + ': ' + awake + ' / ' + total + '</p>' +
      '<div class="map" style="background:' + seas[awake > 0 ? 1 : 0] + '">' +
      '<svg class="mapart" viewBox="0 0 100 75" preserveAspectRatio="none">' +
      '<path d="M8 40 Q6 12 34 9 Q60 2 80 12 Q98 22 94 46 Q92 68 66 71 Q40 78 20 66 Q8 58 8 40 Z" fill="' + sands[awake > 0 ? 1 : 0] + '"/>' +
      '<path d="M13 40 Q12 17 36 14 Q60 8 77 17 Q92 26 89 45 Q87 63 64 66 Q40 72 23 62 Q13 55 13 40 Z" fill="' + greens[Math.min(awake, 6)] + '"/>' +
      '</svg>' + spots +
      '<div class="mapme">' + Island.heroSvg(Island.state.hero, 60) + '</div>' +
      '</div></div>',
      { area: function (el) { Island.goArea(el.getAttribute('data-id')); } });
  };

  /* ---------- an area and its chapters ---------- */
  Island.goArea = function (areaId) {
    var a = Island.areas[areaId];
    if (!a) { Island.goMap(); return; }
    current = function () { Island.goArea(areaId); };
    var done = Island.state.done[areaId] || {}, i, ch, open, stars, list = '';
    var lastTrack = null, prev;
    for (i = 0; i < a.chapters.length; i++) {
      ch = a.chapters[i];
      prev = prevInTrack(a, i);
      open = !prev || !!done[prev.id];
      stars = done[ch.id] || 0;
      if ((ch.track || '') !== lastTrack) {
        lastTrack = ch.track || '';
        if (ch.track && a.trackNames && a.trackNames[ch.track]) { list += '<h2 class="track">' + esc(t(a.trackNames[ch.track])) + '</h2>'; }
      }
      list += '<button class="chapter' + (open ? '' : ' locked') + '" ' + (open ? 'data-act="play" data-i="' + i + '"' : 'disabled') + ' style="border-color:' + a.color + '">' +
        '<span class="chnum" style="background:' + a.color + '">' + (open ? numInTrack(a, i) : '&#128274;') + '</span>' +
        '<span class="chname">' + esc(t(ch.title)) + '</span>' +
        '<span class="chstars">' + starRow(stars) + '</span></button>';
    }
    if (!a.chapters.length) { list = '<p class="sleepy">' + esc(t(L.asleep)) + '</p>'; }
    var intro = t(a.intro);
    Island.show(
      '<div class="screen area">' + bar(t(a.name), a.color, 'map') +
      '<div class="areahead"><span class="areaicon">' + a.icon + '</span>' +
      (intro ? '<div class="bubble"><p class="line">' + esc(intro) + '</p></div>' : '') + '</div>' +
      '<div class="chapters">' + list + '</div></div>',
      { play: function (el) { Island.play(areaId, +el.getAttribute('data-i')); } });
  };
  // Chapters may carry a `track` id. Each track unlocks in its own order.
  function prevInTrack(a, i) {
    var k;
    for (k = i - 1; k >= 0; k--) { if ((a.chapters[k].track || '') === (a.chapters[i].track || '')) { return a.chapters[k]; } }
    return null;
  }
  function nextInTrack(a, i) {
    var k;
    for (k = i + 1; k < a.chapters.length; k++) { if ((a.chapters[k].track || '') === (a.chapters[i].track || '')) { return k; } }
    return -1;
  }
  function numInTrack(a, i) {
    var k, n = 0;
    for (k = 0; k <= i; k++) { if ((a.chapters[k].track || '') === (a.chapters[i].track || '')) { n++; } }
    return n;
  }
  function starRow(n) {
    var s = '', i;
    for (i = 0; i < 3; i++) { s += '<span class="star' + (i < n ? ' won' : '') + '">&#9733;</span>'; }
    return s;
  }

  Island.play = function (areaId, index) {
    var a = Island.areas[areaId], ch = a && a.chapters[index];
    if (!ch) { Island.goArea(areaId); return; }
    Island.runScenes(ch.scenes, {
      title: t(ch.title), color: a.color, backAct: 'quit',
      onQuit: function () { Island.goArea(areaId); },
      onDone: function (run) {
        var stars = run.mistakes <= 1 ? 3 : (run.mistakes <= 4 ? 2 : 1);
        if (!Island.state.done[areaId]) { Island.state.done[areaId] = {}; }
        if (!(Island.state.done[areaId][ch.id] >= stars)) { Island.state.done[areaId][ch.id] = stars; }
        Island.save();
        cheer(a, index, stars);
      }
    });
  };
  function cheer(a, index, stars) {
    current = function () { cheer(a, index, stars); };
    var nextIndex = nextInTrack(a, index), more = nextIndex >= 0;
    Island.show(
      '<div class="screen cheer" style="background:' + a.color + '">' +
      '<h1 class="logo light">' + esc(t(L.great)) + '</h1>' +
      '<div class="bigstars">' + starRow(stars) + '</div>' +
      '<div class="stage">' + Island.art.tala + '</div>' +
      '<p class="tag light">' + esc(t(L.colorBack)) + ' ' + esc(t(a.name)) + '!</p>' +
      (more ? '<button class="btn big" data-act="more">' + esc(t(L.nextCh)) + ' &#9654;</button>' : '') +
      '<button class="btn big" data-act="map">' + esc(t(L.back)) + '</button></div>',
      { more: function () { Island.play(a.id, nextIndex); } });
  }

  /* ---------- scene runner ----------
     scenes: a list of scene objects. Each has a `type` found in Island.sceneTypes.
     A scene type is function (scene, run, next). Call next() when the scene is finished,
     and add to run.mistakes when the player gets something wrong.                     */
  Island.runScenes = function (scenes, opts) {
    var run = { i: 0, mistakes: 0, scenes: scenes, opts: opts || {} };
    function step() {
      if (run.i >= scenes.length) { run.opts.onDone(run); return; }
      var sc = scenes[run.i], fn = Island.sceneTypes[sc.type] || Island.sceneTypes.story;
      current = function () { fn(sc, run, next); };
      current();
    }
    function next() { run.i++; step(); }
    step();
  };
  // Draws the frame around a scene: top bar, progress dots, then your HTML.
  Island.frame = function (run, body, acts) {
    var dots = '', i, o = run.opts;
    for (i = 0; i < run.scenes.length; i++) { dots += '<span class="pdot' + (i < run.i ? ' past' : (i === run.i ? ' now' : '')) + '"></span>'; }
    acts = acts || {};
    acts.quit = function () { if (o.onQuit) { o.onQuit(); } else { Island.goMap(); } };
    Island.show('<div class="screen scene">' + bar(o.title || '', o.color, o.backAct || 'quit') +
      '<div class="dots">' + dots + '</div>' + body + '</div>', acts);
  };
  function hearButton(label) {
    return '<button class="btn hear" data-act="hear">&#128266; ' + esc(label || t(L.listen)) + '</button>';
  }
  function byId(id) { return document.getElementById(id); }

  /* story: { type:'story', who, art, text:{en,fil}, say:{fil}, clip:{en,fil} } */
  Island.sceneTypes.story = function (sc, run, next) {
    var text = t(sc.text);
    Island.frame(run,
      '<div class="stage">' + (sc.art || Island.art.tala) + '</div>' +
      '<div class="bubble">' + (sc.who ? '<b class="who">' + esc(sc.who) + '</b>' : '') +
      '<p class="line">' + esc(text) + '</p>' + hearButton() + '</div>' +
      '<div class="row"><button class="btn big go" data-act="next">' + esc(t(L.next)) + ' &#9654;</button></div>',
      {
        next: next,
        hear: function () { Island.say(text, Island.state.lang, { say: sc.say && t(sc.say), clip: sc.clip && t(sc.clip) }); }
      });
  };

  /* choose: { type:'choose', prompt:{en,fil}, passage:{en,fil}, passageLang:'en', art,
               hear:{text,lang,say,clip},   // a word to listen to (optional)
               options:[{label:'chin' or {en,fil}, lang, say, clip, ok:true, reply:{en,fil}}],
               open:true                    // every answer is welcome (feelings, imagining)
             } */
  Island.sceneTypes.choose = function (sc, run, next) {
    var opts = sc.fixed ? sc.options : shuffle(sc.options), i, html, solved = false;
    var passage = sc.passage ? t(sc.passage) : '';
    html = (sc.art ? '<div class="stage small">' + sc.art + '</div>' : '') +
      '<div class="bubble">' + (passage ? '<p class="passage">' + esc(passage) + '</p>' : '') +
      '<p class="line">' + esc(t(sc.prompt)) + '</p>' + ((sc.hear || passage) ? hearButton() : '') + '</div>' +
      '<div class="options">';
    for (i = 0; i < opts.length; i++) { html += '<button class="btn opt" id="opt' + i + '" data-act="pick" data-i="' + i + '">' + esc(t(opts[i].label)) + '</button>'; }
    html += '</div><p class="feedback" id="fb"></p>' +
      '<div class="row"><button class="btn big go hidden" id="nextBtn" data-act="next">' + esc(t(L.next)) + ' &#9654;</button></div>';
    Island.frame(run, html, {
      next: next,
      hear: function () {
        if (sc.hear) { Island.say(sc.hear.text, sc.hear.lang || 'en', sc.hear); }
        else { Island.say(passage, sc.passageLang || Island.state.lang, {}); }
      },
      pick: function (el) {
        if (solved) { return; }
        var o = opts[+el.getAttribute('data-i')], label = t(o.label);
        Island.say(label, o.lang || Island.state.lang, o);
        if (o.ok || sc.open) {
          solved = true;
          el.className += ' good';
          byId('fb').className = 'feedback good';
          byId('fb').innerHTML = esc(o.reply ? t(o.reply) : t(L.great));
          byId('nextBtn').className = 'btn big go';
        } else {
          run.mistakes++;
          el.className += ' bad';
          el.disabled = true;
          byId('fb').className = 'feedback';
          byId('fb').innerHTML = esc(o.reply ? t(o.reply) : t(L.again));
        }
      }
    });
  };

  /* build: { type:'build', prompt:{en,fil}, art,
              target:{text:'ship', lang:'en', say, clip, parts:['sh','ip']},
              tiles:[{t:'sh', say:'shh'}, ...] }   // include the right parts plus look-alikes */
  Island.sceneTypes.build = function (sc, run, next) {
    var tiles = shuffle(sc.tiles), picked = [], solved = false, note = '';
    var tg = sc.target, lang = tg.lang || 'en';
    function draw() {
      var i, html = (sc.art ? '<div class="stage small">' + sc.art + '</div>' : '') +
        '<div class="bubble"><p class="line">' + esc(t(sc.prompt || L.build)) + '</p>' + hearButton() + '</div>' +
        '<div class="slots">';
      for (i = 0; i < tg.parts.length; i++) {
        html += '<button class="slot' + (picked[i] ? ' full' : '') + (solved ? ' good' : '') + '" data-act="undo">' + (picked[i] ? esc(picked[i].t) : '&nbsp;') + '</button>';
      }
      html += '</div><div class="tiles">';
      for (i = 0; i < tiles.length; i++) { html += '<button class="btn tile" data-act="tile" data-i="' + i + '"' + (solved ? ' disabled' : '') + '>' + esc(tiles[i].t) + '</button>'; }
      html += '</div><p class="feedback' + (solved ? ' good' : '') + '">' + esc(note) + '</p>' +
        '<div class="row"><button class="btn big go' + (solved ? '' : ' hidden') + '" data-act="next">' + esc(t(L.next)) + ' &#9654;</button></div>';
      Island.frame(run, html, {
        next: next,
        hear: function () { Island.say(tg.text, lang, tg); },
        undo: function () { if (!solved && picked.length) { picked.pop(); note = ''; draw(); } },
        tile: function (el) {
          if (solved || picked.length >= tg.parts.length) { return; }
          var tile = tiles[+el.getAttribute('data-i')], word = '', k;
          picked.push(tile);
          if (picked.length < tg.parts.length) { Island.say(tile.t, lang, tile); note = ''; draw(); return; }
          for (k = 0; k < picked.length; k++) { word += picked[k].t; }
          if (word === tg.parts.join('')) {
            solved = true; note = t(L.great) + ' ' + tg.text;
            Island.say(tg.text, lang, tg);
            draw();
          } else {
            run.mistakes++; note = t(L.again);
            draw();
            Island.say(tg.text, lang, tg);
            window.setTimeout(function () { if (!solved) { picked = []; draw(); } }, 1400);
          }
        }
      });
    }
    draw();
  };

  /* custom: { type:'custom', render: function (el, api) {...} }
     For mini-games. Draw into `el`. api: { done(), mistake(), say(), t(), on(name, fn) }.
     Buttons you draw with data-act="name" call the function given to api.on('name', fn). */
  Island.sceneTypes.custom = function (sc, run, next) {
    var acts = {};
    Island.frame(run, '<div id="custom" class="custom"></div>', acts);
    sc.render(byId('custom'), {
      done: next,
      mistake: function () { run.mistakes++; },
      say: Island.say, t: t, esc: esc,
      on: function (name, fn) { acts[name] = fn; }
    });
  };

  /* ---------- grown-ups corner ---------- */
  Island.goGrown = function () {
    var a = 6 + Math.floor(Math.random() * 4), b = 7 + Math.floor(Math.random() * 3);
    current = Island.goGrown;
    Island.show('<div class="screen grown">' + bar(t(L.grown), '#555', 'title') +
      '<p class="ask">' + a + ' &times; ' + b + ' = ?</p>' +
      '<p><input id="gate" class="field" type="tel" maxlength="3" autocomplete="off"></p>' +
      '<button class="btn big go" data-act="open">OK</button></div>',
      { open: function () { if (+byId('gate').value === a * b) { grownPanel(); } else { Island.goTitle(); } } });
  };
  function grownPanel() {
    current = grownPanel;
    var i, id, a, rows = '';
    for (i = 0; i < Island.order.length; i++) {
      id = Island.order[i]; a = Island.areas[id];
      if (!a) { continue; }
      rows += '<tr><td>' + a.icon + ' ' + esc(a.name.en) + '</td><td>' + Island.chaptersDone(id) + ' / ' + a.chapters.length + '</td><td>' + Island.starsFor(id) + '</td></tr>';
    }
    Island.show('<div class="screen grown">' + bar('For grown-ups', '#555', 'title') +
      '<table class="report"><tr><th>Area</th><th>Chapters done</th><th>Stars</th></tr>' + rows + '</table>' +
      '<p class="note">Progress is saved only on this device. Nothing is sent anywhere.</p>' +
      '<p class="note">Filipino voice on this device: ' + (Island.hasFilipinoVoice() ? 'yes' : 'no (the English voice reads Filipino words for now)') + '</p>' +
      '<p><button class="btn" data-act="wipe">Erase all progress</button></p></div>',
      {
        wipe: function () {
          if (window.confirm('Erase all progress on this device?')) {
            try { window.localStorage.removeItem(SAVE_KEY); } catch (e) {}
            Island.load(); Island.goTitle();
          }
        }
      });
  }

  /* ---------- plugging in areas ---------- */
  Island.registerArea = function (def) {
    if (!def || !def.id) { return; }
    if (!def.chapters) { def.chapters = []; }
    Island.areas[def.id] = def;
  };

  /* Adds a named group of chapters to an area that is already registered.
     Island.addTrack('reading', { id:'en', name:{en,fil}, chapters:[...] })
     Chapter ids must be unique inside the area. */
  Island.addTrack = function (areaId, track) {
    var a = Island.areas[areaId], i;
    if (!a || !track || !track.id) { return; }
    if (!a.trackNames) { a.trackNames = {}; }
    a.trackNames[track.id] = track.name;
    for (i = 0; i < (track.chapters || []).length; i++) {
      track.chapters[i].track = track.id;
      a.chapters.push(track.chapters[i]);
    }
  };

  Island.start = function () {
    app = document.getElementById('app');
    Island.load();
    try { if (window.speechSynthesis) { window.speechSynthesis.getVoices(); } } catch (e) {}
    document.addEventListener('click', function (ev) {
      var el = ev.target, act, fn;
      while (el && el !== document) {
        act = el.getAttribute ? el.getAttribute('data-act') : null;
        if (act) {
          fn = actions[act] || globalActions[act];
          if (fn && !el.disabled) { ev.preventDefault(); fn(el, ev); }
          return;
        }
        el = el.parentNode;
      }
    }, false);
    Island.goTitle();
  };

  window.Island = Island;
}(window, document));
