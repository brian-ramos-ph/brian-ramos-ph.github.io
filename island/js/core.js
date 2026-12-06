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
  // Spot positions in percent of the map box. The map art uses a 100 x 62 drawing space.
  var SPOTS = {
    reading: [26, 31], math: [65, 28], science: [83, 57],
    village: [49, 50], studio: [19, 66], plaza: [56, 82]
  };
  var MAPH = 62;
  function tone(lit, color, gray) { return lit ? color : gray; }
  // One small drawing per place, centered on 0,0 and about 12 units wide.
  var LANDMARKS = {
    reading: function (lit) {
      return '<rect x="-1.4" y="0" width="2.8" height="6" fill="' + tone(lit, '#8a5a2b', '#8d8d8d') + '"/>' +
        '<circle cx="-3.2" cy="-1.5" r="3.6" fill="' + tone(lit, '#4caf50', '#a9a9a9') + '"/>' +
        '<circle cx="3.2" cy="-1.5" r="3.6" fill="' + tone(lit, '#43a047', '#a2a2a2') + '"/>' +
        '<circle cx="0" cy="-4.4" r="4" fill="' + tone(lit, '#66bb6a', '#b4b4b4') + '"/>' +
        '<rect x="-1" y="2.4" width="2" height="3.6" rx="1" fill="' + tone(lit, '#4a2f14', '#6f6f6f') + '"/>' +
        '<rect x="-2.6" y="-4" width="2.2" height="1.6" fill="' + tone(lit, '#7b5cc4', '#8a8a8a') + '"/>' +
        '<rect x="0.6" y="-2.2" width="2.2" height="1.6" fill="' + tone(lit, '#ffd54f', '#c9c9c9') + '"/>';
    },
    math: function (lit) {
      var a = tone(lit, '#e8853a', '#8f8f8f'), b = tone(lit, '#fff3e0', '#d5d5d5');
      return '<rect x="-5" y="-1" width="10" height="7" fill="' + tone(lit, '#ffe0b2', '#bdbdbd') + '"/>' +
        '<path d="M-6 -1 L-4.5 -5 L4.5 -5 L6 -1 Z" fill="' + a + '"/>' +
        '<path d="M-3 -5 L-3.6 -1 L-1.2 -1 L-1 -5 Z M1 -5 L1.2 -1 L3.6 -1 L3 -5 Z" fill="' + b + '"/>' +
        '<rect x="-4" y="2" width="8" height="1.2" fill="' + tone(lit, '#8a5a2b', '#7d7d7d') + '"/>' +
        '<circle cx="-2.4" cy="1.1" r="1" fill="' + tone(lit, '#e53935', '#8a8a8a') + '"/>' +
        '<circle cx="0" cy="1.1" r="1" fill="' + tone(lit, '#fdd835', '#c2c2c2') + '"/>' +
        '<circle cx="2.4" cy="1.1" r="1" fill="' + tone(lit, '#7cb342', '#9c9c9c') + '"/>';
    },
    science: function (lit) {
      return '<circle cx="4" cy="-5" r="2.6" fill="' + tone(lit, '#ffca28', '#c4c4c4') + '"/>' +
        '<ellipse cx="-2" cy="-4.6" rx="3.6" ry="1.8" fill="' + tone(lit, '#ffffff', '#dcdcdc') + '"/>' +
        '<rect x="-6" y="3.6" width="12" height="2.4" rx="1" fill="' + tone(lit, '#795548', '#7f7f7f') + '"/>' +
        '<path d="M-4 3.6 L-4 0.4 M0 3.6 L0 -1 M4 3.6 L4 0.8" stroke="' + tone(lit, '#2e7d32', '#8c8c8c') + '" stroke-width="0.7" fill="none"/>' +
        '<circle cx="-4" cy="0" r="1.4" fill="' + tone(lit, '#ec407a', '#a6a6a6') + '"/>' +
        '<circle cx="0" cy="-1.6" r="1.6" fill="' + tone(lit, '#ffee58', '#cdcdcd') + '"/>' +
        '<circle cx="4" cy="0.4" r="1.4" fill="' + tone(lit, '#ab47bc', '#999999') + '"/>';
    },
    village: function (lit) {
      return '<rect x="-6" y="0" width="5.4" height="5.6" fill="' + tone(lit, '#fff8e1', '#cfcfcf') + '"/>' +
        '<path d="M-7 0 L-3.3 -3.6 L0.4 0 Z" fill="' + tone(lit, '#e05a7a', '#8e8e8e') + '"/>' +
        '<rect x="-4.2" y="2.4" width="1.8" height="3.2" fill="' + tone(lit, '#8a5a2b', '#777777') + '"/>' +
        '<rect x="0.8" y="-1.4" width="5.6" height="7" fill="' + tone(lit, '#e1f5fe', '#c4c4c4') + '"/>' +
        '<path d="M-0.2 -1.4 L3.6 -5.2 L7.4 -1.4 Z" fill="' + tone(lit, '#f4a340', '#9a9a9a') + '"/>' +
        '<rect x="2.6" y="0.4" width="2" height="2" fill="' + tone(lit, '#4fc3f7', '#aaaaaa') + '"/>';
    },
    studio: function (lit) {
      return '<rect x="-5" y="-2" width="10" height="8" rx="1" fill="' + tone(lit, '#e3f2fd', '#cacaca') + '"/>' +
        '<path d="M-6 -2 L0 -6 L6 -2 Z" fill="' + tone(lit, '#2f9bd6', '#8b8b8b') + '"/>' +
        '<ellipse cx="0" cy="2" rx="3.4" ry="2.6" fill="' + tone(lit, '#d7a86e', '#9d9d9d') + '"/>' +
        '<circle cx="-1.6" cy="1.2" r="0.7" fill="' + tone(lit, '#e53935', '#777777') + '"/>' +
        '<circle cx="0.2" cy="0.6" r="0.7" fill="' + tone(lit, '#fdd835', '#dddddd') + '"/>' +
        '<circle cx="1.8" cy="1.6" r="0.7" fill="' + tone(lit, '#1e88e5', '#858585') + '"/>' +
        '<circle cx="0" cy="3.2" r="0.7" fill="' + tone(lit, '#43a047', '#909090') + '"/>';
    },
    plaza: function (lit) {
      return '<ellipse cx="0" cy="3" rx="7" ry="3.4" fill="' + tone(lit, '#f0d58a', '#c6c6c6') + '"/>' +
        '<path d="M-4 3 L4 3" stroke="' + tone(lit, '#ffffff', '#e2e2e2') + '" stroke-width="0.5"/>' +
        '<path d="M0 3 L0 -4" stroke="' + tone(lit, '#6d4c41', '#7b7b7b') + '" stroke-width="0.6"/>' +
        '<path d="M0 -4 L4.4 -2.8 L0 -1.4 Z" fill="' + tone(lit, '#d6a62f', '#8f8f8f') + '"/>' +
        '<circle cx="-3.4" cy="1.6" r="1.3" fill="' + tone(lit, '#ffffff', '#dedede') + '" stroke="' + tone(lit, '#555', '#888') + '" stroke-width="0.3"/>';
    }
  };
  function palm(x, y, lit) {
    return '<g transform="translate(' + x + ' ' + y + ')">' +
      '<path d="M0 0 Q0.6 -2.6 0.2 -5" stroke="' + tone(lit, '#8a5a2b', '#8a8a8a') + '" stroke-width="0.7" fill="none"/>' +
      '<path d="M0.2 -5 Q-2.4 -6.2 -3.4 -4.2 M0.2 -5 Q2.8 -6.4 3.8 -4.2 M0.2 -5 Q-1 -7.6 -2.6 -7 M0.2 -5 Q1.6 -7.8 3 -6.8" stroke="' + tone(lit, '#2e9d4f', '#9c9c9c') + '" stroke-width="0.8" fill="none" stroke-linecap="round"/></g>';
  }
  Island.mapArt = function (lit, awake) {
    var any = awake > 0, all = awake >= 6, id, i, s = '', sx, sy;
    var c = SPOTS.village;
    s += '<rect x="0" y="0" width="100" height="' + MAPH + '" fill="' + tone(any, '#7fd0ea', '#b9c3c9') + '"/>';
    // waves and a little boat
    s += '<path d="M4 8 q2 -1.4 4 0 t4 0 M84 6 q2 -1.4 4 0 t4 0 M3 56 q2 -1.4 4 0 t4 0 M86 50 q2 -1.4 4 0 t4 0" stroke="' + tone(any, '#d9f3fb', '#d0d6da') + '" stroke-width="0.5" fill="none"/>';
    s += '<g transform="translate(91 14)"><path d="M-3 0 L3 0 L2 1.6 L-2 1.6 Z" fill="' + tone(any, '#8a5a2b', '#888') + '"/><path d="M0 0 L0 -4 L2.6 -0.6 Z" fill="' + tone(any, '#fff', '#ddd') + '"/></g>';
    // beach and land
    s += '<path d="M6 32 Q4 9 32 6 Q60 1 80 9 Q98 17 95 37 Q93 56 66 58 Q40 63 19 54 Q6 47 6 32 Z" fill="' + tone(any, '#f0e2a8', '#cfcfc7') + '"/>';
    s += '<path d="M11 32 Q10 13 34 10 Q60 6 77 13 Q92 20 90 36 Q88 51 64 53 Q40 57 22 50 Q11 44 11 32 Z" fill="' + ['#aab3a6', '#a3c79c', '#94cf8c', '#85d57d', '#76da70', '#69de64', '#5fe35c'][Math.min(awake, 6)] + '"/>';
    // mountain at the back
    s += '<path d="M38 20 L46 7 L54 20 Z" fill="' + tone(awake >= 2, '#7d9a7a', '#989898') + '"/><path d="M43.4 11.2 L46 7 L48.6 11.2 Q46 12.6 43.4 11.2 Z" fill="' + tone(awake >= 2, '#ffffff', '#d8d8d8') + '"/>';
    s += '<path d="M47 20 L53 11 L59 20 Z" fill="' + tone(awake >= 2, '#8fae8a', '#a6a6a6') + '"/>';
    // rainbow when every place has its color back
    if (all) {
      s += '<path d="M30 20 Q46 -2 62 20" stroke="#e53935" stroke-width="0.9" fill="none"/><path d="M31.4 20 Q46 0.4 60.6 20" stroke="#fdd835" stroke-width="0.9" fill="none"/><path d="M32.8 20 Q46 2.8 59.2 20" stroke="#43a047" stroke-width="0.9" fill="none"/><path d="M34.2 20 Q46 5.2 57.8 20" stroke="#1e88e5" stroke-width="0.9" fill="none"/>';
    }
    // paths from the village to every other place
    for (i = 0; i < Island.order.length; i++) {
      id = Island.order[i];
      if (id === 'village' || !SPOTS[id]) { continue; }
      sx = SPOTS[id][0]; sy = SPOTS[id][1] * MAPH / 100;
      s += '<path d="M' + c[0] + ' ' + (c[1] * MAPH / 100) + ' Q' + ((c[0] + sx) / 2 + 3) + ' ' + ((c[1] * MAPH / 100 + sy) / 2 - 2) + ' ' + sx + ' ' + sy + '" stroke="' + tone(lit[id] || lit.village, '#f7e9b5', '#c9c9c0') + '" stroke-width="1.4" stroke-dasharray="1.6 1.2" fill="none" stroke-linecap="round"/>';
    }
    s += palm(14, 38, any) + palm(88, 30, any) + palm(38, 55, any) + palm(74, 52, any) + palm(33, 13, any);
    // the six places
    for (i = 0; i < Island.order.length; i++) {
      id = Island.order[i];
      if (!SPOTS[id] || !LANDMARKS[id]) { continue; }
      s += '<g transform="translate(' + SPOTS[id][0] + ' ' + (SPOTS[id][1] * MAPH / 100 - 2.5) + ')">' +
        '<ellipse cx="0" cy="6.2" rx="7" ry="1.6" fill="rgba(0,0,0,0.12)"/>' + LANDMARKS[id](!!lit[id]) + '</g>';
    }
    return '<svg class="mapart" viewBox="0 0 100 ' + MAPH + '">' + s + '</svg>';
  };
  Island.goMap = function () {
    current = Island.goMap;
    var i, id, a, awake = 0, spots = '', total = 0, lit = {}, here, stars;
    for (i = 0; i < Island.order.length; i++) {
      id = Island.order[i];
      lit[id] = Island.chaptersDone(id) > 0;
      if (lit[id]) { awake++; }
    }
    for (i = 0; i < Island.order.length; i++) {
      id = Island.order[i]; a = Island.areas[id];
      if (!a || !SPOTS[id]) { continue; }
      total++;
      stars = Island.starsFor(id);
      spots += '<button class="spot' + (lit[id] ? ' lit' : '') + '" data-act="area" data-id="' + id + '" style="left:' + SPOTS[id][0] + '%;top:' + SPOTS[id][1] + '%">' +
        '<span class="spotname" style="background:' + (lit[id] ? a.color : '#8c8c8c') + '">' + esc(t(a.name)) +
        (stars ? ' <span class="spotstars">&#9733;' + stars + '</span>' : '') + '</span></button>';
    }
    here = SPOTS[Island.state.lastArea] || null;
    Island.show(
      '<div class="screen mapscreen">' + bar(t(L.title), '#35618f', 'title') +
      '<p class="hint">' + esc(t(L.mapHint)) + ' &nbsp; ' + esc(t(L.restored)) + ': ' + awake + ' / ' + total + '</p>' +
      '<div class="map">' + Island.mapArt(lit, awake) + spots +
      '<div class="mapme" style="' + (here ? 'left:' + (here[0] - 14) + '%;top:' + (here[1] - 13) + '%' : 'left:3%;top:74%') + '">' + Island.heroSvg(Island.state.hero, 56) + '</div>' +
      '</div></div>',
      { area: function (el) { Island.state.lastArea = el.getAttribute('data-id'); Island.save(); Island.goArea(el.getAttribute('data-id')); } });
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
