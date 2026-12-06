/* Isla Liwanag - reading, Filipino track (the Filipino Shelf). See ../BUILDING.md
   Story: a wind blew every word out of Lola Sela's Big Book. The syllables became
   fireflies. The player and Bibo, a baby firefly, bring the book back page by page.
   Teaches reading by syllables (pantig): vowels, syllable families, two- and
   three-syllable words, ng and mga, phrases, then short sentences.

   This file holds (1) a voice helper that turns Filipino spelling into something the
   English voice can say, (2) a small kit of mini-games, (3) the chapters.
   Its styles are in ../css/reading-fil.css, which this file loads by itself so that
   index.html does not need to change. Plain ES5 only. */
(function () {
  'use strict';
  var I = window.Island;
  if (!I) { return; }
  var esc = I.esc, cur = null;

  (function () {
    var l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = 'css/reading-fil.css';
    (document.getElementsByTagName('head')[0] || document.body).appendChild(l);
  }());

  /* ================= voice =================
     Filipino spelling is regular, so the respelling is worked out by rule:
     split a word into syllables, then spell each one the way an English voice reads it.
     bata -> bah-tah, payong -> pah-yohng, hangin -> hahng-een, mga -> mahng-ah        */
  var VOW = 'aeiou';
  var VS = { a: 'ah', e: 'eh', i: 'ee', o: 'oh', u: 'oo' };
  var AY = { '': 'eye', b: 'bye', m: 'my', t: 'tie', n: 'nigh', l: 'lie', k: 'kye', p: 'pie', s: 'sigh', h: 'high', d: 'dye', g: 'guy', w: 'why', r: 'rye', y: 'yai' };
  var AW = { '': 'ow', h: 'how', n: 'now', k: 'cow', p: 'pow', w: 'wow', d: 'dow', y: 'yow' };
  var FIX = { mga: 'mahng-ah', ng: 'nahng', oo: 'oh-oh', tala: 'tah-lah' };

  function units(w) {
    var u = [], i;
    for (i = 0; i < w.length; i++) {
      if (w.charAt(i) === 'n' && w.charAt(i + 1) === 'g') { u.push('ng'); i++; } else { u.push(w.charAt(i)); }
    }
    return u;
  }
  function isV(c) { return c.length === 1 && VOW.indexOf(c) >= 0; }
  // syl('kabayo') -> ['ka','ba','yo'];  syl('mangga') -> ['mang','ga']
  function syl(word) {
    var w = String(word).toLowerCase(), u, out = [], part = '', i, j, n, k;
    if (w === 'mga' || w === 'ng') { return [w]; }
    u = units(w);
    for (i = 0; i < u.length; i++) {
      part += u[i];
      if (!isV(u[i])) { continue; }
      n = 0; j = i + 1;
      while (j < u.length && !isV(u[j])) { n++; j++; }
      if (j >= u.length) { while (++i < u.length) { part += u[i]; } }
      else if (n > 1) { for (k = 0; k < n - 1; k++) { part += u[++i]; } }
      out.push(part); part = '';
    }
    if (part) { if (out.length) { out[out.length - 1] += part; } else { out.push(part); } }
    return out;
  }
  function respSyl(s) {
    var u = units(s), i = 0, on = '', v, co = '';
    while (i < u.length && !isV(u[i])) { on += u[i]; i++; }
    v = u[i] || ''; i++;
    while (i < u.length) { co += u[i]; i++; }
    if (!v) { return on; }
    if (on === 'g' && (v === 'e' || v === 'i')) { on = 'gh'; }
    if (v === 'a' && co === 'y') { return AY[on] || (on + 'eye'); }
    if (v === 'a' && co === 'w') { return AW[on] || (on + 'ao'); }
    if (v === 'o' && co === 'y') { return on + 'oy'; }
    return on + VS[v] + co;
  }
  function respWord(word) {
    var w = word.toLowerCase(), p, out = [], i, s;
    if (FIX[w]) { return FIX[w]; }
    p = syl(w);
    for (i = 0; i < p.length; i++) {
      s = p[i];
      // an English voice cannot start a syllable with "ng": lean it on the syllable before
      if (s.indexOf('ng') === 0 && s.length > 2) {
        if (out.length && /(ah|eh|ee|oh|oo)$/.test(out[out.length - 1])) { out[out.length - 1] += 'ng'; s = s.substring(2); }
        else { s = 'n' + s.substring(2); }
      }
      out.push(respSyl(s));
    }
    return out.join('-');
  }
  function resp(text) {
    return String(text).replace(/\{name\}|[A-Za-z]+/g, function (w) { return w.charAt(0) === '{' ? w : respWord(w); });
  }
  // Say a Filipino syllable, word or short phrase.
  function sayW(text) { I.say(text, 'fil', { say: resp(text) }); }
  function slow(word) { return syl(word).join('. ') + '.'; }

  function T(o) { return I.t(o); }
  function heroName() { var h = I.state.hero; return (h && h.name) ? h.name : I.L.explorer[I.state.lang]; }
  function rawOf(o) { return (typeof o === 'string') ? o : (o[I.state.lang] || o.en || ''); }
  // Lines may mark Filipino words inside English text with [brackets].
  function tx(o) { return esc(T(o)).replace(/\[([^\]]+)\]/g, '<b class="rf-w">$1</b>'); }
  function sayLine(o) {
    var raw = rawOf(o), nm = heroName();
    if (I.state.lang === 'fil') {
      raw = raw.replace(/[\[\]]/g, '');
      I.say(raw.split('{name}').join(nm), 'fil', { say: resp(raw).split('{name}').join(nm) });
    } else {
      I.say(raw.replace(/\[([^\]]+)\]/g, function (m, w) { return resp(w); }).split('{name}').join(nm), 'en');
    }
  }

  /* Small tones made by the device itself (no sound files). Silent if not supported. */
  var AC = null;
  function beep(f, d) {
    try {
      var C = window.AudioContext || window.webkitAudioContext, o, g, t;
      if (!C) { return; }
      if (!AC) { AC = new C(); }
      if (AC.resume && AC.state === 'suspended') { AC.resume(); }
      o = AC.createOscillator(); g = AC.createGain();
      o.type = 'sine'; o.frequency.value = f; g.gain.value = 0.1;
      o.connect(g); g.connect(AC.destination);
      t = AC.currentTime; o.start(t); o.stop(t + (d || 0.16));
    } catch (e) {}
  }
  var TONES = [262, 294, 330, 392, 440, 523];

  /* ================= pictures ================= */
  function e(n) { return '&#' + n + ';'; }
  function sv(inner) { return '<svg class="rf-sv" viewBox="0 0 100 100">' + inner + '</svg>'; }
  var SVG = {
    duck: sv('<ellipse cx="44" cy="64" rx="30" ry="21" fill="#ffd84a"/><circle cx="68" cy="38" r="16" fill="#ffd84a"/><path d="M81 35 L98 41 L81 47 Z" fill="#f08a24"/><circle cx="71" cy="34" r="3" fill="#222"/><path d="M28 62 Q42 50 56 64" stroke="#e0b21c" stroke-width="4" fill="none" stroke-linecap="round"/>'),
    rock: sv('<path d="M10 80 Q6 52 28 38 Q52 20 74 38 Q96 54 90 80 Z" fill="#9aa3ab"/><path d="M30 50 Q44 36 60 42" stroke="#c9d0d6" stroke-width="5" fill="none" stroke-linecap="round"/>'),
    bone: sv('<path d="M32 68 L68 32" stroke="#e9dcb8" stroke-width="13" stroke-linecap="round"/><circle cx="24" cy="66" r="10" fill="#e9dcb8"/><circle cx="34" cy="76" r="10" fill="#e9dcb8"/><circle cx="66" cy="24" r="10" fill="#e9dcb8"/><circle cx="76" cy="34" r="10" fill="#e9dcb8"/><path d="M32 68 L68 32" stroke="#b9a877" stroke-width="2"/>'),
    table: sv('<rect x="8" y="34" width="84" height="12" rx="4" fill="#b97f48"/><rect x="16" y="46" width="9" height="42" fill="#8f5d30"/><rect x="75" y="46" width="9" height="42" fill="#8f5d30"/>'),
    glass: sv('<path d="M26 14 L74 14 L66 88 L34 88 Z" fill="#e4f6ff" stroke="#8fb2c8" stroke-width="4"/><path d="M30 44 L70 44 L66 86 L34 86 Z" fill="#7fd0ea"/>'),
    can: sv('<rect x="26" y="18" width="48" height="66" rx="6" fill="#b9c3c9"/><rect x="26" y="34" width="48" height="32" fill="#e05a5a"/><ellipse cx="50" cy="19" rx="24" ry="6" fill="#dfe6ea"/>'),
    drum: sv('<rect x="20" y="40" width="60" height="42" fill="#e05a5a"/><ellipse cx="50" cy="82" rx="30" ry="9" fill="#c84646"/><ellipse cx="50" cy="40" rx="30" ry="9" fill="#fff3cf" stroke="#d6a62f" stroke-width="3"/><path d="M22 46 L36 78 L50 50 L64 78 L78 46" stroke="#ffe066" stroke-width="3" fill="none"/><path d="M14 10 L44 34 M86 10 L56 34" stroke="#8f5d30" stroke-width="5" stroke-linecap="round"/>'),
    ball: sv('<circle cx="50" cy="50" r="38" fill="#fff" stroke="#35618f" stroke-width="4"/><path d="M14 44 Q50 30 86 52 M40 14 Q52 50 30 82 M70 18 Q60 56 76 78" stroke="#ffb629" stroke-width="5" fill="none"/>'),
    racket: sv('<ellipse cx="38" cy="36" rx="24" ry="29" fill="#fff" stroke="#e05a7a" stroke-width="6" transform="rotate(-35 38 36)"/><path d="M26 22 L52 48 M20 34 L44 56 M34 14 L58 38" stroke="#f1b8c6" stroke-width="2"/><path d="M56 58 L84 88" stroke="#35618f" stroke-width="8" stroke-linecap="round"/>'),
    board: sv('<rect x="10" y="50" width="80" height="12" rx="6" fill="#e05a7a"/><circle cx="28" cy="70" r="8" fill="#35618f"/><circle cx="72" cy="70" r="8" fill="#35618f"/>'),
    chest: sv('<path d="M14 44 Q14 20 50 20 Q86 20 86 44 Z" fill="#a9713d"/><rect x="14" y="44" width="72" height="40" fill="#8f5d30"/><rect x="14" y="40" width="72" height="8" fill="#d6a62f"/><rect x="43" y="40" width="14" height="20" rx="3" fill="#ffe066"/><circle cx="50" cy="50" r="3" fill="#8f5d30"/>'),
    whistle: sv('<rect x="14" y="34" width="46" height="20" rx="6" fill="#ffb629"/><circle cx="64" cy="54" r="24" fill="#ffb629"/><circle cx="64" cy="54" r="9" fill="#8a5a00"/><rect x="24" y="26" width="16" height="8" fill="#8a5a00"/>'),
    bed: sv('<rect x="8" y="30" width="10" height="56" fill="#8f5d30"/><rect x="82" y="46" width="10" height="40" fill="#8f5d30"/><rect x="14" y="56" width="74" height="18" fill="#7fb7e6"/><rect x="18" y="44" width="26" height="14" rx="6" fill="#fff" stroke="#cfdde6" stroke-width="2"/>'),
    kite: sv('<path d="M50 6 L80 40 L50 78 L20 40 Z" fill="#e05a7a" stroke="#555" stroke-width="2"/><path d="M50 6 L50 78 M20 40 L80 40" stroke="#fff" stroke-width="2"/><path d="M50 78 Q40 86 52 92 Q62 96 54 99" stroke="#35618f" stroke-width="3" fill="none"/>'),
    fly: sv('<ellipse cx="28" cy="38" rx="22" ry="12" fill="#cfeeff" transform="rotate(-25 28 38)"/><ellipse cx="72" cy="38" rx="22" ry="12" fill="#cfeeff" transform="rotate(25 72 38)"/><ellipse cx="50" cy="66" rx="19" ry="24" fill="#ffd21f"/><circle cx="50" cy="36" r="18" fill="#5a3418"/><circle cx="43" cy="35" r="5" fill="#fff"/><circle cx="57" cy="35" r="5" fill="#fff"/><circle cx="44" cy="36" r="2.5" fill="#222"/><circle cx="58" cy="36" r="2.5" fill="#222"/>'),
    mango: sv('<path d="M22 56 Q22 26 52 22 Q84 22 84 50 Q82 80 50 82 Q24 80 22 56 Z" fill="#ffc533"/><path d="M52 22 Q54 12 64 10" stroke="#3fa66b" stroke-width="5" fill="none" stroke-linecap="round"/>')
  };
  // word: [English meaning, picture]
  var W = {
    aso: ['dog', e(128021)], elepante: ['elephant', e(128024)], ibon: ['bird', e(128038)], oso: ['bear', e(128059)], ubas: ['grapes', e(127815)],
    oo: ['yes', e(128077)],
    mama: ['mother', e(128105)], ama: ['father', e(128104)], mami: ['noodle soup', e(127836)], bibe: ['duck', SVG.duck], mumu: ['ghost', e(128123)], ubo: ['cough', e(128567)],
    bata: ['child', e(128103)], bato: ['stone', SVG.rock], buto: ['bone', SVG.bone], mata: ['eyes', e(128064)], mesa: ['table', SVG.table],
    tasa: ['cup', e(9749)], baso: ['glass', SVG.glass], lata: ['can', SVG.can], laso: ['ribbon', e(127872)], lobo: ['balloon', e(127880)],
    susi: ['key', e(128273)], tala: ['bright star', e(11088)], bota: ['boots', e(128098)], lola: ['grandmother', e(128117)], lolo: ['grandfather', e(128116)],
    saging: ['banana', e(127820)], kabayo: ['horse', e(128052)], kuko: ['nails', e(128133)], paa: ['feet', e(128099)], pusa: ['cat', e(128049)], pito: ['whistle', SVG.whistle],
    puso: ['heart', e(10084) + e(65039)], puno: ['tree', e(127795)], pulo: ['island', e(127965)], kama: ['bed', SVG.bed], kubo: ['hut', e(127969)], nota: ['music note', e(127925)],
    gitara: ['guitar', e(127928)], palaka: ['frog', e(128056)], regalo: ['gift', e(127873)], raketa: ['racket', SVG.racket], kamote: ['sweet potato', e(127840)],
    hangin: ['wind', e(128168)], payong: ['umbrella', e(9748)], langit: ['sky', e(9729) + e(65039)], singsing: ['ring', e(128141)], ilong: ['nose', e(128067)], bangka: ['boat', e(9973)],
    damit: ['dress', e(128087)], sapatos: ['shoes', e(128095)],
    kaibigan: ['friend', e(128107)], bahaghari: ['rainbow', e(127752)], saranggola: ['kite', SVG.kite], alitaptap: ['firefly', SVG.fly], kalabasa: ['squash', e(127875)], bulaklak: ['flower', e(127800)],
    sino: ['who', e(128100)], ano: ['what', e(10067)], saan: ['where', e(128205)],
    tuta: ['puppy', e(128054)], bola: ['ball', SVG.ball], sili: ['chili', e(127798)], labi: ['lips', e(128068)]
  };
  function it(x) {
    var w;
    if (typeof x !== 'string') { return x; }
    w = W[x] || ['', ''];
    return { f: x, e: w[0], p: w[1] };
  }
  function pic(x) { return '<span class="rf-pic">' + it(x).p + '</span>'; }
  function gl(x) { return '<span class="rf-gl">' + esc(it(x).e) + '</span>'; }
  function means(x) { var a = it(x); return '<b class="rf-w">' + esc(a.f) + '</b>' + (a.e ? ' = ' + a.p + ' ' + esc(a.e) : ''); }

  /* characters */
  var A = {};
  A.tala = I.art.tala;
  A.lola = '<svg class="art" width="150" height="150" viewBox="0 0 100 100">' +
    '<circle cx="50" cy="15" r="11" fill="#dcdce2"/>' +
    '<path d="M20 100 Q20 70 50 70 Q80 70 80 100 Z" fill="#8a4f9e"/><path d="M38 72 L50 86 L62 72" fill="#f3d9f7"/>' +
    '<circle cx="50" cy="44" r="24" fill="#d9a066"/>' +
    '<path d="M26 42 Q28 18 50 20 Q72 18 74 42 Q62 28 50 30 Q38 28 26 42 Z" fill="#dcdce2"/>' +
    '<circle cx="40" cy="46" r="7.5" fill="#fff" stroke="#5a3418" stroke-width="2"/><circle cx="60" cy="46" r="7.5" fill="#fff" stroke="#5a3418" stroke-width="2"/>' +
    '<path d="M47.5 46 L52.5 46" stroke="#5a3418" stroke-width="2"/>' +
    '<circle cx="40" cy="46" r="2.5" fill="#222"/><circle cx="60" cy="46" r="2.5" fill="#222"/>' +
    '<path d="M42 57 Q50 64 58 57" stroke="#7a3b2e" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>';
  function bibo(size, dim) {
    return '<svg class="art' + (dim ? '' : ' rf-glow') + '" width="' + size + '" height="' + size + '" viewBox="0 0 100 100">' +
      '<circle cx="50" cy="62" r="34" fill="#ffe066" opacity="' + (dim ? '0.15' : '0.45') + '"/>' +
      '<ellipse cx="28" cy="40" rx="20" ry="11" fill="#cfeeff" opacity="0.9" transform="rotate(-25 28 40)"/>' +
      '<ellipse cx="72" cy="40" rx="20" ry="11" fill="#cfeeff" opacity="0.9" transform="rotate(25 72 40)"/>' +
      '<ellipse cx="50" cy="66" rx="17" ry="20" fill="' + (dim ? '#c9b46a' : '#ffd21f') + '"/>' +
      '<circle cx="50" cy="38" r="17" fill="#5a3418"/>' +
      '<circle cx="43" cy="37" r="5" fill="#fff"/><circle cx="57" cy="37" r="5" fill="#fff"/>' +
      '<circle cx="44" cy="38" r="2.5" fill="#222"/><circle cx="58" cy="38" r="2.5" fill="#222"/>' +
      '<path d="M44 46 Q50 51 56 46" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<path d="M42 23 Q38 12 32 12 M58 23 Q62 12 68 12" stroke="#5a3418" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>';
  }
  A.bibo = bibo(150);
  A.biboDim = bibo(150, true);
  A.hangin = '<svg class="art" width="150" height="150" viewBox="0 0 100 100">' +
    '<circle cx="34" cy="52" r="20" fill="#dfeaf5"/><circle cx="56" cy="42" r="24" fill="#dfeaf5"/><circle cx="72" cy="56" r="17" fill="#dfeaf5"/><rect x="30" y="52" width="46" height="21" rx="10" fill="#dfeaf5"/>' +
    '<circle cx="48" cy="48" r="3.5" fill="#35618f"/><circle cx="64" cy="48" r="3.5" fill="#35618f"/>' +
    '<circle cx="56" cy="60" r="5" fill="#35618f"/>' +
    '<path d="M4 80 Q20 70 34 82 Q44 90 54 82 M10 92 Q24 86 36 93" stroke="#9cc7df" stroke-width="4" fill="none" stroke-linecap="round"/></svg>';
  function em(code, extra) { return '<span class="emoji">' + e(code) + (extra || '') + '</span>'; }
  A.book = em(128214);
  A.dark = '<span class="emoji rf-dark">' + e(128214) + '</span>';
  var NAMES = { tala: 'Tala', lola: 'Lola Sela', bibo: 'Bibo', hangin: 'Hangin', bibe: 'Bibe' };

  /* ================= the mini-game kit ================= */
  var L = {
    tapFirst: { en: 'Tap a word first.', fil: 'Pumili muna ng salita.' },
    pieceFirst: { en: 'Tap a new piece first.', fil: 'Pumili muna ng bagong pantig.' },
    notYet: { en: 'Not yet. Listen and try again.', fil: 'Hindi pa. Makinig at subukan ulit.' },
    says: { en: 'That one says', fil: 'Ang sabi niyan ay' },
    yes: { en: 'Yes!', fil: 'Tama!' },
    done: { en: 'Done', fil: 'Tapos' },
    song: { en: 'Play the song', fil: 'Patugtugin ang awit' },
    again: { en: 'Listen to the song again.', fil: 'Pakinggan ulit ang awit.' },
    yourTurn: { en: 'Your turn!', fil: 'Ikaw naman!' }
  };
  function $(id) { return document.getElementById(id); }
  function hearBtn() { return '<button class="btn hear rf-hear" id="rfHear" data-act="hear">&#128266; ' + esc(T(I.L.listen)) + '</button>'; }

  function scene(fn) {
    return { type: 'custom', render: function (el, api) {
      var S = { el: el, api: api, lines: [], hint: null, wrong: 0 };
      cur = S;
      api.on('line', function (b) {
        var l = S.lines[+b.getAttribute('data-k')];
        if (typeof l === 'function') { l(b); } else if (l) { sayLine(l); }
      });
      api.on('next', function () { api.done(); });
      S.line = function (o, cls) {
        S.lines.push(o);
        return '<button class="rf-line' + (cls ? ' ' + cls : '') + '" data-act="line" data-k="' + (S.lines.length - 1) + '">' + tx(o) + '<span class="rf-spk">&#128266;</span></button>';
      };
      S.draw = function (html) { el.innerHTML = '<div class="rf">' + html + '</div>'; };
      S.next = function () { return '<div class="row"><button class="btn big go" id="rfNext" data-act="next">' + esc(T(I.L.next)) + ' &#9654;</button></div>'; };
      S.alive = function () { return cur === S && $('custom') === el; };
      S.later = function (ms, f) { window.setTimeout(function () { if (S.alive()) { f(); } }, ms); };
      S.fb = function (html, good) { var f = $('rfFb'); if (f) { f.className = 'feedback' + (good ? ' good' : ''); f.innerHTML = html; } };
      // a wrong try: count it, and after two in a row show where to tap
      S.showHint = function () {
        var h = (S.wrong >= 2 && S.hint) ? S.hint() : null;
        if (h && h.className.indexOf('rf-hint') < 0) { h.className += ' rf-hint'; }
      };
      S.miss = function () { api.mistake(); S.wrong++; S.showHint(); };
      fn(S, api);
    } };
  }
  // Used by the after-two-mistakes hint, and handy when testing.
  I.rfHint = function () { return (cur && cur.alive() && cur.hint) ? cur.hint() : null; };

  /* talk: someone speaks. Tap the line to hear it. */
  function talk(who, art, en, fil) {
    return scene(function (S) {
      S.draw('<div class="stage rf-stage">' + art + '</div>' +
        '<div class="bubble rf-bub"><b class="who">' + esc(NAMES[who] || who) + '</b>' + S.line({ en: en, fil: fil }, 'rf-talk') + '</div>' + S.next());
    });
  }

  /* imagine: an open question about feelings. Every answer is welcome. */
  function imagine(art, prompt, options) {
    return scene(function (S, api) {
      var chosen = -1;
      function draw() {
        var i, h;
        S.lines = [];
        h = (art ? '<div class="stage small rf-stage">' + art + '</div>' : '') + S.line(prompt) + '<div class="rf-feels">';
        for (i = 0; i < options.length; i++) {
          h += '<button class="rf-feel rf-a' + (chosen === i ? ' on' : '') + '" data-act="feel" data-i="' + i + '"><span class="rf-face">' + e(options[i].face) + '</span>' + tx(options[i]) + '</button>';
        }
        h += '</div>';
        if (chosen >= 0) { h += S.line(options[chosen].reply, 'rf-reply') + S.next(); }
        S.draw(h);
      }
      S.hint = function () { return chosen >= 0 ? $('rfNext') : S.el.querySelector('.rf-feel'); };
      api.on('feel', function (b) { chosen = +b.getAttribute('data-i'); sayLine(options[chosen]); draw(); });
      draw();
    });
  }

  /* family: wake five fireflies. With a consonant, each vowel joins it: m + a = ma. */
  var ANCH = { a: 'aso', e: 'elepante', i: 'ibon', o: 'oso', u: 'ubas',
    ma: 'mama', me: 'mesa', mu: 'mumu', ba: 'bata', bi: 'bibe', bo: 'bola', bu: 'buto',
    sa: 'saging', si: 'sili', su: 'susi', ta: 'tasa', tu: 'tuta', ka: 'kabayo', ku: 'kuko', pa: 'paa', pu: 'pusa', pi: 'pito' };
  function family(c, prompt, endLine) {
    return scene(function (S, api) {
      var V = ['a', 'e', 'i', 'o', 'u'], seen = {}, n = 0, now = '';
      function draw() {
        var i, s, a, h;
        S.lines = [];
        h = S.line(prompt) + '<div class="rf-sky rf-fam"><div class="rf-show">';
        if (now) {
          a = ANCH[now];
          h += '<button class="rf-bigsyl" data-act="again">' + (c ? '<i>' + esc(c) + '</i> + <i>' + esc(now.substring(c.length)) + '</i> = ' : '') + '<b>' + esc(now) + '</b></button>';
          if (a) { h += '<button class="rf-anch" data-act="anch">' + pic(a) + ' <b>' + esc(a.substring(0, now.length)) + '</b>' + esc(a.substring(now.length)) + ' ' + gl(a) + '</button>'; }
        } else {
          h += '<span class="rf-zzz">z z z</span>';
        }
        h += '</div><div class="rf-flies">';
        for (i = 0; i < 5; i++) {
          s = c + V[i];
          h += '<button class="rf-fly rf-a rf-d' + (i % 4) + (seen[s] ? '' : ' rf-asleep') + '" id="rfV' + i + '" data-act="v" data-i="' + i + '">' + esc(seen[s] ? s : V[i]) + '</button>';
        }
        h += '</div></div>';
        if (n >= 5) { h += S.line(endLine || L.yes, 'rf-reply') + S.next(); }
        S.draw(h);
      }
      S.hint = function () {
        var i;
        for (i = 0; i < 5; i++) { if (!seen[c + V[i]]) { return $('rfV' + i); } }
        return $('rfNext');
      };
      api.on('v', function (b) {
        var i = +b.getAttribute('data-i'), s = c + V[i];
        if (!seen[s]) { seen[s] = true; n++; }
        now = s; beep(TONES[i], 0.12); draw();
        sayW(ANCH[s] ? s + '. ' + ANCH[s] : s);
      });
      api.on('again', function () { sayW(now); });
      api.on('anch', function () { sayW(ANCH[now]); });
      draw();
    });
  }

  /* catchGame: hear a syllable (or word), tap the firefly that carries it. */
  function catchGame(o) {
    return scene(function (S, api) {
      var targets = o.fixed ? o.targets.slice(0) : I.shuffle(o.targets), r = 0, got = [], lock = false, pool = [];
      function jar() {
        var i, h = '<div class="rf-jar"><span class="rf-jarlid"></span>';
        for (i = 0; i < targets.length; i++) { h += '<span class="rf-chip' + (i < got.length ? ' on' : '') + '">' + (i < got.length ? esc(got[i]) : '&nbsp;') + '</span>'; }
        return h + '</div>';
      }
      function draw() {
        var i, h, fin = r >= targets.length;
        S.lines = []; S.wrong = 0; lock = false;
        pool = I.shuffle(o.pool);
        h = S.line(o.prompt) + '<div class="rf-sky">';
        if (!fin) {
          h += hearBtn() + '<div class="rf-flies">';
          for (i = 0; i < pool.length; i++) {
            h += '<button class="rf-fly rf-a rf-d' + (i % 4) + (pool[i].length > 3 ? ' rf-long' : '') + (pool[i].length > 5 ? ' rf-xlong' : '') + '" id="rfF' + i + '" data-act="fly" data-i="' + i + '">' + esc(pool[i]) + '</button>';
          }
          h += '</div>';
        } else { h += '<div class="rf-show">' + bibo(120) + '</div>'; }
        h += '</div>' + jar() + '<p class="feedback' + (fin ? ' good' : '') + '" id="rfFb">' + (fin ? tx(o.end || I.L.great) : '') + '</p>' + (fin ? S.next() : '');
        S.draw(h);
      }
      S.hint = function () {
        var i;
        if (r >= targets.length) { return $('rfNext'); }
        if (lock) { return null; }
        for (i = 0; i < pool.length; i++) { if (pool[i] === targets[r]) { return $('rfF' + i); } }
        return null;
      };
      api.on('hear', function () { if (r < targets.length) { sayW(targets[r]); } });
      api.on('fly', function (b) {
        var s = pool[+b.getAttribute('data-i')];
        if (lock || r >= targets.length) { return; }
        if (s === targets[r]) {
          lock = true; got.push(s); r++;
          b.className += ' rf-caught'; beep(660, 0.12);
          sayW(s);
          S.fb(tx(L.yes) + ' <b class="rf-w">' + esc(s) + '</b>', true);
          S.later(1100, function () { draw(); if (r < targets.length) { sayW(targets[r]); } });
        } else {
          S.miss();
          b.className += ' rf-no'; b.disabled = true;
          sayW(s);
          S.fb(tx(L.says) + ' <b class="rf-w">' + esc(s) + '</b>. ' + tx(I.L.again));
        }
      });
      draw();
      sayW(targets[0]);
    });
  }

  /* build: tap the pieces in order so the mover can cross to the picture.
     o.w word (or phrase item), o.extra look-alike pieces, o.ghost shows faint letters to copy,
     o.mv the mover's picture, o.skin a css class for the path. */
  function build(o) {
    return scene(function (S, api) {
      var item = it(o.w), parts = o.parts || (item.f.indexOf(' ') > 0 ? item.f.split(' ') : syl(item.f));
      var tiles = [], pos = 0, i, all = parts.concat(o.extra || []), n = parts.length, sentence = item.f.indexOf(' ') > 0;
      for (i = 0; i < all.length; i++) { tiles.push({ t: all[i], used: false }); }
      tiles = I.shuffle(tiles);
      function mvArt() { return typeof o.mv === 'function' ? o.mv() : (o.mv || bibo(64)); }
      function mover(at) { return '<span class="rf-mv">' + (pos === at ? mvArt() : '') + '</span>'; }
      function draw(note, good) {
        var k, h, fin = pos >= n;
        S.lines = [];
        h = S.line(o.prompt) + '<div class="rf-path rf-' + (o.skin || 'night') + (sentence ? ' rf-sent' : '') + '">' + hearBtn() + '<div class="rf-track">' +
          '<span class="rf-cell rf-bank">' + mover(0) + '<span class="rf-st">&nbsp;</span></span>';
        for (k = 0; k < n; k++) {
          h += '<span class="rf-cell">' + mover(fin ? -1 : k + 1) + '<span class="rf-st' + (k < pos ? ' full' : '') + (fin ? ' good' : '') + '">' +
            (k < pos ? esc(parts[k]) : (o.ghost ? '<i>' + esc(parts[k]) + '</i>' : '&nbsp;')) + '</span></span>';
        }
        h += '<span class="rf-cell rf-goal">' + (fin ? '<span class="rf-mv rf-hop">' + mvArt() + '</span>' : '<span class="rf-mv"></span>') +
          '<span class="rf-st rf-end">' + item.p + '</span></span></div>' +
          '<div class="rf-glrow">' + esc(item.e) + '</div></div><div class="rf-tiles">';
        for (k = 0; k < tiles.length; k++) {
          h += '<button class="btn tile rf-tile rf-a' + (tiles[k].used ? ' rf-used' : '') + '" id="rfT' + k + '" data-act="tile" data-i="' + k + '"' + (tiles[k].used || fin ? ' disabled' : '') + '>' + esc(tiles[k].t) + '</button>';
        }
        h += '</div><p class="feedback' + (good || fin ? ' good' : '') + '" id="rfFb">' + (fin ? means(item) : (note || '')) + '</p>' + (fin ? S.next() : '');
        S.draw(h);
      }
      S.hint = function () {
        var k;
        if (pos >= n) { return $('rfNext'); }
        for (k = 0; k < tiles.length; k++) { if (!tiles[k].used && tiles[k].t === parts[pos]) { return $('rfT' + k); } }
        return null;
      };
      api.on('hear', function () { sayW(item.f); });
      api.on('tile', function (b) {
        var tile = tiles[+b.getAttribute('data-i')];
        if (pos >= n || tile.used) { return; }
        if (tile.t === parts[pos]) {
          tile.used = true; pos++; S.wrong = 0; beep(TONES[Math.min(pos, 5)], 0.12);
          draw();
          sayW(pos >= n ? item.f : tile.t);
        } else {
          S.miss();
          b.className += ' rf-no';
          sayW(tile.t);
          S.fb(tx(L.says) + ' <b class="rf-w">' + esc(tile.t) + '</b>. ' + tx(I.L.again));
          S.later(700, function () { b.className = b.className.replace(' rf-no', ''); });
        }
      });
      draw();
      sayW(item.f);
    });
  }

  /* quest: several quick rounds of "find the right one" inside a story task.
     kinds: 'w2p' read a word, tap its picture.   'p2w' see a picture, tap its word.
            'h2w' hear a word, tap it.            'fill' give a word its missing syllable.
     o.track {mv, goal} draws a road the mover travels, one step per round. */
  function quest(o) {
    return scene(function (S, api) {
      var rounds = (typeof o.rounds === 'function') ? o.rounds() : o.rounds, r = 0, n = rounds.length, opts = [], lock = false, R = null;
      function make() {
        var q = rounds[r], kind = q.k || o.k || 'p2w', a = it(q.a), i, list = [], parts = null, miss = 0, b;
        if (kind === 'fill') {
          parts = q.parts || syl(a.f); miss = (q.miss === undefined) ? parts.length - 1 : q.miss;
          list.push({ t: parts[miss], ok: true });
          for (i = 0; i < q.o.length; i++) { list.push({ t: q.o[i] }); }
        } else {
          list.push({ t: a.f, it: a, ok: true });
          for (i = 0; i < q.o.length; i++) { b = it(q.o[i]); list.push({ t: b.f, it: b }); }
        }
        opts = I.shuffle(list);
        R = { kind: kind, a: a, parts: parts, miss: miss, q: q };
      }
      function track() {
        var i, h = '<div class="rf-road">';
        for (i = 0; i <= n; i++) {
          h += '<span class="rf-step' + (i < r ? ' past' : '') + '">' + (i === r ? '<span class="rf-rider">' + (typeof o.track.mv === 'function' ? o.track.mv() : o.track.mv) + '</span>' : (i === n ? o.track.goal : '&nbsp;')) + '</span>';
        }
        return h + '</div>';
      }
      function card(solved) {
        var a = R.a, i, h = '<div class="rf-card">';
        if (R.kind === 'ask') {
          h += '<button class="rf-cword rf-tap rf-small" data-act="hear">' + esc(R.q.q) + ' <span class="rf-spk">&#128266;</span></button><span class="rf-gl">' + esc(R.q.qe) + '</span>';
        } else if (R.kind === 'w2p') {
          h += '<button class="rf-cword rf-tap' + (a.f.length > 9 ? ' rf-small' : '') + '" data-act="hear">' + esc(a.f) + ' <span class="rf-spk">&#128266;</span></button>';
        } else if (R.kind === 'h2w') {
          h += '<button class="rf-bigear" id="rfHear" data-act="hear">&#128266;</button>';
          if (solved) { h += '<div class="rf-cword">' + a.p + ' ' + esc(a.f) + '</div>'; }
        } else {
          h += '<span class="rf-cpic">' + a.p + '</span><span class="rf-gl">' + esc(a.e) + '</span>';
          if (R.kind === 'fill') {
            h += '<div class="rf-cword' + (a.f.indexOf(' ') > 0 ? ' rf-small rf-sp' : '') + '">';
            for (i = 0; i < R.parts.length; i++) { h += (i === R.miss && !solved) ? '<span class="rf-blank">&nbsp;</span>' : '<span' + (i === R.miss ? ' class="rf-w"' : '') + '>' + esc(R.parts[i]) + '</span>'; }
            h += '</div>';
          }
          h += '<button class="btn hear rf-hear" id="rfHear" data-act="hear">&#128266;</button>';
        }
        return h + '</div>';
      }
      function draw() {
        var i, h, fin = r >= n;
        S.lines = []; lock = false; S.wrong = 0;
        h = S.line(o.prompt) + '<div class="rf-quest rf-' + (o.skin || 'plain') + '">' + (o.track ? track() : '');
        if (!fin) {
          make();
          h += (o.deco || '') + '<div id="rfCard">' + card(false) + '</div><div class="rf-opts">';
          for (i = 0; i < opts.length; i++) {
            h += '<button class="rf-opt rf-a' + (R.kind === 'w2p' ? ' rf-popt' : '') + (opts[i].t.length > 9 && R.kind !== 'w2p' ? ' rf-small' : '') + '" id="rfO' + i + '" data-act="opt" data-i="' + i + '">' + (R.kind === 'w2p' ? opts[i].it.p : esc(opts[i].t)) + '</button>';
          }
          h += '</div>';
        } else { h += '<div class="rf-show">' + (o.endArt || bibo(120)) + '</div>'; }
        h += '</div><p class="feedback' + (fin ? ' good' : '') + '" id="rfFb">' + (fin ? tx(o.end || I.L.great) : '') + '</p>' + (fin ? S.next() : '');
        S.draw(h);
      }
      function hear() { if (R && r < n) { sayW(R.kind === 'ask' ? R.q.q : R.a.f); } }
      S.hint = function () {
        var i;
        if (r >= n) { return $('rfNext'); }
        if (lock) { return null; }
        for (i = 0; i < opts.length; i++) { if (opts[i].ok) { return $('rfO' + i); } }
        return null;
      };
      api.on('hear', hear);
      api.on('opt', function (b) {
        var op = opts[+b.getAttribute('data-i')];
        if (lock || r >= n) { return; }
        if (op.ok) {
          lock = true; b.className += ' good'; beep(660, 0.12);
          $('rfCard').innerHTML = card(true);
          sayW(R.a.f);
          S.fb(means(R.a), true);
          r++;
          S.later(1500, function () { draw(); if (r < n && R.kind !== 'w2p' && R.kind !== 'ask') { hear(); } });
        } else {
          S.miss();
          b.className += ' bad'; b.disabled = true;
          sayW(op.t);
          S.fb(op.it ? means(op.it) + '. ' + tx(I.L.again) : tx(L.says) + ' <b class="rf-w">' + esc(op.t) + '</b>. ' + tx(I.L.again));
        }
      });
      draw();
      if (R.kind !== 'w2p' && R.kind !== 'ask') { hear(); }
    });
  }

  /* match: put the word tags back on the things. Tap a word, then its picture. */
  function match(o) {
    return scene(function (S, api) {
      var words = o.words, tags = I.shuffle(words), sel = -1, done = {}, left = words.length;
      function draw(note, good) {
        var i, h, fin = left === 0;
        S.lines = [];
        h = S.line(o.prompt) + '<div class="rf-shelf">';
        for (i = 0; i < words.length; i++) {
          h += '<button class="rf-thing rf-a' + (done[words[i]] ? ' good' : '') + '" id="rfP' + i + '" data-act="thing" data-i="' + i + '">' + pic(words[i]) + gl(words[i]) +
            '<span class="rf-lab">' + (done[words[i]] ? esc(words[i]) : '&nbsp;') + '</span></button>';
        }
        h += '</div><div class="rf-tags">';
        for (i = 0; i < tags.length; i++) {
          if (!done[tags[i]]) { h += '<button class="rf-tag rf-a' + (sel === i ? ' on' : '') + '" id="rfG' + i + '" data-act="tag" data-i="' + i + '">' + esc(tags[i]) + '</button>'; }
        }
        h += '</div><p class="feedback' + (good || fin ? ' good' : '') + '" id="rfFb">' + (fin ? tx(o.end || I.L.great) : (note || '')) + '</p>' + (fin ? S.next() : '');
        S.draw(h);
      }
      S.hint = function () {
        var i;
        if (left === 0) { return $('rfNext'); }
        if (sel < 0) { for (i = 0; i < tags.length; i++) { if (!done[tags[i]]) { return $('rfG' + i); } } }
        for (i = 0; i < words.length; i++) { if (words[i] === tags[sel]) { return $('rfP' + i); } }
        return null;
      };
      api.on('tag', function (b) { sel = +b.getAttribute('data-i'); sayW(tags[sel]); draw(); });
      api.on('thing', function (b) {
        var w = words[+b.getAttribute('data-i')], tg;
        if (done[w]) { sayW(w); return; }
        if (sel < 0) { draw(tx(L.tapFirst)); return; }
        tg = tags[sel]; sel = -1;
        if (tg === w) { done[w] = true; left--; S.wrong = 0; beep(660, 0.12); sayW(w); draw(means(w), true); }
        else { S.miss(); sayW(tg); draw(means(tg) + '. ' + tx(I.L.again)); S.showHint(); }
      });
      draw();
    });
  }

  /* swap: change one syllable to turn a word into a new word (bata -> bato -> buto). */
  function swap(o) {
    return scene(function (S, api) {
      var chain = o.chain, k = 0, parts = syl(chain[0]), sel = -1, tiles = [], need = '', at = 0, lock = false;
      function setup() {
        var tp, i;
        if (k >= chain.length - 1) { return; }
        tp = syl(chain[k + 1]);
        for (i = 0; i < tp.length; i++) { if (tp[i] !== parts[i]) { at = i; need = tp[i]; } }
        tiles = I.shuffle([need].concat(o.d[k]));
        sel = -1; lock = false;
      }
      function draw(note, good) {
        var i, h, fin = k >= chain.length - 1, now = parts.join(''), tg = fin ? null : it(chain[k + 1]);
        S.lines = [];
        h = S.line(o.prompt) + '<div class="rf-magic"><div class="rf-mrow"><span class="rf-mside">' + pic(now) + gl(now) + '<span class="rf-slots">';
        for (i = 0; i < parts.length; i++) {
          h += '<button class="rf-slot rf-a' + (sel >= 0 ? ' rf-ask' : '') + (fin ? ' good' : '') + '" id="rfS' + i + '" data-act="slot" data-i="' + i + '">' + esc(parts[i]) + '</button>';
        }
        h += '</span></span>';
        if (!fin) {
          h += '<span class="rf-arrow">&#10140;</span><span class="rf-mside rf-want">' + '<span class="rf-pic">' + tg.p + '</span><span class="rf-gl">' + esc(tg.e) + '</span>' +
            '<button class="btn hear rf-hear" id="rfHear" data-act="hear">&#128266;</button></span>';
        }
        h += '</div></div>';
        if (!fin) {
          h += '<div class="rf-tiles">';
          for (i = 0; i < tiles.length; i++) { h += '<button class="btn tile rf-tile rf-a' + (sel === i ? ' on' : '') + '" id="rfT' + i + '" data-act="tile" data-i="' + i + '">' + esc(tiles[i]) + '</button>'; }
          h += '</div>';
        }
        h += '<p class="feedback' + (good || fin ? ' good' : '') + '" id="rfFb">' + (fin ? tx(o.end || I.L.great) : (note || '')) + '</p>' + (fin ? S.next() : '');
        S.draw(h);
      }
      S.hint = function () {
        var i;
        if (k >= chain.length - 1) { return $('rfNext'); }
        if (lock) { return null; }
        if (sel >= 0 && tiles[sel] === need) { return $('rfS' + at); }
        for (i = 0; i < tiles.length; i++) { if (tiles[i] === need) { return $('rfT' + i); } }
        return null;
      };
      api.on('hear', function () { if (k < chain.length - 1) { sayW(chain[k + 1]); } });
      api.on('tile', function (b) { if (lock) { return; } sel = +b.getAttribute('data-i'); sayW(tiles[sel]); draw(); });
      api.on('slot', function (b) {
        var i = +b.getAttribute('data-i'), tryParts, word;
        if (lock || k >= chain.length - 1) { return; }
        if (sel < 0) { sayW(parts[i]); draw(tx(L.pieceFirst)); return; }
        tryParts = parts.slice(0); tryParts[i] = tiles[sel]; word = tryParts.join('');
        if (word === chain[k + 1]) {
          parts = tryParts; k++; S.wrong = 0; lock = true; beep(660, 0.12);
          sayW(word);
          sel = -1; draw(means(word), true);
          if (k < chain.length - 1) { S.later(1600, function () { setup(); draw(); sayW(chain[k + 1]); }); }
        } else {
          S.miss(); sel = -1;
          sayW(word);
          draw('<b class="rf-w">' + esc(word) + '</b>? ' + tx(L.notYet));
          S.showHint();
        }
      });
      setup(); draw();
      sayW(chain[1]);
    });
  }

  /* drum: tap the drum once for each syllable of the word, then tap Done. */
  function drum(o) {
    return scene(function (S, api) {
      var r = 0, n = o.words.length, beats = 0, lock = false;
      function dots() { var i, h = ''; for (i = 0; i < beats; i++) { h += '<span class="rf-beat"></span>'; } return h || '&nbsp;'; }
      function draw(split) {
        var h, fin = r >= n, a = fin ? null : it(o.words[r]);
        S.lines = [];
        h = S.line(o.prompt) + '<div class="rf-band">';
        if (!fin) {
          h += '<div class="rf-card"><span class="rf-cpic">' + a.p + '</span><span class="rf-gl">' + esc(a.e) + '</span>' +
            '<button class="rf-cword rf-tap" data-act="hear">' + esc(split ? syl(a.f).join(' · ') : a.f) + ' <span class="rf-spk">&#128266;</span></button></div>' +
            '<div class="rf-beats" id="rfBeats">' + dots() + '</div>' +
            '<button class="rf-drum rf-a" id="rfDrum" data-act="beat">' + SVG.drum + '</button>' +
            '<button class="btn go rf-ok" id="rfOk" data-act="ok">&#10004; ' + esc(T(L.done)) + '</button>';
        } else { h += '<div class="rf-show">' + (o.endArt || em(127926)) + '</div>'; }
        h += '</div><p class="feedback' + (fin ? ' good' : '') + '" id="rfFb">' + (fin ? tx(o.end || I.L.great) : '') + '</p>' + (fin ? S.next() : '');
        S.draw(h);
      }
      S.hint = function () {
        if (r >= n) { return $('rfNext'); }
        if (lock) { return null; }
        return beats < syl(o.words[r]).length ? $('rfDrum') : $('rfOk');
      };
      api.on('hear', function () { if (r < n) { sayW(o.words[r]); } });
      api.on('beat', function () {
        if (lock || r >= n || beats >= 6) { return; }
        beats++; beep(150, 0.09);
        $('rfBeats').innerHTML = dots();
      });
      api.on('ok', function () {
        var w = o.words[r], p = syl(w);
        if (lock || r >= n) { return; }
        if (beats === p.length) {
          lock = true; S.wrong = 0; draw(true); sayW(slow(w));
          S.fb(tx(L.yes) + ' ' + p.length + ' : ' + esc(p.join(' - ')), true);
          S.later(2200, function () { r++; beats = 0; lock = false; draw(); if (r < n) { sayW(o.words[r]); } });
        } else {
          S.miss(); beats = 0; $('rfBeats').innerHTML = dots();
          sayW(slow(w));
          S.fb(tx(L.notYet));
        }
      });
      draw();
      sayW(o.words[0]);
    });
  }

  /* memory: find the pairs, a word and its picture. Turning cards is never a mistake. */
  function memory(o) {
    return scene(function (S, api) {
      var cards = [], open = [], left = o.words.length, lock = false, i;
      for (i = 0; i < o.words.length; i++) { cards.push({ w: o.words[i], k: 'w' }); cards.push({ w: o.words[i], k: 'p' }); }
      cards = I.shuffle(cards);
      function isOpen(i) { return open[0] === i || open[1] === i; }
      function draw(note) {
        var i, c, up, h, fin = left === 0;
        S.lines = [];
        h = S.line(o.prompt) + '<div class="rf-mem">';
        for (i = 0; i < cards.length; i++) {
          c = cards[i]; up = c.found || isOpen(i);
          h += '<button class="rf-mcard rf-a' + (up ? ' up' : '') + (c.found ? ' good' : '') + '" id="rfM' + i + '" data-act="card" data-i="' + i + '">' +
            (up ? (c.k === 'w' ? '<b>' + esc(c.w) + '</b>' : pic(c.w) + gl(c.w)) : '<span class="rf-back">?</span>') + '</button>';
        }
        h += '</div><p class="feedback good" id="rfFb">' + (fin ? tx(o.end || I.L.great) : (note || '')) + '</p>' + (fin ? S.next() : '');
        S.draw(h);
      }
      S.hint = function () {
        var i;
        if (left === 0) { return $('rfNext'); }
        if (lock) { return null; }
        for (i = 0; i < cards.length; i++) {
          if (cards[i].found || isOpen(i)) { continue; }
          if (open.length === 0 || cards[i].w === cards[open[0]].w) { return $('rfM' + i); }
        }
        return null;
      };
      api.on('card', function (b) {
        var i = +b.getAttribute('data-i'), c = cards[i], d;
        if (c.found) { sayW(c.w); return; }
        if (lock || isOpen(i)) { return; }
        open.push(i);
        if (c.k === 'w' || open.length === 2) { sayW(c.w); }
        if (open.length < 2) { draw(); return; }
        d = cards[open[0]];
        if (d.w === c.w) { d.found = c.found = true; left--; open = []; beep(660, 0.12); draw(means(c.w)); }
        else { lock = true; draw(); S.later(1300, function () { open = []; lock = false; draw(); }); }
      });
      draw();
    });
  }

  /* simon: the lanterns play a short song of sounds. Tap them back in the same order. */
  function simon(o) {
    return scene(function (S, api) {
      var keys = o.keys, r = 0, p = 0, playing = false;
      function lit(i) {
        var b = $('rfL' + i);
        if (!b) { return; }
        b.className += ' on';
        S.later(520, function () { var x = $('rfL' + i); if (x) { x.className = x.className.replace(' on', ''); } });
      }
      function idx(k) { var i; for (i = 0; i < keys.length; i++) { if (keys[i] === k) { return i; } } return 0; }
      function play() {
        var seq = o.seqs[r], i;
        if (playing || r >= o.seqs.length) { return; }
        playing = true; p = 0;
        function one(j) {
          S.later(j * 950, function () { var x = idx(seq[j]); lit(x); beep(TONES[x % 6], 0.2); sayW(seq[j]); });
        }
        for (i = 0; i < seq.length; i++) { one(i); }
        S.later(seq.length * 950, function () { playing = false; S.fb(tx(L.yourTurn), true); });
      }
      function draw() {
        var i, h, fin = r >= o.seqs.length;
        S.lines = []; S.wrong = 0;
        h = S.line(o.prompt) + '<div class="rf-sky rf-song">';
        if (!fin) { h += '<button class="btn hear rf-hear" id="rfHear" data-act="hear">&#127925; ' + esc(T(L.song)) + '</button>'; }
        h += '<div class="rf-flies">';
        for (i = 0; i < keys.length; i++) { h += '<button class="rf-fly rf-lan rf-a' + (keys[i].length > 3 ? ' rf-long' : '') + (fin ? ' on' : '') + '" id="rfL' + i + '" data-act="lan" data-i="' + i + '">' + esc(keys[i]) + '</button>'; }
        h += '</div><div class="rf-songdots">';
        for (i = 0; i < o.seqs.length; i++) { h += '<span class="rf-note' + (i < r ? ' on' : '') + '">&#9834;</span>'; }
        h += '</div></div><p class="feedback' + (fin ? ' good' : '') + '" id="rfFb">' + (fin ? tx(o.end || I.L.great) : '') + '</p>' + (fin ? S.next() : '');
        S.draw(h);
      }
      S.hint = function () {
        if (r >= o.seqs.length) { return $('rfNext'); }
        if (playing) { return null; }
        return $('rfL' + idx(o.seqs[r][p]));
      };
      api.on('hear', play);
      api.on('lan', function (b) {
        var i = +b.getAttribute('data-i'), seq;
        if (playing || r >= o.seqs.length) { return; }
        seq = o.seqs[r];
        lit(i); beep(TONES[i % 6], 0.2); sayW(keys[i]);
        if (keys[i] === seq[p]) {
          p++;
          if (p >= seq.length) {
            r++; p = 0; playing = true;
            S.fb(tx(L.yes), true);
            S.later(1100, function () { playing = false; draw(); play(); });
          }
        } else {
          S.miss(); p = 0;
          S.fb(tx(L.again));
          playing = true;
          S.later(1200, function () { playing = false; play(); });
        }
      });
      draw(); play();
    });
  }

  /* dress: read the order (pulang laso), pick that paint, then tap the thing to color. */
  var COL = { pula: '#e0394a', asul: '#2f7fd6', dilaw: '#ffd21f', lila: '#9b59d0', berde: '#3fa66b' };
  var COLN = { pula: 'red', asul: 'blue', dilaw: 'yellow', lila: 'purple', berde: 'green' };
  var CL = {
    laso: function (c) { return sv('<path d="M50 50 L14 28 L14 72 Z M50 50 L86 28 L86 72 Z" fill="' + c + '" stroke="#555" stroke-width="2"/><circle cx="50" cy="50" r="10" fill="' + c + '" stroke="#555" stroke-width="2"/>'); },
    damit: function (c) { return sv('<path d="M36 12 L64 12 L62 40 L86 90 L14 90 L38 40 Z" fill="' + c + '" stroke="#555" stroke-width="2"/>'); },
    sapatos: function (c) { return sv('<path d="M14 40 L40 40 L52 56 Q84 58 88 74 L88 80 L14 80 Z" fill="' + c + '" stroke="#555" stroke-width="2"/><rect x="14" y="78" width="74" height="8" fill="#555"/>'); },
    payong: function (c) { return sv('<path d="M8 52 Q50 0 92 52 Z" fill="' + c + '" stroke="#555" stroke-width="2"/><path d="M50 52 L50 84 Q50 94 60 92" stroke="#555" stroke-width="5" fill="none" stroke-linecap="round"/>'); }
  };
  function dot(c) { return sv('<circle cx="50" cy="50" r="40" fill="' + c + '" stroke="#555" stroke-width="2"/>'); }
  function colored(c, i) { return (/[aeiou]$/.test(c) ? c + 'ng' : c + ' na') + ' ' + i; }
  function cp(c, i) { return { f: colored(c, i), e: COLN[c] + ' ' + it(i).e, p: CL[i](COL[c]) }; }
  var SKIN = ['#f3c9a0', '#d9a066', '#a8703f'];
  function doll(look) {
    var hero = I.state.hero || {}, skin = SKIN[hero.skin] || SKIN[1];
    return '<svg class="art rf-doll" width="150" height="200" viewBox="0 0 120 160">' +
      '<circle cx="60" cy="40" r="27" fill="#2b1b12"/><rect x="34" y="40" width="52" height="30" rx="10" fill="#2b1b12"/>' +
      '<path d="M40 66 L22 100 M80 66 L98 100" stroke="' + skin + '" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M50 120 L50 146 M70 120 L70 146" stroke="' + skin + '" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M44 62 L76 62 L74 80 L94 126 L26 126 L46 80 Z" fill="' + look.damit + '" stroke="#555" stroke-width="1.5"/>' +
      '<circle cx="60" cy="42" r="21" fill="' + skin + '"/>' +
      '<circle cx="52" cy="42" r="2.6" fill="#222"/><circle cx="68" cy="42" r="2.6" fill="#222"/><path d="M53 50 Q60 56 67 50" stroke="#7a3b2e" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<path d="M60 18 L42 8 L42 28 Z M60 18 L78 8 L78 28 Z" fill="' + look.laso + '" stroke="#555" stroke-width="1.5"/><circle cx="60" cy="18" r="5" fill="' + look.laso + '" stroke="#555" stroke-width="1.5"/>' +
      '<ellipse cx="45" cy="150" rx="13" ry="7" fill="' + look.sapatos + '" stroke="#555" stroke-width="1.5"/><ellipse cx="75" cy="150" rx="13" ry="7" fill="' + look.sapatos + '" stroke="#555" stroke-width="1.5"/></svg>';
  }
  var L2 = { paintFirst: { en: 'Pick a paint first.', fil: 'Pumili muna ng pintura.' } };
  function dress(o) {
    return scene(function (S, api) {
      var r = 0, n = o.orders.length, sel = '', lock = false, PARTS = ['laso', 'damit', 'sapatos'];
      var look = { laso: '#e3e6ea', damit: '#e3e6ea', sapatos: '#e3e6ea' };
      function draw(note, good) {
        var i, c, h, fin = r >= n, od = fin ? null : o.orders[r];
        S.lines = [];
        h = S.line(o.prompt) + '<div class="rf-dress"><div class="rf-dside">' + doll(look) + '</div><div class="rf-dside rf-dwork">';
        if (!fin) {
          h += '<button class="rf-cword rf-tap rf-order" data-act="hear">' + esc(colored(od[0], od[1])) + ' <span class="rf-spk">&#128266;</span></button><div class="rf-pots">';
          for (i = 0; i < o.colors.length; i++) {
            c = o.colors[i];
            h += '<button class="rf-pot rf-a' + (sel === c ? ' on' : '') + '" id="rfC' + c + '" data-act="pot" data-c="' + c + '" style="background:' + COL[c] + '"></button>';
          }
          h += '</div><div class="rf-items">';
          for (i = 0; i < PARTS.length; i++) { h += '<button class="rf-item rf-a" id="rfI' + PARTS[i] + '" data-act="item" data-p="' + PARTS[i] + '">' + CL[PARTS[i]](look[PARTS[i]]) + '</button>'; }
          h += '</div>';
        } else { h += '<div class="rf-show">' + bibo(110) + '</div>'; }
        h += '</div></div><p class="feedback' + (good || fin ? ' good' : '') + '" id="rfFb">' + (fin ? tx(o.end || I.L.great) : (note || '')) + '</p>' + (fin ? S.next() : '');
        S.draw(h);
      }
      S.hint = function () {
        if (r >= n) { return $('rfNext'); }
        if (lock) { return null; }
        return sel === o.orders[r][0] ? $('rfI' + o.orders[r][1]) : $('rfC' + o.orders[r][0]);
      };
      api.on('hear', function () { if (r < n) { sayW(colored(o.orders[r][0], o.orders[r][1])); } });
      api.on('pot', function (b) { if (lock) { return; } sel = b.getAttribute('data-c'); beep(440, 0.08); draw(); S.showHint(); });
      api.on('item', function (b) {
        var p = b.getAttribute('data-p'), od = o.orders[r], made;
        if (lock || r >= n) { return; }
        if (!sel) { draw(tx(L2.paintFirst)); return; }
        made = cp(sel, p);
        if (sel === od[0] && p === od[1]) {
          look[p] = COL[sel]; lock = true; S.wrong = 0; sel = ''; beep(660, 0.12);
          sayW(made.f); draw(means(made), true);
          S.later(1700, function () { r++; lock = false; draw(); });
        } else {
          S.miss(); sayW(made.f); sel = '';
          draw(means(made) + '? ' + tx(L.notYet)); S.showHint();
        }
      });
      draw();
    });
  }

  /* page: a page of the Big Book. Tap each sleeping word to read it awake. */
  function page(o) {
    return scene(function (S, api) {
      var words = (typeof o.words === 'function') ? o.words() : o.words, seen = {}, left = words.length;
      function draw() {
        var i, a, h, fin = left === 0;
        S.lines = [];
        h = S.line(o.prompt) + '<div class="rf-book' + (fin ? ' awake' : '') + '"><div class="rf-pgnum">' + esc(T({ en: 'Page', fil: 'Pahina' })) + ' ' + o.n + '</div>';
        for (i = 0; i < words.length; i++) {
          a = it(words[i]);
          h += '<button class="rf-entry rf-a' + (a.f.indexOf(' ') > 0 ? ' rf-wide' : '') + (seen[i] ? ' on' : '') + '" id="rfE' + i + '" data-act="entry" data-i="' + i + '">' +
            '<span class="rf-pic">' + (seen[i] ? a.p : '&nbsp;') + '</span><b>' + esc(a.f) + '</b>' + (seen[i] ? '<span class="rf-gl">' + esc(a.e) + '</span>' : '<span class="rf-gl">&nbsp;</span>') + '</button>';
        }
        h += '</div>' + (fin ? S.line(o.end, 'rf-reply') + S.next() : '');
        S.draw(h);
      }
      S.hint = function () {
        var i;
        for (i = 0; i < words.length; i++) { if (!seen[i]) { return $('rfE' + i); } }
        return $('rfNext');
      };
      api.on('entry', function (b) {
        var i = +b.getAttribute('data-i');
        if (!seen[i]) { seen[i] = true; left--; beep(TONES[i % 6], 0.12); }
        draw(); sayW(it(words[i]).f);
      });
      draw();
    });
  }

  /* sort: clap the word, then drop it in the drum with the right number of syllables. */
  function sort(o) {
    return scene(function (S, api) {
      var r = 0, n = o.words.length, lock = false;
      function draw(split) {
        var i, h, fin = r >= n, a = fin ? null : it(o.words[r]);
        S.lines = [];
        h = S.line(o.prompt) + '<div class="rf-band">';
        if (!fin) {
          h += '<div class="rf-card"><span class="rf-cpic">' + a.p + '</span><span class="rf-gl">' + esc(a.e) + '</span>' +
            '<button class="rf-cword rf-tap' + (a.f.length > 9 ? ' rf-small' : '') + '" data-act="hear">' + esc(split ? syl(a.f).join(' · ') : a.f) + ' <span class="rf-spk">&#128266;</span></button></div><div class="rf-bins">';
          for (i = 0; i < o.bins.length; i++) { h += '<button class="rf-bin rf-a" id="rfB' + o.bins[i] + '" data-act="bin" data-n="' + o.bins[i] + '">' + SVG.drum + '<b>' + o.bins[i] + '</b></button>'; }
          h += '</div>';
        } else { h += '<div class="rf-show">' + em(127926) + '</div>'; }
        h += '</div><p class="feedback' + (fin ? ' good' : '') + '" id="rfFb">' + (fin ? tx(o.end || I.L.great) : '') + '</p>' + (fin ? S.next() : '');
        S.draw(h);
      }
      S.hint = function () {
        if (r >= n) { return $('rfNext'); }
        return lock ? null : $('rfB' + syl(o.words[r]).length);
      };
      api.on('hear', function () { if (r < n) { sayW(slow(o.words[r])); } });
      api.on('bin', function (b) {
        var w = o.words[r], p = syl(w);
        if (lock || r >= n) { return; }
        if (+b.getAttribute('data-n') === p.length) {
          lock = true; S.wrong = 0; beep(660, 0.12); draw(true); sayW(slow(w));
          S.fb(tx(L.yes) + ' ' + p.length + ' : ' + esc(p.join(' - ')), true);
          S.later(2000, function () { r++; lock = false; draw(); });
        } else { S.miss(); b.className += ' rf-no'; sayW(slow(w)); S.fb(tx(L.notYet)); S.later(600, function () { b.className = b.className.replace(' rf-no', ''); }); }
      });
      draw();
    });
  }

  /* tuck: many doing-words hide "um" after the first letter. Tap the gap where it goes. */
  function tuck(o) {
    return scene(function (S, api) {
      var r = 0, n = o.words.length, lock = false;
      function made(w, g) { return w.substring(0, g) + 'um' + w.substring(g); }
      function draw(done) {
        var i, h, fin = r >= n, q = fin ? null : o.words[r], w = fin ? '' : q.root;
        S.lines = [];
        h = S.line(o.prompt) + '<div class="rf-magic">';
        if (!fin) {
          h += '<div class="rf-card"><span class="rf-cpic">' + q.p + '</span><span class="rf-gl">' + esc(q.e) + '</span>';
          if (done) { h += '<div class="rf-cword">' + esc(w.charAt(0)) + '<span class="rf-w">um</span>' + esc(w.substring(1)) + '</div>'; }
          else {
            h += '<div class="rf-cword rf-gaps">';
            for (i = 0; i < w.length; i++) {
              h += '<span>' + esc(w.charAt(i)) + '</span>';
              if (i < w.length - 1) { h += '<button class="rf-gap rf-a" id="rfGp' + (i + 1) + '" data-act="gap" data-g="' + (i + 1) + '">&#9662;</button>'; }
            }
            h += '</div><div class="rf-um">um</div>';
          }
          h += '<button class="btn hear rf-hear" id="rfHear" data-act="hear">&#128266;</button></div>';
        } else { h += '<div class="rf-show">' + bibo(120) + '</div>'; }
        h += '</div><p class="feedback' + (fin ? ' good' : '') + '" id="rfFb">' + (fin ? tx(o.end || I.L.great) : '') + '</p>' + (fin ? S.next() : '');
        S.draw(h);
      }
      S.hint = function () { if (r >= n) { return $('rfNext'); } return lock ? null : $('rfGp1'); };
      api.on('hear', function () { if (r < n) { sayW(made(o.words[r].root, 1)); } });
      api.on('gap', function (b) {
        var g = +b.getAttribute('data-g'), w = o.words[r].root, word = made(w, g);
        if (lock || r >= n) { return; }
        sayW(word);
        if (g === 1) {
          lock = true; S.wrong = 0; beep(660, 0.12); draw(true);
          S.fb('<b class="rf-w">' + esc(word) + '</b> = ' + esc(o.words[r].e), true);
          S.later(1900, function () { r++; lock = false; draw(); if (r < n) { sayW(made(o.words[r].root, 1)); } });
        } else { S.miss(); S.fb('<b class="rf-w">' + esc(word) + '</b>? ' + tx(L.notYet)); }
      });
      draw();
      sayW(made(o.words[0].root, 1));
    });
  }

  /* chooser: the player decides what happens (every choice is right), then reads the story made. */
  function chooser(o) {
    return scene(function (S, api) {
      var step = 0, seen = {}, left = 0, lines = [];
      function draw() {
        var i, a, h, st = o.steps[step];
        S.lines = [];
        if (st) {
          h = S.line(st.q) + '<div class="rf-quest"><div class="rf-opts">';
          for (i = 0; i < st.opts.length; i++) {
            a = it(st.opts[i]);
            h += '<button class="rf-opt rf-a rf-pick" id="rfO' + i + '" data-act="opt" data-i="' + i + '"><span class="rf-pic">' + a.p + '</span>' + esc(a.f) + '<span class="rf-gl">' + esc(a.e) + '</span></button>';
          }
          h += '</div></div>';
        } else {
          h = S.line(o.read) + '<div class="rf-book' + (left === 0 ? ' awake' : '') + '">';
          for (i = 0; i < lines.length; i++) {
            a = lines[i];
            h += '<button class="rf-entry rf-wide rf-a' + (seen[i] ? ' on' : '') + '" id="rfE' + i + '" data-act="entry" data-i="' + i + '"><span class="rf-pic">' + (seen[i] ? a.p : '&nbsp;') + '</span><b>' + esc(a.f) + '</b><span class="rf-gl">' + (seen[i] ? esc(a.e) : '&nbsp;') + '</span></button>';
          }
          h += '</div>' + (left === 0 ? S.line(o.end, 'rf-reply') + S.next() : '');
        }
        S.draw(h);
      }
      S.hint = function () {
        var i;
        if (o.steps[step]) { return $('rfO0'); }
        for (i = 0; i < lines.length; i++) { if (!seen[i]) { return $('rfE' + i); } }
        return $('rfNext');
      };
      api.on('opt', function (b) {
        var st = o.steps[step], i = +b.getAttribute('data-i');
        if (!st) { return; }
        o.set(st.key, i); sayW(it(st.opts[i]).f); beep(TONES[step % 6], 0.12);
        step++;
        if (!o.steps[step]) { lines = o.lines(); left = lines.length; }
        draw();
      });
      api.on('entry', function (b) {
        var i = +b.getAttribute('data-i');
        if (!seen[i]) { seen[i] = true; left--; }
        draw(); sayW(lines[i].f);
      });
      draw();
    });
  }

  /* ================= the chapters ================= */
  var FEEL = {
    relieved: { en: 'Relieved', fil: 'Nakahinga nang maluwag', face: 128524 },
    hopeful: { en: 'Hopeful', fil: 'May pag-asa', face: 128578 },
    thankful: { en: 'Thankful', fil: 'Nagpapasalamat', face: 128591 },
    worried: { en: 'Still worried', fil: 'Nag-aalala pa rin', face: 128543 }
  };
  function feel(k, ren, rfil) { var f = FEEL[k]; return { en: f.en, fil: f.fil, face: f.face, reply: { en: ren, fil: rfil } }; }

  var ch1 = {
    id: 'fil-patinig',
    title: { en: 'The Five Fireflies', fil: 'Ang Limang Alitaptap' },
    scenes: [
      talk('tala', A.tala + A.dark, 'This is the Filipino Shelf. Listen! Someone is sad.', 'Ito ang Estante ng Filipino. Makinig! May malungkot.'),
      talk('lola', A.lola + A.dark, 'Oh no! My Big Book is empty. All the words are gone!', 'Naku! Wala nang laman ang Malaking Aklat ko. Nawala ang lahat ng salita!'),
      talk('lola', A.lola + A.hangin, 'A strong wind blew them out. Now they are fireflies, hiding in the dark.', 'Hinipan sila ng malakas na hangin. Naging alitaptap sila at nagtago sa dilim.'),
      family('', { en: 'Five fireflies are asleep. Tap each one to wake it!', fil: 'Tulog ang limang alitaptap. Pindutin ang bawat isa para magising!' },
        { en: 'They are awake! These are the five vowels.', fil: 'Gising na sila! Ito ang limang patinig.' }),
      talk('bibo', A.bibo, 'Hello! I am Bibo. Let us catch my friends for Lola!', 'Kumusta! Ako si Bibo. Hulihin natin ang mga kaibigan ko para kay Lola!'),
      catchGame({ pool: ['a', 'e', 'i', 'o', 'u'], targets: ['a', 'e', 'i', 'o', 'u'],
        prompt: { en: 'Listen. Tap the firefly that makes that sound.', fil: 'Makinig. Pindutin ang alitaptap na may ganoong tunog.' },
        end: { en: 'All five are in the jar!', fil: 'Nasa garapon na ang lima!' } }),
      quest({ k: 'fill', skin: 'first',
        prompt: { en: 'These pictures lost their first sound. Give it back!', fil: 'Nawala ang unang tunog ng mga larawan. Ibalik mo!' },
        end: { en: 'Every picture has its first sound again.', fil: 'May unang tunog na ulit ang bawat larawan.' },
        rounds: [
          { a: 'aso', miss: 0, o: ['o', 'u'] }, { a: 'ibon', miss: 0, o: ['e', 'a'] }, { a: 'oso', miss: 0, o: ['a', 'u'] },
          { a: 'ubas', miss: 0, o: ['o', 'i'] }, { a: 'elepante', miss: 0, o: ['i', 'a'] }] }),
      talk('lola', A.lola + A.bibo, 'Good! Now let us sing to them. Copy my song.', 'Magaling! Awitan naman natin sila. Gayahin ang awit ko.'),
      simon({ keys: ['a', 'e', 'i', 'o', 'u'], seqs: [['a', 'e'], ['i', 'o', 'u'], ['a', 'i', 'u', 'e']],
        prompt: { en: 'Watch and listen. Then tap the same lanterns in order.', fil: 'Manood at makinig. Tapos pindutin ang mga parol nang sunod-sunod.' },
        end: { en: 'What a lovely song!', fil: 'Ang ganda ng awit!' } }),
      talk('bibo', A.bibo, 'Will you help us find all the words? Say yes in Filipino: [oo]!', 'Tutulungan mo ba kaming hanapin ang lahat ng salita? Sabihin mo: [oo]!'),
      build({ w: 'oo', extra: ['a', 'u', 'e'],
        prompt: { en: 'Listen to the word. Tap its sounds to light the way.', fil: 'Pakinggan ang salita. Pindutin ang mga tunog nito para umilaw ang daan.' } }),
      page({ n: 1, words: ['aso', 'elepante', 'ibon', 'oso', 'ubas'],
        prompt: { en: 'Page 1 is back! Tap each word to read it awake.', fil: 'Bumalik na ang Pahina 1! Pindutin ang bawat salita para magising.' },
        end: { en: 'Page 1 is awake. Seven more pages to find!', fil: 'Gising na ang Pahina 1. Pito pang pahina ang hahanapin!' } }),
      imagine(A.lola, { en: 'Imagine you are Lola. Your book was empty, and now one page is back. How would you feel?', fil: 'Isipin mong ikaw si Lola. Walang laman ang aklat mo, tapos bumalik ang isang pahina. Ano ang mararamdaman mo?' }, [
        feel('relieved', 'Relieved! The worry is getting smaller.', 'Nakahinga ka nang maluwag! Lumiliit na ang pag-aalala.'),
        feel('hopeful', 'Hopeful! If one page came back, more can too.', 'May pag-asa! Kung bumalik ang isa, babalik din ang iba.'),
        feel('thankful', 'Thankful! Lola is so glad you came.', 'Nagpapasalamat! Tuwang-tuwa si Lola na dumating ka.'),
        feel('worried', 'That makes sense. Seven pages are still lost.', 'Tama rin iyan. Pito pang pahina ang nawawala.')])
    ]
  };

  function f(en, fil, face, ren, rfil) { return { en: en, fil: fil, face: face, reply: { en: ren, fil: rfil } }; }
  var duckMv = SVG.duck;

  var ch2 = {
    id: 'fil-ma-ba',
    title: { en: 'The Duck at the Stream', fil: 'Ang Bibe sa Batis' },
    scenes: [
      talk('bibo', A.bibo + A.dark, 'Page 2 is still dark. Listen! I hear something at the stream.', 'Madilim pa ang Pahina 2. Makinig! May naririnig ako sa batis.'),
      talk('lola', A.lola, 'Two letters fell in the water: m and b. Each one needs a vowel friend.', 'Dalawang titik ang nahulog sa tubig: m at b. Kailangan nila ng kaibigang patinig.'),
      family('m', { en: 'Tap a vowel. It joins m and makes a new sound!', fil: 'Pindutin ang isang patinig. Sasama ito sa m at may bagong tunog!' },
        { en: 'ma, me, mi, mo, mu! That is one syllable family.', fil: 'ma, me, mi, mo, mu! Iyan ay isang pamilya ng pantig.' }),
      catchGame({ pool: ['ma', 'me', 'mi', 'mo', 'mu'], targets: ['mi', 'ma', 'mu', 'mo'],
        prompt: { en: 'Listen. Catch the firefly that says it.', fil: 'Makinig. Hulihin ang alitaptap na nagsasabi nito.' } }),
      family('b', { en: 'Now b wants friends too. Tap each vowel!', fil: 'Gusto rin ni b ng kaibigan. Pindutin ang bawat patinig!' },
        { en: 'ba, be, bi, bo, bu!', fil: 'ba, be, bi, bo, bu!' }),
      catchGame({ pool: ['ba', 'ma', 'bo', 'mo', 'bi', 'mi'], targets: ['ba', 'mo', 'bi', 'ma', 'bo'],
        prompt: { en: 'Look closely! Is it b or m? Catch the one you hear.', fil: 'Tingnan nang mabuti! b ba o m? Hulihin ang naririnig mo.' } }),
      talk('bibe', '<span class="emoji">' + SVG.duck + '</span>', 'Kwak! I am Bibe. My mama is across the stream. I cannot cross!', 'Kwak! Ako si Bibe. Nasa kabila ng batis ang mama ko. Hindi ako makatawid!'),
      build({ w: 'bibe', ghost: true, skin: 'stream', mv: duckMv, extra: ['ba', 'bo', 'mi'],
        prompt: { en: 'Put stones in the water. Tap the pieces of [bibe] in order.', fil: 'Maglagay ng bato sa tubig. Pindutin nang sunod-sunod ang mga pantig ng [bibe].' } }),
      build({ w: { f: 'mama', e: 'mother', p: '<span class="rf-bigduck">' + SVG.duck + '</span>' }, skin: 'stream', mv: duckMv, extra: ['mo', 'ba', 'mi'],
        prompt: { en: 'One more stream! Listen. Who is waiting on the other side?', fil: 'Isa pang batis! Makinig. Sino ang naghihintay sa kabila?' } }),
      talk('bibe', '<span class="emoji">' + SVG.duck + '<span class="rf-bigduck">' + SVG.duck + '</span></span>', 'Mama! Thank you, friend. Look, we found word tags in the water.', 'Mama! Salamat, kaibigan. Tingnan mo, may nakita kaming mga salita sa tubig.'),
      match({ words: ['mama', 'ama', 'mami', 'mumu'],
        prompt: { en: 'Tap a word. Then tap the picture it belongs to.', fil: 'Pindutin ang isang salita. Tapos pindutin ang larawan nito.' } }),
      quest({ k: 'w2p', prompt: { en: 'Bibe wants to play! Read the word. Tap its picture.', fil: 'Gustong maglaro ni Bibe! Basahin ang salita. Pindutin ang larawan nito.' },
        end: { en: 'You read every word!', fil: 'Nabasa mo ang lahat ng salita!' },
        rounds: [{ a: 'mami', o: ['mama', 'mumu'] }, { a: 'ama', o: ['mama', 'bibe'] }, { a: 'mumu', o: ['mami', 'ama'] }, { a: 'bibe', o: ['mumu', 'mami'] }] }),
      page({ n: 2, words: ['bibe', 'mama', 'ama', 'mami', 'mumu'],
        prompt: { en: 'Page 2 is back! Tap each word to read it awake.', fil: 'Bumalik na ang Pahina 2! Pindutin ang bawat salita para magising.' },
        end: { en: 'Page 2 is awake. Bibe and her mama wave goodbye.', fil: 'Gising na ang Pahina 2. Kumakaway si Bibe at ang mama niya.' } }),
      imagine('<span class="emoji">' + SVG.duck + '</span>', { en: 'Imagine Bibe could not find her mama. How would Bibe feel?', fil: 'Isipin mong hindi mahanap ni Bibe ang mama niya. Ano ang mararamdaman ni Bibe?' }, [
        f('Scared', 'Takot', 128552, 'Scared. Being alone can feel scary.', 'Takot. Nakakatakot ang mag-isa.'),
        f('Lonely', 'Nalulungkot mag-isa', 128532, 'Lonely. Bibe would miss her mama.', 'Malulungkot siya. Hahanapin niya ang mama niya.'),
        f('Brave', 'Matapang', 128170, 'Brave! Bibe would keep looking.', 'Matapang! Patuloy siyang maghahanap.'),
        f('Worried', 'Nag-aalala', 128543, 'Worried. That is why friends help.', 'Nag-aalala. Kaya tumutulong ang mga kaibigan.')])
    ]
  };

  var chestArt = '<span class="emoji">' + SVG.chest + '</span>';
  var ch3 = {
    id: 'fil-sa-ta-la',
    title: { en: 'Lola\'s Lost Key', fil: 'Ang Nawawalang Susi ni Lola' },
    scenes: [
      talk('lola', A.lola + chestArt, 'Page 3 is locked in my story chest. But my key is lost!', 'Nakakandado ang Pahina 3 sa baul ko. Pero nawawala ang susi ko!'),
      talk('bibo', A.bibo, 'I saw three new letters near the chest: s, t and l. Let us wake them!', 'May nakita akong tatlong bagong titik sa tabi ng baul: s, t at l. Gisingin natin sila!'),
      family('s', { en: 'Tap each vowel to join it with s.', fil: 'Pindutin ang bawat patinig para sumama kay s.' }, { en: 'sa, se, si, so, su!', fil: 'sa, se, si, so, su!' }),
      family('t', { en: 'Now t. Tap each vowel!', fil: 'Si t naman. Pindutin ang bawat patinig!' }, { en: 'ta, te, ti, to, tu!', fil: 'ta, te, ti, to, tu!' }),
      simon({ keys: ['la', 'le', 'li', 'lo', 'lu'], seqs: [['la', 'li'], ['lo', 'la', 'lu'], ['li', 'le', 'lo', 'la']],
        prompt: { en: 'Lola hums with l. Watch, listen, then tap the same lanterns.', fil: 'Umaawit si Lola gamit ang l. Manood, makinig, tapos pindutin ang parehong mga parol.' },
        end: { en: 'la, le, li, lo, lu! Lola loves your song.', fil: 'la, le, li, lo, lu! Gustong-gusto ni Lola ang awit mo.' } }),
      catchGame({ pool: ['sa', 'ta', 'la', 'si', 'ti', 'li'], targets: ['ta', 'li', 'sa', 'ti', 'la'],
        prompt: { en: 'Listen. Is it s, t or l? Catch it!', fil: 'Makinig. s ba, t, o l? Hulihin!' } }),
      talk('bibo', A.bibo + A.hangin, 'Oh! The wind blew the name tags off Lola\'s things. The key must be near.', 'Naku! Tinangay ng hangin ang mga pangalan ng gamit ni Lola. Malapit lang siguro ang susi.'),
      match({ words: ['mesa', 'tasa', 'laso', 'lobo'],
        prompt: { en: 'Put the name tags back. Tap a word, then its thing.', fil: 'Ibalik ang mga pangalan. Pindutin ang salita, tapos ang gamit nito.' } }),
      quest({ k: 'fill', skin: 'rally', deco: '<div class="rf-deco">' + SVG.racket + ' ' + bibo(60) + '</div>',
        prompt: { en: 'Badminton with Bibo! Hit the ending that finishes the word.', fil: 'Badminton kasama si Bibo! Tirahin ang dulo na bubuo sa salita.' },
        end: { en: 'What a rally! Five words.', fil: 'Ang galing ng palitan! Limang salita.' },
        rounds: [{ a: 'bata', o: ['to', 'sa'] }, { a: 'bato', o: ['ta', 'so'] }, { a: 'lata', o: ['so', 'bo'] }, { a: 'laso', o: ['ta', 'bo'] }, { a: 'tasa', o: ['la', 'to'] }] }),
      swap({ chain: ['mata', 'bata', 'bato', 'buto'], d: [['sa', 'to'], ['te', 'so'], ['bo', 'ta']],
        prompt: { en: 'Magic! Tap a new piece, then tap the piece to change.', fil: 'Mahika! Pindutin ang bagong pantig, tapos ang pantig na papalitan.' },
        end: { en: 'One small piece makes a whole new word.', fil: 'Isang maliit na pantig, bagong salita na.' } }),
      build({ w: 'susi', extra: ['sa', 'so', 'ti'],
        prompt: { en: 'Something shines under the ribbon! Listen. Light the way to it.', fil: 'May kumikinang sa ilalim ng laso! Makinig. Ilawan ang daan papunta rito.' } }),
      quest({ k: 'h2w', skin: 'locks', deco: '<div class="rf-deco">' + SVG.chest + ' ' + e(128273) + '</div>',
        prompt: { en: 'The chest has three locks. Tap the word each lock whispers.', fil: 'May tatlong kandado ang baul. Pindutin ang salitang ibinubulong ng bawat isa.' },
        end: { en: 'Click! The chest is open.', fil: 'Klik! Bukas na ang baul.' }, endArt: SVG.chest,
        rounds: [{ a: 'bato', o: ['bata', 'buto'] }, { a: 'lata', o: ['laso', 'lobo'] }, { a: 'mata', o: ['mesa', 'bata'] }] }),
      page({ n: 3, words: ['bata', 'bato', 'buto', 'susi', 'laso', 'lobo'],
        prompt: { en: 'Page 3 was inside! Tap each word to read it awake.', fil: 'Nasa loob ang Pahina 3! Pindutin ang bawat salita para magising.' },
        end: { en: 'Page 3 is awake. But who keeps blowing things around?', fil: 'Gising na ang Pahina 3. Pero sino kaya ang laging nanghihipan?' } }),
      imagine(A.lola, { en: 'Imagine you lost something you love, and then you found it. How would you feel?', fil: 'Isipin mong nawala ang isang bagay na mahal mo, tapos nakita mo ulit. Ano ang mararamdaman mo?' }, [
        f('Relieved', 'Nakahinga nang maluwag', 128524, 'Relieved, like Lola with her key.', 'Nakahinga nang maluwag, gaya ni Lola sa susi niya.'),
        f('Overjoyed', 'Tuwang-tuwa', 128513, 'Overjoyed! You might even dance.', 'Tuwang-tuwa! Baka mapasayaw ka pa.'),
        f('Thankful', 'Nagpapasalamat', 128591, 'Thankful to the ones who helped look.', 'Nagpapasalamat sa mga tumulong maghanap.'),
        f('More careful', 'Mas maingat na', 128161, 'Good thinking. You would keep it safe next time.', 'Magaling. Iingatan mo na ito sa susunod.')])
    ]
  };

  function rider() { return '<span class="rf-skater">' + I.heroSvg(I.state.hero, 54) + SVG.board + '</span>'; }
  var catArt = em(128049);
  NAMES.pusa = 'Pusa';

  var ch4 = {
    id: 'fil-ka-na-pa',
    title: { en: 'The Song in the Tree', fil: 'Ang Awit sa Puno' },
    scenes: [
      talk('lola', A.lola + em(127925), 'Page 4 was my song page. The wind carried its notes up to the big tree.', 'Ang Pahina 4 ang pahina ng awit ko. Dinala ng hangin ang mga nota nito sa malaking puno.'),
      talk('bibo', A.bibo + '<span class="emoji">' + SVG.board + '</span>', 'The tree is far. Take my skateboard! Three new letters show the way: p, k and n.', 'Malayo ang puno. Gamitin mo ang skateboard ko! Tatlong bagong titik ang magtuturo ng daan: p, k at n.'),
      family('p', { en: 'Tap each vowel to join it with p.', fil: 'Pindutin ang bawat patinig para sumama kay p.' }, { en: 'pa, pe, pi, po, pu!', fil: 'pa, pe, pi, po, pu!' }),
      family('k', { en: 'Now k. Tap each vowel!', fil: 'Si k naman. Pindutin ang bawat patinig!' }, { en: 'ka, ke, ki, ko, ku!', fil: 'ka, ke, ki, ko, ku!' }),
      catchGame({ pool: ['pa', 'ka', 'na', 'pu', 'ku', 'nu'], targets: ['na', 'pu', 'ka', 'nu', 'pa'],
        prompt: { en: 'Here comes n too! Listen. Catch p, k or n.', fil: 'Narito na rin si n! Makinig. Hulihin si p, k o n.' } }),
      quest({ k: 'p2w', skin: 'road', track: { mv: rider, goal: e(127795) },
        prompt: { en: 'Skate to the tree! Look at the picture. Tap the sign with its word.', fil: 'Mag-skate papunta sa puno! Tingnan ang larawan. Pindutin ang karatula ng salita nito.' },
        end: { en: 'You made it to the big tree!', fil: 'Nakarating ka sa malaking puno!' }, endArt: em(127795),
        rounds: [{ a: 'paa', o: ['pusa', 'puno'] }, { a: 'kuko', o: ['kubo', 'kama'] }, { a: 'pusa', o: ['puso', 'puno'] }, { a: 'puno', o: ['pulo', 'puso'] }] }),
      talk('pusa', catArt + em(127925), 'Meow! I am Pusa. I am minding these notes. Play with me first!', 'Miyaw! Ako si Pusa. Binabantayan ko ang mga nota. Makipaglaro ka muna sa akin!'),
      memory({ words: ['pusa', 'puso', 'puno', 'paa'],
        prompt: { en: 'Turn two cards. Find each word and its picture.', fil: 'Buksan ang dalawang baraha. Hanapin ang salita at ang larawan nito.' },
        end: { en: 'Pusa purrs. You found every pair!', fil: 'Natuwa si Pusa. Nahanap mo ang lahat ng pares!' } }),
      swap({ chain: ['pusa', 'puso', 'puno', 'pulo'], d: [['su', 'to'], ['na', 'mo'], ['la', 'le']],
        prompt: { en: 'Pusa knows magic too. Tap a new piece, then the piece to change.', fil: 'Marunong din ng mahika si Pusa. Pindutin ang bagong pantig, tapos ang papalitan.' },
        end: { en: 'Cat, heart, tree, island!', fil: 'Pusa, puso, puno, pulo!' } }),
      talk('pusa', catArt, 'That was fun! Here, take the notes. Come and play again.', 'Ang saya! Heto, kunin mo ang mga nota. Balik ka at maglaro ulit tayo.'),
      build({ w: 'nota', extra: ['na', 'to', 'ka'],
        prompt: { en: 'Listen. Light the way to bring it down from the tree.', fil: 'Makinig. Ilawan ang daan para maibaba ito mula sa puno.' } }),
      quest({ k: 'w2p', prompt: { en: 'Each note holds a word. Read it. Tap its picture.', fil: 'May salita ang bawat nota. Basahin. Pindutin ang larawan nito.' },
        end: { en: 'The song is whole again.', fil: 'Buo na ulit ang awit.' }, endArt: em(127926),
        rounds: [{ a: 'nota', o: ['puso', 'paa'] }, { a: 'kuko', o: ['paa', 'kama'] }, { a: 'puso', o: ['pusa', 'puno'] }, { a: 'kama', o: ['kubo', 'kuko'] }] }),
      page({ n: 4, words: ['pusa', 'puso', 'puno', 'paa', 'kuko', 'nota'],
        prompt: { en: 'Page 4 is back! Tap each word to read it awake.', fil: 'Bumalik na ang Pahina 4! Pindutin ang bawat salita para magising.' },
        end: { en: 'Page 4 is awake, and it is singing.', fil: 'Gising na ang Pahina 4, at umaawit ito.' } }),
      imagine(catArt, { en: 'Pusa sat alone in the tree until you came to play. Imagine you are Pusa. How do you feel now?', fil: 'Mag-isa si Pusa sa puno hanggang dumating ka. Isipin mong ikaw si Pusa. Ano ang nararamdaman mo ngayon?' }, [
        f('Cheerful', 'Masigla', 128516, 'Cheerful! Playing makes the day bright.', 'Masigla! Pinasasaya ng laro ang araw.'),
        f('Included', 'Kasali', 128525, 'Included. Someone chose to play with you.', 'Kasali ka. May pumiling makipaglaro sa iyo.'),
        f('A little shy', 'Medyo nahihiya', 128563, 'A little shy. New friends can feel like that.', 'Medyo nahihiya. Ganyan minsan sa bagong kaibigan.'),
        f('Sad to say goodbye', 'Malungkot magpaalam', 128546, 'Sad to say goodbye. That is why Pusa said: come again.', 'Malungkot magpaalam. Kaya sabi ni Pusa: balik ka.')])
    ]
  };

  var ch5 = {
    id: 'fil-tatlong-pantig',
    title: { en: 'The Drum and the Guitar', fil: 'Ang Tambol at ang Gitara' },
    scenes: [
      talk('lola', A.lola + '<span class="emoji">' + SVG.drum + '</span>', 'Page 5 has long words. Do not worry! A long word is only more syllables.', 'Mahahaba ang salita sa Pahina 5. Huwag mag-alala! Mas maraming pantig lang ang mahabang salita.'),
      drum({ words: ['puno', 'gitara', 'bola', 'kabayo', 'raketa'],
        prompt: { en: 'Tap the drum once for each syllable. Then tap Done.', fil: 'Paluin ang tambol nang isang beses sa bawat pantig. Tapos pindutin ang Tapos.' },
        end: { en: 'You can hear the syllables in long words!', fil: 'Naririnig mo ang mga pantig sa mahahabang salita!' } }),
      family('h', { en: 'Bibo is laughing! Tap each vowel to hear his h laugh.', fil: 'Tumatawa si Bibo! Pindutin ang bawat patinig para marinig ang tawa niya sa h.' }, { en: 'ha, he, hi, ho, hu!', fil: 'ha, he, hi, ho, hu!' }),
      catchGame({ pool: ['ga', 'da', 'ha', 'ra', 'ya', 'wa'], targets: ['ga', 'ra', 'ya', 'da', 'wa'],
        prompt: { en: 'More letters want to play: g, d, r, y, w. Listen and catch!', fil: 'May iba pang titik na gustong maglaro: g, d, r, y, w. Makinig at hulihin!' } }),
      build({ w: 'gitara', ghost: true, extra: ['ga', 'ri', 'to'],
        prompt: { en: 'Three pieces now! Tap the pieces of [gitara] in order.', fil: 'Tatlong pantig na! Pindutin nang sunod-sunod ang mga pantig ng [gitara].' } }),
      build({ w: 'kabayo', skin: 'road', mv: rider, extra: ['ko', 'ya', 'be'],
        prompt: { en: 'Listen. Skate along the word, piece by piece.', fil: 'Makinig. Mag-skate sa salita, pantig-pantig.' } }),
      quest({ k: 'fill', prompt: { en: 'The middle pieces fell out! Put each one back.', fil: 'Nahulog ang mga pantig sa gitna! Ibalik ang bawat isa.' },
        end: { en: 'Every long word is whole.', fil: 'Buo na ang bawat mahabang salita.' },
        rounds: [{ a: 'palaka', miss: 1, o: ['ta', 'lo'] }, { a: 'regalo', miss: 1, o: ['ba', 'go'] }, { a: 'raketa', miss: 1, o: ['ki', 'ka'] }, { a: 'kamote', miss: 1, o: ['ma', 'mu'] }] }),
      memory({ words: ['gitara', 'kabayo', 'palaka', 'regalo'],
        prompt: { en: 'Turn two cards. Find each long word and its picture.', fil: 'Buksan ang dalawang baraha. Hanapin ang mahabang salita at ang larawan nito.' } }),
      talk('?', A.dark + em(128168), 'Whooo... I like that song...', 'Huuu... gusto ko ang awit na iyan...'),
      talk('bibo', A.bibo, 'Who said that? Nobody is there! Quick, let us play the song again.', 'Sino iyon? Wala namang tao! Dali, tugtugin natin ulit ang awit.'),
      quest({ k: 'h2w', deco: '<div class="rf-deco">' + e(127928) + ' ' + SVG.drum + ' ' + e(127926) + '</div>',
        prompt: { en: 'The band calls out a word. Look at every piece. Tap the right one.', fil: 'May isinisigaw na salita ang banda. Tingnan ang bawat pantig. Pindutin ang tama.' },
        end: { en: 'The band plays on!', fil: 'Tuloy ang tugtog ng banda!' }, endArt: em(127926),
        rounds: [{ a: 'kabayo', o: ['kabaya', 'kabuyo'] }, { a: 'palaka', o: ['paluka', 'palako'] }, { a: 'regalo', o: ['regala', 'rigalo'] }, { a: 'gitara', o: ['gitaro', 'gatara'] }] }),
      page({ n: 5, words: ['gitara', 'kabayo', 'palaka', 'regalo', 'raketa', 'kamote'],
        prompt: { en: 'Page 5 is back! Tap each long word to read it awake.', fil: 'Bumalik na ang Pahina 5! Pindutin ang bawat mahabang salita para magising.' },
        end: { en: 'Page 5 is awake. But who was that shy voice?', fil: 'Gising na ang Pahina 5. Pero kanino kaya ang mahiyaing boses?' } }),
      imagine(A.dark + em(128168), { en: 'Imagine you want to join a game, but you feel shy. What would help you most?', fil: 'Isipin mong gusto mong sumali sa laro, pero nahihiya ka. Ano ang pinakamakakatulong sa iyo?' }, [
        f('A friend says "Come play!"', 'May kaibigang magsasabing "Tara, laro!"', 128587, 'Yes. An invitation makes it easier.', 'Oo. Mas madali kapag may nag-anyaya.'),
        f('Someone smiles at me', 'May ngingiti sa akin', 128522, 'A smile says: you are welcome here.', 'Ang ngiti ay nagsasabing: tanggap ka rito.'),
        f('I take a deep breath', 'Hihinga ako nang malalim', 128524, 'A deep breath helps you feel calm and brave.', 'Nakakakalma at nakakatapang ang malalim na paghinga.'),
        f('I ask "Can I join?"', 'Itatanong ko, "Puwede bang sumali?"', 128170, 'That is brave! Asking is a strong thing to do.', 'Ang tapang niyan! Lakas ng loob ang magtanong.')])
    ]
  };

  W.pula = ['red', dot(COL.pula)]; W.asul = ['blue', dot(COL.asul)]; W.dilaw = ['yellow', dot(COL.dilaw)]; W.lila = ['purple', dot(COL.lila)]; W.berde = ['green', dot(COL.berde)];
  function ph(fw, en, p) { return { f: fw, e: en, p: p }; }
  function many(x) { var p = it(x).p; return '<span class="rf-many">' + p + p + p + '</span>'; }
  function one(x, en) { return ph('ang ' + x, 'the ' + (en || it(x).e), it(x).p); }
  function mga(x, en) { return ph('mga ' + x, en, many(x)); }
  function on(top, bottom) { return '<span class="rf-stack"><span>' + it(top).p + '</span><span>' + it(bottom).p + '</span></span>'; }
  function pair(a, b) { return '<span class="rf-pair">' + a + b + '</span>'; }
  var wind = e(128168);

  var ch6 = {
    id: 'fil-ng-mga',
    title: { en: 'The Shy Wind', fil: 'Ang Mahiyaing Hangin' },
    scenes: [
      talk('bibo', A.bibo + A.dark, 'The shy voice came from the window. Look! Something is hiding in the curtain.', 'Galing sa bintana ang mahiyaing boses. Tingnan mo! May nagtatago sa kurtina.'),
      talk('hangin', A.hangin, 'I am Hangin, the wind. I am sorry. I only wanted to hear the stories.', 'Ako si Hangin. Patawad. Gusto ko lang marinig ang mga kuwento.'),
      talk('lola', A.lola + A.hangin, 'Hangin, your name has a special sound: ng. Two letters, but one sound.', 'Hangin, may espesyal na tunog ang pangalan mo: ng. Dalawang titik, pero isang tunog.'),
      catchGame({ pool: ['ang', 'an', 'am', 'ong', 'on', 'ing'], targets: ['ang', 'ong', 'an', 'ing', 'on'],
        prompt: { en: 'These syllables end with a letter. Listen to the ending. Catch it!', fil: 'May katinig sa dulo ang mga pantig na ito. Pakinggan ang dulo. Hulihin!' } }),
      build({ w: 'hangin', ghost: true, extra: ['nin', 'he', 'ngan'],
        prompt: { en: 'Build the name of the wind: [hangin].', fil: 'Buuin ang pangalan ng hangin: [hangin].' } }),
      quest({ k: 'fill', prompt: { en: 'Hangin blew the endings off. Look closely! Put each one back.', fil: 'Tinangay ni Hangin ang mga dulo. Tingnan nang mabuti! Ibalik ang bawat isa.' },
        end: { en: 'You can read words with ng!', fil: 'Kaya mo nang basahin ang mga salitang may ng!' },
        rounds: [{ a: 'payong', o: ['yon', 'yo'] }, { a: 'singsing', o: ['sin', 'si'] }, { a: 'langit', o: ['nit', 'ngat'] }, { a: 'bangka', o: ['ko', 'ga'] }, { a: 'ilong', o: ['lon', 'lo'] }] }),
      talk('hangin', A.hangin, 'I also took two tiny words that are in every story: [ang] and [mga].', 'Nakuha ko rin ang dalawang maliit na salitang nasa bawat kuwento: [ang] at [mga].'),
      talk('lola', A.lola, 'Use [ang] for one. Use [mga] for many. We say [mga] like this: ma-nga.', 'Ang [ang] ay para sa isa. Ang [mga] ay para sa marami. Ganito bigkasin ang [mga]: ma-nga.'),
      quest({ k: 'p2w', prompt: { en: 'One or many? Look at the picture. Tap the words for it.', fil: 'Isa o marami? Tingnan ang larawan. Pindutin ang tamang mga salita.' },
        end: { en: 'ang for one, mga for many!', fil: 'ang para sa isa, mga para sa marami!' },
        rounds: [
          { a: mga('pusa', 'cats'), o: [one('pusa'), mga('puso', 'hearts')] },
          { a: one('lobo'), o: [mga('lobo', 'balloons'), one('laso')] },
          { a: mga('payong', 'umbrellas'), o: [one('payong'), mga('puno', 'trees')] },
          { a: one('singsing'), o: [mga('singsing', 'rings'), one('susi')] }] }),
      build({ w: ph('mga bata', 'children', many('bata')), extra: ['ang', 'bato', 'ma'],
        prompt: { en: 'Listen. Now build with whole words!', fil: 'Makinig. Buuin gamit ang buong mga salita!' } }),
      quest({ k: 'w2p', prompt: { en: 'Hangin is giving things back. Read the words. Tap what he should bring.', fil: 'Ibinabalik na ni Hangin ang mga gamit. Basahin. Pindutin ang dapat niyang dalhin.' },
        end: { en: 'Hangin brought everything back.', fil: 'Naibalik ni Hangin ang lahat.' }, endArt: A.hangin,
        rounds: [
          { a: mga('puno', 'trees'), o: [one('puno'), mga('puso', 'hearts')] },
          { a: one('bangka'), o: [mga('bangka', 'boats'), one('bata')] },
          { a: mga('susi', 'keys'), o: [one('susi'), mga('sili', 'chilies')] }] }),
      page({ n: 6, words: ['hangin', 'payong', 'singsing', 'langit', one('pusa'), mga('pusa', 'the cats')],
        prompt: { en: 'Hangin gives back Page 6! Tap each one to read it awake.', fil: 'Ibinalik ni Hangin ang Pahina 6! Pindutin ang bawat isa para magising.' },
        end: { en: 'Page 6 is awake. Hangin smiles a little.', fil: 'Gising na ang Pahina 6. Napangiti nang kaunti si Hangin.' } }),
      imagine(A.lola + A.hangin, { en: 'Hangin said sorry. Imagine you are Lola. What would you say to him?', fil: 'Humingi ng tawad si Hangin. Isipin mong ikaw si Lola. Ano ang sasabihin mo sa kanya?' }, [
        f('"I forgive you."', '"Pinapatawad na kita."', 128524, 'Forgiving can make both hearts lighter.', 'Gumagaan ang loob ng dalawa kapag nagpatawad.'),
        f('"Thank you for telling the truth."', '"Salamat sa pagsasabi ng totoo."', 128591, 'Yes. Telling the truth took courage.', 'Oo. Kailangan ng tapang para sabihin ang totoo.'),
        f('"Next time, just ask."', '"Sa susunod, magtanong ka lang."', 128161, 'Good idea. Asking is better than taking.', 'Magandang ideya. Mas mabuti ang magtanong kaysa kumuha.'),
        f('"Come and listen with us."', '"Halika, makinig ka sa amin."', 128522, 'How kind! Now Hangin does not need to hide.', 'Ang bait! Hindi na kailangang magtago ni Hangin.')])
    ]
  };

  var gray = { laso: '#e3e6ea', damit: '#e3e6ea', sapatos: '#e3e6ea' };
  var ch7 = {
    id: 'fil-parirala',
    title: { en: 'Dressing Up for Story Night', fil: 'Bihis para sa Gabi ng Kuwento' },
    scenes: [
      talk('lola', A.lola + em(127769), 'Tonight is Story Night! Everyone on the island will come. You need something special to wear.', 'Ngayong gabi ang Gabi ng Kuwento! Darating ang lahat sa isla. Kailangan mo ng espesyal na damit.'),
      match({ words: ['pula', 'asul', 'dilaw', 'lila'],
        prompt: { en: 'First, the paints. Tap a color word, then its color.', fil: 'Una, ang mga pintura. Pindutin ang salita ng kulay, tapos ang kulay nito.' } }),
      match({ words: ['damit', 'sapatos', 'laso', 'payong'],
        prompt: { en: 'Now the clothes. Tap a word, then its picture.', fil: 'Ngayon, ang mga damit. Pindutin ang salita, tapos ang larawan nito.' } }),
      talk('lola', A.lola + '<span class="emoji">' + CL.laso(COL.pula) + '</span>', 'In Filipino, the color comes first, with a little link: [pulang laso], [asul na damit].', 'Sa Filipino, nauuna ang kulay at may pang-ugnay: [pulang laso], [asul na damit].'),
      build({ w: cp('pula', 'laso'), extra: ['pula', 'lata', 'lasong'],
        prompt: { en: 'Listen. Build the two words for a red ribbon.', fil: 'Makinig. Buuin ang dalawang salita para sa pulang laso.' } }),
      dress({ colors: ['pula', 'asul', 'dilaw'], orders: [['pula', 'laso'], ['asul', 'damit'], ['dilaw', 'sapatos']],
        prompt: { en: 'Read the order. Tap the paint, then tap what to color.', fil: 'Basahin ang utos. Pindutin ang pintura, tapos ang kukulayan.' },
        end: { en: 'You look wonderful!', fil: 'Ang ganda mo!' } }),
      talk('pusa', catArt + '<span class="emoji">' + SVG.duck + '</span>', 'Meow! Kwak! We want to dress up too. And we know a new color: [berde]!', 'Miyaw! Kwak! Gusto rin naming magbihis. At may alam kaming bagong kulay: [berde]!'),
      quest({ k: 'w2p', prompt: { en: 'Read the words. Tap what Pusa and Bibe are asking for.', fil: 'Basahin. Pindutin ang hinihingi nina Pusa at Bibe.' },
        end: { en: 'Pusa and Bibe are ready.', fil: 'Handa na sina Pusa at Bibe.' },
        rounds: [
          { a: cp('lila', 'payong'), o: [cp('lila', 'laso'), cp('dilaw', 'payong')] },
          { a: cp('berde', 'laso'), o: [cp('berde', 'damit'), cp('pula', 'laso')] },
          { a: cp('asul', 'sapatos'), o: [cp('asul', 'payong'), cp('dilaw', 'sapatos')] },
          { a: cp('dilaw', 'damit'), o: [cp('lila', 'damit'), cp('dilaw', 'laso')] }] }),
      dress({ colors: ['pula', 'asul', 'dilaw', 'lila', 'berde'], orders: [['berde', 'damit'], ['lila', 'laso'], ['pula', 'sapatos']],
        prompt: { en: 'One more outfit, with five paints! Read, paint, color.', fil: 'Isa pang bihis, limang pintura na! Basahin, pintura, kulayan.' },
        end: { en: 'A brand-new look!', fil: 'Bagong-bagong itsura!' } }),
      talk('lola', A.lola, 'One more tiny word: [ng]. It tells whose. [laso ng pusa] is the ribbon of the cat.', 'Isa pang maliit na salita: [ng]. Sinasabi nito kung kanino. Ang [laso ng pusa] ay laso na pag-aari ng pusa.'),
      quest({ k: 'w2p', prompt: { en: 'Whose is it? Read the words. Tap the right picture.', fil: 'Kanino ito? Basahin. Pindutin ang tamang larawan.' },
        end: { en: 'Everyone has their own things.', fil: 'May sariling gamit na ang bawat isa.' },
        rounds: [
          { a: ph('laso ng pusa', 'ribbon of the cat', pair(it('laso').p, it('pusa').p)), o: [ph('laso ng aso', 'ribbon of the dog', pair(it('laso').p, it('aso').p)), ph('bola ng pusa', 'ball of the cat', pair(it('bola').p, it('pusa').p))] },
          { a: ph('bola ng aso', 'ball of the dog', pair(it('bola').p, it('aso').p)), o: [ph('bola ng bata', 'ball of the child', pair(it('bola').p, it('bata').p)), ph('buto ng aso', 'bone of the dog', pair(it('buto').p, it('aso').p))] },
          { a: ph('payong ng lola', 'umbrella of grandmother', pair(it('payong').p, it('lola').p)), o: [ph('payong ng bata', 'umbrella of the child', pair(it('payong').p, it('bata').p)), ph('susi ng lola', 'key of grandmother', pair(it('susi').p, it('lola').p))] }] }),
      page({ n: 7, words: [cp('pula', 'laso'), cp('asul', 'damit'), cp('dilaw', 'sapatos'), cp('lila', 'payong'), ph('bola ng aso', 'ball of the dog', pair(it('bola').p, it('aso').p))],
        prompt: { en: 'Page 7 is back! Tap each one to read it awake.', fil: 'Bumalik na ang Pahina 7! Pindutin ang bawat isa para magising.' },
        end: { en: 'Page 7 is awake. Only one page is left!', fil: 'Gising na ang Pahina 7. Isang pahina na lang!' } }),
      imagine(A.hangin, { en: 'Everyone is dressed up. But Hangin has no body to dress. Imagine you are Hangin. How do you feel?', fil: 'Nakabihis na ang lahat. Pero walang katawang mabibihisan si Hangin. Isipin mong ikaw si Hangin. Ano ang nararamdaman mo?' }, [
        f('Left out', 'Naiiwan', 128532, 'Left out. Let us tie a purple ribbon for Hangin to carry!', 'Naiiwan. Talian natin si Hangin ng lilang laso na madadala niya!'),
        f('Free and light', 'Malaya at magaan', 128522, 'Free and light! Still, a ribbon to carry would be fun.', 'Malaya at magaan! Pero masaya pa ring may dalang laso.'),
        f('Hopeful', 'Umaasa', 128578, 'Hopeful. And yes, the friends have an idea: a ribbon!', 'Umaasa. At oo, may naisip ang magkakaibigan: isang laso!'),
        f('A bit jealous', 'Medyo naiinggit', 128533, 'A bit jealous. That is honest. Friends can fix it together.', 'Medyo naiinggit. Tapat iyan. Maaayos iyan ng magkakaibigan.')])
    ]
  };

  var hanginRibbon = pair(wind, CL.laso(COL.lila));
  var ch8 = {
    id: 'fil-pangungusap',
    title: { en: 'Story Night', fil: 'Ang Gabi ng Kuwento' },
    scenes: [
      talk('lola', A.lola + A.book, 'It is Story Night! The last page has whole sentences. A sentence tells a whole idea.', 'Gabi ng Kuwento na! May buong pangungusap sa huling pahina. Buong diwa ang sinasabi ng pangungusap.'),
      talk('lola', A.lola, 'The word [nasa] tells where. [Nasa mesa ang pusa.] The cat is on the table.', 'Sinasabi ng [nasa] kung nasaan. [Nasa mesa ang pusa.] Ang pusa ay nasa ibabaw ng mesa.'),
      quest({ k: 'w2p', prompt: { en: 'Read the sentence. Tap the picture that shows it.', fil: 'Basahin ang pangungusap. Pindutin ang larawang nagpapakita nito.' },
        end: { en: 'You read whole sentences!', fil: 'Nabasa mo ang buong mga pangungusap!' },
        rounds: [
          { a: ph('Nasa mesa ang pusa.', 'The cat is on the table.', on('pusa', 'mesa')), o: [ph('Nasa kama ang pusa.', 'The cat is on the bed.', on('pusa', 'kama')), ph('Nasa mesa ang aso.', 'The dog is on the table.', on('aso', 'mesa'))] },
          { a: ph('Nasa kama ang aso.', 'The dog is on the bed.', on('aso', 'kama')), o: [ph('Nasa kama ang pusa.', 'The cat is on the bed.', on('pusa', 'kama')), ph('Nasa bato ang aso.', 'The dog is on the stone.', on('aso', 'bato'))] },
          { a: ph('Nasa puno ang ibon.', 'The bird is in the tree.', on('ibon', 'puno')), o: [ph('Nasa pulo ang ibon.', 'The bird is on the island.', on('ibon', 'pulo')), ph('Nasa puno ang pusa.', 'The cat is in the tree.', on('pusa', 'puno'))] }] }),
      build({ w: ph('May laso si Hangin', 'Hangin has a ribbon.', hanginRibbon), extra: ['Mga', 'lata', 'sa'],
        prompt: { en: 'Listen to the sentence. Tap the words in order.', fil: 'Pakinggan ang pangungusap. Pindutin ang mga salita nang sunod-sunod.' } }),
      quest({ k: 'w2p', prompt: { en: '[Malaki] is big. [Maliit] is small. Read, then tap the picture.', fil: 'Basahin ang pangungusap tungkol sa [malaki] at [maliit]. Pindutin ang larawan.' },
        end: { en: 'Big and small, you read them all.', fil: 'Malaki man o maliit, nabasa mo lahat.' },
        rounds: [
          { a: ph('Malaki ang puno.', 'The tree is big.', '<span class="rf-xl">' + it('puno').p + '</span>'), o: [ph('Maliit ang puno.', 'The tree is small.', '<span class="rf-xs">' + it('puno').p + '</span>'), ph('Malaki ang puso.', 'The heart is big.', '<span class="rf-xl">' + it('puso').p + '</span>')] },
          { a: ph('Maliit ang bibe.', 'The duck is small.', '<span class="rf-xs">' + it('bibe').p + '</span>'), o: [ph('Malaki ang bibe.', 'The duck is big.', '<span class="rf-xl">' + it('bibe').p + '</span>'), ph('Maliit ang bola.', 'The ball is small.', '<span class="rf-xs">' + it('bola').p + '</span>')] },
          { a: ph('Malaki ang bola.', 'The ball is big.', '<span class="rf-xl">' + it('bola').p + '</span>'), o: [ph('Maliit ang bola.', 'The ball is small.', '<span class="rf-xs">' + it('bola').p + '</span>'), ph('Malaki ang bato.', 'The stone is big.', '<span class="rf-xl">' + it('bato').p + '</span>')] }] }),
      talk('hangin', A.hangin, 'May I read one too? Oh... the words are mixed up. Will you help me?', 'Puwede rin ba akong bumasa? Naku... magulo ang mga salita. Tutulungan mo ba ako?'),
      build({ w: ph('Tulog ang pusa', 'The cat is asleep.', pair(it('pusa').p, e(128164))), extra: ['Tuta', 'puso', 'ng'],
        prompt: { en: 'Help Hangin. Listen, then put the words in order.', fil: 'Tulungan si Hangin. Makinig, tapos ayusin ang mga salita.' } }),
      quest({ k: 'fill', prompt: { en: 'One word blew away from each sentence. Look at the picture. Put it back.', fil: 'May isang salitang natangay sa bawat pangungusap. Tingnan ang larawan. Ibalik ito.' },
        end: { en: 'Hangin read every sentence with you!', fil: 'Nabasa ni Hangin ang bawat pangungusap kasama mo!' }, endArt: A.hangin,
        rounds: [
          { a: ph('Masaya ang bata', 'The child is happy.', pair(it('bata').p, e(128516))), parts: ['Masaya', 'ang', 'bata'], miss: 2, o: ['bato', 'buto'] },
          { a: ph('Nasa puno ang pusa', 'The cat is in the tree.', on('pusa', 'puno')), parts: ['Nasa', 'puno', 'ang', 'pusa'], miss: 3, o: ['puso', 'pulo'] },
          { a: ph('May susi si Lola', 'Lola has a key.', pair(it('lola').p, it('susi').p)), parts: ['May', 'susi', 'si', 'Lola'], miss: 1, o: ['sili', 'laso'] }] }),
      page({ n: 8, words: [
          ph('May aklat si Lola.', 'Lola has a book.', pair(it('lola').p, e(128214))),
          ph('Malungkot si Hangin.', 'Hangin is sad.', pair(wind, e(128546))),
          ph('May kaibigan na si Hangin.', 'Now Hangin has friends.', pair(wind, e(128155))),
          ph('Masaya ang isla!', 'The island is happy!', pair(e(127965), e(127775)))],
        prompt: { en: 'The last page! This is the story of our island. Tap each sentence to read it awake.', fil: 'Ang huling pahina! Ito ang kuwento ng ating isla. Pindutin ang bawat pangungusap para magising.' },
        end: { en: 'The Big Book is whole again!', fil: 'Buo na ulit ang Malaking Aklat!' } }),
      imagine(A.hangin, { en: 'Imagine Hangin had asked "May I listen?" on the very first day. What would have happened?', fil: 'Isipin mong nagtanong si Hangin ng "Puwede bang makinig?" noong unang araw pa lang. Ano kaya ang nangyari?' }, [
        f('Lola would say yes', 'Papayag si Lola', 128117, 'Yes! Lola loves to share her stories.', 'Oo! Gustong-gusto ni Lola na ibahagi ang mga kuwento niya.'),
        f('The book would be safe', 'Ligtas sana ang aklat', 128214, 'True. No words would have blown away.', 'Totoo. Walang salitang natangay sana.'),
        f('They would be friends sooner', 'Mas maaga silang naging magkaibigan', 128155, 'Friends sooner! Asking opens doors.', 'Mas maagang magkaibigan! Nagbubukas ng pinto ang pagtatanong.'),
        f('Maybe he was too shy to ask', 'Baka sobrang nahihiya siyang magtanong', 128563, 'Maybe so. Shy friends need a kind welcome.', 'Baka nga. Kailangan ng mahiyain ang mabait na pagtanggap.')]),
      simon({ keys: ['ang', 'isla', 'ay', 'masaya'], seqs: [['ang', 'isla'], ['ay', 'masaya'], ['ang', 'isla', 'ay', 'masaya']],
        prompt: { en: 'Sing the island song with everyone! Watch, listen, then tap the words.', fil: 'Awitin ang awit ng isla kasama ang lahat! Manood, makinig, tapos pindutin ang mga salita.' },
        end: { en: 'Ang isla ay masaya! The island is happy!', fil: 'Ang isla ay masaya!' } }),
      talk('lola', A.lola + A.book, 'The Big Book is full, and the Filipino Shelf is bright again. Thank you, {name}!', 'Puno na ang Malaking Aklat, at maliwanag na ulit ang Estante ng Filipino. Salamat, {name}!'),
      talk('bibo', A.bibo + A.hangin, 'You can read Filipino now! Come back and read with us any time. Goodbye!', 'Marunong ka nang bumasa ng Filipino! Balik ka at magbasa tayo ulit. Paalam!')
    ]
  };

  var ch9 = {
    id: 'fil-apat-na-pantig',
    title: { en: 'Hangin\'s Blank Book', fil: 'Ang Blangkong Aklat ni Hangin' },
    scenes: [
      talk('hangin', A.hangin + A.dark, 'Lola gave me a little blank book! I want to write my own story. But I only know short words.', 'Binigyan ako ni Lola ng maliit na blangkong aklat! Gusto kong sumulat ng sarili kong kuwento. Pero maiikling salita lang ang alam ko.'),
      talk('lola', A.lola, 'Then let us find big words. A big word is just many small syllables. Clap them!', 'Maghanap tayo ng mahahabang salita. Maraming maliliit na pantig lang ang mahabang salita. Ipalakpak natin!'),
      drum({ words: ['bulaklak', 'kaibigan', 'bahaghari', 'saranggola'],
        prompt: { en: 'Tap the drum once for each syllable. Then tap Done.', fil: 'Paluin ang tambol nang isang beses sa bawat pantig. Tapos pindutin ang Tapos.' },
        end: { en: 'Four syllables! Those are big words.', fil: 'Apat na pantig! Mahahabang salita iyan.' } }),
      sort({ bins: [2, 3, 4], words: ['laso', 'kalabasa', 'gitara', 'alitaptap', 'bola', 'kaibigan'],
        prompt: { en: 'How many syllables? Tap the word to hear it slowly. Then tap the right drum.', fil: 'Ilang pantig? Pindutin ang salita para marinig nang dahan-dahan. Tapos pindutin ang tamang tambol.' },
        end: { en: 'You sorted short words and long words!', fil: 'Napagbukod mo ang maiikli at mahahabang salita!' } }),
      build({ w: 'saranggola', ghost: true, extra: ['ran', 'ga', 'lo'],
        prompt: { en: 'Hangin loves this one! Tap the four pieces of [saranggola] in order.', fil: 'Paborito ito ni Hangin! Pindutin nang sunod-sunod ang apat na pantig ng [saranggola].' } }),
      build({ w: 'kaibigan', extra: ['ke', 'ba', 'gin'],
        prompt: { en: 'Listen. This is the word Hangin wants most.', fil: 'Makinig. Ito ang salitang pinakagusto ni Hangin.' } }),
      quest({ k: 'fill', prompt: { en: 'Hangin sneezed! One piece flew out of each big word. Put it back.', fil: 'Bumahing si Hangin! May isang pantig na lumipad sa bawat mahabang salita. Ibalik ito.' },
        end: { en: 'Every big word is whole.', fil: 'Buo na ang bawat mahabang salita.' }, endArt: A.hangin,
        rounds: [{ a: 'bahaghari', miss: 1, o: ['hang', 'ha'] }, { a: 'kalabasa', miss: 2, o: ['bo', 'la'] }, { a: 'saranggola', miss: 1, o: ['ran', 'ra'] }, { a: 'alitaptap', miss: 2, o: ['tip', 'pat'] }] }),
      memory({ words: ['kaibigan', 'bahaghari', 'saranggola', 'alitaptap'],
        prompt: { en: 'Turn two cards. Find each big word and its picture.', fil: 'Buksan ang dalawang baraha. Hanapin ang mahabang salita at ang larawan nito.' } }),
      quest({ k: 'h2w', prompt: { en: 'Hangin whispers a big word. Check every piece. Tap the right one.', fil: 'May ibinubulong na mahabang salita si Hangin. Tingnan ang bawat pantig. Pindutin ang tama.' },
        end: { en: 'You have sharp eyes and ears!', fil: 'Matalas ang mata at tainga mo!' }, endArt: A.hangin,
        rounds: [{ a: 'kaibigan', o: ['kaibagan', 'kabigan'] }, { a: 'bahaghari', o: ['bahagari', 'bahaghara'] }, { a: 'saranggola', o: ['sarangola', 'saranggala'] }, { a: 'alitaptap', o: ['alitaptip', 'alaptaptap'] }] }),
      page({ n: 9, words: ['kaibigan', 'saranggola', 'bahaghari', 'alitaptap', 'bulaklak', 'kalabasa'],
        prompt: { en: 'These go in Hangin\'s own book! Tap each word to read it in.', fil: 'Ilalagay ito sa sariling aklat ni Hangin! Pindutin ang bawat salita para maisulat.' },
        end: { en: 'Hangin has his first page of words.', fil: 'May unang pahina na ng mga salita si Hangin.' } }),
      imagine(A.hangin, { en: 'Hangin wrote [kaibigan] first. Why do you think he chose that word first?', fil: 'Unang isinulat ni Hangin ang [kaibigan]. Bakit kaya iyon ang una niyang pinili?' }, [
        f('He was lonely before', 'Malungkot siya noon', 128532, 'Yes. Now the word means a lot to him.', 'Oo. Kaya mahalaga na sa kanya ang salitang iyan.'),
        f('He is thankful', 'Nagpapasalamat siya', 128591, 'Thankful! Friends gave him a second chance.', 'Nagpapasalamat! Binigyan siya ng mga kaibigan ng isa pang pagkakataon.'),
        f('It is his favorite thing', 'Ito ang paborito niya', 128155, 'Friends are his favorite thing now.', 'Mga kaibigan na ang paborito niya ngayon.'),
        f('He wants to remember it', 'Ayaw niya itong makalimutan', 128161, 'Writing a word helps you keep it.', 'Nakakatulong ang pagsulat para hindi makalimutan.')])
    ]
  };

  function act(actor, icon) { return pair(typeof actor === 'string' && W[actor] ? it(actor).p : actor, e(icon)); }
  var ch10 = {
    id: 'fil-kilos',
    title: { en: 'Run, Sing, Dance!', fil: 'Takbo, Kanta, Sayaw!' },
    scenes: [
      talk('hangin', A.hangin, 'My book has words, but nothing happens in it! How do I make things happen?', 'May mga salita na ang aklat ko, pero walang nangyayari! Paano ko ito bubuhayin?'),
      talk('lola', A.lola, 'With doing-words! Many of them hide a tiny [um] inside. [takbo] becomes [tumakbo]: ran.', 'Gamit ang mga salitang kilos! Marami sa kanila ang may maliit na [um] sa loob. Ang [takbo] ay nagiging [tumakbo].'),
      tuck({ words: [
          { root: 'takbo', e: 'ran', p: e(127939) }, { root: 'kanta', e: 'sang', p: e(127908) },
          { root: 'sayaw', e: 'danced', p: e(128131) }, { root: 'lipad', e: 'flew', p: e(128038) }],
        prompt: { en: 'Where does [um] hide? Tap a gap to tuck it in. Listen to what you made!', fil: 'Saan nagtatago ang [um]? Pindutin ang puwang para isingit ito. Pakinggan ang nabuo mo!' },
        end: { en: 'You found it: um goes after the first letter.', fil: 'Nakita mo: nasa likod ng unang titik ang um.' } }),
      build({ w: { f: 'tumakbo', e: 'ran', p: e(127939) }, skin: 'road', mv: rider, extra: ['ta', 'mok', 'ba'],
        prompt: { en: 'Listen. Skate along the doing-word, piece by piece.', fil: 'Makinig. Mag-skate sa salitang kilos, pantig-pantig.' } }),
      catchGame({ pool: ['kumanta', 'kumain', 'sumayaw', 'sumakay', 'lumipad', 'tumakbo'], targets: ['sumayaw', 'kumanta', 'lumipad', 'tumakbo'],
        prompt: { en: 'Listen. Catch the doing-word you hear. Some look alike!', fil: 'Makinig. Hulihin ang salitang kilos na naririnig mo. May magkakahawig!' } }),
      quest({ k: 'w2p', prompt: { en: 'Read the sentence. Tap the picture that shows what happened.', fil: 'Basahin ang pangungusap. Pindutin ang larawang nagpapakita ng nangyari.' },
        end: { en: 'Now things are happening!', fil: 'May nangyayari na!' },
        rounds: [
          { a: ph('Kumanta si Lola.', 'Lola sang.', act('lola', 127908)), o: [ph('Sumayaw si Lola.', 'Lola danced.', act('lola', 128131)), ph('Kumanta ang bata.', 'The child sang.', act('bata', 127908))] },
          { a: ph('Lumipad ang ibon.', 'The bird flew.', act('ibon', 9729)), o: [ph('Kumanta ang ibon.', 'The bird sang.', act('ibon', 127908)), ph('Lumipad ang saranggola.', 'The kite flew.', act('saranggola', 9729))] },
          { a: ph('Sumayaw ang bata.', 'The child danced.', act('bata', 128131)), o: [ph('Tumakbo ang bata.', 'The child ran.', act('bata', 128168)), ph('Sumayaw ang pusa.', 'The cat danced.', act('pusa', 128131))] },
          { a: ph('Tumakbo ang aso.', 'The dog ran.', act('aso', 128168)), o: [ph('Tumakbo ang kabayo.', 'The horse ran.', act('kabayo', 128168)), ph('Kumanta ang aso.', 'The dog sang.', act('aso', 127908))] }] }),
      talk('bibe', '<span class="emoji">' + SVG.duck + '</span>' + catArt, 'Kwak! Meow! We heard doing-words. We want to be in the story too!', 'Kwak! Miyaw! Narinig namin ang mga salitang kilos. Gusto rin naming mapasama sa kuwento!'),
      quest({ k: 'fill', prompt: { en: 'The doing-word blew away. Look at the picture. Read all three before you choose.', fil: 'Natangay ang salitang kilos. Tingnan ang larawan. Basahin ang tatlo bago pumili.' },
        end: { en: 'Every sentence moves again.', fil: 'Gumagalaw na ulit ang bawat pangungusap.' },
        rounds: [
          { a: ph('Kumanta si Pusa', 'Pusa sang.', act(e(128049), 127908)), parts: ['Kumanta', 'si', 'Pusa'], miss: 0, o: ['Kumain', 'Kumaway'] },
          { a: ph('Sumayaw si Bibe', 'Bibe danced.', act(SVG.duck, 128131)), parts: ['Sumayaw', 'si', 'Bibe'], miss: 0, o: ['Sumakay', 'Sumulat'] },
          { a: ph('Tumakbo ang kabayo', 'The horse ran.', act('kabayo', 128168)), parts: ['Tumakbo', 'ang', 'kabayo'], miss: 0, o: ['Tumalon', 'Tumayo'] }] }),
      build({ w: ph('Lumipad si Bibo', 'Bibo flew.', act(SVG.fly, 9729)), extra: ['Lumapit', 'ang', 'Bibe'],
        prompt: { en: 'Listen to the sentence. Tap the words in order.', fil: 'Pakinggan ang pangungusap. Pindutin ang mga salita nang sunod-sunod.' } }),
      page({ n: 10, words: [ph('Tumakbo ang aso.', 'The dog ran.', act('aso', 128168)), ph('Kumanta si Lola.', 'Lola sang.', act('lola', 127908)), ph('Sumayaw si Bibe.', 'Bibe danced.', act(SVG.duck, 128131)), ph('Lumipad si Bibo.', 'Bibo flew.', act(SVG.fly, 9729))],
        prompt: { en: 'Hangin writes them down. Tap each sentence to read it in.', fil: 'Isinusulat ito ni Hangin. Pindutin ang bawat pangungusap para maisulat.' },
        end: { en: 'Hangin\'s book is alive with doing-words.', fil: 'Buhay na buhay na ang aklat ni Hangin.' } }),
      imagine('<span class="emoji">' + SVG.duck + '</span>', { en: 'Bibe danced even though everyone was watching. Imagine you dance in front of your friends. How do you feel?', fil: 'Sumayaw si Bibe kahit nanonood ang lahat. Isipin mong sumasayaw ka sa harap ng mga kaibigan mo. Ano ang nararamdaman mo?' }, [
        f('Nervous at first', 'Kinakabahan sa simula', 128556, 'Nervous at first. That feeling often fades once you start.', 'Kinakabahan sa simula. Madalas nawawala iyan kapag nagsimula ka na.'),
        f('Full of energy', 'Punong-puno ng sigla', 128513, 'Full of energy! Moving feels good.', 'Punong-puno ng sigla! Masarap gumalaw.'),
        f('Proud', 'Ipinagmamalaki ang sarili', 128170, 'Proud! You did something brave.', 'Dapat lang! Matapang ang ginawa mo.'),
        f('Shy but glad', 'Nahihiya pero natutuwa', 128563, 'Both at once. Feelings can mix like colors.', 'Sabay ang dalawa. Naghahalo ang damdamin gaya ng mga kulay.')])
    ]
  };

  var WHO = [['Bibe', SVG.duck], ['Pusa', e(128049)], ['Bibo', SVG.fly]];
  var ACT = [['Kumanta', 'sang', 127908], ['Sumayaw', 'danced', 128131], ['Lumipad', 'flew', 9729]];
  var WHERE = [['puno', 'in the tree'], ['pulo', 'on the island'], ['kubo', 'at the hut']];
  var tale = { who: 0, act: 0, where: 0 };
  function others(list, k, mk) { var i, out = []; for (i = 0; i < list.length; i++) { if (i !== k) { out.push(mk(i)); } } return out; }
  function whoItem(i) { return ph('si ' + WHO[i][0], WHO[i][0], WHO[i][1]); }
  function actItem(i) { return ph(ACT[i][0].toLowerCase(), ACT[i][1], e(ACT[i][2])); }
  function whereItem(i) { return ph('sa ' + WHERE[i][0], WHERE[i][1], it(WHERE[i][0]).p); }
  function taleLines() {
    var w = WHO[tale.who], a = ACT[tale.act], p = WHERE[tale.where];
    return [
      ph('Si ' + w[0] + ' ay nasa ' + p[0] + '.', w[0] + ' is ' + p[1] + '.', pair(w[1], it(p[0]).p)),
      ph(a[0] + ' si ' + w[0] + '.', w[0] + ' ' + a[1] + '.', pair(w[1], e(a[2]))),
      ph('Masaya si Hangin!', 'Hangin is happy!', pair(wind, e(128516)))];
  }
  var ch11 = {
    id: 'fil-kuwento-ni-hangin',
    title: { en: 'Hangin Writes a Story', fil: 'Ang Kuwento ni Hangin' },
    scenes: [
      talk('hangin', A.hangin + A.book, 'I am ready to write a real story! Will you choose what happens, {name}?', 'Handa na akong sumulat ng totoong kuwento! Ikaw ba ang pipili ng mangyayari, {name}?'),
      talk('lola', A.lola, 'Three little question words help every writer: [sino], [ano] and [saan].', 'Tatlong maliit na tanong ang tumutulong sa bawat manunulat: [sino], [ano] at [saan].'),
      match({ words: ['sino', 'ano', 'saan'],
        prompt: { en: 'Tap a question word. Then tap what it means.', fil: 'Pindutin ang salitang pananong. Tapos pindutin ang kahulugan nito.' } }),
      chooser({ set: function (k, i) { tale[k] = i; }, lines: taleLines,
        steps: [
          { key: 'who', q: { en: '[Sino]? Who is the story about? You decide!', fil: '[Sino]? Tungkol kanino ang kuwento? Ikaw ang bahala!' }, opts: [whoItem(0), whoItem(1), whoItem(2)] },
          { key: 'where', q: { en: '[Saan]? Where are they? You decide!', fil: '[Saan]? Nasaan sila? Ikaw ang bahala!' }, opts: [whereItem(0), whereItem(1), whereItem(2)] },
          { key: 'act', q: { en: '[Ano]? What did they do there? Imagine it!', fil: '[Ano]? Ano ang ginawa nila roon? Isipin mo!' }, opts: [actItem(0), actItem(1), actItem(2)] }],
        read: { en: 'You made a story! Tap each sentence to read it to Hangin.', fil: 'Nakagawa ka ng kuwento! Pindutin ang bawat pangungusap para basahin kay Hangin.' },
        end: { en: 'Hangin claps so hard the pages flutter!', fil: 'Pumalakpak si Hangin kaya gumalaw ang mga pahina!' } }),
      quest({ k: 'ask', prompt: { en: 'Hangin wants to check your story. Read his question. Tap the answer.', fil: 'Gustong tiyakin ni Hangin ang kuwento mo. Basahin ang tanong niya. Pindutin ang sagot.' },
        end: { en: 'You know your own story well!', fil: 'Alam na alam mo ang sarili mong kuwento!' }, endArt: A.hangin,
        rounds: function () {
          var a = ACT[tale.act][0], w = WHO[tale.who][0];
          return [
            { q: 'Sino ang ' + a.toLowerCase() + '?', qe: 'Who ' + ACT[tale.act][1] + '?', a: whoItem(tale.who), o: others(WHO, tale.who, whoItem) },
            { q: 'Saan ' + a.toLowerCase() + ' si ' + w + '?', qe: 'Where?', a: whereItem(tale.where), o: others(WHERE, tale.where, whereItem) },
            { q: 'Ano ang ginawa ni ' + w + '?', qe: 'What did ' + w + ' do?', a: actItem(tale.act), o: others(ACT, tale.act, actItem) }];
        } }),
      imagine(A.hangin + em(9748), { en: 'Hangin asks: what if a big rain came in the story? Imagine it. What would the friends do?', fil: 'Tanong ni Hangin: paano kung umulan nang malakas sa kuwento? Isipin mo. Ano ang gagawin ng magkakaibigan?' }, [
        f('Share one umbrella', 'Magsasalo sa isang payong', 9748, 'Cozy! Sharing keeps everyone dry.', 'Ang saya! Walang mababasa kapag nagsalo.'),
        f('Run to the hut', 'Tatakbo papunta sa kubo', 127969, 'Quick thinking! The hut is warm and safe.', 'Ang bilis mag-isip! Mainit at ligtas sa kubo.'),
        f('Dance in the rain', 'Sasayaw sa ulan', 128131, 'What fun! Some days are for splashing.', 'Ang saya! May mga araw na para magtampisaw.'),
        f('Wait for the rainbow', 'Hihintayin ang bahaghari', 127752, 'How hopeful! After rain comes a rainbow.', 'Punong-puno ng pag-asa! May bahaghari pagkatapos ng ulan.')]),
      quest({ k: 'w2p', prompt: { en: 'The little word [ay] joins two parts of a sentence. Read. Tap the picture.', fil: 'Pinagdurugtong ng [ay] ang dalawang bahagi ng pangungusap. Basahin. Pindutin ang larawan.' },
        end: { en: 'Long sentences do not scare you!', fil: 'Hindi ka takot sa mahahabang pangungusap!' },
        rounds: [
          { a: ph('Si Hangin ay masaya.', 'Hangin is happy.', pair(wind, e(128516))), o: [ph('Si Hangin ay malungkot.', 'Hangin is sad.', pair(wind, e(128546))), ph('Si Lola ay masaya.', 'Lola is happy.', pair(it('lola').p, e(128516)))] },
          { a: ph('Ang saranggola ay nasa langit.', 'The kite is in the sky.', on('saranggola', 'langit')), o: [ph('Ang saranggola ay nasa mesa.', 'The kite is on the table.', on('saranggola', 'mesa')), ph('Ang ibon ay nasa langit.', 'The bird is in the sky.', on('ibon', 'langit'))] },
          { a: ph('Ang mga kaibigan ay nasa pulo.', 'The friends are on the island.', on('kaibigan', 'pulo')), o: [ph('Ang mga kaibigan ay nasa puno.', 'The friends are in the tree.', on('kaibigan', 'puno')), ph('Ang mga pusa ay nasa pulo.', 'The cats are on the island.', on('pusa', 'pulo'))] }] }),
      build({ w: ph('Salamat mga kaibigan', 'Thank you, friends.', it('kaibigan').p), extra: ['Salabat', 'ang', 'kaibagan'],
        prompt: { en: 'Every story needs a last line. Listen. Tap the words in order.', fil: 'Kailangan ng huling linya ang bawat kuwento. Makinig. Pindutin ang mga salita nang sunod-sunod.' } }),
      page({ n: 11, words: function () { return taleLines().concat([ph('Salamat, mga kaibigan!', 'Thank you, friends!', it('kaibigan').p)]); },
        prompt: { en: 'Here is the whole story you and Hangin wrote. Tap each line to read it aloud.', fil: 'Narito ang buong kuwentong isinulat ninyo ni Hangin. Pindutin ang bawat linya para basahin nang malakas.' },
        end: { en: 'Hangin\'s first story is finished!', fil: 'Tapos na ang unang kuwento ni Hangin!' } }),
      imagine(A.hangin + A.book, { en: 'Imagine you wrote a story and read it aloud to your family. How would you feel?', fil: 'Isipin mong sumulat ka ng kuwento at binasa mo ito nang malakas sa pamilya mo. Ano ang mararamdaman mo?' }, [
        f('Proud', 'Ipinagmamalaki ang sarili', 128170, 'Proud! You made something new.', 'Dapat lang! May bago kang nilikha.'),
        f('Nervous but brave', 'Kinakabahan pero matapang', 128556, 'Brave readers feel nervous too, and read anyway.', 'Kinakabahan din ang matatapang, pero bumabasa pa rin sila.'),
        f('Excited to write more', 'Sabik sumulat pa', 128515, 'Wonderful! Every story leads to another.', 'Ang galing! May kasunod palagi ang bawat kuwento.'),
        f('Warm inside', 'Masarap sa pakiramdam', 128522, 'Warm inside. Sharing a story is a kind of hug.', 'Masarap sa pakiramdam. Parang yakap ang pagbabahagi ng kuwento.')]),
      talk('lola', A.lola + A.hangin, 'Every reader can become a writer. What story will you write next, {name}?', 'Puwedeng maging manunulat ang bawat mambabasa. Anong kuwento ang susunod mong isusulat, {name}?')
    ]
  };

  I.addTrack('reading', {
    id: 'fil',
    name: { en: 'Filipino Shelf', fil: 'Estante ng Filipino' },
    chapters: [ch1, ch2, ch3, ch4, ch5, ch6, ch7, ch8, ch9, ch10, ch11]
  });
  // kept for later chapters and for testing the voice spelling
  I.rfKit = { syl: syl, resp: resp };
}());
