/* Isla Liwanag - area: studio (The Studio: drawing, music, fashion). See ../BUILDING.md
   This file registers the area and holds the shared kit (Island.studio) used by the
   chapter files in areas/studio/. Plain ES5. Sound is made with Web Audio (no files).
   Saved data is tiny: color letters, a short list of notes, a 16-letter cloth. */
(function () {
  var S = {}, T = Island.t, E = Island.esc, tok = 0, timers = [];
  Island.studio = S;

  var area = {
    id: 'studio',
    name: { en: 'The Studio', fil: 'Ang Studio' },
    icon: '🎨',
    color: '#2f9bd6',
    intro: {
      en: 'The Studio is blank and silent. Be the island\'s artist! Paint, play music and make clothes for the Fiesta of Colors.',
      fil: 'Blangko at tahimik ang Studio. Ikaw ang maging pintor ng isla! Magpinta, tumugtog at gumawa ng damit para sa Pista ng mga Kulay.'
    },
    chapters: []
  };
  Island.registerArea(area);
  S.add = function (ch) { area.chapters.push(ch); };
  S.D = function () { return Island.areaData('studio'); };

  function $(id) { return document.getElementById(id); }
  function val(x) { return (typeof x === 'function') ? x() : x; }
  S.$ = $;

  /* ---------- words ---------- */
  S.L = {
    clear: { en: 'Clear', fil: 'Burahin' },
    play: { en: 'Play', fil: 'Patugtugin' },
    undo: { en: 'Undo', fil: 'Bawiin' },
    again: { en: 'Hear again', fil: 'Pakinggan ulit' },
    tryAgain: { en: 'Almost! Try again.', fil: 'Malapit na! Subukan ulit.' },
    done: { en: 'Lovely! Tap Next when you are done.', fil: 'Ang ganda! Pindutin ang Susunod kapag tapos ka na.' }
  };
  /* colors: one letter each so saved data stays tiny */
  S.C = {
    r: { h: '#e23b3b', n: { en: 'red', fil: 'pula' } },
    y: { h: '#ffd22e', n: { en: 'yellow', fil: 'dilaw' } },
    b: { h: '#2b6fdb', n: { en: 'blue', fil: 'asul' } },
    o: { h: '#f58a1f', n: { en: 'orange', fil: 'kahel' } },
    g: { h: '#3aa655', n: { en: 'green', fil: 'berde' } },
    v: { h: '#8a4fc9', n: { en: 'violet', fil: 'lila' } },
    p: { h: '#f48fb1', n: { en: 'pink', fil: 'rosas' } },
    n: { h: '#8a5a2b', n: { en: 'brown', fil: 'kayumanggi' } },
    k: { h: '#2b2b2b', n: { en: 'black', fil: 'itim' } },
    w: { h: '#ffffff', n: { en: 'white', fil: 'puti' } }
  };
  S.hex = function (k) { return S.C[k] ? S.C[k].h : '#e9e9e9'; };
  S.cn = function (k, lang) { return S.C[k].n[lang]; };
  S.em = function (code) { return Island.art.emoji('&#' + code + ';'); };
  S.who = { lola: 'Lola Hiraya', pipo: 'Pipo', bino: 'Kuya Bino', ami: 'Amihan' };
  S.art = { lola: S.em(128117), pipo: S.em(128038), bino: S.em(128102), ami: S.em(128103) };

  /* ---------- voice ----------
     Most old iPads have no Filipino voice, so the English voice reads Filipino lines.
     fsay() respells Filipino by syllable ("pindutin" -> "peen-doo-teen") so it sounds close. */
  var SKIP = ' studio xylophone sketchbook pattern skate skateboard ice candy poster helmet rubber shoes shirt t shorts confetti robot gown splash wow ';
  var VOW = { a: 'ah', e: 'eh', i: 'ee', o: 'oh', u: 'oo' };
  function respell(w) {
    var tk, i, out = [], cur = null, pend = [], hero = Island.state.hero;
    var low = w.toLowerCase();
    if (SKIP.indexOf(' ' + low + ' ') >= 0 || (hero && hero.name && hero.name.toLowerCase() === low)) { return w; }
    if (low === 'ng') { return 'nahng'; }
    if (low === 'mga') { return 'mah-ngah'; }
    tk = low.match(/ng|[aeiou]|[^aeiou]/g) || [];
    for (i = 0; i < tk.length; i++) {
      if (VOW[tk[i]]) {
        if (cur && pend.length > 1) { cur.c = pend.shift(); }
        cur = { o: pend.join(''), v: tk[i], c: '' };
        out.push(cur); pend = [];
      } else { pend.push(tk[i]); }
    }
    if (!cur) { return w; }
    cur.c = pend.join('');
    for (i = 0; i < out.length; i++) {
      cur = out[i];
      if (cur.v === 'a' && cur.c === 'y') { out[i] = cur.o + 'ai'; }
      else if (cur.v === 'a' && cur.c === 'w') { out[i] = cur.o + 'au'; }
      else { out[i] = cur.o + VOW[cur.v] + cur.c; }
    }
    return out.join('-');
  }
  S.fsay = function (text) { return String(text).replace(/[A-Za-z]+/g, respell); };
  S.speak = function (text) {
    var lang = Island.state.lang;
    Island.say(text, lang, lang === 'fil' ? { say: S.fsay(text) } : {});
  };

  /* ---------- scene helpers ---------- */
  // Wraps a render function as a custom scene. Every line is a button that speaks itself.
  S.sc = function (render) {
    return { type: 'custom', render: function (el, api) {
      var i;
      tok++;
      for (i = 0; i < timers.length; i++) { window.clearTimeout(timers[i]); }
      timers = [];
      S.want = null; // id of the next helpful thing to tap (used by the automatic play test)
      var mine = {}, on = api.on;
      el.className = 'custom studio';
      el.onclick = function () {}; // old iOS only sends taps on SVG shapes when a parent listens
      api.on = function (name, fn) { mine[name] = fn; on(name, fn); };
      // Instruments answer on touch-down, so there is no tap delay on old iPads.
      el.addEventListener('touchstart', function (ev) {
        var t = ev.target, fn;
        while (t && t !== el) {
          if (typeof t.className === 'string' && /xbar|dedge|dmid/.test(t.className)) {
            fn = mine[t.getAttribute('data-act')];
            if (fn && !t.disabled) { ev.preventDefault(); fn(t, ev); }
            return;
          }
          t = t.parentNode;
        }
      }, false);
      api.on('say', function (b) { S.speak(b.getAttribute('data-t')); });
      api.on('next', function () { api.done(); });
      render(el, api);
      S.pulse(el);
    } };
  };
  S.pulse = function (el) {
    var w = S.want, first, act, list, i, n = 0;
    if (!w || w === 'snext') { return; }
    if (w === 'pad' || w === 'sky' || w.charAt(0) === '@') { first = $(w === 'sky' ? 'sky' : 'pad'); if (first) { first.className += ' tapme'; } return; }
    first = $(w);
    act = first && first.getAttribute('data-act');
    if (!act) { return; }
    list = el.querySelectorAll('[data-act="' + act + '"]');
    for (i = 0; i < list.length && n < 12; i++) {
      if (list[i].tagName.toLowerCase() === 'button') { list[i].className += ' tapme'; n++; }
      else if (list[i].setAttribute) { list[i].setAttribute('class', ((list[i].getAttribute('class') || '') + ' tapme').replace(/^ /, '')); n++; }
    }
  };
  S.later = function (fn, ms) {
    var k = tok;
    timers.push(window.setTimeout(function () { if (k === tok && $('sbody')) { fn(); } }, ms));
  };
  S.line = function (text) {
    text = T(text);
    return '<button class="sline" data-act="say" data-t="' + E(text) + '">' + E(text) + ' <span class="sspk">&#128266;</span></button>';
  };
  S.bub = function (who, text) {
    return '<div class="bubble sbub">' + (who ? '<b class="who">' + E(who) + '</b>' : '') + S.line(text) + '</div>';
  };
  // o: { who, text, art, big, body, open }
  S.lay = function (el, o) {
    el.innerHTML = (o.art ? '<div class="stage' + (o.big ? ' sbig' : ' small') + '">' + o.art + '</div>' : '') +
      S.bub(o.who, o.text) + '<div id="sbody">' + (o.body || '') + '</div><div class="feedback good" id="sfb"></div>' +
      '<div class="row"><button class="btn big go' + (o.open ? '' : ' hidden') + '" id="snext" data-act="next">' +
      E(T(Island.L.next)) + ' &#9654;</button></div>';
    if (o.open) { S.want = 'snext'; }
  };
  S.note = function (text) { if ($('sfb')) { $('sfb').innerHTML = text ? S.line(text) : ''; } };
  S.win = function (text) { S.note(text); $('snext').className = 'btn big go'; S.want = 'snext'; };
  // Someone speaks. `art` and `text` may be functions so the story can react to what was made.
  S.talk = function (who, art, text) {
    return S.sc(function (el) { S.lay(el, { who: who, big: 1, art: val(art), text: val(text), open: 1 }); });
  };
  // Pick one. o: { who, art, text, key, open, opts:[{ l, r, ok, k }] }. `key` saves the pick.
  S.ask = function (o) {
    return S.sc(function (el, api) {
      var i, h = '<div class="options">', solved = false;
      for (i = 0; i < o.opts.length; i++) {
        h += '<button class="btn opt sopt" id="op' + i + '" data-act="pick" data-i="' + i + '">' + E(T(o.opts[i].l)) + '</button>';
        if (o.open || o.opts[i].ok) { S.want = S.want || ('op' + i); }
      }
      var w = S.want;
      S.lay(el, { who: o.who, art: val(o.art), text: val(o.text), body: h + '</div>' });
      S.want = w;
      api.on('pick', function (b) {
        if (solved) { return; }
        var p = o.opts[+b.getAttribute('data-i')];
        S.speak(T(p.l));
        if (o.open || p.ok) {
          solved = true;
          b.className += ' good';
          if (o.key) { S.D()[o.key] = p.k; Island.save(); }
          S.win(p.r || Island.L.great);
        } else {
          api.mistake();
          b.className += ' bad';
          b.disabled = true;
          S.note(p.r || S.L.tryAgain);
        }
      });
    });
  };

  /* ---------- sound (Web Audio, made on the first touch; silent if not supported) ---------- */
  S.ac = function () {
    if (S._ac === undefined) {
      var C = window.AudioContext || window.webkitAudioContext;
      try { S._ac = C ? new C() : null; } catch (e) { S._ac = null; }
    }
    try { if (S._ac && S._ac.state === 'suspended' && S._ac.resume) { S._ac.resume(); } } catch (e2) {}
    return S._ac;
  };
  // f: pitch, at: seconds from now, dur: seconds, vol: 0..1, type: wave, f2: slide to this pitch
  S.tone = function (f, at, dur, vol, type, f2) {
    var a = S.ac(), o, g, t0;
    if (!a) { return; }
    try {
      o = a.createOscillator(); g = a.createGain ? a.createGain() : a.createGainNode();
      t0 = a.currentTime + (at || 0);
      o.type = type || 'triangle';
      o.frequency.setValueAtTime(f, t0);
      if (f2) { o.frequency.exponentialRampToValueAtTime(f2, t0 + dur * 0.7); }
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(vol || 0.5, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      o.connect(g); g.connect(a.destination);
      if (o.start) { o.start(t0); o.stop(t0 + dur + 0.05); } else { o.noteOn(t0); o.noteOff(t0 + dur + 0.05); }
    } catch (e) {}
  };
  S.boom = function (vol) { S.tone(170, 0, 0.32, vol || 0.95, 'sine', 48); };
  S.tik = function (vol) { S.tone(950, 0, 0.07, vol || 0.22, 'square'); };
  S.hit = function (k, vol) { if (k === 'b') { S.boom(vol); } else if (k === 't') { S.tik(vol); } };

  /* xylophone: 8 bars, do to high do */
  S.N = [262, 294, 330, 349, 392, 440, 494, 523];
  S.NN = ['do', 're', 'mi', 'fa', 'so', 'la', 'ti', 'do'];
  S.NC = ['r', 'o', 'y', 'g', 'b', 'v', 'p', 'r'];
  S.xylo = function (asleep) {
    var i, h = '<div class="xylo">';
    for (i = 0; i < 8; i++) {
      h += '<button class="xbar' + (asleep ? ' off' : '') + '" id="bar' + i + '" data-act="bar" data-i="' + i +
        '" style="height:' + (165 - i * 11) + 'px;background:' + S.hex(S.NC[i]) + '">' + S.NN[i] + '</button>';
    }
    return h + '</div>';
  };
  S.ring = function (i, vol) { S.tone(S.N[i], 0, 0.7, vol || 0.5); S.flash('bar' + i); };
  S.flash = function (id) {
    var el = $(id);
    if (!el) { return; }
    el.className = el.className.replace(/ lit/g, '') + ' lit';
    S.later(function () { if ($(id)) { $(id).className = $(id).className.replace(/ lit/g, ''); } }, 230);
  };
  // Runs each(item, index) every `gap` ms, then end().
  S.seq = function (list, gap, each, end) {
    function at(k) { S.later(function () { each(list[k], k); }, 60 + k * gap); }
    var i;
    for (i = 0; i < list.length; i++) { at(i); }
    if (end) { S.later(end, 60 + list.length * gap); }
  };

  /* drum: tap the middle for a loud boom, the edge for a soft tik */
  S.drum = function () {
    return '<div class="drum"><button class="dedge" id="dt" data-act="hit" data-k="t"></button>' +
      '<button class="dmid" id="db" data-act="hit" data-k="b"></button></div>';
  };

  /* ---------- colors to pick ---------- */
  S.ink = 'r';
  S.pal = function (keys) {
    var i, h = '';
    for (i = 0; i < keys.length; i++) {
      h += '<button class="sdot' + (keys[i] === S.ink ? ' on' : '') + '" id="ink' + keys[i] + '" data-act="ink" data-c="' + keys[i] +
        '" style="background:' + S.hex(keys[i]) + '"></button>';
    }
    return h;
  };
  S.inks = function (api, cb) {
    api.on('ink', function (b) {
      if ($('ink' + S.ink)) { $('ink' + S.ink).className = 'sdot'; }
      S.ink = b.getAttribute('data-c');
      b.className = 'sdot on';
      S.speak(T(S.C[S.ink].n));
      if (cb) { cb(); }
    });
  };
  S.top = function (used) {
    var k, best = null;
    for (k in used) { if (used.hasOwnProperty(k) && k !== 'w' && (best === null || used[k] > used[best])) { best = k; } }
    return best;
  };

  /* ---------- finger-drawing canvas ----------
     Nothing drawn is ever saved as an image; only small facts about it (like the most used color). */
  // `.side` puts the colors beside the canvas on a wide, short screen and under it on a tall one.
  S.padHtml = function (keys, extra) {
    return '<div class="side"><canvas id="pad" class="pad" width="640" height="270"></canvas><div class="sidepal">' +
      S.pal(keys) + '<button class="btn sbtn" data-act="wipe">&#10006; ' + E(T(S.L.clear)) + '</button>' + (extra || '') + '</div></div>';
  };
  // o: { size, mirror, guide(ctx), onDraw(x, y, pad), onWipe() }
  S.padOn = function (api, o) {
    var cv = $('pad'), ctx = cv.getContext('2d'), p = { used: {}, n: 0, cv: cv, ctx: ctx }, down = false, lx = 0, ly = 0;
    o = o || {};
    p.reset = function () {
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height);
      if (o.guide) { o.guide(ctx); }
    };
    function pos(ev) {
      var r = cv.getBoundingClientRect();
      var q = (ev.touches && ev.touches[0]) || (ev.changedTouches && ev.changedTouches[0]) || ev;
      return [(q.clientX - r.left) * cv.width / r.width, (q.clientY - r.top) * cv.height / r.height];
    }
    function mark(x, y, first) {
      var c = S.hex(S.ink), sz = o.size || 10;
      var d = first ? 6 : Math.sqrt((x - lx) * (x - lx) + (y - ly) * (y - ly));
      ctx.strokeStyle = c; ctx.fillStyle = c; ctx.lineWidth = sz; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath();
      if (first) { ctx.arc(x, y, sz / 2, 0, 6.3); ctx.fill(); } else { ctx.moveTo(lx, ly); ctx.lineTo(x, y); ctx.stroke(); }
      if (o.mirror) { // the same mark again on the other side of the middle line
        ctx.beginPath();
        if (first) { ctx.arc(cv.width - x, y, sz / 2, 0, 6.3); ctx.fill(); } else { ctx.moveTo(cv.width - lx, ly); ctx.lineTo(cv.width - x, y); ctx.stroke(); }
      }
      p.used[S.ink] = (p.used[S.ink] || 0) + d;
      if (first) { p.n++; }
      lx = x; ly = y;
      if (o.onDraw) { o.onDraw(x, y, p); }
    }
    function start(ev) { var q = pos(ev); down = true; S.ac(); mark(q[0], q[1], true); ev.preventDefault(); }
    function move(ev) { if (!down) { return; } var q = pos(ev); mark(q[0], q[1], false); ev.preventDefault(); }
    function end() { down = false; }
    cv.addEventListener('touchstart', start, false);
    cv.addEventListener('touchmove', move, false);
    cv.addEventListener('touchend', end, false);
    cv.addEventListener('touchcancel', end, false);
    cv.addEventListener('mousedown', start, false);
    cv.addEventListener('mousemove', move, false);
    cv.addEventListener('mouseup', end, false);
    cv.addEventListener('mouseleave', end, false);
    api.on('wipe', function () { p.used = {}; p.n = 0; p.reset(); if (o.onWipe) { o.onWipe(); } });
    S.inks(api);
    p.reset();
    return p;
  };
  // A free drawing scene. o: { who, text, keys, ink, mirror, guide(ctx), save(pad) }
  S.free = function (o) {
    return S.sc(function (el, api) {
      var pad;
      S.ink = o.ink || o.keys[0];
      S.lay(el, { who: o.who, text: val(o.text), body: S.padHtml(o.keys) });
      S.want = 'pad';
      pad = S.padOn(api, { mirror: o.mirror, guide: o.guide, onDraw: function () { if (S.want === 'pad') { S.win(S.L.done); } } });
      api.on('next', function () { if (o.save) { o.save(pad); Island.save(); } api.done(); });
    });
  };
}());
