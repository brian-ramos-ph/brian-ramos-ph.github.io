/* Isla Liwanag - area: science (Garden and Sky). See ../BUILDING.md
   The garden has wilted and the sky is gray. The player is the island's young scientist.
   Every chapter has predict -> try -> see -> why experiments. A guess is never a mistake.
   Each "why" becomes a page in her notebook; each chapter gives the rainbow one color.

   This file holds the area and a small toolkit (Island.sci) that the chapter files in
   areas/science/ use. Nothing here changes the engine; it only adds custom scenes.
   Plain ES5 only (old iPad). */
(function () {
  var I = Island, T = I.t, E = I.esc, S = {};
  I.sci = S;
  function B(en, fil) { return { en: en, fil: fil }; }
  S.B = B;

  var area = {
    id: 'science',
    name: B('Garden and Sky', 'Hardin at Langit'),
    icon: '🌱',
    color: '#3fa66b',
    intro: B('The garden is wilted and the sky is gray. Be the island\'s young scientist!', 'Lanta ang hardin at kulay-abo ang langit. Ikaw ang batang siyentipiko ng isla!'),
    chapters: []
  };
  I.registerArea(area);

  var W = {
    guess: B('What is your guess?', 'Ano ang hula mo?'),
    yours: B('Your guess', 'Ang hula mo'),
    tryit: B('Try it!', 'Subukan!'),
    right: B('Your guess was right!', 'Tama ang hula mo!'),
    wow: B('A surprise! Scientists love surprises.', 'Nakakagulat! Gusto iyan ng mga siyentipiko.'),
    book: B('My Notebook', 'Aking Kuwaderno'),
    yes: B('Yes!', 'Tama!'),
    pages: B('Notebook pages', 'Mga pahina ng kuwaderno'),
    color: B('New rainbow color', 'Bagong kulay ng bahaghari'),
    full: B('The rainbow is complete!', 'Buo na ang bahaghari!'),
    rain: B('All seven colors! Now the sky needs rain and sun together.', 'Pitong kulay na! Ulan at araw na lang nang sabay ang kailangan ng langit.'),
    first: B('Not yet. What comes before that?', 'Hindi pa. Ano ang nauuna riyan?')
  };
  S.W = W;
  var RAIN = ['#e5484d', '#f08a24', '#f2c81d', '#3fa66b', '#2f8fd6', '#4b55b8', '#9a5cc4'];
  var RNAME = [B('RED', 'PULA'), B('ORANGE', 'KAHEL'), B('YELLOW', 'DILAW'), B('GREEN', 'BERDE'),
    B('BLUE', 'ASUL'), B('INDIGO', 'INDIGO'), B('VIOLET', 'LILA')];
  S.RAIN = RAIN; S.RNAME = RNAME;

  /* ---------- voice ----------
     Most old devices have no Filipino voice. respell() writes Filipino the way an English
     voice can say it (halaman -> hah-lah-mahn). It is only used when no Filipino voice exists. */
  var VOW = { a: 'ah', e: 'eh', i: 'ee', o: 'oh', u: 'oo' };
  function isV(c) { return c === 'a' || c === 'e' || c === 'i' || c === 'o' || c === 'u'; }
  function respell(s) {
    return String(s).replace(/\{name\}|[A-Za-zñÑ]+/g, function (w) {
      var l = w.toLowerCase(), out = [], i = 0, n = l.length, syl, k, j;
      if (l.charAt(0) === '{') { return w; }
      if (l === 'ng') { return 'nahng'; }
      if (l === 'mga') { return 'mah-ngah'; }
      while (i < n) {
        syl = '';
        while (i < n && !isV(l.charAt(i))) { syl += l.charAt(i); i++; }
        if (i < n) {
          if (l.charAt(i) === 'a' && (l.charAt(i + 1) === 'w' || l.charAt(i + 1) === 'y') && !isV(l.charAt(i + 2) || 'x')) {
            syl += (l.charAt(i + 1) === 'w') ? 'ow' : 'ai'; i += 2;
          } else { syl += VOW[l.charAt(i)]; i++; }
          k = 0; j = i;
          while (j < n && !isV(l.charAt(j))) { k++; j++; }
          if (j >= n) { syl += l.substring(i); i = n; }
          else if (k >= 2) {
            if (l.substr(i, 2) === 'ng') { if (k > 2) { syl += 'ng'; i += 2; } }
            else { syl += l.charAt(i); i++; }
          }
        }
        out.push(syl);
      }
      return out.join('-');
    });
  }
  S.respell = respell;
  S.speak = function (text) {
    var fil = I.state.lang === 'fil';
    I.say(text, I.state.lang, { say: fil ? respell(text) : '' });
  };

  /* ---------- small HTML helpers ---------- */
  function $(id) { return document.getElementById(id); }
  S.$ = $;
  // A line of text. Tap it to hear it.
  function line(v, cls) {
    var s = T(v);
    return '<button class="line sci-l' + (cls ? ' ' + cls : '') + '" data-act="say" data-s="' + E(s) + '">' + E(s) +
      '&nbsp;<span class="sci-spk">&#128266;</span></button>';
  }
  S.line = line;
  function tf(v) { return '-webkit-transform:' + v + ';transform:' + v + ';'; }
  S.tf = tf;
  /* A sprite on the stage, centered at x%, y%. o: { s: size px, act, i, id, cls, st: css,
     to: css applied by S.go, ist / into: the same two for the inner wrapper (use for transforms),
     k: true marks nothing; tag: small label under it } */
  function sp(ch, x, y, o) {
    o = o || {};
    var tag = o.act ? 'button' : 'span';
    return '<' + tag + ' class="sci-sp' + (o.cls ? ' ' + o.cls : '') + '"' + (o.id ? ' id="' + o.id + '"' : '') +
      (o.act ? ' data-act="' + o.act + '" data-i="' + (o.i || 0) + '"' : '') +
      ' style="left:' + x + '%;top:' + y + '%;font-size:' + (o.s || 56) + 'px;' + (o.st || '') + '"' +
      (o.to ? ' data-to="' + o.to + '"' : '') + '><span class="sci-in"' +
      (o.ist ? ' style="' + o.ist + '"' : '') + (o.into ? ' data-to="' + o.into + '"' : '') + '>' + ch + '</span>' +
      (o.tag ? '<i class="sci-tag">' + E(T(o.tag)) + '</i>' : '') + '</' + tag + '>';
  }
  S.sp = sp;
  // Start the "after" look: every element with data-to gets that style (CSS transitions animate it).
  S.go = function (root) {
    var list = root.querySelectorAll('[data-to]'), i;
    for (i = 0; i < list.length; i++) { list[i].style.cssText += ';' + list[i].getAttribute('data-to'); }
  };
  // Run fn later, but only if the player is still on this scene.
  S.later = function (el, ms, fn) {
    window.setTimeout(function () { if ($('custom') === el && el.firstChild) { fn(); } }, ms);
  };
  function svg(vb, w, h, body) {
    return '<svg class="sci-svg" viewBox="0 0 ' + vb + '" style="width:' + w + 'em;height:' + h + 'em">' + body + '</svg>';
  }
  S.svg = svg;

  /* ---------- little drawings (for things old iPads have no emoji for) ---------- */
  var A = {};
  S.art = A;
  A.rock = svg('40 30', 1, 0.75, '<path d="M3 27 Q0 14 10 8 Q21 0 31 8 Q41 15 37 27 Z" fill="#8d9499"/><path d="M11 12 Q17 8 22 11" stroke="#b5bbc0" stroke-width="2" fill="none"/>');
  A.seed = svg('20 20', 1, 1, '<ellipse cx="10" cy="11" rx="6" ry="8" fill="#6b4a2b"/>');
  A.pot = svg('40 30', 1, 0.75, '<path d="M4 4 H36 L31 29 H9 Z" fill="#c2703d"/><rect x="2" y="1" width="36" height="7" rx="2" fill="#d98a52"/>');
  A.coconut = svg('30 30', 1, 1, '<circle cx="15" cy="15" r="13" fill="#7a5230"/><circle cx="11" cy="10" r="1.8" fill="#3d2814"/><circle cx="18" cy="9" r="1.8" fill="#3d2814"/><circle cx="15" cy="15" r="1.8" fill="#3d2814"/>');
  A.ulap = function (shade, awake, size) {
    var fill = ['#9aa3aa', '#b9c1c7', '#dfe6ea', '#ffffff'][shade] || '#9aa3aa';
    return '<svg class="art" width="' + (size || 170) + '" height="' + Math.round((size || 170) * 0.7) + '" viewBox="0 0 100 70">' +
      '<g fill="' + fill + '" stroke="#7d8a94" stroke-width="1.5"><circle cx="28" cy="42" r="19"/><circle cx="50" cy="29" r="24"/><circle cx="73" cy="43" r="18"/></g>' +
      '<rect x="27" y="36" width="47" height="25" fill="' + fill + '"/><path d="M27 61 H74" stroke="#7d8a94" stroke-width="1.5"/>' +
      (awake ? '<circle cx="41" cy="38" r="3" fill="#333"/><circle cx="59" cy="38" r="3" fill="#333"/><path d="M42 47 Q50 55 58 47" stroke="#333" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
        : '<path d="M37 38 Q41 42 45 38 M55 38 Q59 42 63 38" stroke="#333" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="49" rx="3" ry="2.5" fill="#333"/>') +
      '<circle cx="34" cy="46" r="3.5" fill="#f3a6b0" opacity="0.7"/><circle cx="66" cy="46" r="3.5" fill="#f3a6b0" opacity="0.7"/></svg>';
  };
  A.e = I.art.emoji;
  A.lola = A.e('&#128117;'); A.kiko = A.e('&#128003;'); A.buboy = A.e('&#128102;'); A.book = A.e('&#128211;');
  S.BG = {
    garden: 'linear-gradient(#cfe9f5 0,#cfe9f5 62%,#9bd18b 62%)',
    gray: 'linear-gradient(#d9dde0 0,#d9dde0 62%,#b7c0b4 62%)',
    pond: 'linear-gradient(#dff1f8 0,#dff1f8 38%,#6cc3e8 38%)',
    night: 'linear-gradient(#1d2a4a 0,#1d2a4a 62%,#2c4a3a 62%)',
    table: 'linear-gradient(#fdf3d9 0,#fdf3d9 70%,#c99a63 70%)'
  };

  /* ---------- scenes ---------- */
  // Someone speaks (the engine's story scene, plus a say-spelling for Filipino).
  S.story = function (who, art, en, fil) {
    return { type: 'story', who: who, art: art, text: B(en, fil), say: B('', respell(fil)) };
  };
  // "Imagine what would happen if..." Every answer is welcome. opts: [[en, fil, replyEn, replyFil], ...]
  S.imagine = function (art, en, fil, opts) {
    var list = [], i;
    for (i = 0; i < opts.length; i++) {
      list.push({ label: B(opts[i][0], opts[i][1]), say: respell(opts[i][1]), reply: B(opts[i][2], opts[i][3]) });
    }
    return { type: 'choose', open: true, fixed: true, art: art, prompt: B(en, fil), options: list };
  };
  // A mini-game. fn(el, api) draws it. note: ['id', B(...)] is the notebook page it earns.
  S.scene = function (fn, note) {
    var sc = { type: 'custom', render: function (el, api) {
      api.on('say', function (b) { S.speak(b.getAttribute('data-s')); });
      api.on('next', function () { api.done(); });
      spoken = '';
      fn(el, api);
    } };
    if (note) { sc.note = note; }
    return sc;
  };
  // The usual layout: words on top, a stage to play on, controls, feedback, Next.
  // The instruction is read aloud when it first appears (the tap that opened the scene allows it).
  var spoken = '';
  function shell(el, askText, inner, bg, ctlHtml, h) {
    if (T(askText) !== spoken) { spoken = T(askText); S.speak(spoken); }
    el.innerHTML = '<div class="bubble sci-b" id="sciAsk">' + line(askText) + '</div>' +
      '<div class="sci-stage" id="sciStage" style="background:' + (bg || S.BG.garden) + ';' + (h ? 'height:' + h + 'px' : '') + '">' + inner + '</div>' +
      '<div class="sci-ctl" id="sciCtl">' + (ctlHtml || '') + '</div><div class="sci-fb" id="sciFb"></div>' +
      '<div class="row"><button class="btn big go hidden" id="sciNext" data-act="next">' + E(T(I.L.next)) + ' &#9654;</button></div>';
  }
  function ask(v) { $('sciAsk').innerHTML = line(v); }
  function ctl(h) { $('sciCtl').innerHTML = h; }
  function fb(v, good, quiet) {
    $('sciFb').innerHTML = v ? line(v, good ? 'sci-good' : 'sci-hint') : '';
    if (v && !quiet) { S.speak(T(v)); }
  }
  function noteCard(v) { return '<div class="sci-note"><b>&#128211; ' + E(T(W.book)) + '</b>' + line(v) + '</div>'; }
  function earn(note) {
    if (!note) { return; }
    var d = I.areaData('science');
    if (!d.n) { d.n = {}; }
    if (!d.n[note[0]]) { d.n[note[0]] = 1; I.save(); }
  }
  // Finish a mini-game: show Next, and the notebook page if it earns one.
  function fin(note, keepFb) {
    $('sciNext').className = 'btn big go';
    if (note) {
      earn(note);
      $('sciFb').innerHTML = (keepFb ? $('sciFb').innerHTML : '') + noteCard(note[1]);
    }
  }
  // A gentle "tap me" pulse on the things to tap, so the game is clear without reading.
  S.pulse = function (root, sel, on) {
    var l = root.querySelectorAll(sel), i;
    for (i = 0; i < l.length; i++) { l[i].className = l[i].className.replace(/ sci-pulse/g, '') + (on ? ' sci-pulse' : ''); }
  };
  function wiggle(b, cls) {
    b.className = b.className.replace(/ sci-(no|yay)/g, '');
    window.setTimeout(function () { b.className += ' ' + cls; }, 20);
  }
  S.shell = shell; S.ask = ask; S.ctl = ctl; S.fb = fb; S.fin = fin; S.noteCard = noteCard; S.wiggle = wiggle; S.earn = earn;

  /* lab: one predict -> try -> see -> why experiment.
     c: { ask, opts: [B..], right: index, view: function () { return sprites }, bg, h, tryLabel,
          see: B (what happened), note: ['id', B (the why)], wait: ms } */
  S.lab = function (c) {
    return S.scene(function (el, api) {
      var guess = -1, i, h = '<p class="sci-q">' + E(T(W.guess)) + '</p>';
      for (i = 0; i < c.opts.length; i++) { h += '<button class="btn opt sci-o" data-act="g" data-i="' + i + '">' + E(T(c.opts[i])) + '</button>'; }
      shell(el, c.ask, c.view(), c.bg, h, c.h);
      api.on('g', function (b) {
        guess = +b.getAttribute('data-i');
        S.speak(T(c.opts[guess]));
        ctl('<p class="sci-q">' + E(T(W.yours)) + ': <b>' + E(T(c.opts[guess])) + '</b></p>' +
          '<button class="btn big go" data-act="try">' + E(T(c.tryLabel || W.tryit)) + '</button>');
      });
      api.on('try', function () {
        ctl('');
        S.go(el);
        S.later(el, c.wait || 2000, function () {
          ask(c.see);
          S.speak(T(c.see));
          fb(guess === c.right ? W.right : W.wow, guess === c.right, true);
          fin(c.note, true);
        });
      });
    }, c.note);
  };

  /* find: tap things on the stage.
     c: { ask, bg, h, gray: true (things start gray and wake up), strict: true (wrong taps count),
          items: [{ ch, x, y, s, ok: true, say: B, to: css after a good tap, tag }], end: B, note } */
  S.find = function (c) {
    return S.scene(function (el, api) {
      var i, h = '', left = 0, missed = {};
      for (i = 0; i < c.items.length; i++) {
        if (c.items[i].ok) { left++; }
        h += sp(c.items[i].ch, c.items[i].x, c.items[i].y, { s: c.items[i].s || 54, act: 'hit', i: i, cls: 'sci-tap' + (c.gray ? ' sci-gray' : '') + (c.items[i].cls ? ' ' + c.items[i].cls : ''), tag: c.items[i].tag });
      }
      shell(el, c.ask, (c.extra || '') + h, c.bg, '', c.h);
      S.pulse(el, '.sci-tap', true);
      api.on('hit', function (b) {
        var it = c.items[+b.getAttribute('data-i')];
        S.pulse(el, '.sci-tap', false);
        if (it.ok) {
          if (b.className.indexOf('sci-found') < 0) {
            left--;
            b.className = b.className.replace(' sci-gray', '') + ' sci-found';
            if (it.to) { b.style.cssText += ';' + it.to; }
            if (it.swap) { b.firstChild.innerHTML = it.swap; }
          }
          wiggle(b, 'sci-yay');
          fb(it.say || W.yes, true);
          if (left === 0) {
            if (c.end) { ask(c.end); }
            fin(c.note, true);
          }
        } else {
          if (c.strict && !missed[b.getAttribute('data-i')]) { missed[b.getAttribute('data-i')] = 1; api.mistake(); }
          wiggle(b, 'sci-no');
          fb(it.say || I.L.again, false);
        }
      });
    }, c.note);
  };

  /* sort: things come one at a time; tap the basket each belongs in.
     c: { ask, bg, bins: [{ ch, name: B }], items: [{ ch, name: B, bin: index, hint: B, yes: B }], end: B, note } */
  S.sort = function (c) {
    return S.scene(function (el, api) {
      var items = I.shuffle(c.items), k = 0, got = [], missed = false, i;
      for (i = 0; i < c.bins.length; i++) { got.push(''); }
      function draw() {
        var it = items[k], h = '', j;
        for (j = 0; j < c.bins.length; j++) {
          h += '<button class="btn sci-bin" data-act="bin" data-i="' + j + '"><span class="sci-binic">' + c.bins[j].ch + '</span> ' +
            E(T(c.bins[j].name)) + '<span class="sci-got">' + got[j] + '&nbsp;</span></button>';
        }
        shell(el, k < items.length ? c.ask : (c.end || c.ask),
          it ? sp(it.ch, 50, 40, { s: 84, cls: 'sci-pop' }) + '<div class="sci-cap">' + line(it.name) + '</div>' : sp('&#11088;', 50, 50, { s: 80, cls: 'sci-pop' }),
          c.bg || S.BG.table, h, 170);
        if (!it) { fin(c.note); }
      }
      api.on('bin', function (b) {
        var it = items[k], j = +b.getAttribute('data-i');
        if (!it) { return; }
        if (j === it.bin) {
          got[j] += it.ch; k++; missed = false;
          draw();
          fb(it.yes || W.yes, true);
        } else {
          if (!missed) { missed = true; api.mistake(); }
          wiggle(b, 'sci-no');
          fb(it.hint || I.L.again, false);
        }
      });
      draw();
    }, c.note);
  };

  /* match: tap a mover, then tap where it belongs. It travels there.
     c: { ask, bg, h, movers: [{ ch, x, y, s, to: target index, say: B, no: B }],
          targets: [{ ch, x, y, s, tag: B }], no: B (hint for a wrong place), end: B, note } */
  S.match = function (c) {
    return S.scene(function (el, api) {
      var h = '', i, sel = -1, left = c.movers.length, missed = {}, load = [];
      for (i = 0; i < c.targets.length; i++) {
        load.push(0);
        h += sp(c.targets[i].ch, c.targets[i].x, c.targets[i].y, { s: c.targets[i].s || 64, act: 'tgt', i: i, cls: 'sci-tap sci-tgt', tag: c.targets[i].tag });
      }
      for (i = 0; i < c.movers.length; i++) {
        h += sp(c.movers[i].ch, c.movers[i].x, c.movers[i].y, { s: c.movers[i].s || 48, act: 'mov', i: i, id: 'sciM' + i, cls: 'sci-tap sci-mov', tag: c.movers[i].tag });
      }
      shell(el, c.ask, h, c.bg, '', c.h);
      var taught = false;
      S.pulse(el, '.sci-mov', true);
      function pick(n) {
        var j, b;
        if (!taught) { S.pulse(el, '.sci-mov', false); S.pulse(el, '.sci-tgt', n >= 0); }
        for (j = 0; j < c.movers.length; j++) { b = $('sciM' + j); b.className = b.className.replace(' sci-sel', ''); }
        sel = n;
        if (n >= 0) { $('sciM' + n).className += ' sci-sel'; }
      }
      api.on('mov', function (b) {
        var n = +b.getAttribute('data-i');
        pick(n);
        if (c.movers[n].name) { fb(c.movers[n].name, true); }
      });
      api.on('tgt', function (b) {
        var j = +b.getAttribute('data-i'), m, mb;
        if (sel < 0) { if (c.targets[j].tag) { fb(c.targets[j].tag, true); } return; }
        m = c.movers[sel]; mb = $('sciM' + sel);
        if (m.to === j) {
          mb.style.left = (c.targets[j].x - 7 + load[j] * 9) + '%';
          mb.style.top = (c.targets[j].y + (c.drop || 0)) + '%';
          load[j]++;
          mb.disabled = true;
          mb.className = mb.className.replace(' sci-sel', '') + ' sci-home';
          sel = -1; left--; taught = true;
          S.pulse(el, '.sci-tgt', false);
          fb(m.say || W.yes, true);
          if (left === 0) {
            if (c.end) { ask(c.end); }
            fin(c.note, true);
          }
        } else {
          if (!missed[sel]) { missed[sel] = 1; api.mistake(); }
          wiggle(mb, 'sci-no');
          fb(m.no || c.no || I.L.again, false);
        }
      });
    }, c.note);
  };

  /* order: tap the pictures in the right order.
     c: { ask, bg, items: [{ ch, name: B }] (in the right order), hint: B, end: B, note } */
  S.order = function (c) {
    return S.scene(function (el, api) {
      var mixed = I.shuffle(c.items), k = 0, missed = false, i;
      // never start already in order
      if (mixed[0] === c.items[0] && mixed.length > 1) { mixed.push(mixed.shift()); }
      function strip() {
        var h = '', j, w = 100 / c.items.length;
        for (j = 0; j < c.items.length; j++) {
          h += sp(j < k ? c.items[j].ch : '<b class="sci-num">' + (j + 1) + '</b>', w * (j + 0.5), 50,
            { s: c.s || 50, cls: j < k ? 'sci-pop' : '', tag: j < k ? c.items[j].name : null });
        }
        return h;
      }
      var h2 = '';
      for (i = 0; i < mixed.length; i++) {
        h2 += '<button class="btn sci-card" data-act="card" data-i="' + i + '"><span class="sci-cardic">' + mixed[i].ch + '</span>' + E(T(mixed[i].name)) + '</button>';
      }
      shell(el, c.ask, strip(), c.bg || S.BG.table, h2, 150);
      api.on('card', function (b) {
        var it = mixed[+b.getAttribute('data-i')];
        if (it === c.items[k]) {
          k++; missed = false;
          b.disabled = true; b.className += ' sci-used';
          $('sciStage').innerHTML = strip();
          fb(it.say || it.name, true);
          if (k === c.items.length) {
            if (c.end) { ask(c.end); }
            fin(c.note, true);
          }
        } else {
          if (!missed) { missed = true; api.mistake(); }
          wiggle(b, 'sci-no');
          fb(c.hint || W.first, false);
        }
      });
    }, c.note);
  };

  /* ---------- the notebook and the rainbow ---------- */
  S.rainbow = function (bands, size) {
    var h = '', k, r;
    for (k = 0; k < 7; k++) {
      r = 92 - k * 11;
      h += '<path d="M' + (100 - r) + ' 100 A' + r + ' ' + r + ' 0 0 1 ' + (100 + r) + ' 100" fill="none" stroke-width="10" stroke="' + (k < bands ? RAIN[k] : '#dfe4e8') + '"/>';
    }
    return '<svg class="art" width="' + size + '" height="' + Math.round(size * 0.52) + '" viewBox="0 0 200 104">' + h + '</svg>';
  };
  function notebook(idx, notes) {
    return S.scene(function (el) {
      var i, h = '', total = 0, d = I.areaData('science'), k;
      for (i = 0; i < notes.length; i++) { earn(notes[i]); h += '<div class="sci-page">' + line(notes[i][1]) + '</div>'; }
      for (k in (d.n || {})) { if (d.n.hasOwnProperty(k)) { total++; } }
      el.innerHTML = '<div class="sci-book"><h2 class="sci-bt">&#128211; ' + E(T(W.book)) + '</h2>' + h +
        '<p class="sci-q">' + E(T(W.pages)) + ': <b>' + total + '</b></p></div>' +
        '<div class="sci-bow">' + S.rainbow(Math.min(idx + 1, 7), 170) + '</div>' +
        (idx < 7 ? line(T(W.color) + ': ' + T(RNAME[idx]), 'sci-good') : line(idx === 7 ? W.rain : W.full, 'sci-good')) +
        '<div class="row"><button class="btn big go" data-act="next">' + E(T(I.L.next)) + ' &#9654;</button></div>';
      if (idx < 7) { $('custom').querySelector('.sci-good').style.color = RAIN[idx]; }
    });
  }
  // Add a chapter. Its notebook scene is added at the end automatically.
  S.chapter = function (c) {
    var notes = [], i;
    for (i = 0; i < c.scenes.length; i++) { if (c.scenes[i].note) { notes.push(c.scenes[i].note); } }
    c.scenes.push(notebook(area.chapters.length, notes));
    area.chapters.push({ id: c.id, title: c.title, scenes: c.scenes });
  };
}());
