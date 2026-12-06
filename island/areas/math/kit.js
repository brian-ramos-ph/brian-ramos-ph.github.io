/* Isla Liwanag - area: math (The Market). Toolkit of mini-games used by ../math.js.
   Plain ES5 for old iPad Safari. Everything hangs off Island.mathKit.
   Each K.<game>(def) returns a "custom" scene. Common def fields:
     who: 'nena' | 'ben' | 'sela' | 'kiko' | 'maya' | 'tala'   (who is asking)
     text: {en, fil}   what to do          win: {en, fil}   what is said at the end
     ask: {text, answer, hint}   a follow-up typed on the cash register keys          */
(function () {
  'use strict';
  var I = window.Island, K = {}, T;
  I.mathKit = K;

  T = {
    done: { en: 'Done', fil: 'Tapos na' },
    again: { en: 'Not yet. Count again.', fil: 'Hindi pa. Bilangin ulit.' },
    few: { en: 'Not enough yet. Count again.', fil: 'Kulang pa. Bilangin ulit.' },
    many: { en: 'Too many! Take some back.', fil: 'Sobra! Ibalik ang iba.' },
    where: { en: 'Look again. Where does it go?', fil: 'Tingnan ulit. Saan ito dapat ilagay?' },
    shelf: { en: 'Shelf', fil: 'Istante' },
    basket: { en: 'Basket', fil: 'Basket' },
    openBag: { en: 'Open a bag', fil: 'Buksan ang isang supot' },
    openBox: { en: 'Open a box', fil: 'Buksan ang isang kahon' },
    fillBag: { en: 'Fill a bag with 10', fil: 'Punuin ng 10 ang supot' },
    fillBox: { en: 'Fill a box with 10 bags', fil: 'Punuin ng 10 supot ang kahon' },
    noTen: { en: 'A bag needs 10 loose ones.', fil: 'Kailangan ng 10 piraso para sa isang supot.' },
    noBags: { en: 'A box needs 10 bags.', fil: 'Kailangan ng 10 supot para sa isang kahon.' },
    pour: { en: 'A bag needs 10. Tap the bag to pour them out.', fil: 'Kailangan ng 10 sa isang supot. Pindutin ang supot para ibuhos ulit.' },
    packed: { en: 'Packed!', fil: 'Nakabalot na!' },
    joinHint: { en: 'Fill a bag with 10 loose ones. Then count the tens and the ones.', fil: 'Punuin muna ng 10 ang supot. Saka bilangin ang mga sampuan at isahan.' },
    low: { en: 'Not enough yet. Add more.', fil: 'Kulang pa. Dagdagan mo.' },
    high: { en: 'That is too much. Take some back.', fil: 'Sobra iyan. Bawasan mo.' },
    gave: { en: 'Paid with', fil: 'Ibinayad' },
    each: { en: 'Every plate needs {n}.', fil: 'Dapat tig-{n} ang bawat plato.' },
    shareAll: { en: 'Give out all of them first.', fil: 'Ipamigay muna lahat.' },
    fair: { en: 'Not fair yet. Make every plate the same.', fil: 'Hindi pa patas. Gawing pareho ang bawat plato.' },
    parts: { en: 'Count the equal parts again.', fil: 'Bilangin ulit ang magkakaparehong bahagi.' },
    plate: { en: 'Plate', fil: 'Plato' },
    hour: { en: 'hour', fil: 'oras' },
    min: { en: 'minutes', fil: 'minuto' },
    set: { en: 'Set the time', fil: 'Itakda ang oras' },
    clock: { en: 'Look at the two hands again.', fil: 'Tingnan ulit ang dalawang kamay ng orasan.' },
    cut: { en: 'Cut here', fil: 'Putulin dito' },
    saw: { en: 'Look at the number under the saw.', fil: 'Tingnan ang bilang sa ilalim ng lagari.' },
    order: { en: 'Not that one yet. Which comes next?', fil: 'Hindi pa iyan. Alin ang kasunod?' },
    pat: { en: 'Look at the pattern again.', fil: 'Tingnan ulit ang pattern.' },
    bought: { en: 'Just sold:', fil: 'Kabebenta lang:' },
    row: { en: 'Find its row.', fil: 'Hanapin ang hanay nito.' },
    bars: { en: 'Look at the tally marks. Make each bar as tall as its count.', fil: 'Tingnan ang mga guhit. Itaas ang bawat bar ayon sa bilang.' },
    here: { en: 'Deliver here', fil: 'Dito ihatid' },
    moved: { en: 'Moved', fil: 'Galaw' },
    hop: { en: 'This is house {p}. Go back to house {s} and count again.', fil: 'Bahay {p} ito. Bumalik sa bahay {s} at bilangin ulit.' },
    level: { en: 'It is level!', fil: 'Pantay na!' },
    rows: { en: 'rows', fil: 'hanay' },
    inRow: { en: 'in each row', fil: 'sa bawat hanay' },
    more: { en: 'no more left', fil: 'ubos na' }
  };
  K.T = T;

  function t(v) { return I.t(v); }
  function h(v) { return I.esc(t(v)); }
  function byId(id) { return document.getElementById(id); }
  function rep(s, n) { var o = '', i; for (i = 0; i < n; i++) { o += s; } return o; }
  function fmt(v, m) {
    var o = { en: v.en, fil: v.fil }, k;
    for (k in m) { if (m.hasOwnProperty(k)) { o.en = o.en.split('{' + k + '}').join(m[k]); o.fil = o.fil.split('{' + k + '}').join(m[k]); } }
    return o;
  }
  K.fmt = fmt;
  function wobble(el) {
    var base = el.className;
    el.className = base + ' mk-wob';
    window.setTimeout(function () { if (el.className === base + ' mk-wob') { el.className = base; } }, 450);
  }

  /* ---------- number words ---------- */
  var EN1 = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  var EN10 = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  var FI1 = ['wala', 'isa', 'dalawa', 'tatlo', 'apat', 'lima', 'anim', 'pito', 'walo', 'siyam', 'sampu', 'labing-isa', 'labindalawa', 'labintatlo', 'labing-apat', 'labinlima', 'labing-anim', 'labimpito', 'labingwalo', 'labinsiyam'];
  var FI10 = ['', '', 'dalawampu', 'tatlumpu', 'apatnapu', 'limampu', 'animnapu', 'pitumpu', 'walumpu', 'siyamnapu'];
  var FI100 = ['', 'isang daan', 'dalawang daan', 'tatlong daan', 'apat na raan', 'limang daan', 'anim na raan', 'pitong daan', 'walong daan', 'siyam na raan'];
  K.word = function (n, lang) {
    var fil = (lang || I.state.lang) === 'fil', hu = Math.floor(n / 100), r = n % 100, s = '';
    if (n === 1000) { return fil ? 'isang libo' : 'one thousand'; }
    if (n > 1000 || n < 0) { return String(n); }
    if (r >= 20) {
      s = (fil ? FI10 : EN10)[Math.floor(r / 10)];
      if (r % 10) { s += (fil ? '\'t ' : '-') + (fil ? FI1 : EN1)[r % 10]; }
    } else if (r || !hu) { s = (fil ? FI1 : EN1)[r]; }
    if (hu) { s = (fil ? FI100[hu] : EN1[hu] + ' hundred') + (s ? (fil ? ' at ' : ' ') + s : ''); }
    return s;
  };

  /* ---------- voice ----------
     Most old devices have no Filipino voice, so Filipino text is respelled by syllable
     for the English voice: "tindahan" becomes "teen-dah-hahn". */
  var FIX = { ng: 'nahng', mga: 'mah-ngah', ay: 'eye', may: 'my', at: 'aht' };
  var VOW = { a: 'ah', e: 'eh', i: 'ee', o: 'oh', u: 'oo' };
  function filWord(w) {
    var lw = w.toLowerCase(), u = [], out = [], syl = '', i, j, k, end;
    if (FIX[lw]) { return FIX[lw]; }
    for (i = 0; i < lw.length; i++) {
      if (lw.charAt(i) === 'n' && lw.charAt(i + 1) === 'g') { u.push('ng'); i++; } else { u.push(lw.charAt(i)); }
    }
    for (i = 0; i < u.length; i++) {
      if (VOW[u[i]]) {
        syl += VOW[u[i]];
        k = i + 1;
        while (k < u.length && !VOW[u[k]]) { k++; }
        end = (k < u.length) ? k - 1 : k;
        for (j = i + 1; j < end; j++) { syl += u[j]; }
        out.push(syl); syl = '';
        if (end - 1 > i) { i = end - 1; }
      } else { syl += u[i]; }
    }
    if (syl) { if (out.length) { out[out.length - 1] += syl; } else { out.push(syl); } }
    return out.join('-');
  }
  K.filSay = function (s) {
    return String(s).replace(/\{name\}|[A-Za-zñÑ]+/g, function (m) { return m.charAt(0) === '{' ? m : filWord(m); });
  };
  function peso(s, fil) { return String(s).replace(/₱\s?(\d+)/g, fil ? '$1 piso' : '$1 pesos'); }
  function sym(s) {
    return s.replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ')
      .replace(/\+/g, ' plus ').replace(/−/g, ' minus ');
  }
  // What to hand to Island.say for a line of text in the current language.
  K.voice = function (s, fil) {
    s = peso(s, fil);
    return fil ? { text: sym(s), say: sym(K.filSay(s)) } : { text: sym(s) };
  };
  K.say = function (v) {
    var fil = I.state.lang === 'fil', x = K.voice(t(v), fil);
    if (fil) { I.say(x.text, 'fil', { say: x.say }); } else { I.say(x.text, 'en'); }
  };
  function sayNum(n) { K.say(I.state.lang === 'fil' ? K.word(n, 'fil') : String(n)); }

  /* ---------- art ---------- */
  var ITEMS = {
    banana: '&#127820;', apple: '&#127822;', orange: '&#127818;', pine: '&#127821;', melon: '&#127817;', grapes: '&#127815;',
    candy: '&#127852;', lolli: '&#127853;', choco: '&#127851;', cookie: '&#127850;', bread: '&#127838;',
    fish: '&#128031;', juice: '&#127865;', leaf: '&#127810;', rice: '&#127834;', corn: '&#127805;', tomato: '&#127813;',
    button: '&#128280;', ball: '&#9917;', tball: '&#127934;', bball: '&#127936;', clap: '&#128079;', bell: '&#128276;', note: '&#127925;', lantern: '&#127982;',
    star: '&#11088;', bulb: '&#128161;', hammer: '&#128296;', balloon: '&#127880;', boom: '&#127878;'
  };
  // Emoji from the list above, or a shape drawn in css/math.css (egg, puto, kuts, pan, nail, sack, hole).
  K.item = function (name) {
    if (ITEMS[name]) { return '<span class="mk-em">' + ITEMS[name] + '</span>'; }
    return '<span class="mk-i mk-' + name + '"></span>';
  };
  function art(x) { return (String(x).charAt(0) === '<') ? x : K.item(x); }
  K.em = function (code) { return '<span class="mk-em">' + code + '</span>'; };
  K.money = function (v) {
    return '<span class="' + (v >= 20 ? 'mk-bill b' : 'mk-coin c') + v + '">&#8369;' + v + '</span>';
  };
  K.flag = function (color) { return '<span class="mk-flag" style="border-top-color:' + color + '"></span>'; };
  function unit(u, item, act) {
    var inner = (u === 'h') ? '<span class="mk-box"><b>100</b></span>' : ((u === 't') ? '<span class="mk-bag">' + K.item(item) + '<b>10</b></span>' : K.item(item));
    return act ? '<button class="mk-it u-' + u + '" data-act="' + act + '" data-u="' + u + '">' + inner + '</button>' : '<span class="mk-it u-' + u + '">' + inner + '</span>';
  }
  function units(x, item, act) {
    return '<div class="mk-units">' + ((x.h || x.t) ? '<div class="mk-bigs">' + rep(unit('h', item, act), x.h) + rep(unit('t', item, act), x.t) + '</div>' : '') +
      '<div class="mk-ones">' + rep(unit('o', item, act), x.o) + '</div></div>';
  }
  function split(n) { return { h: Math.floor(n / 100), t: Math.floor(n % 100 / 10), o: n % 10 }; }
  function val(x) { return x.h * 100 + x.t * 10 + x.o; }
  // A picture of a number as boxes of 100, bags of 10 and loose ones.
  K.units = function (n, item) { return units(split(n), item); };
  function doneBtn(label) {
    return '<div class="row"><button class="btn go mk-done" data-act="done">' + h(label || T.done) + ' &#10003;</button></div>';
  }
  function tallyMarks(n) {
    var s = '', i, k = n % 5;
    for (i = 0; i < Math.floor(n / 5); i++) {
      s += '<svg class="mk-tal" width="46" height="40" viewBox="0 0 46 40"><path d="M8 5v30M17 5v30M26 5v30M35 5v30M2 32L42 8" stroke="#24323d" stroke-width="4" stroke-linecap="round" fill="none"/></svg>';
    }
    if (k) {
      s += '<svg class="mk-tal" width="' + (k * 9 + 8) + '" height="40" viewBox="0 0 ' + (k * 9 + 8) + ' 40"><path d="';
      for (i = 0; i < k; i++) { s += 'M' + (8 + i * 9) + ' 5v30'; }
      s += '" stroke="#24323d" stroke-width="4" stroke-linecap="round" fill="none"/></svg>';
    }
    return s;
  }
  K.clockSvg = function (hh, mm, size) {
    var s = '<svg class="mk-clock" width="' + size + '" height="' + size + '" viewBox="0 0 200 200">' +
      '<circle cx="100" cy="100" r="96" fill="#e8853a"/><circle cx="100" cy="100" r="86" fill="#fffdf5"/>', n, a;
    for (n = 1; n <= 12; n++) {
      a = n * Math.PI / 6;
      s += '<text x="' + Math.round(100 + 70 * Math.sin(a)) + '" y="' + Math.round(108 - 70 * Math.cos(a)) + '" text-anchor="middle" font-size="22" font-weight="bold" fill="#24323d">' + n + '</text>';
    }
    for (n = 0; n < 60; n++) {
      s += '<line x1="100" y1="15" x2="100" y2="' + (n % 5 ? 19 : 24) + '" stroke="#8a97a1" stroke-width="' + (n % 5 ? 1 : 3) + '" transform="rotate(' + (n * 6) + ' 100 100)"/>';
    }
    return s + '<line x1="100" y1="106" x2="100" y2="56" stroke="#24323d" stroke-width="9" stroke-linecap="round" transform="rotate(' + ((hh % 12) * 30 + mm / 2) + ' 100 100)"/>' +
      '<line x1="100" y1="110" x2="100" y2="30" stroke="#d6453d" stroke-width="5" stroke-linecap="round" transform="rotate(' + (mm * 6) + ' 100 100)"/>' +
      '<circle cx="100" cy="100" r="7" fill="#24323d"/></svg>';
  };
  function timeText(hh, mm) { return hh + ':' + (mm < 10 ? '0' : '') + mm; }
  K.time = timeText;

  // A round kakanin seen from above with knife lines. kind: h2, u2, w2 (2 parts), q4, u4 (4 parts)
  K.cutPic = function (kind) {
    var d = { h2: 'M50 3V97', u2: 'M74 9V91', w2: 'M6 30H94', q4: 'M50 3V97M3 50H97', u4: 'M70 8V92M5 66H95' }[kind];
    return '<svg class="mk-cutpic" width="130" height="130" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#f2c94c" stroke="#c98a1c" stroke-width="4"/>' +
      '<path d="' + d + '" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>';
  };

  /* Story pictures. */
  K.pic = {};
  K.pic.duo = function (a, b) { return '<span class="emoji">' + a + '</span><span class="emoji">' + b + '</span>'; };
  // The sari-sari store. dull: no colors yet. The roof color is the one the player picked.
  K.pic.store = function (dull, color) {
    var c = dull ? '#b9b9b9' : (color || I.areaData('math').roof || '#e8853a'), i, s;
    s = '<svg class="art mk-store" width="270" height="190" viewBox="0 0 240 170">' +
      '<rect x="24" y="76" width="192" height="84" fill="' + (dull ? '#d9d9d9' : '#f8e6b8') + '"/>' +
      '<rect x="60" y="14" width="120" height="30" rx="7" fill="#fff" stroke="' + (dull ? '#999' : '#a9713d') + '" stroke-width="3"/>' +
      '<text x="120" y="36" text-anchor="middle" font-size="18" font-weight="bold" fill="' + (dull ? '#888' : '#a9713d') + '">TINDAHAN</text>' +
      '<path d="M20 46h200l14 34H6z" fill="#fff"/>';
    for (i = 0; i < 8; i += 2) {
      s += '<path d="M' + (20 + i * 25) + ' 46h25L' + (6 + (i + 1) * 28.5) + ' 80h-28.5z" fill="' + c + '"/>';
    }
    s += '<rect x="38" y="92" width="114" height="46" fill="' + (dull ? '#8a8a8a' : '#6b4a2f') + '"/>' +
      '<path d="M38 114h114" stroke="' + (dull ? '#b5b5b5' : '#c99a62') + '" stroke-width="4"/>';
    for (i = 0; i < 6; i++) {
      s += '<circle cx="' + (50 + i * 18) + '" cy="105" r="6" fill="' + (dull ? '#a5a5a5' : ['#e05a7a', '#ffd23f', '#3fa66b', '#2f9bd6', '#ff8c42', '#7b5cc4'][i]) + '"/>' +
        '<rect x="' + (44 + i * 18) + '" y="121" width="12" height="15" rx="2" fill="' + (dull ? '#9d9d9d' : ['#2f9bd6', '#ff8c42', '#e05a7a', '#3fa66b', '#ffd23f', '#e05a7a'][i]) + '"/>';
    }
    return s + '<rect x="32" y="138" width="126" height="9" rx="3" fill="' + (dull ? '#777' : '#a9713d') + '"/>' +
      '<rect x="168" y="96" width="36" height="64" fill="' + (dull ? '#999' : '#a9713d') + '"/><circle cx="197" cy="130" r="3" fill="#fff"/>' +
      '<path d="M4 161h232" stroke="' + (dull ? '#999' : '#7bcc78') + '" stroke-width="6" stroke-linecap="round"/></svg>';
  };
  K.pic.jeep = function () {
    return '<svg class="art" width="270" height="150" viewBox="0 0 240 130">' +
      '<rect x="36" y="18" width="150" height="10" rx="4" fill="#d6453d"/><rect x="30" y="26" width="164" height="62" rx="10" fill="#2f9bd6"/>' +
      '<path d="M194 52h26q12 0 12 14v22h-38z" fill="#ffd23f"/><rect x="30" y="66" width="202" height="8" fill="#e05a7a"/>' +
      '<rect x="42" y="34" width="30" height="24" rx="4" fill="#dff1ff"/><rect x="80" y="34" width="30" height="24" rx="4" fill="#dff1ff"/>' +
      '<rect x="118" y="34" width="30" height="24" rx="4" fill="#dff1ff"/><rect x="156" y="34" width="30" height="24" rx="4" fill="#dff1ff"/>' +
      '<rect x="222" y="72" width="12" height="8" rx="3" fill="#fff"/><rect x="24" y="84" width="212" height="8" rx="4" fill="#8a97a1"/>' +
      '<circle cx="72" cy="96" r="18" fill="#24323d"/><circle cx="72" cy="96" r="8" fill="#cfdde6"/>' +
      '<circle cx="188" cy="96" r="18" fill="#24323d"/><circle cx="188" cy="96" r="8" fill="#cfdde6"/>' +
      '<path d="M8 118h224" stroke="#8a97a1" stroke-width="6" stroke-linecap="round"/></svg>';
  };
  // whole: the planks are all in place.
  K.pic.bridge = function (whole) {
    var s = '<svg class="art" width="270" height="150" viewBox="0 0 240 130">' +
      '<rect x="0" y="70" width="240" height="60" fill="#7fd0ea"/><path d="M0 60h62v70H0zM178 60h62v70h-62z" fill="#7bcc78"/>' +
      '<path d="M0 60h62v10H0zM178 60h62v10h-62z" fill="#5aa85a"/>', i;
    for (i = 0; i < 7; i++) {
      if (whole || i < 2 || i > 5) { s += '<rect x="' + (52 + i * 20) + '" y="52" width="17" height="12" rx="2" fill="#a9713d"/>'; }
    }
    if (whole) { s += '<path d="M52 50q68 -44 138 0" stroke="#a9713d" stroke-width="4" fill="none"/>'; }
    else { s += '<path d="M100 96l14 -8M126 104l16 -6" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'; }
    return s + '</svg>';
  };

  /* ---------- people ---------- */
  var CAST = {
    tala: ['Tala', ''], nena: ['Aling Nena', '&#128105;'], ben: ['Mang Ben', '&#128104;'],
    sela: ['Lola Sela', '&#128117;'], liza: ['Ate Liza', '&#128129;'], kiko: ['Kiko', '&#128102;'], maya: ['Maya', '&#128103;']
  };
  K.face = function (who) { var c = CAST[who]; return (c && c[1]) ? c[1] : ''; };
  // A story screen from the engine, with a pronunciation helper for Filipino lines.
  K.story = function (who, pic, en, fil) {
    var c = CAST[who] || CAST.tala;
    return { type: 'story', who: c[0], art: pic || (c[1] ? I.art.emoji(c[1]) : I.art.tala),
      text: { en: en, fil: fil }, say: { en: '', fil: K.voice(fil, true).say } };
  };

  /* ---------- the frame every mini-game shares ---------- */
  function game(kind, def, setup) {
    return { type: 'custom', mk: kind, def: def, render: function (el, api) {
      var lines = [], g = { def: def, over: false, locked: false }, c = CAST[def.who] || CAST.tala;
      g.line = function (v, cls) {
        lines.push(v);
        return '<button class="mk-line' + (cls ? ' ' + cls : '') + '" data-act="mkhear" data-i="' + (lines.length - 1) + '">' + h(v) + ' <span class="mk-ear">&#128266;</span></button>';
      };
      g.main = function (html) { byId('mkMain').innerHTML = html; };
      g.side = function (html) { var s = byId('mkSide'); s.innerHTML = html; s.className = 'mk-side' + (html ? '' : ' hidden'); };
      g.fb = function (v, good, quiet) {
        var f = byId('mkFb');
        f.className = 'mk-fb' + (good ? ' good' : '');
        f.innerHTML = v ? g.line(v) : '';
        if (v && !quiet) { K.say(v); }
      };
      g.miss = function (v) { api.mistake(); g.fb(v || T.again); };
      g.win = function (v) {
        g.over = true; g.locked = true;
        g.fb(v || def.win || I.L.great, true);
        byId('mkNext').className = 'btn big go';
      };
      // Until the first tap, the things that can be tapped gently pulse.
      g.on = function (name, fn) {
        api.on(name, function (b, ev) { var m = byId('mkMain'); if (m && m.className !== 'mk-main') { m.className = 'mk-main'; } fn(b, ev); });
      };
      // A small picture of the goal, so the task can be read from numbers and pictures.
      g.goal = function (html) { if (def.goal !== false) { byId('mkGoal').innerHTML = '<span class="mk-goalc">' + (def.goal || html) + '</span>'; } };
      // A question answered on the cash register keys.
      g.ask = function (q, cb) {
        var v = '', i, s;
        byId('mkQ').innerHTML = g.line(q.text, 'q');
        g.fb('');
        K.say(q.text);
        s = '<div class="mk-pad"><div class="mk-disp" id="mkDisp">&nbsp;</div>';
        for (i = 1; i <= 9; i++) { s += '<button class="btn mk-key" data-act="mkkey" data-k="' + i + '">' + i + '</button>'; }
        s += '<button class="btn mk-key" data-act="mkkey" data-k="x">&#8592;</button><button class="btn mk-key" data-act="mkkey" data-k="0">0</button>' +
          '<button class="btn mk-key go" data-act="mkkey" data-k="ok">&#10003;</button></div>';
        g.side(s);
        api.on('mkkey', function (b) {
          var k = b.getAttribute('data-k');
          if (k === 'ok') {
            if (v === '') { return; }
            if (+v === q.answer) { g.side(''); cb(); return; }
            g.miss(q.hint || T.again); v = '';
          } else if (k === 'x') { v = v.substring(0, v.length - 1); }
          else if (v.length < 4) { v = (v === '0') ? k : v + k; }
          byId('mkDisp').innerHTML = v || '&nbsp;';
        });
      };
      // The doing part is finished: ask the follow-up if there is one, then celebrate.
      g.finish = function (reply, answer) {
        var q = def.ask;
        g.locked = true;
        if (q) {
          g.ask({ text: q.text, hint: q.hint, answer: (q.answer !== undefined) ? q.answer : answer }, function () { g.win(def.win || reply); });
        } else { g.win(def.win || reply); }
      };
      api.on('mkhear', function (b) { K.say(lines[+b.getAttribute('data-i')]); });
      api.on('mknext', function () { if (g.over) { api.done(); } });
      el.innerHTML = '<div class="mk"><div class="mk-top"><span class="mk-face">' + (c[1] ? K.em(c[1]) : I.art.tala) + '</span>' +
        '<div class="mk-say"><b class="who">' + c[0] + '</b>' + g.line(def.text) + '<div id="mkQ"></div></div></div>' +
        '<div class="mk-goal" id="mkGoal"></div><div class="mk-play"><div class="mk-main mk-fresh" id="mkMain"></div><div class="mk-side hidden" id="mkSide"></div></div>' +
        '<div class="mk-fb" id="mkFb"></div>' +
        '<div class="row"><button class="btn big go hidden" id="mkNext" data-act="mknext">' + h(I.L.next) + ' &#9654;</button></div></div>';
      setup(g, def);
      K.say(def.text);
    } };
  }

  /* ---------- the mini-games ---------- */

  // Tap every thing once. The count grows by "step" and is said aloud.
  // { item, n, step, to: item it turns into }
  K.tapAll = function (def) {
    return game('tapAll', def, function (g) {
      var step = def.step || 1, got = 0, i, s = '<div class="mk-field">';
      for (i = 0; i < def.n; i++) { s += '<button class="mk-it mk-tilt' + (i % 3) + '" data-act="tap">' + K.item(def.item) + '</button>'; }
      g.main(s + '</div><div class="mk-count"><b id="mkN">0</b> <span id="mkW"></span></div>');
      g.on('tap', function (b) {
        got += step;
        b.disabled = true;
        b.className += def.to ? ' changed' : ' gone';
        if (def.to) { b.innerHTML = K.item(def.to); }
        byId('mkN').innerHTML = got;
        byId('mkW').innerHTML = K.word(got);
        if (got >= def.n * step) { g.finish(); } else { sayNum(got); }
      });
    });
  };

  // Put each thing where it belongs.
  // { bins: [{id, label, art}], items: [{art, bin}], hint }
  K.sort = function (def) {
    return game('sort', def, function (g) {
      var q = I.shuffle(def.items), at = 0, got = {}, i;
      for (i = 0; i < def.bins.length; i++) { got[def.bins[i].id] = ''; }
      function draw() {
        var b, s = (at < q.length ? '<div class="mk-hand"><span class="mk-now" id="mkNow" data-bin="' + q[at].bin + '">' + art(q[at].art) + '</span></div>' : '') + '<div class="mk-bins">';
        for (i = 0; i < def.bins.length; i++) {
          b = def.bins[i];
          s += '<button class="mk-bin" data-act="bin" data-id="' + b.id + '"><span class="mk-binl">' + (b.art || '') + ' ' + h(b.label) + '</span><span class="mk-binc">' + got[b.id] + '</span></button>';
        }
        g.main(s + '</div>');
      }
      g.on('bin', function (b) {
        var id = b.getAttribute('data-id');
        if (g.locked) { return; }
        if (q[at].bin === id) {
          got[id] += art(q[at].art); at++; draw(); g.fb('');
          if (at >= q.length) { g.finish(); }
        } else { g.miss(def.hint || T.where); wobble(b); }
      });
      draw();
    });
  };

  // Loose things are packed ten to a bag. { n, item }
  K.pack = function (def) {
    return game('pack', def, function (g) {
      var loose = def.n, inBag = 0, bags = 0;
      function draw() {
        var s = '<div class="mk-cols"><div class="mk-col"><div class="mk-pile">' + rep('<button class="mk-it" data-act="in">' + K.item(def.item) + '</button>', loose) + '</div></div>' +
          '<div class="mk-col mk-into mk-packer"><div class="mk-bigs">' + rep(unit('t', def.item), bags) + '</div>';
        if (!g.locked) { s += '<button class="mk-open" data-act="out">' + rep(K.item(def.item), inBag) + rep('<span class="mk-i mk-dot"></span>', 10 - inBag) + '</button>'; }
        g.main(s + '</div></div>');
      }
      g.on('in', function () {
        if (g.locked || loose <= 0) { return; }
        loose--; inBag++;
        if (inBag === 10) { inBag = 0; bags++; g.fb(T.packed, true); }
        if (inBag === 0 && loose < 10) { g.locked = true; draw(); g.finish(null, def.n); return; }
        draw();
        if (loose === 0) { g.fb(T.pour); }
      });
      g.on('out', function () { if (!g.locked && inBag > 0) { loose += inBag; inBag = 0; draw(); g.fb('', false, true); } });
      draw();
    });
  };

  // Count things out from the shelf into the basket.
  // { wants: [{item, n, pile}], from, to, go }
  K.count = function (def) {
    return game('count', def, function (g) {
      var w = def.wants, have = [], i, chip = '';
      for (i = 0; i < w.length; i++) { have[i] = 0; chip += (i ? ' + ' : '') + K.item(w[i].item) + ' &times; <b>' + w[i].n + '</b>'; }
      if (!def.secret) { g.goal(chip + ' &#10140;'); }
      function pile(act, i, n) {
        return '<div class="mk-pile">' + rep('<button class="mk-it" data-act="' + act + '" data-i="' + i + '">' + K.item(w[i].item) + '</button>', n) + '</div>';
      }
      function draw() {
        var s = '<div class="mk-cols"><div class="mk-col"><div class="mk-cap">' + h(def.from || T.shelf) + '</div>';
        for (i = 0; i < w.length; i++) { s += pile('put', i, w[i].pile - have[i]); }
        s += '</div><div class="mk-col mk-into"><div class="mk-cap">' + h(def.to || T.basket) + '</div>';
        for (i = 0; i < w.length; i++) { s += pile('back', i, have[i]); }
        g.main(s + '</div></div>' + (g.locked ? '' : doneBtn(def.go)));
      }
      g.on('put', function (b) { if (!g.locked) { have[+b.getAttribute('data-i')]++; draw(); } });
      g.on('back', function (b) { if (!g.locked) { have[+b.getAttribute('data-i')]--; draw(); } });
      g.on('done', function () {
        var sum = 0;
        for (i = 0; i < w.length; i++) {
          if (have[i] < w[i].n) { g.miss(def.hint || T.few); return; }
          if (have[i] > w[i].n) { g.miss(def.hint || T.many); return; }
          sum += have[i];
        }
        g.locked = true; draw(); g.finish(null, sum);
      });
      draw();
    });
  };

  // An egg tray with ten places. { a: eggs already there, b: eggs in a second tray (optional), item }
  // Without b: fill the tray, then say how many were added. With b: move eggs over to make ten, then add.
  K.frame = function (def) {
    return game('frame', def, function (g) {
      var a = def.a, b = def.b || 0, moved = 0, item = def.item || 'egg';
      function draw() {
        var s = '<div class="mk-trays"><div class="mk-tray">', i;
        for (i = 0; i < 10; i++) {
          if (i < a) { s += '<span class="mk-it">' + K.item(item) + '</span>'; }
          else if (i < a + moved) { s += '<button class="mk-it new" data-act="out">' + K.item(item) + '</button>'; }
          else if (b) { s += '<span class="mk-it mk-slot"></span>'; }
          else { s += '<button class="mk-it mk-slot" data-act="in"></button>'; }
        }
        s += '</div>';
        if (b) {
          s += '<div class="mk-tray">';
          for (i = 0; i < 10; i++) { s += (i < b - moved) ? '<button class="mk-it new" data-act="in">' + K.item(item) + '</button>' : '<span class="mk-it mk-slot"></span>'; }
          s += '</div>';
        }
        g.main(s + '</div>');
      }
      g.on('in', function () {
        if (g.locked || a + moved >= 10) { return; }
        moved++; draw();
        if (a + moved === 10) { g.finish(null, b ? a + b : moved); }
      });
      g.on('out', function () { if (!g.locked && moved > 0) { moved--; draw(); } });
      draw();
    });
  };

  // Hand things to a customer. Bags hold 10 and boxes hold 100; they can be opened.
  // { h, t, o: what is on the shelf, n: how many to give, item, to }
  K.take = function (def) {
    return game('take', def, function (g) {
      var sh = { h: def.h || 0, t: def.t || 0, o: def.o || 0 }, gv = { h: 0, t: 0, o: 0 }, start = val(sh);
      g.goal(K.item(def.item) + ' &times; <b>' + def.n + '</b> &#10140;');
      function draw() {
        var s = '<div class="mk-cols"><div class="mk-col"><div class="mk-cap">' + h(def.from || T.shelf) + '</div>' + units(sh, def.item, 'give');
        if (!g.locked) {
          if (def.h) { s += '<button class="btn mk-tool" data-act="openH">&#9986; ' + h(T.openBox) + '</button>'; }
          if (def.t || def.h) { s += '<button class="btn mk-tool" data-act="openT">&#9986; ' + h(T.openBag) + '</button>'; }
        }
        s += '</div><div class="mk-col mk-into"><div class="mk-cap">' + h(def.to || T.basket) + '</div>' + units(gv, def.item, 'ret') + '</div></div>';
        g.main(s + (g.locked ? '' : doneBtn(def.go)));
      }
      g.on('give', function (b) { var u = b.getAttribute('data-u'); if (!g.locked && sh[u] > 0) { sh[u]--; gv[u]++; draw(); } });
      g.on('ret', function (b) { var u = b.getAttribute('data-u'); if (!g.locked && gv[u] > 0) { gv[u]--; sh[u]++; draw(); } });
      g.on('openT', function () { if (sh.t > 0) { sh.t--; sh.o += 10; draw(); } });
      g.on('openH', function () { if (sh.h > 0) { sh.h--; sh.t += 10; draw(); } });
      g.on('done', function () {
        var v = val(gv);
        if (v < def.n) { g.miss(def.hint || T.few); return; }
        if (v > def.n) { g.miss(def.hint || T.many); return; }
        g.locked = true; draw();
        g.finish({ en: start + ' − ' + def.n + ' = ' + (start - def.n), fil: start + ' − ' + def.n + ' = ' + (start - def.n) }, start - def.n);
      });
      draw();
    });
  };

  // Two loads are put together. Ten loose ones can be packed into a bag, ten bags into a box.
  // { a, b, item }   def.ask is needed: the total is typed on the keys.
  K.join = function (def) {
    return game('join', def, function (g) {
      var A = split(def.a), B = split(def.b), st = { h: A.h + B.h, t: A.t + B.t, o: A.o + B.o }, merged = false, sum = def.a + def.b;
      function draw() {
        var s = merged ? '<div class="mk-load">' + units(st, def.item) + '</div>' :
          '<div class="mk-cols"><div class="mk-col mk-load">' + units(A, def.item) + '</div><div class="mk-plus">+</div><div class="mk-col mk-load">' + units(B, def.item) + '</div></div>';
        if (!g.over) {
          s += '<div class="row"><button class="btn mk-tool" data-act="packO">' + unit('t', def.item) + ' ' + h(T.fillBag) + '</button>' +
            (sum >= 100 ? '<button class="btn mk-tool" data-act="packT">' + unit('h') + ' ' + h(T.fillBox) + '</button>' : '') + '</div>';
        }
        g.main(s);
      }
      g.on('packO', function () {
        if (g.over) { return; }
        if (st.o >= 10) { st.o -= 10; st.t++; merged = true; draw(); g.fb(T.packed, true); } else { g.fb(T.noTen); }
      });
      g.on('packT', function () {
        if (g.over) { return; }
        if (st.t >= 10) { st.t -= 10; st.h++; merged = true; draw(); g.fb(T.packed, true); } else { g.fb(T.noBags); }
      });
      draw();
      g.ask({ text: def.ask.text, hint: def.ask.hint || T.joinHint, answer: sum }, function () {
        st = split(sum); merged = true;
        g.win(def.win || { en: def.a + ' + ' + def.b + ' = ' + sum, fil: def.a + ' + ' + def.b + ' = ' + sum });
        draw();
      });
    });
  };

  // Make a number from boxes of 100, bags of 10 and single ones.
  // { n, units: [100, 10, 1], item, to }
  K.build = function (def) {
    return game('build', def, function (g) {
      var st = { h: 0, t: 0, o: 0 }, us = def.units || [10, 1], key = { 100: 'h', 10: 't', 1: 'o' }, max = { h: 9, t: 19, o: 19 };
      g.goal(K.item(def.item) + ' &times; <b>' + def.n + '</b>');
      function draw() {
        var s = '<div class="mk-cols"><div class="mk-col mk-into"><div class="mk-cap">' + h(def.to || T.basket) + '</div>' + units(st, def.item, 'rem') + '</div></div>', i;
        if (!g.locked) {
          s += '<div class="mk-pal">';
          for (i = 0; i < us.length; i++) { s += '<button class="mk-it mk-add u-' + key[us[i]] + '" data-act="add" data-u="' + key[us[i]] + '"><i>+</i>' + unit(key[us[i]], def.item) + '</button>'; }
          s += '</div>' + doneBtn(def.go);
        }
        g.main(s);
      }
      g.on('add', function (b) { var u = b.getAttribute('data-u'); if (!g.locked && st[u] < max[u]) { st[u]++; draw(); } });
      g.on('rem', function (b) { var u = b.getAttribute('data-u'); if (!g.locked && st[u] > 0) { st[u]--; draw(); } });
      g.on('done', function () {
        var v = val(st);
        if (v < def.n) { g.miss(def.hint || T.few); return; }
        if (v > def.n) { g.miss(def.hint || T.many); return; }
        g.locked = true; draw(); g.finish(null, def.n);
      });
      draw();
    });
  };

  // Make an exact total from pieces: money on the counter, planks across a gap, sacks on a cart.
  // { skin: 'money' | 'plank' | 'sack', target, pieces: [..], once, showSum, go,
  //   tags: [{art, p}], paid, price: for change the target is paid - price }
  K.make = function (def) {
    return game('make', def, function (g) {
      var skin = def.skin || 'money', target = def.paid ? def.paid - def.price : def.target, put = [], U = 1;
      if (skin === 'plank') { U = Math.min(40, Math.floor(520 / target)); }
      if (skin !== 'money') { g.goal('= <b>' + target + (skin === 'sack' ? ' kg' : '') + '</b>'); }
      function piece(v) {
        if (skin === 'plank') { return '<span class="mk-plank ' + (def.kind || '') + '" style="width:' + (v * U) + 'px">' + v + '</span>'; }
        if (skin === 'sack') { return '<span class="mk-sackw">' + v + ' kg</span>'; }
        return K.money(v);
      }
      function sum() { var n = 0, i; for (i = 0; i < put.length; i++) { n += def.pieces[put[i]]; } return n; }
      function draw() {
        var s = '', i;
        if (def.tags || def.paid) {
          s += '<div class="mk-tags">';
          for (i = 0; i < (def.tags || []).length; i++) { s += '<span class="mk-tag">' + art(def.tags[i].art) + '<b>&#8369;' + def.tags[i].p + '</b></span>'; }
          if (def.paid) { s += '<span class="mk-gave">' + h(T.gave) + ' ' + K.money(def.paid) + '</span>'; }
          s += '</div>';
        }
        s += '<div class="mk-counter ' + skin + ' ' + (def.kind || '') + '"' + (skin === 'plank' ? ' style="width:' + (target * U) + 'px"' : '') + '>';
        for (i = 0; i < put.length; i++) { s += '<button class="mk-pc" data-act="rem" data-i="' + i + '">' + piece(def.pieces[put[i]]) + '</button>'; }
        s += '</div>';
        if (def.showSum) { s += '<div class="mk-sum">' + (skin === 'money' ? '&#8369;' : '') + sum() + (skin === 'sack' ? ' kg' : '') + '</div>'; }
        if (!g.locked) {
          s += '<div class="mk-pal ' + skin + '">';
          for (i = 0; i < def.pieces.length; i++) {
            if (!(def.once && put.indexOf(i) >= 0)) { s += '<button class="mk-pc" data-act="add" data-i="' + i + '">' + piece(def.pieces[i]) + '</button>'; }
          }
          s += '</div>' + doneBtn(def.go);
        }
        g.main(s);
      }
      g.on('add', function (b) { if (!g.locked && put.length < 14) { put.push(+b.getAttribute('data-i')); draw(); } });
      g.on('rem', function (b) { if (!g.locked) { put.splice(+b.getAttribute('data-i'), 1); draw(); } });
      g.on('done', function () {
        var v = sum();
        if (v < target) { g.miss(def.hint || T.low); return; }
        if (v > target) { g.miss(def.hint || T.high); return; }
        g.locked = true; draw(); g.finish(null, target);
      });
      draw();
    });
  };

  // Equal groups. Tap a plate to add one.
  // { plates, each, item, faces: [emoji], rows: true for trays in rows }   make equal groups, or
  // { plates, share: total, item }                                        share a pile fairly
  K.groups = function (def) {
    return game('groups', def, function (g) {
      var p = [], pile = def.share || 0, n = def.plates, i;
      for (i = 0; i < n; i++) { p[i] = 0; }
      if (!def.share) { g.goal('<span class="mk-ring"></span> = ' + K.item(def.item) + ' &times; <b>' + def.each + '</b>'); }
      function draw() {
        var s = '';
        if (def.share) { s += '<div class="mk-pile mk-heap">' + (pile ? rep('<span class="mk-it">' + K.item(def.item) + '</span>', pile) : '<i>' + h(T.more) + '</i>') + '</div>'; }
        s += '<div class="mk-plates' + (def.rows ? ' rows' : '') + '">';
        for (i = 0; i < n; i++) {
          s += '<div class="mk-pw">' + (def.faces ? '<span class="mk-em">' + def.faces[i % def.faces.length] + '</span>' : '') +
            '<button class="mk-plate" data-act="plus" data-i="' + i + '">' + (p[i] ? rep(K.item(def.item), p[i]) : '&nbsp;') + '</button>' +
            (g.locked ? '' : '<button class="btn mk-minus" data-act="minus" data-i="' + i + '">&#8722;</button>') + '</div>';
        }
        g.main(s + '</div>' + (g.locked ? '' : doneBtn(def.go)));
      }
      g.on('plus', function (b) {
        var k = +b.getAttribute('data-i');
        if (g.locked || p[k] >= 10) { return; }
        if (def.share) { if (pile <= 0) { return; } pile--; }
        p[k]++; draw();
      });
      g.on('minus', function (b) {
        var k = +b.getAttribute('data-i');
        if (g.locked || p[k] <= 0) { return; }
        if (def.share) { pile++; }
        p[k]--; draw();
      });
      g.on('done', function () {
        var e = def.share ? def.share / n : def.each, N = e * n;
        if (def.share && pile > 0) { g.miss(T.shareAll); return; }
        for (i = 0; i < n; i++) { if (p[i] !== e) { g.miss(def.share ? T.fair : fmt(T.each, { n: e })); return; } }
        g.locked = true; draw();
        if (def.share) {
          g.finish({ en: N + ' shared by ' + n + ' is ' + e + ' each.  ' + N + ' ÷ ' + n + ' = ' + e,
            fil: 'Kapag hinati ang ' + N + ' sa ' + n + ', tig-' + e + ' ang bawat isa.  ' + N + ' ÷ ' + n + ' = ' + e }, e);
        } else {
          g.finish({ en: n + ' groups of ' + e + ' make ' + N + '.  ' + n + ' × ' + e + ' = ' + N,
            fil: 'Ang ' + n + ' pangkat na tig-' + e + ' ay ' + N + '.  ' + n + ' × ' + e + ' = ' + N }, N);
        }
      });
      draw();
    });
  };

  // A kakanin already cut into equal parts. Put "need" parts on the plate.
  // { shape: 'round' | 'bar', parts: 2 | 4 (round) or any (bar), need, kind: css color class }
  K.cut = function (def) {
    return game('cut', def, function (g) {
      if (def.frac) { g.goal('<span class="mk-frac"><b>' + def.frac[0] + '</b><b>' + def.frac[1] + '</b></span>'); }
      var sel = [], n = def.parts, cls = 'mk-cake ' + (def.shape || 'round') + ' p' + n + ' ' + (def.kind || '');
      function draw() {
        var a = '', b = '', i;
        for (i = 0; i < n; i++) {
          a += '<button class="mk-pcs k' + i + (sel[i] ? ' off' : '') + '" data-act="piece" data-i="' + i + '"></button>';
          b += '<button class="mk-pcs k' + i + (sel[i] ? '' : ' none') + '" data-act="piece" data-i="' + i + '"></button>';
        }
        g.main('<div class="mk-cols"><div class="mk-col"><div class="' + cls + '">' + a + '</div></div>' +
          '<div class="mk-col mk-into"><div class="mk-cap">' + (def.face ? K.em(def.face) + ' ' : '') + h(def.to || T.plate) + '</div><div class="' + cls + '">' + b + '</div></div></div>' +
          (g.locked ? '' : doneBtn(def.go)));
      }
      g.on('piece', function (b) { var k = +b.getAttribute('data-i'); if (!g.locked) { sel[k] = !sel[k]; draw(); } });
      g.on('done', function () {
        var c = 0, i;
        for (i = 0; i < n; i++) { if (sel[i]) { c++; } }
        if (c !== def.need) { g.miss(def.hint || T.parts); return; }
        g.locked = true; draw(); g.finish();
      });
      draw();
    });
  };

  // { mode: 'hands' (move the hands) | 'read' (read the clock, set the sign),
  //   h, m: the answer, from: {h, m} where the hands start, step: minutes per tap, sign: false hides the sign }
  K.clock = function (def) {
    return game('clock', def, function (g) {
      var read = def.mode === 'read', step = def.step || 60, goal = (def.h % 12) * 60 + def.m;
      var cur = read ? 0 : (((def.from ? def.from.h : 12) % 12) * 60 + (def.from ? def.from.m : 0));
      function hh(x) { return Math.floor(x / 60) || 12; }
      function arrows(dir) {
        return '<div class="mk-arrows"><button class="btn mk-arr" data-act="tick" data-d="' + (dir * 60) + '">' + (dir > 0 ? '&#9650;' : '&#9660;') + '</button>' +
          (step < 60 ? '<button class="btn mk-arr red" data-act="tick" data-d="' + (dir * step) + '">' + (dir > 0 ? '&#9650;' : '&#9660;') + '</button>' : '') + '</div>';
      }
      function draw() {
        var shown = read ? goal : cur, s = '<div class="mk-cols mk-time"><div class="mk-col">' + K.clockSvg(hh(shown), shown % 60, 230) + '</div><div class="mk-col">';
        if (read) {
          s += (g.locked ? '' : arrows(1)) + '<div class="mk-sign">' + timeText(hh(cur), cur % 60) + '</div>' + (g.locked ? '' : arrows(-1));
        } else {
          if (def.sign !== false) { s += '<div class="mk-sign">' + timeText(def.h, def.m) + '</div>'; }
          if (!g.locked) {
            s += arrows(1) + '<div class="mk-arrows"><span class="mk-arl">' + h(T.hour) + '</span>' + (step < 60 ? '<span class="mk-arl red">' + h(T.min) + '</span>' : '') + '</div>' + arrows(-1);
          }
        }
        g.main(s + '</div></div>' + (g.locked ? '' : doneBtn(def.go || T.set)));
      }
      g.on('tick', function (b) { if (!g.locked) { cur = (cur + (+b.getAttribute('data-d')) + 720) % 720; draw(); } });
      g.on('done', function () {
        if (cur !== goal) { g.miss(def.hint || T.clock); return; }
        g.locked = true; draw(); g.finish();
      });
      draw();
    });
  };

  // A seesaw scale. Put weights on until it is level.
  // { item, w: its weight, weights: [5, 1], label }
  K.balance = function (def) {
    return game('balance', def, function (g) {
      var put = [];
      function sum() { var n = 0, i; for (i = 0; i < put.length; i++) { n += put[i]; } return n; }
      function wt(v) { return '<span class="mk-wt w' + v + '">' + v + '<small>kg</small></span>'; }
      function draw() {
        var d = sum() - def.w, i, s = '<div class="mk-scale"><div class="mk-beam ' + (d < 0 ? 'tl' : (d > 0 ? 'tr' : 'lv')) + '"><div class="mk-dish">' + art(def.item) + '</div><div class="mk-dish">';
        for (i = 0; i < put.length; i++) { s += '<button class="mk-pc" data-act="rem" data-i="' + i + '">' + wt(put[i]) + '</button>'; }
        s += '</div></div><div class="mk-post"></div></div>';
        if (!g.locked) {
          s += '<div class="mk-pal">';
          for (i = 0; i < def.weights.length; i++) { s += '<button class="mk-pc" data-act="add" data-v="' + def.weights[i] + '">' + wt(def.weights[i]) + '</button>'; }
          s += '</div>';
        }
        g.main(s);
      }
      function check() { if (sum() === def.w) { g.locked = true; draw(); g.fb(T.level, true, true); g.finish(null, def.w); } else { draw(); } }
      g.on('add', function (b) { if (!g.locked && put.length < 9) { put.push(+b.getAttribute('data-v')); check(); } });
      g.on('rem', function (b) { if (!g.locked) { put.splice(+b.getAttribute('data-i'), 1); check(); } });
      draw();
    });
  };

  // A thing on a ruler. { len, max, from, unit, kind }   read its length (def.ask), or with
  // { saw: n }   move the saw to n and cut. The left-over piece is the answer to def.ask.
  K.measure = function (def) {
    return game('measure', def, function (g) {
      var max = def.max, P = 100 / max, from = def.from || 0, p = def.sawAt || 1, cutDone = false;
      function draw() {
        var s = '<div class="mk-rule"><div class="mk-barrow">', i;
        if (cutDone) {
          s += '<span class="mk-bar ' + (def.kind || '') + '" style="left:0;width:' + (p * P) + '%"></span><span class="mk-bar cutoff ' + (def.kind || '') + '" style="left:' + (p * P + 1) + '%;width:' + ((def.len - p) * P) + '%"></span>';
        } else {
          s += '<span class="mk-bar ' + (def.kind || '') + '" style="left:' + (from * P) + '%;width:' + (def.len * P) + '%"></span>';
        }
        if (def.saw && !cutDone) { s += '<span class="mk-saw" style="left:' + (p * P) + '%">&#9986;</span>'; }
        s += '</div><div class="mk-ruler">';
        for (i = 0; i < max; i++) { s += '<span class="mk-u" style="width:' + P + '%"><i>' + i + '</i></span>'; }
        s += '<i class="mk-last">' + max + '</i></div><div class="mk-unit">' + h(def.unit || '') + '</div></div>';
        if (def.saw && !g.locked) {
          s += '<div class="row"><button class="btn mk-arr" data-act="saw" data-d="-1">&#9664;</button>' +
            '<button class="btn go mk-done" data-act="done">&#9986; ' + h(T.cut) + '</button><button class="btn mk-arr" data-act="saw" data-d="1">&#9654;</button></div>';
        }
        g.main(s);
      }
      g.on('saw', function (b) { var q = p + (+b.getAttribute('data-d')); if (!g.locked && q >= 1 && q < def.len) { p = q; draw(); } });
      g.on('done', function () {
        if (p !== def.saw) { g.miss(def.hint || T.saw); return; }
        cutDone = true; g.locked = true; draw(); g.finish(null, def.len - def.saw);
      });
      if (def.saw) { g.goal('&#9986; <b>' + def.saw + '</b>'); }
      draw();
      if (!def.saw) { g.finish(null, def.len); }
    });
  };

  // Finish a repeating row. { seq: [keys], show: how many are given, tiles: {key: html}, extra: [keys] }
  K.pattern = function (def) {
    return game('pattern', def, function (g) {
      var at = def.show, keys = [], i;
      for (i = 0; i < def.seq.length; i++) { if (keys.indexOf(def.seq[i]) < 0) { keys.push(def.seq[i]); } }
      keys = I.shuffle(keys.concat(def.extra || []));
      function tile(k) { var v = def.tiles ? def.tiles[k] : k; return (v === undefined) ? k : v; }
      function draw() {
        var s = '<div class="mk-string' + (def.cls ? ' ' + def.cls : '') + '">';
        for (i = 0; i < def.seq.length; i++) { s += '<span class="mk-pt' + (i < at ? '' : (i === at ? ' next' : ' blank')) + '"' + (i === at ? ' id="mkAt" data-k="' + def.seq[i] + '"' : '') + '>' + (i < at ? tile(def.seq[i]) : '') + '</span>'; }
        s += '</div>';
        if (!g.locked) {
          s += '<div class="mk-pal">';
          for (i = 0; i < keys.length; i++) { s += '<button class="mk-it mk-ptb' + (def.cls ? ' ' + def.cls : '') + '" data-act="tile" data-k="' + keys[i] + '">' + tile(keys[i]) + '</button>'; }
          s += '</div>';
        }
        g.main(s);
      }
      g.on('tile', function (b) {
        if (g.locked) { return; }
        if (b.getAttribute('data-k') === String(def.seq[at])) {
          at++; g.fb('');
          if (at >= def.seq.length) { g.locked = true; draw(); g.finish(); } else { draw(); }
        } else { g.miss(def.hint || T.pat); wobble(b); }
      });
      draw();
    });
  };

  // Tap things in the right order. { seq: [numbers or {l: html, s: words to say}], extras: [..], cls }
  K.stones = function (def) {
    return game('stones', def, function (g) {
      var all = [], next = 0, i, s;
      function lab(x) { return (typeof x === 'object') ? ((typeof x.l === 'object') ? h(x.l) : x.l) : String(x); }
      for (i = 0; i < def.seq.length; i++) { all.push({ x: def.seq[i], k: i }); }
      for (i = 0; i < (def.extras || []).length; i++) { all.push({ x: def.extras[i], k: -1 }); }
      all = I.shuffle(all);
      s = '<div class="mk-path' + (def.cls ? ' ' + def.cls : '') + '" id="mkPath">' + rep('<span class="mk-step"></span>', def.seq.length) + '</div><div class="mk-field stones' + (def.cls ? ' ' + def.cls : '') + '">';
      for (i = 0; i < all.length; i++) { s += '<button class="mk-it mk-stone" data-act="stone" data-k="' + all[i].k + '">' + lab(all[i].x) + '</button>'; }
      g.main(s + '</div>');
      g.on('stone', function (b) {
        var k = +b.getAttribute('data-k'), x;
        if (g.locked) { return; }
        if (k !== next) { g.miss(def.hint || T.order); wobble(b); return; }
        x = def.seq[k];
        b.disabled = true; b.className += ' gone';
        byId('mkPath').childNodes[k].innerHTML = lab(x);
        byId('mkPath').childNodes[k].className = 'mk-step on';
        next++; g.fb('');
        if (next >= def.seq.length) { g.finish(); }
        else if (typeof x === 'number') { sayNum(x); }
        else if (typeof x === 'object' && x.s) { K.say(x.s); }
      });
    });
  };

  // Things are sold one at a time. Add a tally mark to the right row.
  // { rows: [{id, art, label}], sales: [ids] }
  K.tally = function (def) {
    return game('tally', def, function (g) {
      var at = 0, c = {}, i;
      function row(id) { for (var k = 0; k < def.rows.length; k++) { if (def.rows[k].id === id) { return def.rows[k]; } } return null; }
      for (i = 0; i < def.rows.length; i++) { c[def.rows[i].id] = 0; }
      function draw() {
        var r, s = '';
        if (at < def.sales.length) { s += '<div class="mk-hand"><span class="mk-cap">' + h(T.bought) + '</span> <span class="mk-now" id="mkNow" data-bin="' + def.sales[at] + '">' + art(row(def.sales[at]).art) + '</span> <span class="mk-left">' + (at + 1) + ' / ' + def.sales.length + '</span></div>'; }
        s += '<div class="mk-table">';
        for (i = 0; i < def.rows.length; i++) {
          r = def.rows[i];
          s += '<button class="mk-row" data-act="row" data-id="' + r.id + '"><span class="mk-rl">' + art(r.art) + ' ' + h(r.label) + '</span><span class="mk-rm">' + tallyMarks(c[r.id]) + '</span></button>';
        }
        g.main(s + '</div>');
      }
      g.on('row', function (b) {
        var id = b.getAttribute('data-id');
        if (g.locked) { return; }
        if (id !== def.sales[at]) { g.miss(T.row); wobble(b); return; }
        c[id]++; at++; g.fb('');
        if (at >= def.sales.length) { g.locked = true; draw(); g.finish(); } else { draw(); }
      });
      draw();
    });
  };

  // A bar graph. { rows: [{id, art, label, n}], build: true to raise the bars from the tally,
  //   pick: {text, id}: then tap the bar that answers the question }   def.ask also works.
  K.chart = function (def) {
    return game('chart', def, function (g) {
      var v = [], i, max = 0, picking = !def.build && !!def.pick;
      for (i = 0; i < def.rows.length; i++) { v[i] = def.build ? 0 : def.rows[i].n; if (def.rows[i].n > max) { max = def.rows[i].n; } }
      max = Math.max(max + 1, 6);
      function draw() {
        var s = '<div class="mk-cols">', r, j;
        if (def.build) {
          s += '<div class="mk-col mk-table small">';
          for (i = 0; i < def.rows.length; i++) { r = def.rows[i]; s += '<div class="mk-row"><span class="mk-rl">' + art(r.art) + '</span><span class="mk-rm">' + tallyMarks(r.n) + '</span></div>'; }
          s += '</div>';
        }
        s += '<div class="mk-col"><div class="mk-chart"><div class="mk-axis">';
        for (j = max; j >= 1; j--) { s += '<span>' + j + '</span>'; }
        s += '<span class="mk-axis0">&nbsp;</span></div>';
        for (i = 0; i < def.rows.length; i++) {
          r = def.rows[i];
          s += '<div class="mk-barcol"><div class="mk-stack">';
          for (j = max; j >= 1; j--) { s += '<span class="mk-cell' + (j <= v[i] ? ' on c' + (i % 4) : '') + '"></span>'; }
          s += '</div><button class="mk-it mk-pick" data-act="pick" data-id="' + r.id + '">' + art(r.art) + '</button>';
          if (def.build && !g.locked) { s += '<div class="mk-pm"><button class="btn mk-arr" data-act="bar" data-i="' + i + '" data-d="1">+</button><button class="btn mk-arr" data-act="bar" data-i="' + i + '" data-d="-1">&#8722;</button></div>'; }
          s += '</div>';
        }
        g.main(s + '</div></div></div>' + ((def.build && !g.locked) ? doneBtn(def.go) : ''));
      }
      function after() {
        if (def.pick) { picking = true; byId('mkQ').innerHTML = g.line(def.pick.text, 'q'); g.fb(''); K.say(def.pick.text); } else { g.finish(); }
      }
      g.on('bar', function (b) {
        var k = +b.getAttribute('data-i'), n = v[k] + (+b.getAttribute('data-d'));
        if (!g.locked && !picking && n >= 0 && n <= max) { v[k] = n; draw(); }
      });
      g.on('done', function () {
        for (i = 0; i < def.rows.length; i++) { if (v[i] !== def.rows[i].n) { g.miss(T.bars); return; } }
        g.locked = true; draw(); after();
      });
      g.on('pick', function (b) {
        if (!picking || g.over) { return; }
        if (b.getAttribute('data-id') === def.pick.id) { picking = false; g.finish(); } else { g.miss(def.pick.hint || T.again); wobble(b); }
      });
      draw();
      if (!def.build && !def.pick) { g.finish(); }
    });
  };

  // Kiko skates along the street of numbered houses.
  // { start, delta: houses to move (minus goes back), jumps: [1, -1, 10, -10], blind: hide the count }
  K.hop = function (def) {
    return game('hop', def, function (g) {
      var pos = def.start, goal = def.start + def.delta, jumps = def.jumps || [-1, 1];
      g.goal('&#127968; <b>' + def.start + '</b> ' + (def.delta < 0 ? '&#9664; &#8722;' : '&#9654; +') + '<b>' + Math.abs(def.delta) + '</b>');
      function draw() {
        var lo = Math.max(0, pos - 4), i, n, d = pos - def.start, s = '<div class="mk-street">';
        for (i = 0; i < 9; i++) {
          n = lo + i;
          s += '<span class="mk-house' + (n === pos ? ' cur' : '') + (n === def.start ? ' home' : '') + '"><span class="mk-rider">' + (n === pos ? '&#128102;' : '') + '</span><b>' + n + '</b></span>';
        }
        s += '</div>';
        if (!def.blind) { s += '<div class="mk-sum small">' + h(T.moved) + ': ' + (d > 0 ? '+' : (d < 0 ? '&#8722;' : '')) + Math.abs(d) + '</div>'; }
        if (!g.locked) {
          s += '<div class="mk-pal">';
          for (i = 0; i < jumps.length; i++) { s += '<button class="btn mk-jump' + (jumps[i] < 0 ? ' neg' : '') + '" data-act="jump" data-d="' + jumps[i] + '">' + (jumps[i] > 0 ? '+' : '&#8722;') + Math.abs(jumps[i]) + '</button>'; }
          s += '</div><div class="row"><button class="btn go mk-done" data-act="done">&#128682; ' + h(T.here) + '</button></div>';
        }
        g.main(s);
      }
      g.on('jump', function (b) { var q = pos + (+b.getAttribute('data-d')); if (!g.locked && q >= 0 && q <= 999) { pos = q; draw(); } });
      g.on('done', function () {
        var eq = def.start + (def.delta < 0 ? ' − ' : ' + ') + Math.abs(def.delta) + ' = ' + goal;
        if (pos !== goal) { g.miss(fmt(T.hop, { p: pos, s: def.start })); pos = def.start; draw(); return; }
        g.locked = true; draw(); g.finish({ en: eq, fil: eq }, goal);
      });
      draw();
    });
  };

  // Pick one. { options: [{label, art, ok, reply}], open: every answer is welcome, fixed: keep the order }
  K.ask = function (def) {
    return game('ask', def, function (g) {
      var opts = def.fixed ? def.options : I.shuffle(def.options), i, s = '<div class="mk-opts">';
      for (i = 0; i < opts.length; i++) {
        s += '<button class="btn mk-opt' + (opts[i].art ? ' pic' : '') + '" data-act="pick" data-i="' + i + '"' + (opts[i].ok ? ' data-ok="1"' : '') + '>' + (opts[i].art || '') + (opts[i].label ? '<span class="lbl">' + h(opts[i].label) + '</span>' : '') + '</button>';
      }
      g.main(s + '</div>');
      g.on('pick', function (b) {
        var o = opts[+b.getAttribute('data-i')];
        if (g.over) { return; }
        if (o.ok || def.open) { b.className += ' good'; g.win(o.reply || def.win); }
        else { b.className += ' bad'; b.disabled = true; g.miss(o.reply || def.hint); }
      });
    });
  };

  // Count money or packed goods by tapping each piece. The running total is shown and said.
  // { vals: [10, 5, 1, 1], money: true }   or   { vals: [10, 10, 1, 1, 1], item }
  K.till = function (def) {
    return game('till', def, function (g) {
      var got = [], sum = 0, i;
      function piece(v) { return def.money ? K.money(v) : unit(v === 100 ? 'h' : (v === 10 ? 't' : 'o'), def.item); }
      function draw() {
        var a = '', b = '';
        for (i = 0; i < def.vals.length; i++) {
          if (got[i]) { b += '<span class="mk-pc">' + piece(def.vals[i]) + '</span>'; }
          else { a += '<button class="mk-pc" data-act="coin" data-i="' + i + '">' + piece(def.vals[i]) + '</button>'; }
        }
        g.main('<div class="mk-pile mk-heap">' + a + '</div><div class="mk-counter">' + b + '</div><div class="mk-sum">' + (def.money ? '&#8369;' : '') + sum + '</div>');
      }
      g.on('coin', function (b) {
        var k = +b.getAttribute('data-i');
        if (got[k]) { return; }
        got[k] = true; sum += def.vals[k]; draw();
        for (i = 0; i < def.vals.length; i++) { if (!got[i]) { sayNum(sum); return; } }
        g.finish(null, sum);
      });
      draw();
    });
  };

  // Look at a picture, then answer def.ask on the keys. { art: html }
  K.look = function (def) {
    return game('look', def, function (g) {
      g.main('<div class="mk-load">' + def.art + '</div>');
      g.finish();
    });
  };

  // Rows and columns. { rows, cols: leave one out and the player sets it, total, item }
  K.array = function (def) {
    return game('array', def, function (g) {
      var r = def.rows || 1, c = def.cols || 1;
      g.goal(K.item(def.item) + ' &times; <b>' + def.total + '</b>');
      function ctl(k, label) {
        return '<div class="mk-arrows"><button class="btn mk-arr" data-act="dim" data-k="' + k + '" data-d="-1">&#8722;</button><span class="mk-arl">' + h(label) + '</span>' +
          '<button class="btn mk-arr" data-act="dim" data-k="' + k + '" data-d="1">+</button></div>';
      }
      function draw() {
        var s = '<div class="mk-load mk-grid">' + rep('<div>' + rep('<span class="mk-it">' + K.item(def.item) + '</span>', c) + '</div>', r) + '</div>';
        if (!g.locked) { s += (def.rows ? '' : ctl('r', T.rows)) + (def.cols ? '' : ctl('c', T.inRow)) + doneBtn(def.go); }
        g.main(s);
      }
      g.on('dim', function (b) {
        var d = +b.getAttribute('data-d');
        if (g.locked) { return; }
        if (b.getAttribute('data-k') === 'r') { if (r + d >= 1 && r + d <= 6) { r += d; } } else if (c + d >= 1 && c + d <= 10) { c += d; }
        draw();
      });
      g.on('done', function () {
        if (r * c < def.total) { g.miss(def.hint || T.few); return; }
        if (r * c > def.total) { g.miss(def.hint || T.many); return; }
        g.locked = true; draw();
        g.finish({ en: r + ' rows of ' + c + ' make ' + def.total + '.  ' + r + ' × ' + c + ' = ' + def.total,
          fil: 'Ang ' + r + ' hanay na tig-' + c + ' ay ' + def.total + '.  ' + r + ' × ' + c + ' = ' + def.total }, def.rows ? c : r);
      });
      draw();
    });
  };

  // Design a dress: a color and a print. It is kept on the device. Any choice is right.
  K.dressSvg = function (c, p) {
    var s = '<svg class="art" width="160" height="176" viewBox="0 0 100 110"><path d="M36 6h8q6 8 12 0h8l4 26-8 6 22 64H18l22-64-8-6z" fill="' + (c || '#cfd6dc') + '" stroke="#24323d" stroke-width="2" stroke-linejoin="round"/>', i;
    if (p === 1) { for (i = 0; i < 9; i++) { s += '<circle cx="' + (34 + (i % 3) * 16 + (i > 5 ? -6 : 0)) + '" cy="' + (56 + Math.floor(i / 3) * 16) + '" r="4" fill="#fff"/>'; } }
    if (p === 2) { for (i = 0; i < 4; i++) { s += '<path d="M' + (33 - i * 4) + ' ' + (58 + i * 12) + 'h' + (34 + i * 8) + '" stroke="#fff" stroke-width="4"/>'; } }
    return s + '<path d="M40 38h20" stroke="#24323d" stroke-width="3"/></svg>';
  };
  K.dress = function (def) {
    return game('dress', def, function (g) {
      var cols = ['#e05a7a', '#2f9bd6', '#3fa66b', '#e8853a', '#7b5cc4', '#d6a62f'], d = I.areaData('math'), st = { c: '', p: 0 }, i;
      var pats = [{ en: 'Plain', fil: 'Walang disenyo' }, { en: 'Dots', fil: 'May tuldok' }, { en: 'Stripes', fil: 'May guhit' }];
      function draw() {
        var s = '<div class="mk-load">' + K.dressSvg(st.c, st.p) + '</div><div class="mk-pal">';
        for (i = 0; i < cols.length; i++) { s += '<button class="dot' + (st.c === cols[i] ? ' on' : '') + '" style="background:' + cols[i] + '" data-act="col" data-i="' + i + '"></button>'; }
        s += '</div><div class="mk-pal">';
        for (i = 0; i < pats.length; i++) { s += '<button class="btn mk-opt small' + (st.p === i ? ' good' : '') + '" data-act="pat" data-i="' + i + '">' + h(pats[i]) + '</button>'; }
        g.main(s + '</div>');
      }
      function keep() { d.dress = st; I.save(); draw(); if (!g.over) { g.win(); } }
      g.on('col', function (b) { st.c = cols[+b.getAttribute('data-i')]; keep(); });
      g.on('pat', function (b) { st.p = +b.getAttribute('data-i'); if (st.c) { keep(); } else { draw(); } });
      draw();
    });
  };

  // Choose the color of the store roof. It is kept and used in later pictures.
  K.paint = function (def) {
    return game('paint', def, function (g) {
      var cols = ['#e8853a', '#e05a7a', '#2f9bd6', '#3fa66b', '#7b5cc4', '#d6a62f'], d = I.areaData('math'), i;
      function draw(c) {
        var s = '<div class="mk-load" id="mkStore">' + K.pic.store(!c, c) + '</div><div class="mk-pal">';
        for (i = 0; i < cols.length; i++) { s += '<button class="dot' + (c === cols[i] ? ' on' : '') + '" style="background:' + cols[i] + '" data-act="col" data-i="' + i + '"></button>'; }
        g.main(s + '</div>');
      }
      g.on('col', function (b) {
        d.roof = cols[+b.getAttribute('data-i')];
        I.save();
        draw(d.roof);
        if (!g.over) { g.win(); }
      });
      draw('');
    });
  };
}());
