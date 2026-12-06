/* Isla Liwanag - area: village (The Village: feelings, self-awareness, consent, safety).
   See ../BUILDING.md. Plain ES5 only.
   This file registers the area and holds the village toolkit (Island.village):
   villager faces, and small reusable mini-games. The chapters live in village/c*.js
   and add themselves with Island.village.add(). Grown-ups: read village/GROWNUPS.md. */
(function () {
  var I = Island, V = { cast: {}, ic: {} }, ctx = null;
  var SK = ['#f3c9a0', '#d9a066', '#a8703f'];
  var SH = ['#e05a7a', '#2f9bd6', '#3fa66b', '#e8853a', '#7b5cc4', '#d6a62f'];
  I.village = V;

  function B(e, f) { return { en: e, fil: f }; }
  function T(o) { return I.t(o); }
  function E(s) { return I.esc(s); }
  function $(id) { return document.getElementById(id); }
  function alive(el) { return !!(el && document.body && document.body.contains(el)); }
  function later(el, ms, fn) { window.setTimeout(function () { if (alive(el)) { fn(); } }, ms); }
  function data() { return I.areaData('village'); }

  var TX = {
    tryAgain: B('Not this one. Try again.', 'Hindi ito. Subukan ulit.'),
    imagine: B('Imagine what would happen if...', 'Isipin mo kung ano ang mangyayari kung...'),
    seeAll: B('Tap each one to see what happens.', 'Pindutin ang bawat isa para makita ang mangyayari.'),
    choose: B('Now you choose!', 'Ikaw naman ang pumili!'),
    ready: B('I am ready to choose', 'Handa na akong pumili'),
    recall: B('Remember what happened there? Try another way.', 'Naaalala mo ba ang nangyari doon? Sumubok ng ibang paraan.'),
    notYet: B('Not yet. What comes first?', 'Hindi pa. Ano ang mauuna?'),
    ok: B('OK', 'Sige'),
    inB: B('Breathe in', 'Langhap'),
    outB: B('Breathe out', 'Buga'),
    tapL: B('Tap the lantern!', 'Pindutin ang parol!'),
    pickMore: B('Pick {k} or more.', 'Pumili ng {k} o higit pa.'),
    hSpots: B('Tap the glowing spots.', 'Pindutin ang mga umiilaw.'),
    hFind: B('Tap the right ones.', 'Pindutin ang mga tama.'),
    hSort: B('Tap the box where it goes.', 'Pindutin ang kahong paglalagyan.'),
    hOrder: B('Tap what comes first.', 'Pindutin ang mauuna.'),
    hWords: B('Tap the words in order.', 'Pindutin ang mga salita nang sunod-sunod.'),
    hHelp: B('Tap what helps.', 'Pindutin ang makakatulong.'),
    hWord: B('Tap a word to try it.', 'Pumindot ng salita para subukan.'),
    findWord: B('Find the feeling word', 'Hanapin ang salita ng damdamin')
  };
  var NUM = {
    en: ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'],
    fil: ['isa', 'dalawa', 'tatlo', 'apat', 'lima', 'anim', 'pito', 'walo', 'siyam', 'sampu']
  };

  /* ---------- small drawings (old iOS has no emoji for these) ---------- */
  function svg(w, h, vb, body) { return '<svg class="art" width="' + w + '" height="' + h + '" viewBox="' + vb + '">' + body + '</svg>'; }
  V.ic.butterfly = svg(44, 44, '0 0 40 40', '<ellipse cx="11" cy="14" rx="9" ry="11" fill="#e8853a"/><ellipse cx="29" cy="14" rx="9" ry="11" fill="#e8853a"/><ellipse cx="13" cy="29" rx="7" ry="8" fill="#ffb629"/><ellipse cx="27" cy="29" rx="7" ry="8" fill="#ffb629"/><rect x="18.5" y="8" width="3" height="26" rx="1.5" fill="#3d2a00"/>');
  V.ic.board = svg(64, 30, '0 0 64 30', '<path d="M4 8 Q8 16 16 16 L48 16 Q56 16 60 8" stroke="#7b5cc4" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="18" cy="24" r="5" fill="#333"/><circle cx="46" cy="24" r="5" fill="#333"/>');
  V.ic.shuttle = svg(44, 44, '0 0 40 40', '<path d="M20 30 L6 6 L34 6 Z" fill="#fff" stroke="#8fb2c8" stroke-width="2"/><path d="M13 8 L20 28 L27 8" stroke="#8fb2c8" stroke-width="1.5" fill="none"/><circle cx="20" cy="32" r="6" fill="#e05a7a"/>');
  V.ic.vball = svg(44, 44, '0 0 40 40', '<circle cx="20" cy="20" r="17" fill="#fff" stroke="#2f9bd6" stroke-width="3"/><path d="M4 18 Q20 10 36 22 M14 5 Q14 22 26 36 M30 6 Q18 16 8 32" stroke="#ffb629" stroke-width="2.5" fill="none"/>');
  V.ic.skate = svg(48, 44, '0 0 48 44', '<path d="M10 4 L24 4 L24 20 Q40 20 42 30 L8 30 Z" fill="#e05a7a"/><rect x="6" y="30" width="38" height="4" fill="#555"/><circle cx="13" cy="38" r="5" fill="#ffb629"/><circle cx="37" cy="38" r="5" fill="#ffb629"/>');
  V.ic.drum = svg(90, 80, '0 0 90 80', '<path d="M10 22 L10 60 Q45 78 80 60 L80 22 Z" fill="#e8853a"/><path d="M10 30 L24 62 L38 34 L52 66 L66 34 L80 58" stroke="#fff3cf" stroke-width="3" fill="none"/><ellipse cx="45" cy="22" rx="35" ry="13" fill="#fff3cf" stroke="#a9713d" stroke-width="3"/>');
  V.ic.helmet = svg(48, 44, '0 0 48 44', '<path d="M4 30 Q4 6 24 6 Q44 6 44 30 Z" fill="#2f9bd6"/><rect x="2" y="29" width="44" height="6" rx="3" fill="#1d6f9c"/><path d="M14 10 L14 28 M24 7 L24 28 M34 10 L34 28" stroke="#bfe4f7" stroke-width="3"/>');
  V.ic.pads = svg(48, 44, '0 0 48 44', '<rect x="4" y="8" width="17" height="28" rx="8" fill="#3fa66b"/><rect x="27" y="8" width="17" height="28" rx="8" fill="#3fa66b"/><rect x="4" y="18" width="17" height="8" fill="#2a7a4c"/><rect x="27" y="18" width="17" height="8" fill="#2a7a4c"/>');
  V.ic.vest = svg(48, 44, '0 0 48 44', '<path d="M8 4 L18 4 Q24 12 30 4 L40 4 L42 40 L6 40 Z" fill="#ff7a1a"/><rect x="22" y="10" width="4" height="30" fill="#fff"/><rect x="6" y="24" width="36" height="5" fill="#ffe066"/>');
  V.parol = function (color, size) {
    return svg(size, Math.round(size * 1.1), '0 0 100 110', '<circle cx="50" cy="48" r="41" fill="#fff" stroke="' + color + '" stroke-width="5"/><polygon points="50,10 59,36 87,36 64,53 73,80 50,63 27,80 36,53 13,36 41,36" fill="' + color + '"/><circle cx="50" cy="47" r="9" fill="#fff6c9"/><path d="M32 86 L27 106 M68 86 L73 106" stroke="' + color + '" stroke-width="5" stroke-linecap="round"/>');
  };

  /* ---------- people ---------- */
  var MOODS = {
    happy: { e: 'dot', m: 'smile' },
    proud: { e: 'closed', m: 'big', x: 'blush' },
    sad: { e: 'dot', b: 'up', m: 'frown' },
    cry: { e: 'dot', b: 'up', m: 'frown', x: 'tear' },
    nervous: { e: 'wide', b: 'up', m: 'wavy', x: 'sweat' },
    scared: { e: 'wide', b: 'up', m: 'o', x: 'sweat' },
    angry: { e: 'dot', b: 'down', m: 'frown', x: 'red' },
    calm: { e: 'closed', m: 'smile' },
    wow: { e: 'wide', m: 'o' },
    flat: { e: 'dot', m: 'flat' },
    uneasy: { e: 'dot', b: 'up', m: 'wavy' },
    sleepy: { e: 'closed', m: 'o' },
    tired: { e: 'closed', b: 'up', m: 'flat' }
  };
  var C = V.cast;
  C.lola = { n: 'Lola Sinag', skin: SK[1], hair: 'bun', hc: '#bdbdbd', shirt: '#7b5cc4' };
  C.mira = { n: 'Mira', skin: SK[1], hair: 'pony', shirt: '#e05a7a' };
  C.dado = { n: 'Dado', skin: SK[2], hair: 'short', shirt: '#2f9bd6' };
  C.luz = { n: 'Luz', skin: SK[0], hair: 'pigtails', shirt: '#3fa66b' };
  C.tinay = { n: 'Tinay', skin: SK[2], hair: 'bob', shirt: '#e8853a' };
  C.benjie = { n: 'Benjie', skin: SK[0], hair: 'curly', shirt: '#d6a62f' };
  C.rosa = { n: 'Tita Rosa', skin: SK[1], hair: 'bob', hc: '#5a3418', shirt: '#c2477a' };
  C.pepe = { n: 'Pepe', skin: SK[1], hair: 'short', shirt: '#1f9c94' };
  C.nene = { n: 'Nene', skin: SK[2], hair: 'pigtails', shirt: '#f08fb0' };
  C.ambo = { n: 'Mang Ambo', skin: SK[2], hair: 'hat', shirt: '#4c7fb0' };
  C.gab = { n: 'Gab', skin: SK[0], hair: 'short', hc: '#3a2a20', shirt: '#8a63d2' };
  C.sol = { n: 'Sol', skin: SK[1], hair: 'curly', shirt: '#ef6f4a' };
  C.guard = { n: B('Guard', 'Guwardiya'), skin: SK[1], hair: 'cap', shirt: '#35618f' };
  C.mama = { n: 'Nanay', skin: SK[1], hair: 'pony', shirt: '#3fa66b' };
  C.man = { n: '', skin: SK[0], hair: 'short', hc: '#555', shirt: '#777' };

  function heroC() {
    var h = I.state.hero || { skin: 1, shirt: 0, hair: 1 };
    return { skin: SK[h.skin] || SK[1], shirt: SH[h.shirt] || SH[0], hair: ['short', 'pony', 'pigtails'][h.hair] || 'short' };
  }
  function cOf(id) { return id === 'me' ? heroC() : (C[id] || C.man); }
  function nm(id) { return id === 'me' ? T('{name}') : (id === 'tala' ? 'Tala' : T(cOf(id).n)); }

  function faceBits(m, dy) {
    var s = '', ln = '" stroke="#3a2a20" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
    function y(n) { return n + dy; }
    if (m.x === 'blush') { s += '<circle cx="33" cy="' + y(52) + '" r="5" fill="#e05a7a" opacity="0.4"/><circle cx="67" cy="' + y(52) + '" r="5" fill="#e05a7a" opacity="0.4"/>'; }
    if (m.x === 'red') { s += '<circle cx="33" cy="' + y(52) + '" r="7" fill="#e0392b" opacity="0.5"/><circle cx="67" cy="' + y(52) + '" r="7" fill="#e0392b" opacity="0.5"/>'; }
    if (m.b === 'up') { s += '<path d="M35 ' + y(38) + ' L45 ' + y(34) + ' M65 ' + y(38) + ' L55 ' + y(34) + ln; }
    if (m.b === 'down') { s += '<path d="M35 ' + y(33) + ' L45 ' + y(38) + ' M65 ' + y(33) + ' L55 ' + y(38) + ln; }
    if (m.e === 'closed') { s += '<path d="M37 ' + y(45) + ' Q41 ' + y(40) + ' 45 ' + y(45) + ' M55 ' + y(45) + ' Q59 ' + y(40) + ' 63 ' + y(45) + ln; }
    else if (m.e === 'wide') { s += '<circle cx="41" cy="' + y(44) + '" r="5.5" fill="#fff"/><circle cx="59" cy="' + y(44) + '" r="5.5" fill="#fff"/><circle cx="41" cy="' + y(44) + '" r="2.6" fill="#222"/><circle cx="59" cy="' + y(44) + '" r="2.6" fill="#222"/>'; }
    else { s += '<circle cx="41" cy="' + y(44) + '" r="3" fill="#222"/><circle cx="59" cy="' + y(44) + '" r="3" fill="#222"/>'; }
    if (m.m === 'big') { s += '<path d="M40 ' + y(52) + ' Q50 ' + y(66) + ' 60 ' + y(52) + ' Z" fill="#7a3b2e"/>'; }
    else if (m.m === 'frown') { s += '<path d="M42 ' + y(59) + ' Q50 ' + y(51) + ' 58 ' + y(59) + ln; }
    else if (m.m === 'flat') { s += '<path d="M43 ' + y(56) + ' L57 ' + y(56) + ln; }
    else if (m.m === 'wavy') { s += '<path d="M40 ' + y(56) + ' Q44 ' + y(52) + ' 48 ' + y(56) + ' Q52 ' + y(60) + ' 56 ' + y(56) + ' Q58 ' + y(54) + ' 60 ' + y(56) + ln; }
    else if (m.m === 'o') { s += '<ellipse cx="50" cy="' + y(57) + '" rx="4" ry="5" fill="#7a3b2e"/>'; }
    else { s += '<path d="M41 ' + y(53) + ' Q50 ' + y(61) + ' 59 ' + y(53) + ln; }
    if (m.x === 'sweat') { s += '<path d="M76 ' + y(30) + ' Q81 ' + y(40) + ' 76 ' + y(42) + ' Q71 ' + y(40) + ' 76 ' + y(30) + ' Z" fill="#5bb8e8"/>'; }
    if (m.x === 'tear') { s += '<path d="M38 ' + y(49) + ' Q42 ' + y(58) + ' 38 ' + y(60) + ' Q34 ' + y(58) + ' 38 ' + y(49) + ' Z" fill="#5bb8e8"/>'; }
    return s;
  }
  function hairBack(c) {
    var h = c.hc || '#2b1b12', st = c.hair;
    if (st === 'pony') { return '<ellipse cx="78" cy="42" rx="9" ry="20" fill="' + h + '" transform="rotate(-20 78 42)"/>'; }
    if (st === 'pigtails') { return '<circle cx="22" cy="48" r="10" fill="' + h + '"/><circle cx="78" cy="48" r="10" fill="' + h + '"/>'; }
    if (st === 'bob') { return '<path d="M25 36 Q17 66 31 68 L69 68 Q83 66 75 36 Z" fill="' + h + '"/>'; }
    if (st === 'bun') { return '<circle cx="50" cy="13" r="10" fill="' + h + '"/>'; }
    return '';
  }
  function hairFront(c) {
    var h = c.hc || '#2b1b12', st = c.hair;
    if (st === 'hat') { return '<path d="M10 33 Q50 -8 90 33 Q50 23 10 33 Z" fill="#d6a62f"/>'; }
    if (st === 'cap') { return '<path d="M26 34 Q28 14 50 14 Q72 14 74 34 Z" fill="#24466b"/><rect x="24" y="31" width="58" height="6" rx="3" fill="#1a3350"/>'; }
    if (st === 'curly') { return '<circle cx="31" cy="27" r="9" fill="' + h + '"/><circle cx="43" cy="20" r="10" fill="' + h + '"/><circle cx="57" cy="20" r="10" fill="' + h + '"/><circle cx="69" cy="27" r="9" fill="' + h + '"/>'; }
    return '<path d="M26 40 Q28 14 50 16 Q72 14 74 40 Q62 26 50 28 Q38 26 26 40 Z" fill="' + h + '"/>';
  }
  function face(c, mood, size) {
    return svg(size, size, '0 0 100 100', hairBack(c) +
      '<path d="M26 100 Q26 68 50 68 Q74 68 74 100 Z" fill="' + c.shirt + '"/>' +
      '<circle cx="50" cy="42" r="24" fill="' + c.skin + '"/>' + hairFront(c) + faceBits(MOODS[mood] || MOODS.happy, 0));
  }
  // Whole body. wear: { top, bottom } colors, or { suit } for a swimsuit.
  function bodySvg(c, mood, wear, w) {
    wear = wear || { top: c.shirt, bottom: '#55617a' };
    var s = '<g transform="translate(10 -12)">' + hairBack(c) + '</g>' +
      '<path d="M38 66 L18 108 M82 66 L102 108" stroke="' + c.skin + '" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M50 132 L48 186 M70 132 L72 186" stroke="' + c.skin + '" stroke-width="12" stroke-linecap="round"/>' +
      '<path d="M40 60 Q60 52 80 60 L78 122 L42 122 Z" fill="' + ((wear.suit || wear.trunks) ? c.skin : wear.top) + '"/>' +
      (wear.suit ? '<path d="M46 62 L50 76 Q60 82 70 76 L74 62 L80 70 L78 122 Q60 150 42 122 L40 70 Z" fill="' + wear.suit + '"/>' :
        '<path d="M41 114 L79 114 L80 142 L62 142 L60 128 L58 142 L40 142 Z" fill="' + (wear.trunks || wear.bottom) + '"/>') +
      '<g transform="translate(10 -12)"><circle cx="50" cy="42" r="24" fill="' + c.skin + '"/>' + hairFront(c) + faceBits(MOODS[mood] || MOODS.happy, 0) + '</g>';
    w = w || 180;
    return svg(w, Math.round(w * 200 / 120), '0 0 120 200', s);
  }
  function who(id, mood, size, g) {
    var s;
    if (id === 'tala') { s = I.art.tala.replace('width="150" height="150"', 'width="' + size + '" height="' + size + '"'); }
    else { s = face(cOf(id), mood, size); }
    return '<span class="v-who' + (g ? ' v-g' + g : '') + '">' + s + '</span>';
  }
  function faces(list, size) {
    var s = '', i;
    for (i = 0; i < (list || []).length; i++) {
      s += (typeof list[i] === 'string') ? '<span class="v-em">' + list[i] + '</span>' : who(list[i][0], list[i][1], size || 96, list[i][2]);
    }
    return s;
  }

  /* ---------- shared pieces of a scene ---------- */
  // A line of text the player can tap to hear.
  function line(text, cls, how) {
    return '<button class="v-line' + (cls ? ' ' + cls : '') + '" data-act="vsay" data-t="' + E(text + (how ? ' ' + how : '')) + '">' + E(text) + ' <span class="v-spk">&#128266;</span>' +
      (how ? '<span class="v-how">&#128070; ' + E(how) + '</span>' : '') + '</button>';
  }
  // head: a small label above the line. how: a short "what to tap" hint under it (also read aloud).
  function bubble(text, head, how) { return '<div class="bubble v-bub">' + (head ? '<b class="who">' + head + '</b>' : '') + line(text, '', how ? T(how) : '') + '</div>'; }
  function nextBtn(show) { return '<div class="row"><button class="btn big go' + (show ? '' : ' hidden') + '" id="vnext" data-act="vnext">' + E(T(I.L.next)) + ' &#9654;</button></div>'; }
  function foot() { return '<div id="vfb" class="v-fb"></div>' + nextBtn(false); }
  function note(text, good) { var f = $('vfb'); if (f) { f.innerHTML = text ? line(text, good ? 'good' : 'warn') : ''; } }
  function win(text, more) {
    var f = $('vfb'), n = $('vnext');
    if (f) { f.innerHTML = (more ? line(more, 'good') : '') + (text ? line(text, 'good') : ''); }
    if (n) { n.className = 'btn big go'; }
  }
  // The picture at the top of a scene: o.who/o.mood/o.g, o.w (a second person), o.art (any HTML).
  function top(o, size) {
    var s = '';
    if (o.w) { s += who(o.w[0], o.w[1], (size || 130) - 20, o.w[2]); }
    if (o.who) { s += who(o.who, o.mood, size || 130, o.g); }
    if (o.art) { s += o.art; }
    return s ? '<div class="v-stage">' + s + '</div>' : '';
  }
  function em(ch) { return '<span class="v-em">' + ch + '</span>'; }
  function scene(fn) {
    return { type: 'custom', render: function (el, api) {
      api.on('vsay', function (b) { I.say(b.getAttribute('data-t')); });
      api.on('vnext', function () { api.done(); });
      fn(el, api);
    } };
  }
  function dots(got, need, ch) {
    var s = '', i;
    for (i = 0; i < need; i++) { s += '<span class="v-dot' + (i < got ? ' on' : '') + '">' + (ch || '&#9733;') + '</span>'; }
    return '<p class="v-dots">' + s + '</p>';
  }
  V.tone = function (f, d) {
    try {
      var AC = window.AudioContext || window.webkitAudioContext, o, g, t;
      if (!AC) { return; }
      ctx = ctx || new AC();
      if (ctx.resume) { ctx.resume(); }
      o = ctx.createOscillator(); g = ctx.createGain(); t = ctx.currentTime; d = d || 0.4;
      o.frequency.value = f; g.gain.setValueAtTime(0.25, t); g.gain.linearRampToValueAtTime(0.001, t + d);
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + d);
    } catch (e) {}
  };

  /* ---------- scene builders ---------- */
  // Someone speaks. V.say('mira', 'nervous', B(en, fil), { g: 3, w: ['tala','happy'], art: html })
  V.say = function (id, mood, text, o) {
    o = o || {};
    return scene(function (el) {
      el.innerHTML = top({ who: id, mood: mood, g: o.g, w: o.w, art: o.art }, 180) +
        bubble(T(text), id ? E(nm(id)) : '') + nextBtn(true);
    });
  };

  // Pick one. options: { w: B(), mood | icon, ok, reply }. o.open accepts every answer.
  V.ask = function (o) {
    return scene(function (el, api) {
      var opts = o.fixed ? o.options : I.shuffle(o.options), i, c, done = false;
      var word = !o.open && opts[0].mood;
      var h = top(o, 104) + bubble(T(o.prompt), word ? E(T(TX.findWord)) : '', word ? TX.hWord : null) + '<div class="v-opts">';
      for (i = 0; i < opts.length; i++) {
        c = opts[i];
        h += '<button class="btn v-opt" data-act="pick" data-i="' + i + '">' +
          (c.mood ? who(o.face || o.who || 'me', c.mood, 92) : (c.icon ? '<span class="v-oi">' + c.icon + '</span>' : '')) +
          '<span class="v-ot">' + E(T(c.w)) + '</span></button>';
      }
      el.innerHTML = h + '</div>' + foot();
      api.on('pick', function (b) {
        if (done) { return; }
        var c = opts[+b.getAttribute('data-i')];
        I.say(T(c.w));
        if (c.ok || o.open) { done = true; b.className += ' good'; win(T(c.reply || I.L.great)); }
        else { api.mistake(); b.className += ' bad'; b.disabled = true; note(T(c.reply || TX.tryAgain)); }
      });
    });
  };

  // Tap the glowing spots on a body to find where a feeling lives.
  // spots: { at: 'head'|'chest'|'tummy'|'hands'|'legs', icon, text }
  V.body = function (o) {
    var P = { head: [50, 14], chest: [50, 37], tummy: [50, 57], hands: [13, 55], legs: [50, 84] };
    return scene(function (el, api) {
      var found = 0, i, p, h = bubble(T(o.prompt), '', TX.hSpots) + '<div class="v-split"><div class="v-fig"><span class="' + (o.g ? 'v-g' + o.g : '') + '">' + bodySvg(cOf(o.who), o.mood, null, 210) + '</span>';
      for (i = 0; i < o.spots.length; i++) {
        p = P[o.spots[i].at];
        h += '<button class="v-spot" data-act="spot" data-i="' + i + '" style="left:' + p[0] + '%;top:' + p[1] + '%">?</button>';
      }
      el.innerHTML = h + '</div><div class="v-side"><div id="vside"></div>' + foot() + '</div></div>';
      api.on('spot', function (b) {
        var s = o.spots[+b.getAttribute('data-i')], d;
        I.say(T(s.text));
        if (b.className.indexOf(' on') >= 0) { return; }
        b.className += ' on'; b.innerHTML = s.icon; found++;
        d = document.createElement('div'); d.innerHTML = line(T(s.text)); $('vside').appendChild(d);
        if (found === o.spots.length) { win(T(o.end)); }
      });
    });
  };

  // Slow breathing with a guide that grows and shrinks. No rush: each breath starts on a tap.
  V.breathe = function (o) {
    return scene(function (el, api) {
      var n = o.rounds || 3, r = 0, out = false, busy = false;
      function label() { return (out ? '&#127788; ' : '&#127800; ') + E(T(out ? TX.outB : TX.inB)); }
      el.innerHTML = top(o, 100) + bubble(T(o.prompt)) +
        '<div class="v-brbox"><div class="v-br" id="vbr"><b id="vbrn"></b></div></div><div id="vbrd">' + dots(0, n, '&#127800;') + '</div>' +
        '<div class="row"><button class="btn big v-brbtn" id="vbrb" data-act="br">' + label() + '</button></div>' + foot();
      function tick(k) {
        $('vbrn').innerHTML = k;
        later(el, 1000, function () { if (k < 4) { tick(k + 1); } else { endPhase(); } });
      }
      function endPhase() {
        $('vbrn').innerHTML = '';
        if (out) {
          r++; $('vbrd').innerHTML = dots(r, n, '&#127800;');
          if (r >= n) { $('vbrb').className = 'hidden'; win(T(o.end)); return; }
        }
        out = !out; busy = false; $('vbrb').disabled = false; $('vbrb').innerHTML = label();
      }
      api.on('br', function () {
        if (busy) { return; }
        busy = true; $('vbrb').disabled = true;
        $('vbr').className = out ? 'v-br' : 'v-br big';
        tick(1);
      });
    });
  };

  // "Imagine what would happen if..." The player looks at every path, sees what happens,
  // then chooses. paths: { icon, label, faces: [['mira','sad'], '...'], text, good }
  V.imagine = function (o) {
    return scene(function (el, api) {
      var seen = [], nseen = 0, cur = -1, mode = 0, msg = '';
      function draw() {
        var i, p, h = (mode === 2 ? '' : top(o, 90)) + bubble(T(mode ? (o.ask || o.prompt) : o.prompt), '&#128173; ' + E(T(mode ? TX.choose : TX.imagine))) + '<div class="v-paths' + (o.paths.length > 2 ? ' v-p3' : '') + '">';
        for (i = 0; i < o.paths.length; i++) {
          p = o.paths[i];
          h += '<button class="btn v-path' + (cur === i ? ' cur' : '') + (mode === 2 && cur === i ? ' good' : '') + '" data-act="path" data-i="' + i + '">' +
            '<span class="v-oi">' + p.icon + '</span><span class="v-ot">' + E(T(p.label)) + '</span>' + (seen[i] && !mode ? '<span class="v-tick">&#128065;</span>' : '') + '</button>';
        }
        h += '</div>';
        if (cur >= 0 && (mode !== 1)) { p = o.paths[cur]; h += '<div class="v-out"><div>' + faces(p.faces) + '</div>' + line(T(p.text)) + '</div>'; }
        if (!mode && nseen < o.paths.length && cur < 0) { h += '<p class="v-tip">' + E(T(TX.seeAll)) + '</p>'; }
        if (!mode && nseen === o.paths.length) { h += '<div class="row"><button class="btn big go" data-act="ready">' + E(T(TX.ready)) + ' &#9654;</button></div>'; }
        el.innerHTML = h + foot();
        if (mode === 2) { win(T(o.win || I.L.great)); } else if (msg) { note(msg); }
      }
      api.on('path', function (b) {
        var i = +b.getAttribute('data-i'), p = o.paths[i];
        if (mode === 2) { return; }
        I.say(T(p.label));
        if (!mode) { if (!seen[i]) { seen[i] = true; nseen++; } cur = i; draw(); return; }
        if (p.good) { mode = 2; cur = i; msg = ''; draw(); }
        else { api.mistake(); msg = T(TX.recall); cur = -1; draw(); }
      });
      api.on('ready', function () { mode = 1; cur = -1; draw(); });
      draw();
    });
  };

  // One thing at a time goes into the right box. bins: { icon, label }, items: { icon, label, bin, why, hint }
  V.sort = function (o) {
    return scene(function (el, api) {
      var items = I.shuffle(o.items), k = 0, wait = false, counts = [], msg = '', good = false;
      function draw() {
        var it = items[k], i, last = (k === items.length - 1), h = bubble(T(o.prompt), '', TX.hSort);
        h += '<p class="v-step">' + (k + 1) + ' / ' + items.length + '</p>';
        h += '<div class="v-card' + (wait ? ' done' : '') + '">' + (it.icon ? '<span class="v-oi">' + it.icon + '</span>' : '') + line(T(it.label)) + '</div><div class="v-bins">';
        for (i = 0; i < o.bins.length; i++) {
          h += '<button class="btn v-bin' + (wait && it.bin === i ? ' good' : '') + '" data-act="bin" data-i="' + i + '"' + (wait ? ' disabled' : '') + '>' +
            '<span class="v-oi">' + o.bins[i].icon + '</span><span class="v-ot">' + E(T(o.bins[i].label)) + '</span><b class="v-cnt">' + (counts[i] || 0) + '</b></button>';
        }
        h += '</div><div id="vfb" class="v-fb">' + (msg ? line(msg, good ? 'good' : 'warn') : '') + '</div>';
        if (wait && !last) { h += '<div class="row"><button class="btn big go" data-act="more">' + E(T(TX.ok)) + ' &#9654;</button></div>'; }
        el.innerHTML = h + nextBtn(wait && last);
      }
      api.on('bin', function (b) {
        var i = +b.getAttribute('data-i'), it = items[k];
        if (wait) { return; }
        if (it.bin === i) { counts[i] = (counts[i] || 0) + 1; wait = true; good = true; msg = T(it.why || I.L.great); }
        else { api.mistake(); good = false; msg = T(it.hint || o.hint || TX.tryAgain); }
        draw();
      });
      api.on('more', function () { k++; wait = false; msg = ''; draw(); });
      draw();
    });
  };

  // Tap all the right things in a picture. tiles: { icon | who: [id, mood], label, ok, reply }
  V.find = function (o) {
    return scene(function (el, api) {
      var tiles = o.fixed ? o.tiles : I.shuffle(o.tiles), need = 0, got = 0, i, t, h;
      for (i = 0; i < tiles.length; i++) { if (tiles[i].ok) { need++; } }
      h = top(o, 90) + bubble(T(o.prompt), '', o.how || TX.hFind) + '<div id="vdots">' + dots(0, need) + '</div><div class="v-grid' + (tiles.length === 6 ? ' v-tight' : '') + '">';
      for (i = 0; i < tiles.length; i++) {
        t = tiles[i];
        h += '<button class="btn v-tile" data-act="tile" data-i="' + i + '">' + (t.who ? faces(t.who, 62) : '<span class="v-oi">' + t.icon + '</span>') +
          (t.label ? '<span class="v-ot">' + E(T(t.label)) + '</span>' : '') + '</button>';
      }
      el.innerHTML = h + '</div>' + foot();
      api.on('tile', function (b) {
        var t = tiles[+b.getAttribute('data-i')];
        if (t.label) { I.say(T(t.label)); }
        if (b.className.indexOf(' good') >= 0 || got === need) { return; }
        if (t.ok) {
          b.className += ' good'; got++; $('vdots').innerHTML = dots(got, need);
          if (got === need) { win(T(o.end), t.reply ? T(t.reply) : ''); } else { note(T(t.reply || I.L.great), true); }
        } else {
          if (!o.soft) { api.mistake(); }
          b.className += ' bad'; b.disabled = true; note(T(t.reply || TX.tryAgain));
        }
      });
    });
  };

  // Tap the steps in the right order. steps: { icon, label }
  V.order = function (o) {
    return scene(function (el, api) {
      var idx = [], k = 0, i, msg = '';
      for (i = 0; i < o.steps.length; i++) { idx.push(i); }
      idx = I.shuffle(idx);
      function draw() {
        var j, s, h = top(o, 70) + bubble(T(o.prompt), '', TX.hOrder) + '<div class="v-slots">';
        for (j = 0; j < o.steps.length; j++) {
          s = o.steps[j];
          h += '<div class="v-slot' + (j < k ? ' full' : '') + '"><b>' + (j + 1) + '</b> ' + (j < k ? '<span class="v-si">' + s.icon + '</span> ' + line(T(s.label)) : '') + '</div>';
        }
        h += '</div><div class="v-opts">';
        for (j = 0; j < idx.length; j++) {
          if (idx[j] >= k) { s = o.steps[idx[j]]; h += '<button class="btn v-opt" data-act="step" data-i="' + idx[j] + '"><span class="v-oi">' + s.icon + '</span><span class="v-ot">' + E(T(s.label)) + '</span></button>'; }
        }
        el.innerHTML = h + '</div>' + foot();
        if (k === o.steps.length) { win(T(o.end)); } else if (msg) { note(msg); }
      }
      api.on('step', function (b) {
        var i = +b.getAttribute('data-i');
        I.say(T(o.steps[i].label));
        if (i === k) { k++; msg = ''; } else { api.mistake(); msg = T(o.hint || TX.notYet); }
        draw();
      });
      draw();
    });
  };

  // Count slowly by tapping the drum.
  V.count = function (o) {
    return scene(function (el, api) {
      var n = o.n || 10, k = 0;
      el.innerHTML = top(o, 84) + bubble(T(o.prompt)) + '<div class="v-num" id="vnum">&nbsp;</div><div class="v-word" id="vword">&nbsp;</div>' +
        '<div id="vdots">' + dots(0, n, '&#9679;') + '</div>' +
        '<div class="row"><button class="v-drum" id="vdrum" data-act="drum">' + V.ic.drum + '</button></div>' + foot();
      api.on('drum', function () {
        if (k >= n) { return; }
        var w = NUM[I.state.lang][k]; k++;
        $('vnum').innerHTML = k; $('vword').innerHTML = E(w); $('vdots').innerHTML = dots(k, n, '&#9679;');
        V.tone(180 + k * 8, 0.15); I.say(w);
        if (k === n) { $('vdrum').disabled = true; win(T(o.end)); }
      });
    });
  };

  // Build kind, strong words from pieces. parts: [B()] in order, extra: [{ w: B(), reply: B() }]
  V.phrase = function (o) {
    return scene(function (el, api) {
      var tiles = [], picked = [], solved = false, msg = '', i;
      for (i = 0; i < o.parts.length; i++) { tiles.push({ w: o.parts[i], i: i }); }
      for (i = 0; i < (o.extra || []).length; i++) { tiles.push({ w: o.extra[i].w, i: -1, reply: o.extra[i].reply }); }
      tiles = I.shuffle(tiles);
      function used(t) { var j; for (j = 0; j < picked.length; j++) { if (picked[j] === t) { return true; } } return false; }
      function draw() {
        var j, h = top(o, 76) + bubble(T(o.prompt), '', TX.hWords) + '<div class="v-strip">';
        for (j = 0; j < o.parts.length; j++) {
          h += '<button class="v-pslot' + (picked[j] ? ' full' : '') + (solved ? ' good' : '') + '" data-act="undo">' + (picked[j] ? E(T(picked[j].w)) : '&nbsp;') + '</button>';
        }
        h += '</div><div class="v-opts">';
        for (j = 0; j < tiles.length; j++) {
          h += '<button class="btn v-word2" data-act="tile" data-i="' + j + '"' + ((solved || used(tiles[j])) ? ' disabled' : '') + '>' + E(T(tiles[j].w)) + '</button>';
        }
        el.innerHTML = h + '</div>' + foot();
        if (solved) { win(T(o.end)); } else if (msg) { note(msg); }
      }
      api.on('undo', function () { if (!solved && picked.length) { picked.pop(); msg = ''; draw(); } });
      api.on('tile', function (b) {
        var t = tiles[+b.getAttribute('data-i')], j, ok = true, all = '';
        if (solved || picked.length >= o.parts.length) { return; }
        if (t.i < 0) { api.mistake(); I.say(T(t.w)); msg = T(t.reply || TX.tryAgain); draw(); return; }
        picked.push(t); msg = '';
        if (picked.length < o.parts.length) { I.say(T(t.w)); draw(); return; }
        for (j = 0; j < picked.length; j++) { if (picked[j].i !== j) { ok = false; } all += T(picked[j].w) + ' '; }
        if (ok) { solved = true; I.say(all); draw(); }
        else {
          api.mistake(); msg = T(o.hint || B('Almost! Put the words in a better order.', 'Malapit na! Ayusin ang pagkakasunod ng mga salita.')); draw();
          later(el, 1500, function () { if (!solved) { picked = []; draw(); note(msg); } });
        }
      });
      draw();
    });
  };

  // Choose a few things about yourself. Every answer is welcome. Saved on this device only.
  // options: { id, icon, w }, o.need (how many at least), o.key (where it is saved)
  V.pick = function (o) {
    return scene(function (el, api) {
      var sel = {}, n = 0, i, old = data()[o.key] || [], c, h;
      for (i = 0; i < old.length; i++) { sel[old[i]] = true; n++; }
      h = top(o, 90) + bubble(T(o.prompt)) + '<div class="v-grid">';
      for (i = 0; i < o.options.length; i++) {
        c = o.options[i];
        h += '<button class="btn v-tile' + (sel[c.id] ? ' good' : '') + '" data-act="tog" data-i="' + i + '"><span class="v-oi">' + c.icon + '</span><span class="v-ot">' + E(T(c.w)) + '</span></button>';
      }
      el.innerHTML = h + '</div>' + foot();
      function check() {
        if (n >= o.need) { win(T(o.end)); }
        else { $('vnext').className = 'btn big go hidden'; $('vfb').innerHTML = '<p class="v-tip">&#128070; ' + E(T(TX.pickMore).split('{k}').join(o.need)) + '</p>'; }
      }
      api.on('tog', function (b) {
        var c = o.options[+b.getAttribute('data-i')], list = [], j;
        I.say(T(c.w));
        if (sel[c.id]) { sel[c.id] = false; n--; b.className = 'btn v-tile'; }
        else { sel[c.id] = true; n++; b.className = 'btn v-tile good'; }
        for (j = 0; j < o.options.length; j++) { if (sel[o.options[j].id]) { list.push(o.options[j].id); } }
        data()[o.key] = list; I.save();
        check();
      });
      check();
    });
  };

  // A feeling that is too hot: tap tools that cool it down. tools: { icon, w, cool: true, reply }
  V.cool = function (o) {
    return scene(function (el, api) {
      var lv = o.start || 5, used = {}, msg = '', good = false, low = o.low || 1;
      var tools = I.shuffle(o.tools), colors = ['#5bb8e8', '#8fd0a0', '#ffe066', '#ffa64d', '#e0392b'];
      function draw() {
        var i, t, h = top({ who: o.who, mood: lv >= 4 ? (o.hot || 'angry') : (lv === 3 ? 'flat' : 'calm'), g: o.g }, 100) + bubble(T(o.prompt), '', TX.hHelp) + '<div class="v-meter">';
        for (i = 4; i >= 0; i--) { h += '<span class="v-seg" style="background:' + (i < lv ? colors[i] : '#e3ebf0') + '">' + (i + 1) + '</span>'; }
        h += '</div><div class="v-grid' + (tools.length === 6 ? ' v-tight' : '') + '">';
        for (i = 0; i < tools.length; i++) {
          t = tools[i];
          h += '<button class="btn v-tile' + (used[i] === 1 ? ' good' : (used[i] === 2 ? ' bad' : '')) + '" data-act="tool" data-i="' + i + '"' + ((used[i] || lv <= low) ? ' disabled' : '') + '><span class="v-oi">' + t.icon + '</span><span class="v-ot">' + E(T(t.w)) + '</span></button>';
        }
        el.innerHTML = h + '</div>' + foot();
        if (lv <= low) { win(T(o.end), msg); } else if (msg) { note(msg, good); }
      }
      api.on('tool', function (b) {
        var i = +b.getAttribute('data-i'), t = tools[i];
        I.say(T(t.w));
        if (t.cool) { used[i] = 1; lv--; good = true; msg = T(t.reply || I.L.great); }
        else { used[i] = 2; api.mistake(); good = false; msg = T(t.reply || TX.tryAgain); }
        draw();
      });
      draw();
    });
  };

  // End of a chapter: tap the lantern to bring the villager's colors back, one feeling word at a time.
  V.glow = function (o) {
    return scene(function (el, api) {
      var k = 0, n = o.words.length, c = cOf(o.who);
      function draw() {
        var g = Math.ceil(3 * (1 - k / n)), i, h = '<div class="v-stage">' + who(o.who, k === n ? 'proud' : 'happy', 160, g) +
          '<button class="v-parol' + (g ? ' v-g' + g : '') + '" data-act="glow"' + (k === n ? ' disabled' : '') + '>' + V.parol(o.color || c.shirt, 150) + '</button></div>';
        h += k === n ? '' : bubble(T(o.prompt || TX.tapL));
        h += '<div class="v-wordsrow">';
        for (i = 0; i < k; i++) { h += '<button class="btn v-fw" data-act="vsay" data-t="' + E(T(o.words[i])) + '">' + E(T(o.words[i])) + ' <span class="v-spk">&#128266;</span></button>'; }
        el.innerHTML = h + '</div>' + foot();
        if (k === n) { win(T(o.text)); }
      }
      api.on('glow', function () {
        if (k >= n) { return; }
        V.tone(392 + k * 66, 0.5); I.say(T(o.words[k])); k++; draw();
      });
      draw();
    });
  };

  V.game = scene;
  V.B = B;
  V.h = { T: T, E: E, $: $, line: line, bubble: bubble, foot: foot, nextBtn: nextBtn, note: note, win: win, top: top, who: who,
    faces: faces, face: face, body: bodySvg, cOf: cOf, nm: nm, em: em, dots: dots, later: later, data: data, svg: svg, TX: TX };
  V.add = function (ch) { I.areas.village.chapters.push(ch); };

  I.registerArea({
    id: 'village',
    name: { en: 'The Village', fil: 'Ang Nayon' },
    icon: '🏠',
    color: '#e05a7a',
    intro: {
      en: 'The villagers lost their colors when they stopped understanding their feelings. Help one friend at a time, and light a lantern!',
      fil: 'Nawalan ng kulay ang mga taga-nayon nang hindi na nila maunawaan ang kanilang damdamin. Tulungan sila isa-isa, at magpailaw ng parol!'
    },
    chapters: []
  });
}());
