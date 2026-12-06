/* Isla Liwanag - reading, English track ("The English Shelf"). See ../BUILDING.md
   Story: the wind Whoosh blew the pages of the book "Shan and Chip" all over the island.
   Each chapter wins one page back and the player reads it. A choice at the end of each
   page is saved and changes how the next page starts.
   Order taught: sh/ch, th (thin/this), wh/ck/ng, blends, long vowels, chunks (syllables),
   -tion and -ing/-ed/-er, then a mixed finale. Chapters 9 to 11 are a second, shorter
   book that Whoosh writes with the player: ar/or, er/ir/ur, then oo, ou and ow. Words come back in later chapters on purpose.
   Engine additions live in this file only: the mini-games below (all custom scenes),
   the scene type enIf (picks a scene by a saved choice), and a <link> for
   css/reading-en.css added from here so index.html stays untouched. */
(function () {
  'use strict';
  var I = Island, D = document, E = I.esc;

  (function () {
    var l = D.createElement('link');
    l.rel = 'stylesheet'; l.href = 'css/reading-en.css';
    D.getElementsByTagName('head')[0].appendChild(l);
  }());

  function T(en, fil) { return { en: en, fil: fil }; }
  function em(n) { return I.art.emoji('&#' + n + ';'); }
  function sayEn(w) { I.say(w, 'en'); }
  function mem() { var d = I.areaData('reading'); if (!d.en) { d.en = {}; } return d.en; }
  function byId(id) { return D.getElementById(id); }

  var X = {
    win: T('You did it!', 'Nagawa mo!'),
    yes: T('Yes!', 'Tama!'),
    says: T('That one says', 'Ang basa diyan ay'),
    makes: T('That makes', 'Ang nabuo ay'),
    relisten: T('Listen again.', 'Pakinggan ulit.'),
    reread: T('Not that one. Read it again.', 'Hindi iyan. Basahin ulit.'),
    sortAgain: T('Not there. Listen again.', 'Hindi diyan. Pakinggan ulit.')
  };

  // One short line for each kind of mini-game. A scene may give its own with p.
  var P = {
    tap: T('Listen. Tap the word you hear.', 'Makinig. Pindutin ang salitang narinig mo.'),
    pic: T('Tap the picture. Pick the missing part.', 'Pindutin ang larawan. Piliin ang kulang.'),
    line: T('Listen. Pick the missing part.', 'Makinig. Piliin ang kulang.'),
    doIt: T('Read the note. Tap it!', 'Basahin ang sulat. Pindutin!'),
    order: T('Tap the words in order.', 'Pindutin ang mga salita nang sunod-sunod.'),
    chunks: T('Listen. Tap the chunks in order.', 'Makinig. Pindutin ang mga piraso nang sunod-sunod.'),
    memo: T('Flip two cards. Find a match.', 'Buksan ang dalawang kard. Hanapin ang magkapares.'),
    paint: T('Read it. Tap a pot, then the thing.', 'Basahin. Pindutin ang lata, tapos ang bagay.'),
    chop: T('Tap where the word splits.', 'Pindutin kung saan nahahati ang salita.'),
    drum: T('Drum once for each chunk.', 'Pumalo nang isang beses sa bawat piraso.'),
    wand: T('Listen. Give one word the magic e.', 'Makinig. Bigyan ng magic e ang isang salita.'),
    teach: T('Listen to Whoosh. Is it right?', 'Pakinggan si Whoosh. Tama ba?'),
    book: T('Read the story to Whoosh.', 'Basahin ang kuwento kay Whoosh.')
  };

  /* ---------- art ---------- */
  var WHOOSH = '<svg class="art" width="150" height="150" viewBox="0 0 100 100">' +
    '<path d="M14 84 Q40 92 60 80 M30 95 Q52 99 74 90" stroke="#b5e2f5" stroke-width="5" fill="none" stroke-linecap="round"/>' +
    '<path d="M50 12 Q84 10 88 40 Q90 68 60 72 Q30 76 18 56 Q8 36 26 22 Q36 13 50 12 Z" fill="#c9ecfa" stroke="#7fc8e8" stroke-width="4"/>' +
    '<path d="M60 72 Q78 70 76 84 Q74 92 66 88" fill="none" stroke="#7fc8e8" stroke-width="4" stroke-linecap="round"/>' +
    '<circle cx="40" cy="40" r="5" fill="#24323d"/><circle cx="62" cy="38" r="5" fill="#24323d"/>' +
    '<circle cx="30" cy="50" r="5" fill="#f7b6c8"/><circle cx="72" cy="48" r="5" fill="#f7b6c8"/>' +
    '<path d="M44 52 Q52 60 60 51" stroke="#24323d" stroke-width="3" fill="none" stroke-linecap="round"/></svg>';
  var A = {
    shelf: em(128218), buklat: em(128027), kiko: em(129408), page: em(128220), book: em(128214), ping: em(128038), skip: em(128012), jade: em(128011), spark: em(10024), rocket: em(128048), motion: em(128018), myrtle: em(128034), cow: em(128046), moon: em(127769), star: em(11088), station: em(128649),
    beth: '<svg class="art" width="150" height="150" viewBox="0 0 100 100"><path d="M50 50L14 20Q4 44 22 56ZM50 50L86 20Q96 44 78 56Z" fill="#c9a7e8"/>' +
      '<path d="M50 54L24 62Q20 84 42 78ZM50 54L76 62Q80 84 58 78Z" fill="#e3cdf5"/><ellipse cx="50" cy="54" rx="7" ry="22" fill="#6b4a8a"/>' +
      '<circle cx="47" cy="38" r="2" fill="#fff"/><circle cx="53" cy="38" r="2" fill="#fff"/>' +
      '<path d="M47 33Q40 18 34 16M53 33Q60 18 66 16" stroke="#6b4a8a" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>'
  };

  /* ---------- the mini-game kit ---------- */
  function later(el, fn, ms) {
    window.setTimeout(function () { if (byId('custom') === el) { fn(); } }, ms);
  }
  function head(p) {
    return '<div class="bubble"><button class="re-say line" data-act="tell">' + E(I.t(p)) + ' <span class="re-spk">&#128266;</span></button></div>';
  }
  function hearBtn() {
    return '<div><button class="btn hear re-hear re-hint" data-act="hear">&#128266; ' + E(I.t(I.L.listen)) + '</button></div>';
  }
  function foot(msg) {
    return '<p class="feedback good">' + E(I.t(msg || X.win)) + '</p><div class="row"><button class="btn big go" data-act="next">' + E(I.t(I.L.next)) + ' &#9654;</button></div>';
  }
  function fb(txt, good) {
    var f = byId('re-fb');
    if (f) { f.className = 'feedback' + (good ? ' good' : ''); f.innerHTML = E(txt); }
  }
  function unhint(el) {
    var h = el.querySelectorAll('.re-hint'), i;
    for (i = 0; i < h.length; i++) { h[i].className = h[i].className.replace(' re-hint', ''); }
  }
  function shake(b) {
    b.className += ' re-shake';
    window.setTimeout(function () { b.className = b.className.replace(' re-shake', ''); }, 450);
  }
  // Wraps a mini-game as a custom scene. c.p is the prompt (tap it to hear it).
  function game(c, body) {
    return { type: 'custom', render: function (el, api) {
      var g = { miss: false };
      api.on('tell', function () { I.say(I.t(c.p), I.state.lang); });
      api.on('next', api.done);
      var on = api.on;
      api.on = function (name, fn) {
        on(name, name === 'hear' ? function (b) { g.heard = true; unhint(el); fn(b); } : fn);
      };
      g.bad = function () { if (!g.miss) { g.miss = true; api.mistake(); } }; // one mistake a round at most
      g.put = function (html, done, win) {
        el.innerHTML = head(c.p) + html + (done ? foot(win || c.win) : '<p class="feedback" id="re-fb"></p>');
        if (g.heard) { unhint(el); }
      };
      g.raw = function (html) { el.innerHTML = html; };
      g.later = function (fn, ms) { later(el, function () { g.heard = false; fn(); }, ms); };
      body(g, api);
    } };
  }

  /* tap: hear a word, tap the thing that shows it, and the hero moves along a path.
     { p, skin, goal, rounds:[[target, lookalike, lookalike], ...] } */
  function tap(c) {
    c.p = c.p || P.tap;
    return game(c, function (g, api) {
      var k = 0, n = c.rounds.length, opts, lock;
      function pos(j) { return Math.round(j / n * 80); }
      function draw() {
        var i, h = '<div class="re-track"><span class="re-go' + (c.skin === 'ramps' ? ' re-sk8' : '') + '" id="re-go" style="left:' + pos(k) + '%">' +
          I.heroSvg(I.state.hero, 62) + '</span><span class="re-goal">&#' + c.goal + ';</span></div>';
        if (k >= n) { g.put(h, true); return; }
        opts = I.shuffle(c.rounds[k]); lock = false; g.miss = false;
        h += hearBtn() + '<div class="re-items re-' + c.skin + '">';
        for (i = 0; i < opts.length; i++) { h += '<button class="btn re-it" data-act="pick" data-i="' + i + '">' + E(opts[i]) + '</button>'; }
        g.put(h + '</div>');
      }
      api.on('hear', function () { if (k < n) { sayEn(c.rounds[k][0]); } });
      api.on('pick', function (b) {
        if (lock) { return; }
        var w = opts[+b.getAttribute('data-i')];
        sayEn(w);
        if (w === c.rounds[k][0]) {
          lock = true; b.className += ' good'; fb(I.t(X.yes) + ' ' + w, true);
          k++; byId('re-go').style.left = pos(k) + '%';
          g.later(draw, 1100);
        } else {
          g.bad(); b.className += ' bad'; b.disabled = true;
          fb(I.t(X.says) + ' \u201c' + w + '\u201d. ' + I.t(X.relisten));
        }
      });
      draw();
    });
  }

  /* sort: one word card at a time goes into the right bin.
     { p, bins:[{l:'sh', i:'&#..;'}], items:[['ship',0], ...] } */
  function sort(c) {
    c.p = c.p || c.p;
    return game(c, function (g, api) {
      var q = I.shuffle(c.items), got = [], i;
      for (i = 0; i < c.bins.length; i++) { got.push([]); }
      function draw() {
        var j, h = '';
        if (q.length) { h += '<div><button class="btn re-card re-hint" data-act="hear">' + E(q[0][0]) + ' <span class="re-spk">&#128266;</span></button></div>'; }
        h += '<div class="re-bins">';
        for (j = 0; j < c.bins.length; j++) {
          h += '<button class="btn re-bin" data-act="bin" data-i="' + j + '"><b>' + (c.bins[j].i || '') + ' ' + E(c.bins[j].l) + '</b><span class="re-got">' + E(got[j].join('  ')) + '&nbsp;</span></button>';
        }
        g.put(h + '</div>', !q.length);
        g.miss = false;
      }
      api.on('hear', function () { if (q.length) { sayEn(q[0][0]); } });
      api.on('bin', function (b) {
        if (!q.length) { return; }
        var j = +b.getAttribute('data-i');
        sayEn(q[0][0]);
        if (j === q[0][1]) { got[j].push(q[0][0]); q.shift(); g.heard = false; draw(); }
        else { g.bad(); shake(b); fb(I.t(c.hint || X.sortAgain)); }
      });
      draw();
    });
  }

  /* fill: put the missing chunk back. A picture (tap to hear) or a sentence gives the meaning.
     { p, o:['sh','ch','s'], rounds:[{pic:128674, pre:'', post:'ip', a:'sh'}, {pre:'I wi', post:' I had a fish.', a:'sh'}] } */
  function fill(c) {
    c.p = c.p || (c.rounds[0].pic ? P.pic : P.line);
    return game(c, function (g, api) {
      var k = 0, n = c.rounds.length, r, lock, made = [];
      function word(o) { return r.pre.split(' ').pop() + o + r.post.split(/[ .,!?]/)[0]; }
      function draw() {
        if (k >= n) { g.put('<p class="re-word re-sen">' + E(made.join('  \u00b7  ')) + '</p>', true); return; }
        r = c.rounds[k]; lock = false; g.miss = false;
        var o = I.shuffle(r.o || c.o), i, h = '';
        h += r.pic ? '<div><button class="re-pic re-hint" data-act="hear">&#' + r.pic + ';<span class="re-spk">&#128266;</span></button></div>' : hearBtn();
        h += '<p class="re-word' + (r.pic ? '' : ' re-sen') + '">' + E(r.pre) + '<span class="re-blank" id="re-bl">&nbsp;</span>' + E(r.post) + '</p><div class="tiles">';
        for (i = 0; i < o.length; i++) { h += '<button class="btn tile" data-act="pick" data-o="' + E(o[i]) + '">' + E(o[i]) + '</button>'; }
        g.put(h + '</div>');
      }
      api.on('hear', function () { if (k < n) { sayEn(r.pre + r.a + r.post); } });
      api.on('pick', function (b) {
        if (lock) { return; }
        var o = b.getAttribute('data-o'), w = word(o);
        if (o === r.a) {
          lock = true; byId('re-bl').innerHTML = E(o);
          sayEn(r.pre + r.a + r.post); fb(I.t(X.yes) + ' ' + w, true);
          made.push(w); k++; g.later(draw, r.pic ? 1200 : 2200);
        } else {
          g.bad(); b.disabled = true;
          if (c.bad) { fb(I.t(c.bad)); } else { sayEn(w); fb(I.t(X.makes) + ' \u201c' + w + '\u201d. ' + I.t(X.relisten)); }
        }
      });
      draw();
    });
  }

  /* doIt: read a short line and do it by tapping the right thing.
     { p, things:[{k:'fish', pic:'&#128031;', c:'re-thin'}], steps:[['Tap the fish.','fish'], ...], hero:true } */
  function doIt(c) {
    c.p = c.p || P.doIt;
    return game(c, function (g, api) {
      var k = 0, n = c.steps.length, th = I.shuffle(c.things), lock = false;
      function draw() {
        var i, h = '';
        if (c.hero) { h += '<div class="re-me" id="re-me">' + I.heroSvg(I.state.hero, 110) + '</div>'; }
        if (k < n) { h += '<div><button class="re-note" data-act="hear">' + E(c.steps[k][0]) + ' <span class="re-spk">&#128266;</span></button></div>'; }
        h += '<div class="re-things">';
        for (i = 0; i < th.length; i++) { h += '<button class="btn re-th ' + (th[i].c || '') + '" data-act="pick" data-k="' + th[i].k + '"><span>' + th[i].pic + '</span></button>'; }
        g.put(h + '</div>', k >= n);
        g.miss = false; lock = false;
      }
      api.on('hear', function () { if (k < n) { sayEn(c.steps[k][0]); } });
      api.on('pick', function (b) {
        if (k >= n || lock) { return; }
        var key = b.getAttribute('data-k');
        if (key === c.steps[k][1]) {
          lock = true; b.className += ' re-pop'; fb(I.t(X.yes), true); sayEn(c.steps[k][0]);
          if (c.hero) { byId('re-me').className = 're-me re-do-' + key; }
          k++; g.later(draw, c.hero ? 1700 : 1100);
        } else { g.bad(); shake(b); fb(I.t(X.reread)); }
      });
      draw();
    });
  }

  /* order: tap the words in order to mend a line. { p, s:'Shan has a ship.', x:['chip'] }
     Or the chunks of one long word: { p, s:'badminton', w:['bad','min','ton'], x:['bat'] } */
  function order(c) {
    c.p = c.p || (c.w ? P.chunks : P.order);
    return game(c, function (g, api) {
      var words = c.w || c.s.split(' '), k = 0, tiles = [], i, mix = I.shuffle(words.concat(c.x || []));
      for (i = 0; i < mix.length; i++) { tiles.push({ w: mix[i], used: false }); }
      function draw() {
        var j, line = [], h = hearBtn();
        for (j = 0; j < words.length; j++) { line.push(j < k ? E(words[j]) : '<span class="re-blank">&nbsp;</span>'); }
        h += '<p class="re-word re-sen">' + line.join(c.w ? '' : ' ') + '</p><div class="tiles">';
        for (j = 0; j < tiles.length; j++) {
          if (!tiles[j].used && k < words.length) { h += '<button class="btn tile" data-act="pick" data-i="' + j + '">' + E(tiles[j].w) + '</button>'; }
        }
        g.put(h + '</div>', k >= words.length);
      }
      api.on('hear', function () { sayEn(c.s); });
      api.on('pick', function (b) {
        var tl = tiles[+b.getAttribute('data-i')];
        if (tl.w === words[k]) {
          tl.used = true; k++; g.miss = false;
          sayEn(k >= words.length ? c.s : tl.w); draw();
        } else { g.bad(); sayEn(tl.w); shake(b); fb(I.t(X.says) + ' \u201c' + tl.w.replace(/[.!?,]/g, '') + '\u201d. ' + I.t(X.relisten)); }
      });
      draw();
    });
  }

  /* memo: flip two cards and match a word with its picture. { p, pairs:[['lock',128274], ...] } */
  function memo(c) {
    c.p = c.p || P.memo;
    return game(c, function (g, api) {
      var cards = [], i, open = [], found = 0, lock = false;
      for (i = 0; i < c.pairs.length; i++) {
        cards.push({ p: i, h: E(c.pairs[i][0]) });
        cards.push({ p: i, h: '&#' + c.pairs[i][1] + ';', pic: true });
      }
      cards = I.shuffle(cards);
      function draw() {
        var j, cd, h = '<div class="re-mem">';
        for (j = 0; j < cards.length; j++) {
          cd = cards[j];
          h += '<button class="re-cd' + (cd.done ? ' done' : (cd.up ? ' up' : '')) + (cd.pic ? ' pic' : '') + '" data-act="flip" data-i="' + j + '">' + ((cd.up || cd.done) ? cd.h : '?') + '</button>';
        }
        g.put(h + '</div>', found === c.pairs.length);
      }
      api.on('flip', function (b) {
        var cd = cards[+b.getAttribute('data-i')], a;
        if (lock || cd.up || cd.done) { return; }
        cd.up = true; open.push(cd); draw();
        if (open.length < 2) { return; }
        a = open[0]; open = [];
        if (a.p === cd.p) {
          a.done = cd.done = true; found++; sayEn(c.pairs[cd.p][0]); draw();
          fb(I.t(X.yes) + ' ' + c.pairs[cd.p][0], true);
        } else {
          lock = true;
          g.later(function () { a.up = cd.up = false; lock = false; draw(); }, 1300);
        }
      });
      draw();
    });
  }

  /* paint: read the line, pick the paint pot with that color word, then tap the thing to paint.
     The pots hide their color until it is used. { p, pots:['black','pink'], objs:['flag','dress'], steps:[['Paint the flag black.','flag','black']] } */
  var INK = { black: '#2b2b2b', pink: '#f06aa6', red: '#e2413a', green: '#3fa66b', gray: '#8b949c', blue: '#2f9bd6', white: '#ffffff', purple: '#8e5bd0', silver: '#9aa3ab' };
  var SHP = {
    flag: '<path d="M22 8v86" stroke="#555" stroke-width="6" stroke-linecap="round"/><path d="M25 12h60l-14 19 14 19H25z" fill="@" stroke="#555" stroke-width="2"/>',
    dress: '<path d="M38 8h24l7 22-11 8 22 54H20l22-54-11-8z" fill="@" stroke="#555" stroke-width="2"/>',
    drum: '<path d="M14 30v40a36 12 0 0 0 72 0V30z" fill="@" stroke="#555" stroke-width="3"/><ellipse cx="50" cy="30" rx="36" ry="12" fill="#f4f4f4" stroke="#555" stroke-width="3"/>',
    tent: '<path d="M50 10L94 88H6z" fill="@" stroke="#555" stroke-width="2"/><path d="M50 44L64 88H36z" fill="#fff" opacity="0.75"/>',
    skate: '<path d="M8 40h84q-2 14-16 14H24Q10 54 8 40z" fill="@" stroke="#555" stroke-width="2"/><circle cx="28" cy="66" r="11" fill="#555"/><circle cx="72" cy="66" r="11" fill="#555"/>',
    kite: '<path d="M50 6L82 40 50 78 18 40z" fill="@" stroke="#555" stroke-width="2"/><path d="M50 78q-8 8 2 16" fill="none" stroke="#555" stroke-width="3"/>',
    shirt: '<path d="M30 10L8 28l12 16 10-8v48h40V36l10 8 12-16L70 10q-20 14-40 0z" fill="@" stroke="#555" stroke-width="2"/>',
    skirt: '<path d="M32 16h36l22 70H10z" fill="@" stroke="#555" stroke-width="2"/><path d="M30 8h40v10H30z" fill="#555"/>',
    boat: '<path d="M10 62h80l-12 24H22z" fill="@" stroke="#555" stroke-width="2"/><path d="M50 10v50M50 12l28 44H50z" fill="#fff" stroke="#555" stroke-width="2"/>'
  };
  function paint(c) {
    c.p = c.p || P.paint;
    return game(c, function (g, api) {
      var k = 0, n = c.steps.length, sel = '', done = {}, shown = {};
      function draw() {
        var i, h = '';
        if (k < n) { h += '<div><button class="re-note" data-act="hear">' + E(c.steps[k][0]) + ' <span class="re-spk">&#128266;</span></button></div>'; }
        h += '<div class="re-things">';
        for (i = 0; i < c.objs.length; i++) {
          h += '<button class="re-obj" data-act="obj" data-k="' + c.objs[i] + '"><svg width="116" height="116" viewBox="0 0 100 100">' + SHP[c.objs[i]].replace('@', done[c.objs[i]] || '#dfe4e8') + '</svg></button>';
        }
        h += '</div><div class="re-pots">';
        for (i = 0; i < c.pots.length; i++) {
          h += '<button class="btn re-pot' + (sel === c.pots[i] ? ' on' : '') + '" data-act="pot" data-c="' + c.pots[i] + '"' + (shown[c.pots[i]] ? ' style="border-top-color:' + INK[c.pots[i]] + '"' : '') + '>' + c.pots[i] + '</button>';
        }
        g.put(h + '</div>', k >= n);
      }
      api.on('hear', function () { if (k < n) { sayEn(c.steps[k][0]); } });
      api.on('pot', function (b) { if (k < n) { sel = b.getAttribute('data-c'); sayEn(sel); draw(); } });
      api.on('obj', function (b) {
        if (k >= n) { return; }
        var o = b.getAttribute('data-k');
        if (!sel) { fb(I.t(T('Tap a paint pot first.', 'Pumili muna ng pintura.'))); return; }
        if (o === c.steps[k][1] && sel === c.steps[k][2]) {
          done[o] = INK[sel]; shown[sel] = true; sayEn(c.steps[k][0]); sel = ''; k++; g.miss = false; draw();
          if (k < n) { fb(I.t(X.yes), true); }
        } else { g.bad(); shake(b); fb(I.t(T('Not quite. Read the line again.', 'Hindi pa. Basahin ulit ang linya.'))); }
      });
      draw();
    });
  }

  /* chop: tap between the letters to chop a long word into chunks. { p, words:['bas-ket', 'bad-min-ton'] } */
  function chop(c) {
    c.p = c.p || P.chop;
    return game(c, function (g, api) {
      var k = 0, n = c.words.length, w, cuts, got, lock;
      function draw() {
        if (k >= n) { g.put('<p class="re-word re-sen">' + E(c.words.join(',  ').replace(/-/g, '\u00b7')) + '</p>', true); return; }
        var parts = c.words[k].split('-'), i, at = 0, h;
        w = parts.join(''); cuts = {}; got = 0; lock = false; g.miss = false;
        for (i = 0; i < parts.length - 1; i++) { at += parts[i].length; cuts[at] = 1; }
        h = hearBtn() + '<div class="re-chop">';
        for (i = 0; i < w.length; i++) {
          if (i) { h += '<button class="re-gap" data-act="gap" data-i="' + i + '">&nbsp;</button>'; }
          h += '<span class="re-l">' + w.charAt(i) + '</span>';
        }
        g.put(h + '</div>');
      }
      api.on('hear', function () { if (k < n) { sayEn(w); } });
      api.on('gap', function (b) {
        var i = +b.getAttribute('data-i');
        if (lock || cuts[i] === 2) { return; }
        if (cuts[i]) {
          cuts[i] = 2; got++; b.className += ' cut';
          if (got === c.words[k].split('-').length - 1) {
            lock = true; sayEn(w); fb(c.words[k].replace(/-/g, ' \u00b7 '), true);
            k++; g.later(draw, 1900);
          }
        } else { g.bad(); shake(b); fb(I.t(T('Not there. Each chunk needs a vowel.', 'Hindi diyan. Kailangan ng patinig ang bawat piraso.'))); }
      });
      draw();
    });
  }

  /* drum: tap the drum once for each beat (chunk) in the word. { p, words:['bad-min-ton'] } */
  function drum(c) {
    c.p = c.p || P.drum;
    return game(c, function (g, api) {
      var k = 0, n = c.words.length, cnt = 0, lock = false, hint = false;
      function dots() { var s = '', i; for (i = 0; i < cnt; i++) { s += '<span class="re-beat"></span>'; } return s || '&nbsp;'; }
      function draw() {
        if (k >= n) { g.put('<p class="re-word re-sen">' + E(c.words.join(',  ').replace(/-/g, '\u00b7')) + '</p>', true); return; }
        var w = c.words[k];
        g.put('<div><button class="btn re-card re-hint" data-act="hear">' + E(hint ? w.replace(/-/g, ' \u00b7 ') : w.replace(/-/g, '')) + ' <span class="re-spk">&#128266;</span></button></div>' +
          '<div><button class="re-drum" data-act="beat">BOOM</button></div><div class="re-beats" id="re-bt">' + dots() + '</div>' +
          '<div><button class="btn re-ok" data-act="clr">&#8634;</button><button class="btn go re-ok" data-act="ok">&#10004; ' + E(I.t(T('Done', 'Tapos na'))) + '</button></div>');
      }
      api.on('hear', function () { if (k < n) { sayEn(c.words[k].replace(/-/g, '')); } });
      api.on('beat', function (b) { if (!lock && cnt < 6) { cnt++; byId('re-bt').innerHTML = dots(); shake(b); } });
      api.on('clr', function () { if (!lock) { cnt = 0; byId('re-bt').innerHTML = dots(); } });
      api.on('ok', function () {
        if (lock || k >= n || !cnt) { return; }
        var w = c.words[k];
        if (cnt === w.split('-').length) {
          lock = true; sayEn(w.replace(/-/g, '')); fb(I.t(X.yes) + ' ' + w.replace(/-/g, ' \u00b7 '), true);
          g.later(function () { k++; cnt = 0; lock = false; hint = false; g.miss = false; draw(); }, 1700);
        } else {
          g.bad(); cnt = 0; hint = true; draw();
          fb(I.t(T('Not yet. Say it slowly and count.', 'Hindi pa. Sabihin nang dahan-dahan at bilangin.')));
        }
      });
      draw();
    });
  }

  /* teach: the player is the teacher. Whoosh reads the word on the card; was it right?
     { p, rounds:[['ship','chip'], ['thin','thin']] }  [the word shown, what Whoosh says] */
  function teach(c) {
    c.p = c.p || P.teach;
    return game(c, function (g, api) {
      var k = 0, n = c.rounds.length, lock = false;
      function draw() {
        if (k >= n) { g.put('<div class="stage small">' + WHOOSH + '</div>', true); return; }
        lock = false; g.miss = false;
        g.put('<div class="re-card re-show">' + E(c.rounds[k][0]) + '</div>' +
          '<div><button class="btn hear re-hear re-hint" data-act="hear">&#128266; ' + E(I.t(T('Hear Whoosh read it', 'Pakinggan ang basa ni Whoosh'))) + '</button></div>' +
          '<div><button class="btn re-ok" data-act="judge" data-v="1">&#128077; ' + E(I.t(T('Yes, that is it!', 'Oo, tama!'))) + '</button>' +
          '<button class="btn re-ok" data-act="judge" data-v="0">&#9995; ' + E(I.t(T('Not yet. Try again!', 'Hindi pa. Ulitin mo!'))) + '</button></div>');
      }
      api.on('hear', function () { if (k < n) { sayEn(c.rounds[k][1]); } });
      api.on('judge', function (b) {
        if (lock || k >= n) { return; }
        var r = c.rounds[k], same = r[0] === r[1];
        if ((b.getAttribute('data-v') === '1') === same) {
          lock = true; sayEn(r[0]);
          fb(same ? I.t(T('Yes! Whoosh read', 'Tama! Nabasa ni Whoosh ang')) + ' ' + r[0] : I.t(T('Good catch! It says', 'Ang galing! Ang basa nito ay')) + ' \u201c' + r[0] + '\u201d.', true);
          k++; g.later(draw, 1900);
        } else { g.bad(); shake(b); fb(I.t(T('Look at the word. Listen again.', 'Tingnan ang salita. Pakinggan ulit.'))); }
      });
      draw();
    });
  }

  /* wand: tap a short word to give it the magic e and hear how it changes.
     { p, rounds:[['kite', 'kit', 'cap', 'hop'], ...] }  [the word needed, then short words; one of them + e makes it] */
  function wand(c) {
    c.p = c.p || P.wand;
    return game(c, function (g, api) {
      var k = 0, n = c.rounds.length, lock, made = [];
      function draw() {
        if (k >= n) { g.put('<p class="re-word re-sen">' + E(made.join('  \u00b7  ')) + '</p>', true); return; }
        var o = I.shuffle(c.rounds[k].slice(1)), i, h = hearBtn() + '<div class="re-items">';
        lock = false; g.miss = false;
        for (i = 0; i < o.length; i++) { h += '<button class="btn re-it re-wand" data-act="pick" data-w="' + o[i] + '">' + o[i] + '<span class="re-e">e</span></button>'; }
        g.put(h + '</div>');
      }
      api.on('hear', function () { if (k < n) { sayEn(c.rounds[k][0]); } });
      api.on('pick', function (b) {
        if (lock) { return; }
        var w = b.getAttribute('data-w') + 'e';
        sayEn(w); b.className += ' lit';
        if (w === c.rounds[k][0]) {
          lock = true; b.className += ' good'; fb(I.t(X.yes) + ' ' + w, true);
          made.push(w); k++; g.later(draw, 1400);
        } else { g.bad(); b.className += ' bad'; b.disabled = true; fb(I.t(X.makes) + ' \u201c' + w + '\u201d. ' + I.t(X.relisten)); }
      });
      draw();
    });
  }

  /* ---------- the book "Shan and Chip" ----------
     PAGES[n]() gives the lines of page n. Some lines depend on choices saved in mem(). */
  var PAGES = [null,
    function () {
      return ['Shan has a ship.', 'Her ship is a shop.', 'Chip is her chick.', 'Chip has no lunch. Chip is sad.'];
    },
    function () {
      return [mem().c1 === 'chips' ? 'Chip had his chips.' : 'Chip had his fish.', 'Then Shan got a map to the Big Bash.',
        'Shan and Chip went on a thin path.', 'Thud! A thick log fell on the path.'];
    },
    function () {
      return [(mem().c2 === 'chop' ? 'Chop, chop!' : 'Hop, hop!') + ' Shan and Chip got past the log.', 'A king duck sat on a rock at the dock.',
        '"Which path is it to the Big Bash?" said Shan.', '"Sing me a song. Then I will tell," said the king duck.'];
    },
    function () {
      return [mem().c3 === 'bell' ? 'Shan rang a bell and sang.' : 'Shan sang a long song.', '"Step past the pond," said the king duck.',
        'At the pond, a frog band was sad. The best drum had a split!', '"We must drum at the Big Bash," said Fran the frog.'];
    },
    function () {
      return [mem().c4 === 'fix' ? 'Snap! The drum was fixed.' : 'Clap, stomp! Shan was the drum.', 'The frog band came with Shan and Chip.',
        '"The Big Bash is at five. We are late!" said Fran.', 'The road to the lake was steep. Shan had skates and a bike.'];
    },
    function () {
      return [mem().c5 === 'bike' ? 'Shan went fast on the bike.' : 'Shan went fast on her skates.', 'At sunset, they got to the Big Bash.',
        'A rabbit had a ticket for Shan. "Pick a contest!"', '"Badminton or volleyball?"'];
    },
    function () {
      return [mem().c6 === 'volleyball' ? 'Shan played volleyball. She jumped and spiked!' : 'Shan played badminton. She jumped and smashed!',
        '"Attention! Shan is the winner!" yelled the rabbit.', 'Then the celebration began. Fran was drumming. Chip was singing.',
        'But a little crab sat alone. He had no invitation.'];
    },
    function () {
      var end = { ship: 'Then Shan and Chip sailed home on the ship.', shop: 'Then Shan invited them all to her shop.', band: 'Then they made a band and played each week.' };
      var l = [mem().c7 === 'ask' ? 'Shan asked the crab to dance.' : 'Shan made the crab an invitation.', 'The little crab jumped up. He was the best dancer!',
        'They all sang and danced until bedtime.', 'It was a fantastic celebration.'];
      if (end[mem().c8]) { l.push(end[mem().c8]); }
      return l;
    },
    /* pages 9 to 11 are a second book, "Whoosh's Book". The hero's name is in it. */
    function () {
      return ['Whoosh and {name} went to the park. It was dark.', 'A big star fell by the skate ramp. Thud!',
        '"I am lost," said the star. "My home is far up north."', 'The star was too hot to hold in your arms.'];
    },
    function () {
      return [mem().c9 === 'horse' ? 'They put the star on a horse.' : 'They put the star in a cart.', 'Up north it was cold. The star began to shiver.',
        'A turtle had a shirt shop. "Her fire must not go out!" she said.', '"Pick a red shirt or a fur hat."'];
    },
    function () {
      return [mem().c10 === 'hat' ? 'The star put on the fur hat.' : 'The star put on the red shirt.', 'Soon they got to a town on a hill. The moon was out.',
        '"Look! My home is up by that cloud," said the star.', 'But how can a star get up to a cloud?'];
    }
  ];

  function pn(n) { return '<span class="re-pn">' + (n > 8 ? 'Whoosh\'s Book &middot; ' + (n - 8) : 'Shan and Chip &middot; ' + n) + '</span>'; }
  function pageLines(n) { var l = PAGES[n](), i, o = []; for (i = 0; i < l.length; i++) { o.push(I.t(l[i])); } return o; }

  /* page: read a page of the book (tap a line to hear it), then make a choice about it.
     { n, q, key, opts:[{l, set, r, no:true}] }  no:true marks a choice that does not fit the page. */
  function page(c) {
    c.p = c.q;
    return game(c, function (g, api) {
      var lines = pageLines(c.n), opts = I.shuffle(c.opts || []), solved = false, i;
      var h = '<div class="re-page">' + pn(c.n);
      for (i = 0; i < lines.length; i++) { h += '<button class="re-pl" data-act="ln" data-i="' + i + '">' + E(lines[i]) + '</button>'; }
      h += '</div>';
      if (c.q) {
        h += '<div class="re-tight">' + head(c.q) + '</div><div class="options">';
        for (i = 0; i < opts.length; i++) { h += '<button class="btn opt re-o" data-act="pick" data-i="' + i + '">' + E(opts[i].l) + '</button>'; }
        h += '</div><p class="feedback" id="re-fb"></p>';
      }
      g.raw(h + '<div class="row"><button class="btn big go' + (c.q ? ' hidden' : '') + '" id="re-nx" data-act="next">' + E(I.t(I.L.next)) + ' &#9654;</button></div>');
      api.on('ln', function (b) { sayEn(lines[+b.getAttribute('data-i')]); });
      api.on('pick', function (b) {
        if (solved) { return; }
        var o = opts[+b.getAttribute('data-i')];
        sayEn(o.l);
        if (o.no) { g.bad(); b.className += ' bad'; b.disabled = true; fb(I.t(o.r)); return; }
        solved = true; b.className += ' good';
        if (o.set) { mem()[c.key] = o.set; I.save(); }
        fb(I.t(o.r), true);
        byId('re-nx').className = 'btn big go';
      });
    });
  }

  /* book: read several pages in a row, turning the page with an arrow. { p, ns:[1,2,3] } */
  function book(c) {
    c.p = c.p || P.book;
    return game(c, function (g, api) {
      var pi = 0, lines;
      function draw() {
        var i, last = pi === c.ns.length - 1, h = '<div class="re-tight">' + head(c.p) + '</div><div class="re-page">' + pn(c.ns[pi]);
        lines = pageLines(c.ns[pi]);
        for (i = 0; i < lines.length; i++) { h += '<button class="re-pl" data-act="ln" data-i="' + i + '">' + E(lines[i]) + '</button>'; }
        h += '</div><div class="row">' + (pi ? '<button class="btn re-ok" data-act="turn" data-d="-1">&#9664;</button>' : '') +
          (last ? '<button class="btn big go" data-act="next">' + E(I.t(I.L.next)) + ' &#9654;</button>'
            : '<button class="btn big re-ok" data-act="turn" data-d="1">' + E(I.t(T('Turn the page', 'Ilipat ang pahina'))) + ' &#9654;</button>') + '</div>';
        g.raw(h);
      }
      api.on('ln', function (b) { sayEn(lines[+b.getAttribute('data-i')]); });
      api.on('turn', function (b) { pi += +b.getAttribute('data-d'); draw(); });
      draw();
    });
  }

  // Picks one of several scenes by a saved choice: { type:'enIf', key:'c1', d:'fish', by:{ fish:scene, chips:scene } }
  I.sceneTypes.enIf = function (sc, run, next) {
    var s = sc.by[mem()[sc.key]] || sc.by[sc.d];
    (I.sceneTypes[s.type] || I.sceneTypes.story)(s, run, next);
  };

  function IF(key, d, by) { return { type: 'enIf', key: key, d: d, by: by }; }
  function S(who, art, en, fil) { return { type: 'story', who: who, art: art, text: T(en, fil) }; }
  // An "imagine how they feel" moment: every answer is welcome.
  function feel(art, en, fil, opts) {
    var i, list = [];
    for (i = 0; i < opts.length; i++) { list.push({ label: T(opts[i][0], opts[i][1]), reply: T(opts[i][2], opts[i][3]) }); }
    return { type: 'choose', open: true, fixed: true, art: art, prompt: T(en, fil), options: list };
  }

  /* Text rules for every scene below: one or two short sentences a screen, everyday words,
     and short, natural Filipino. Each mini-game uses the one-line prompt in P unless the
     story needs its own. */
  var SH = [128674, 128031, 128026, 128037, 127839, 127978];

  /* ---------- chapter 1: sh and ch ---------- */
  var ch1 = {
    id: 'en-shore',
    title: T('The Shell Shore', 'Ang Dalampasigan ng mga Kabibe'),
    scenes: [
      S('Tala', A.shelf, 'This is the English Shelf. Meet Buklat the bookworm!', 'Ito ang Estante ng Ingles. Ito si Buklat, ang uod ng aklat!'),
      S('Buklat', A.buklat, 'Oh no! All the pages of my best book are gone!', 'Naku! Nawala ang lahat ng pahina ng paborito kong aklat!'),
      S('Whoosh', WHOOSH, 'I am Whoosh the wind. I took the pages!', 'Ako si Whoosh, ang hangin. Kinuha ko ang mga pahina!'),
      tap({ skin: 'stones', goal: 129408, win: T('You crossed the water!', 'Nakatawid ka!'),
        rounds: [['ship', 'chip', 'sip'], ['chop', 'shop', 'hop'], ['shin', 'chin', 'tin'], ['much', 'mush', 'mud'], ['chat', 'sat', 'hat']] }),
      S('Kiko', A.kiko, 'I am Kiko. Help me sort my shells, and Page 1 is yours!', 'Ako si Kiko. Tulungan mo ako sa mga kabibe ko, at sa iyo na ang Pahina 1!'),
      sort({ p: T('Is it sh or ch? Tap the chest.', 'sh ba o ch? Pindutin ang baul.'),
        win: T('All the shells are home!', 'Ayos na ang lahat ng kabibe!'),
        bins: [{ l: 'sh' }, { l: 'ch' }],
        items: [['ship', 0], ['chin', 1], ['shop', 0], ['chip', 1], ['fish', 0], ['much', 1], ['shed', 0], ['rich', 1]] }),
      S('Kiko', A.kiko, 'Oh no! A wave washed some sounds off the page.', 'Naku! Nabura ng alon ang ilang tunog sa pahina.'),
      fill({ win: T('The sounds are back!', 'Bumalik na ang mga tunog!'), o: ['sh', 'ch', 's'],
        rounds: [{ pic: SH[0], pre: '', post: 'ip', a: 'sh' }, { pic: SH[3], pre: '', post: 'ick', a: 'ch' }, { pic: SH[1], pre: 'fi', post: '', a: 'sh' },
          { pic: SH[4], pre: '', post: 'ips', a: 'ch' }, { pic: SH[2], pre: '', post: 'ell', a: 'sh' }] }),
      doIt({ win: T('Kiko claps his claws!', 'Pumapalakpak si Kiko!'),
        things: [{ k: 'ship', pic: '&#128674;' }, { k: 'fish', pic: '&#128031;' }, { k: 'shell', pic: '&#128026;' }, { k: 'chick', pic: '&#128037;' }, { k: 'chips', pic: '&#127839;' }, { k: 'shop', pic: '&#127978;' }],
        steps: [['Tap the fish.', 'fish'], ['Tap the shop.', 'shop'], ['Tap the chips.', 'chips'], ['Tap the ship.', 'ship'], ['Tap the shell.', 'shell']] }),
      order({ win: T('Page 1 is fixed!', 'Buo na ang Pahina 1!'), s: 'Shan has a ship.', x: ['chip', 'shop'] }),
      page({ n: 1, key: 'c1',
        q: T('You are Shan. What would you do?', 'Ikaw si Shan. Ano ang gagawin mo?'),
        opts: [
          { l: 'Fish for Chip.', set: 'fish', r: T('So kind! Shan gets her rod.', 'Ang bait! Kinuha ni Shan ang pamingwit.') },
          { l: 'Get chips in the shop.', set: 'chips', r: T('Yum! Shan runs to get chips.', 'Sarap! Tumakbo si Shan para kumuha ng chips.') },
          { l: 'Shut the shop.', no: true, r: T('But Chip has no lunch! Read it again.', 'Pero walang pagkain si Chip! Basahin ulit.') }] }),
      feel(A.buklat, 'Page 1 is back! How does Buklat feel?', 'Nakabalik na ang Pahina 1! Ano ang nararamdaman ni Buklat?', [
        ['Relieved', 'Panatag na', 'His book is not empty now.', 'May laman na ulit ang aklat niya.'],
        ['Hopeful', 'Umaasa', 'Maybe all the pages can come home.', 'Baka makauwi ang lahat ng pahina.'],
        ['Grateful', 'Nagpapasalamat', 'He is so glad you came.', 'Tuwang-tuwa siya na dumating ka.']]),
      S('Whoosh', WHOOSH, 'Hee hee! Page 2 is up on the thin path!', 'Hi hi! Nasa makitid na daan ang Pahina 2!')
    ]
  };

  /* ---------- chapter 2: th, quiet (thin) and buzzing (this) ---------- */
  var ch2 = {
    id: 'en-path',
    title: T('The Thin Path', 'Ang Makitid na Daan'),
    scenes: [
      IF('c1', 'fish', {
        fish: S('Buklat', A.buklat, 'Page 1 is in! Shan got a fish for Chip.', 'Nasa aklat na ang Pahina 1! Ikinuha ni Shan ng isda si Chip.'),
        chips: S('Buklat', A.buklat, 'Page 1 is in! Shan got chips for Chip.', 'Nasa aklat na ang Pahina 1! Ikinuha ni Shan ng chips si Chip.') }),
      S('Tala', null, 'For th, peek your tongue out a little. Thin!', 'Para sa th, ilabas nang kaunti ang dila. Thin!'),
      tap({ skin: 'planks', goal: 9968, win: T('You are up the hill!', 'Nasa itaas ka na!'),
        rounds: [['thin', 'tin', 'chin'], ['thick', 'tick', 'chick'], ['then', 'ten', 'den'], ['path', 'pat', 'pass'], ['with', 'wish', 'wit'], ['bath', 'bat', 'bash']] }),
      S('Beth', A.beth, 'I am Beth the moth. Help me sort my thread, and Page 2 is yours!', 'Ako si Beth, ang gamugamo. Tulungan mo ako sa sinulid ko, at sa iyo na ang Pahina 2!'),
      sort({ p: T('Hand on your neck. Does the word buzz?', 'Kamay sa leeg. Umuugong ba ang salita?'),
        win: T('The thread is sorted!', 'Ayos na ang sinulid!'),
        hint: T('Feel your neck. Does it buzz?', 'Damhin ang leeg. Umuugong ba?'),
        bins: [{ l: 'thin', i: '&#127811;' }, { l: 'this', i: '&#128029;' }],
        items: [['thick', 0], ['that', 1], ['bath', 0], ['then', 1], ['path', 0], ['them', 1], ['moth', 0], ['the', 1]] }),
      fill({ win: T('The cloth is whole again!', 'Buo na ulit ang tela!'), o: ['th', 'sh', 'ch'],
        rounds: [{ pre: 'Beth had a ba', post: '.', a: 'th' }, { pre: 'I wi', post: ' I had a fish.', a: 'sh' }, { pre: 'Shan is wi', post: ' Chip.', a: 'th' },
          { pre: 'A ', post: 'ick sat on that log.', a: 'ch' }, { pre: 'The pa', post: ' is thin.', a: 'th' }] }),
      doIt({ win: T('Beth flaps her wings!', 'Pumapagaspas si Beth!'),
        things: [{ k: 'a', pic: '&#128031;', c: 're-thin' }, { k: 'b', pic: '&#128031;', c: 're-thick' }, { k: 'c', pic: '&#128674;', c: 're-thin' }, { k: 'd', pic: '&#128674;', c: 're-thick' }],
        steps: [['Tap the thin fish.', 'a'], ['Tap the thick ship.', 'd'], ['Tap the thick fish.', 'b'], ['Tap the thin ship.', 'c']] }),
      order({ win: T('Page 2 is fixed!', 'Buo na ang Pahina 2!'), s: 'This path is thin.', x: ['tin', 'That'] }),
      page({ n: 2, key: 'c2',
        q: T('You are on that path. What would you do?', 'Nasa daan ka. Ano ang gagawin mo?'),
        opts: [
          { l: 'Hop on the log, then hop off.', set: 'hop', r: T('Brave! Hop, hop, and they are past it.', 'Ang tapang! Talon, talon, at nakalampas sila.') },
          { l: 'Chop that thick log.', set: 'chop', r: T('Strong! Chop, chop, and the path is open.', 'Ang lakas! Sibak, sibak, at bukas na ang daan.') },
          { l: 'Get in a bath.', no: true, r: T('A bath? The log is still there!', 'Ligo? Nandiyan pa ang troso!') }] }),
      feel(A.beth, 'Beth shared her page. How does it feel to help a friend?', 'Ibinigay ni Beth ang pahina. Ano ang pakiramdam kapag tumutulong sa kaibigan?', [
        ['Proud', 'Proud', 'Beth did a good thing.', 'Mabuti ang ginawa ni Beth.'],
        ['Warm inside', 'Magaan ang loob', 'Helping feels cozy.', 'Masarap sa pakiramdam ang tumulong.'],
        ['Cheerful', 'Masigla', 'Beth hums as she works.', 'Pakanta-kanta si Beth habang nagtatrabaho.']]),
      S('Whoosh', WHOOSH, 'Hmph! I hid Page 3 at the dock.', 'Hmp! Itinago ko ang Pahina 3 sa pantalan.')
    ]
  };

  /* ---------- chapter 3: wh, ck, ng ---------- */
  var ch3 = {
    id: 'en-dock',
    title: T('The Singing Dock', 'Ang Umaawit na Pantalan'),
    scenes: [
      IF('c2', 'hop', {
        hop: S('Buklat', A.buklat, 'Page 2 is in! Shan and Chip hopped over the log.', 'Nasa aklat na ang Pahina 2! Tinalunan nina Shan at Chip ang troso.'),
        chop: S('Buklat', A.buklat, 'Page 2 is in! Shan and Chip chopped the log.', 'Nasa aklat na ang Pahina 2! Sinibak nina Shan at Chip ang troso.') }),
      S('Tala', null, 'This is the dock. Ring the bell with the word you hear!', 'Ito ang pantalan. Patunugin ang kampanang may salitang maririnig mo!'),
      tap({ skin: 'bells', goal: 128276, win: T('Ding, dong! Well done.', 'Ding, dong! Ang galing.'),
        rounds: [['sing', 'sick', 'sit'], ['long', 'lock', 'log'], ['king', 'kick', 'kin'], ['when', 'hen', 'then'], ['whip', 'ship', 'chip'], ['duck', 'dug', 'dung']] }),
      S('Ping', A.ping, 'I am Ping the bird. Your page is locked in my chest!', 'Ako si Ping, ang ibon. Nakakandado sa baul ko ang pahina mo!'),
      memo({ win: T('You found the keys!', 'Nahanap mo ang mga susi!'),
        pairs: [['lock', 128274], ['ring', 128141], ['king', 128081], ['song', 127925], ['chick', 128037]] }),
      fill({ win: T('Click! The chest is open.', 'Klik! Bukas na ang baul.'), o: ['ck', 'ng', 'sh'],
        rounds: [{ pic: 128274, pre: 'lo', post: '', a: 'ck' }, { pic: 128141, pre: 'ri', post: '', a: 'ng' }, { pic: 128031, pre: 'fi', post: '', a: 'sh' },
          { pic: 128081, pre: 'ki', post: '', a: 'ng' }, { pic: 127925, pre: 'so', post: '', a: 'ng' }] }),
      S('Whoosh', WHOOSH, 'Not so fast! First, read my riddles.', 'Sandali! Basahin mo muna ang mga bugtong ko.'),
      doIt({ p: T('Read the riddle. Tap the answer.', 'Basahin ang bugtong. Pindutin ang sagot.'),
        win: T('Whoosh has no more riddles!', 'Wala nang bugtong si Whoosh!'),
        things: [{ k: 'bell', pic: '&#128276;' }, { k: 'long', pic: '&#128031;', c: 're-long' }, { k: 'fish', pic: '&#128031;', c: 're-far' }, { k: 'bird', pic: '&#128038;' }, { k: 'door', pic: '&#128682;' }, { k: 'crown', pic: '&#128081;' }],
        steps: [['Which thing can ring?', 'bell'], ['Which fish is long?', 'long'], ['What can sing a song?', 'bird'], ['What has a lock?', 'door'], ['What is on a king?', 'crown']] }),
      order({ win: T('Page 3 is fixed!', 'Buo na ang Pahina 3!'), s: 'Sing me a long song.', x: ['sang', 'lock'] }),
      page({ n: 3, key: 'c3',
        q: T('You are Shan. What would you do?', 'Ikaw si Shan. Ano ang gagawin mo?'),
        opts: [
          { l: 'Sing a long song.', set: 'long', r: T('Shan sings a long, long song!', 'Umawit si Shan ng mahabang awit!') },
          { l: 'Ring a bell and sing.', set: 'bell', r: T('Ding, dong! Shan rings and sings.', 'Ding, dong! Nagpatunog at umawit si Shan.') },
          { l: 'Kick the rock.', no: true, r: T('Ouch! The duck wants a song.', 'Aray! Awit ang gusto ng bibe.') }] }),
      feel(WHOOSH, 'Why does Whoosh take the pages? What do you think?', 'Bakit kaya kinukuha ni Whoosh ang mga pahina? Ano sa tingin mo?', [
        ['To play', 'Para maglaro', 'Maybe! Whoosh loves a chase.', 'Baka! Mahilig si Whoosh sa habulan.'],
        ['Whoosh is lonely', 'Malungkot si Whoosh', 'Maybe! A wind has no one to sit with.', 'Baka! Walang katabi ang hangin.'],
        ['Whoosh wants a story', 'Gusto ni Whoosh ng kuwento', 'Maybe! Let us keep that in mind.', 'Baka! Tandaan natin iyan.']]),
      S('Tala', null, 'Three pages are back! I hear drums at the pond.', 'Tatlong pahina na! May naririnig akong tambol sa lawa.')
    ]
  };

  /* ---------- chapter 4: consonant blends ---------- */
  var ch4 = {
    id: 'en-pond',
    title: T('The Paint Pond', 'Ang Lawa ng Pintura'),
    scenes: [
      IF('c3', 'long', {
        long: S('Buklat', A.buklat, 'Page 3 is in! Shan sang a long song.', 'Nasa aklat na ang Pahina 3! Umawit si Shan ng mahabang awit.'),
        bell: S('Buklat', A.buklat, 'Page 3 is in! Shan rang a bell and sang.', 'Nasa aklat na ang Pahina 3! Nagpatunog ng kampana at umawit si Shan.') }),
      S('Tala', null, 'Some words start with two sounds stuck together, like st in stop.', 'May mga salitang nagsisimula sa dalawang magkadikit na tunog, gaya ng st sa stop.'),
      tap({ skin: 'pads', goal: 128012, win: T('Splash! You crossed the pond.', 'Splash! Nakatawid ka.'),
        rounds: [['stop', 'top', 'shop'], ['clap', 'cap', 'lap'], ['frog', 'fog', 'from'], ['drip', 'dip', 'trip'], ['slip', 'sip', 'ship'], ['black', 'back', 'block']] }),
      S('Skip', A.skip, 'I am Skip the snail. Whoosh blew my colors away!', 'Ako si Skip, ang suso. Hinipan ni Whoosh ang mga kulay ko!'),
      paint({ win: T('What bright colors!', 'Ang titingkad!'),
        pots: ['black', 'pink', 'red'], objs: ['flag', 'dress', 'drum', 'tent'],
        steps: [['Paint the flag red.', 'flag', 'red'], ['Paint the dress pink.', 'dress', 'pink'], ['Paint the drum black.', 'drum', 'black'], ['Paint the tent pink.', 'tent', 'pink']] }),
      fill({ win: T('Every label is fixed!', 'Ayos na ang lahat ng etiketa!'),
        rounds: [{ pic: 128056, pre: '', post: 'og', a: 'fr', o: ['fr', 'fl', 'f'] }, { pic: 128681, pre: '', post: 'ag', a: 'fl', o: ['fl', 'fr', 'f'] },
          { pic: 128087, pre: '', post: 'ess', a: 'dr', o: ['dr', 'tr', 'd'] }, { pic: 129408, pre: '', post: 'ab', a: 'cr', o: ['cr', 'gr', 'c'] },
          { pic: 127946, pre: '', post: 'im', a: 'sw', o: ['sw', 'sl', 's'] }] }),
      S('Skip', A.skip, 'Now dance for me! Read my cards and do the moves.', 'Sumayaw ka para sa akin! Basahin ang kard at gawin ang galaw.'),
      doIt({ hero: true, p: T('Read the card. Tap the move!', 'Basahin ang kard. Pindutin ang galaw!'),
        win: T('What a dancer!', 'Ang galing sumayaw!'),
        things: [{ k: 'clap', pic: '&#128079;' }, { k: 'spin', pic: '&#127744;' }, { k: 'jump', pic: '&#9195;' }, { k: 'stop', pic: '&#9995;' }, { k: 'swim', pic: '&#127946;' }, { k: 'step', pic: '&#128099;' }],
        steps: [['Clap!', 'clap'], ['Spin!', 'spin'], ['Jump!', 'jump'], ['Step, step!', 'step'], ['Swim!', 'swim'], ['Stop!', 'stop']] }),
      order({ win: T('Page 4 is fixed!', 'Buo na ang Pahina 4!'), s: 'The frog band had a flat drum.', x: ['fat', 'bad'] }),
      page({ n: 4, key: 'c4',
        q: T('You are Shan. How would you help the band?', 'Ikaw si Shan. Paano mo tutulungan ang banda?'),
        opts: [
          { l: 'Clap and stomp. Be the drum!', set: 'clap', r: T('Clap, stomp, clap! Shan is the drum.', 'Palakpak, padyak! Si Shan na ang tambol.') },
          { l: 'Fix the split with a strap.', set: 'fix', r: T('Snap! The drum is fixed.', 'Ayos! Buo na ang tambol.') },
          { l: 'Stop and nap.', no: true, r: T('A nap? The band needs help!', 'Tulog? Kailangan ng banda ng tulong!') }] }),
      feel(em(128056), 'The best drum broke before the big day. How does Fran feel?', 'Nasira ang tambol bago ang malaking araw. Ano ang nararamdaman ni Fran?', [
        ['Worried', 'Nag-aalala', 'What if the band cannot play?', 'Paano kung hindi sila makatugtog?'],
        ['Frustrated', 'Naiinis', 'It broke at the worst time!', 'Ngayon pa talaga nasira!'],
        ['Nervous', 'Kinakabahan', 'A friend who helps makes it better.', 'Mas gumagaan kapag may kaibigang tumutulong.']]),
      S('Whoosh', WHOOSH, 'Four pages! Page 5 is down Skate Lane.', 'Apat na! Nasa Skate Lane ang Pahina 5.')
    ]
  };

  /* ---------- chapter 5: long vowels. Magic e first, then ee, ai and oa ---------- */
  var ch5 = {
    id: 'en-bay',
    title: T('Skate Lane', 'Skate Lane'),
    scenes: [
      IF('c4', 'clap', {
        clap: S('Buklat', A.buklat, 'Page 4 is in! Shan clapped and stomped like a drum.', 'Nasa aklat na ang Pahina 4! Pumalakpak at pumadyak si Shan.'),
        fix: S('Buklat', A.buklat, 'Page 4 is in! Shan fixed the drum.', 'Nasa aklat na ang Pahina 4! Inayos ni Shan ang tambol.') }),
      S('Tala', A.spark, 'The magic e makes a vowel say its name. Kit... kite!', 'Dahil sa magic e, sinasabi ng patinig ang pangalan nito. Kit... kite!'),
      wand({ win: T('The magic e did it!', 'Nagawa ng magic e!'),
        rounds: [['kite', 'kit', 'cap', 'hop'], ['cape', 'cap', 'cub', 'pin'], ['hope', 'hop', 'hat', 'rid'], ['ride', 'rid', 'rod', 'cut'], ['cube', 'cub', 'cap', 'tub'], ['pine', 'pin', 'pan', 'man']] }),
      tap({ skin: 'ramps', goal: 128011, win: T('What a ride!', 'Ang saya!'),
        rounds: [['cape', 'cap', 'cop'], ['kite', 'kit', 'cut'], ['hope', 'hop', 'hip'], ['made', 'mad', 'mud'], ['tube', 'tub', 'tab'], ['pine', 'pin', 'pan']] }),
      S('Jade', A.jade, 'I am Jade the whale. Feed me words, and Page 5 is yours!', 'Ako si Jade, ang balyena. Pakainin mo ako ng mga salita, at sa iyo na ang Pahina 5!'),
      S('Tala', null, 'When two vowels sit together, the first one says its name. Rain!', 'Kapag magkatabi ang dalawang patinig, ang una ang nagsasabi ng pangalan nito. Rain!'),
      sort({ p: T('Look at the two vowels. Tap the same ones.', 'Tingnan ang dalawang patinig. Pindutin ang kapareho.'),
        win: T('Jade likes these!', 'Gusto ito ni Jade!'),
        bins: [{ l: 'ee' }, { l: 'ai' }, { l: 'oa' }],
        items: [['tree', 0], ['rain', 1], ['boat', 2], ['sheep', 0], ['tail', 1], ['goat', 2]] }),
      fill({ win: T('Yum! Jade is full.', 'Sarap! Busog na si Jade.'), o: ['ee', 'ai', 'oa'],
        rounds: [{ pic: 127795, pre: 'tr', post: '', a: 'ee' }, { pic: 9973, pre: 'b', post: 't', a: 'oa' }, { pic: 9748, pre: 'r', post: 'n', a: 'ai' },
          { pic: 128017, pre: 'sh', post: 'p', a: 'ee' }, { pic: 128016, pre: 'g', post: 't', a: 'oa' }] }),
      memo({ win: T('You found every treat!', 'Nahanap mo lahat!'),
        pairs: [['cake', 127874], ['bike', 128690], ['rose', 127801], ['whale', 128011], ['snail', 128012]] }),
      paint({ win: T('The bay looks so bright!', 'Ang ganda na ng look!'),
        pots: ['green', 'gray', 'white'], objs: ['skate', 'kite', 'boat'],
        steps: [['Paint the skate green.', 'skate', 'green'], ['Paint the boat gray.', 'boat', 'gray'], ['Paint the kite white.', 'kite', 'white']] }),
      order({ win: T('Page 5 is fixed!', 'Buo na ang Pahina 5!'), s: 'The road to the lake was steep.', x: ['step', 'lack'] }),
      page({ n: 5, key: 'c5',
        q: T('You are Shan. What would you do?', 'Ikaw si Shan. Ano ang gagawin mo?'),
        opts: [
          { l: 'Skate so fast!', set: 'skates', r: T('Zoom! Shan skates down the road.', 'Suuum! Nag-skate si Shan pababa.') },
          { l: 'Ride the bike.', set: 'bike', r: T('Whee! Chip holds on tight.', 'Wiii! Kumapit nang mahigpit si Chip.') },
          { l: 'Take a nap in the shade.', no: true, r: T('But they are late! No time to sleep.', 'Pero huli na sila! Walang oras matulog.') }] }),
      feel(null, 'You race down a steep road on wheels. How do you feel?', 'Humaharurot ka pababa sa matarik na daan. Ano ang nararamdaman mo?', [
        ['Thrilled', 'Tuwang-tuwa', 'The wind is in your hair!', 'Humahampas ang hangin sa buhok mo!'],
        ['A bit scared', 'Medyo takot', 'That is okay. Brave people feel that too.', 'Ayos lang iyan. Ganyan din ang matatapang.'],
        ['Free', 'Malaya', 'Like a kite in the sky!', 'Parang saranggola sa langit!']]),
      S('Whoosh', WHOOSH, 'You read so well. I wish I could... oh, never mind!', 'Ang galing mong bumasa. Sana ako rin... ay, wala!')
    ]
  };

  /* ---------- chapter 6: long words in chunks. Two small words first, then chunks ---------- */
  var ch6 = {
    id: 'en-hill',
    title: T('Picnic Hill', 'Ang Burol ng Piknik'),
    scenes: [
      IF('c5', 'skates', {
        skates: S('Buklat', A.buklat, 'Page 5 is in! Shan skated down the road.', 'Nasa aklat na ang Pahina 5! Nag-skate si Shan pababa.'),
        bike: S('Buklat', A.buklat, 'Page 5 is in! Shan rode the bike down the road.', 'Nasa aklat na ang Pahina 5! Nagbisikleta si Shan pababa.') }),
      S('Rocket', A.rocket, 'I am Rocket the rabbit. My picnic words broke in two!', 'Ako si Rocket, ang kuneho. Nahati sa dalawa ang mga salita ko!'),
      fill({ p: T('Tap the picture. Pick the other half.', 'Pindutin ang larawan. Piliin ang kabilang kalahati.'),
        win: T('The words are whole again!', 'Buo na ulit ang mga salita!'),
        rounds: [{ pic: 127749, pre: 'sun', post: '', a: 'set', o: ['set', 'tub', 'pack'] }, { pic: 128705, pre: 'bath', post: '', a: 'tub', o: ['tub', 'set', 'cake'] },
          { pic: 127890, pre: 'back', post: '', a: 'pack', o: ['pack', 'set', 'time'] }, { pic: 127856, pre: 'cup', post: '', a: 'cake', o: ['cake', 'tub', 'pack'] },
          { pic: 127769, pre: 'bed', post: '', a: 'time', o: ['time', 'cake', 'set'] }] }),
      S('Tala', null, 'Chop a long word into chunks. Each chunk has a vowel.', 'Hatiin ang mahabang salita. May patinig ang bawat piraso.'),
      chop({ win: T('Chop, chop! Easy to read now.', 'Hati, hati! Madali nang basahin.'),
        words: ['sun-set', 'bas-ket', 'rab-bit', 'pic-nic', 'bad-min-ton', 'fan-tas-tic'] }),
      drum({ win: T('You have the beat!', 'Kuha mo ang kumpas!'),
        words: ['chick', 'pic-nic', 'mu-sic', 'skate-board', 'bad-min-ton', 'vol-ley-ball'] }),
      order({ win: T('Smash! What a rally.', 'Smash! Ang galing.'), s: 'badminton', w: ['bad', 'min', 'ton'], x: ['bat', 'mit', 'tin'] }),
      doIt({ win: T('The basket is packed!', 'Puno na ang basket!'),
        things: [{ k: 'rabbit', pic: '&#128048;' }, { k: 'rocket', pic: '&#128640;' }, { k: 'ticket', pic: '&#127915;' }, { k: 'kitten', pic: '&#128049;' }, { k: 'pumpkin', pic: '&#127875;' }, { k: 'banana', pic: '&#127820;' }, { k: 'octopus', pic: '&#128025;' }, { k: 'umbrella', pic: '&#127746;' }],
        steps: [['Tap the ticket.', 'ticket'], ['Tap the rocket.', 'rocket'], ['Tap the kitten.', 'kitten'], ['Tap the pumpkin.', 'pumpkin'], ['Tap the umbrella.', 'umbrella'], ['Tap the octopus.', 'octopus']] }),
      order({ win: T('Page 6 is fixed!', 'Buo na ang Pahina 6!'), s: 'A rabbit had a ticket for Shan.', x: ['rocket', 'basket'] }),
      page({ n: 6, key: 'c6',
        q: T('Which contest will Shan pick?', 'Aling laro ang pipiliin ni Shan?'),
        opts: [
          { l: 'Badminton', set: 'badminton', r: T('Swish! Shan grabs a racket.', 'Swish! Dinampot ni Shan ang raketa.') },
          { l: 'Volleyball', set: 'volleyball', r: T('Bump, set, spike!', 'Bump, set, spike!') },
          { l: 'A picnic in a basket', no: true, r: T('Yum! But a picnic is not a contest.', 'Sarap! Pero hindi laro ang piknik.') }] }),
      feel(null, 'Shan will play in front of everyone. How does she feel?', 'Maglalaro si Shan sa harap ng lahat. Ano ang nararamdaman niya?', [
        ['Excited', 'Sabik', 'She cannot wait to start!', 'Hindi na siya makapaghintay!'],
        ['Jittery', 'Kabado', 'Butterflies in the tummy are normal.', 'Normal lang ang kaba sa tiyan.'],
        ['Determined', 'Buo ang loob', 'She will try her best!', 'Gagawin niya ang makakaya niya!']]),
      S('Tala', null, 'Whoosh flew to the old station. It looked a little sad...', 'Lumipad si Whoosh sa lumang istasyon. Parang malungkot ito...')
    ]
  };

  /* ---------- chapter 7: -tion and the endings -ing, -ed, -er ---------- */
  var ch7 = {
    id: 'en-station',
    title: T('Celebration Station', 'Celebration Station'),
    scenes: [
      IF('c6', 'badminton', {
        badminton: S('Buklat', A.buklat, 'Page 6 is in! Shan picked badminton.', 'Nasa aklat na ang Pahina 6! Badminton ang pinili ni Shan.'),
        volleyball: S('Buklat', A.buklat, 'Page 6 is in! Shan picked volleyball.', 'Nasa aklat na ang Pahina 6! Volleyball ang pinili ni Shan.') }),
      S('Tala', A.station, 'At the end of a word, t-i-o-n says "shun". Sta-tion!', 'Sa dulo ng salita, ang t-i-o-n ay binabasang "shun". Sta-tion!'),
      fill({ p: T('Listen. Pick the ending that spells "shun".', 'Makinig. Piliin ang tamang baybay ng "shun".'),
        win: T('The signs are fixed!', 'Ayos na ang mga karatula!'), o: ['tion', 'shun', 'ton'],
        bad: T('Close! At the end, we spell it t-i-o-n.', 'Malapit na! Sa dulo, t-i-o-n ang baybay.'),
        rounds: [{ pre: 'sta', post: '', a: 'tion' }, { pre: 'ac', post: '', a: 'tion' }, { pre: 'mo', post: '', a: 'tion' }, { pre: 'ques', post: '', a: 'tion' }, { pre: 'po', post: '', a: 'tion' }] }),
      S('Motion', A.motion, 'I am Motion the monkey. Help me get ready for a big party!', 'Ako si Motion, ang unggoy. Tulungan mo akong maghanda para sa malaking handaan!'),
      drum({ win: T('Even big words have a beat!', 'Kahit mahahabang salita, may kumpas!'),
        words: ['sta-tion', 'ac-tion', 'ques-tion', 'va-ca-tion', 'in-vi-ta-tion', 'cel-e-bra-tion'] }),
      doIt({ win: T('The station is ready!', 'Handa na ang istasyon!'),
        things: [{ k: 'station', pic: '&#128649;' }, { k: 'question', pic: '&#10067;' }, { k: 'invitation', pic: '&#128140;' }, { k: 'decoration', pic: '&#127880;' }, { k: 'action', pic: '&#127916;' }, { k: 'addition', pic: '&#10133;' }],
        steps: [['Tap the station.', 'station'], ['Tap the question.', 'question'], ['Tap the addition.', 'addition'], ['Tap the invitation.', 'invitation'], ['Tap the decoration.', 'decoration']] }),
      S('Motion', A.motion, 'Now dress the words! Pick -ing, -ed or -er.', 'Bihisan natin ang mga salita! Pumili ng -ing, -ed o -er.'),
      fill({ win: T('Every word looks great!', 'Ang gaganda ng mga salita!'), o: ['ing', 'ed', 'er'],
        rounds: [{ pre: 'Shan is jump', post: ' now.', a: 'ing' }, { pre: 'Chip is fast', post: ' than a snail.', a: 'er' }, { pre: 'Last week, Fran paint', post: ' a flag.', a: 'ed' },
          { pre: 'A sing', post: ' sings songs.', a: 'er' }, { pre: 'The band is play', post: ' a song.', a: 'ing' }, { pre: 'Then Chip jump', post: ' on the drum.', a: 'ed' }] }),
      tap({ skin: 'gusts', goal: 128220, win: T('You caught them all!', 'Nasalo mo lahat!'),
        rounds: [['jumping', 'jumped', 'jumper'], ['painted', 'painter', 'painting'], ['singer', 'singing', 'sing'], ['played', 'player', 'playing'], ['action', 'acting', 'actor'], ['skated', 'skater', 'skating']] }),
      order({ win: T('Page 7 is fixed!', 'Buo na ang Pahina 7!'), s: 'Then the celebration began.', x: ['station', 'begin'] }),
      page({ n: 7, key: 'c7',
        q: T('You are Shan. What would you do?', 'Ikaw si Shan. Ano ang gagawin mo?'),
        opts: [
          { l: 'Make him an invitation.', set: 'invite', r: T('So thoughtful! Shan makes him one.', 'Ang bait! Ginawan siya ni Shan.') },
          { l: 'Ask him to dance.', set: 'ask', r: T('So friendly! His eyes light up.', 'Ang bait! Nagningning ang mga mata niya.') },
          { l: 'Keep on dancing.', no: true, r: T('Hmm. The little crab is still alone.', 'Hmm. Mag-isa pa rin ang munting alimango.') }] }),
      feel(A.kiko, 'There is a party, but you are not invited. How do you feel?', 'May handaan, pero hindi ka imbitado. Ano ang nararamdaman mo?', [
        ['Left out', 'Naiiwan', 'Everyone has fun but you.', 'Masaya ang lahat maliban sa iyo.'],
        ['Lonely', 'Malungkot', 'You wish someone would call you over.', 'Sana may tumawag sa iyo.'],
        ['Shy', 'Nahihiya', 'It is hard to ask to join.', 'Mahirap magsabing gusto mong sumali.']]),
      S('Whoosh', WHOOSH, 'I cannot read. So I took the pages.', 'Hindi ako marunong bumasa. Kaya kinuha ko ang mga pahina.')
    ]
  };

  /* ---------- chapter 8: everything together ---------- */
  var ch8 = {
    id: 'en-wind',
    title: T('A Story for the Wind', 'Isang Kuwento para sa Hangin'),
    scenes: [
      IF('c7', 'invite', {
        invite: S('Buklat', A.buklat, 'Page 7 is in! Shan made the crab an invitation.', 'Nasa aklat na ang Pahina 7! Ginawan ni Shan ng imbitasyon ang alimango.'),
        ask: S('Buklat', A.buklat, 'Page 7 is in! Shan asked the crab to dance.', 'Nasa aklat na ang Pahina 7! Niyaya ni Shan na sumayaw ang alimango.') }),
      S('Whoosh', WHOOSH, 'I have the last page. But I cannot read it.', 'Nasa akin ang huling pahina. Pero hindi ko ito mabasa.'),
      feel(WHOOSH, 'Whoosh cannot read and feels left out. What would you do?', 'Hindi marunong bumasa si Whoosh at naiiwan siya. Ano ang gagawin mo?', [
        ['Teach Whoosh', 'Turuan si Whoosh', 'Yes! You know the sounds.', 'Oo! Alam mo ang mga tunog.'],
        ['Read to Whoosh', 'Basahan si Whoosh', 'Yes! Teach a little, then read.', 'Oo! Magturo muna, tapos bumasa.'],
        ['Invite Whoosh', 'Imbitahin si Whoosh', 'Yes! Everyone is welcome here.', 'Oo! Lahat ay puwede rito.']]),
      teach({ win: T('Whoosh is learning fast!', 'Ang bilis matuto ni Whoosh!'),
        rounds: [['ship', 'chip'], ['thin', 'thin'], ['king', 'kick'], ['frog', 'frog'], ['kite', 'kit'], ['sheep', 'ship'], ['rabbit', 'rabbit']] }),
      tap({ skin: 'gusts', goal: 128214, win: T('You and Whoosh make a good team!', 'Bagay kayong magkasama ni Whoosh!'),
        rounds: [['chin', 'shin', 'thin'], ['thick', 'chick', 'sick'], ['long', 'lock', 'log'], ['black', 'back', 'block'], ['shape', 'sheep', 'ship'], ['singing', 'singer', 'sing']] }),
      chop({ win: T('Whoosh can read long words now!', 'Kaya na ni Whoosh ang mahahabang salita!'),
        words: ['pic-nic', 'bad-min-ton', 'in-vi-ta-tion', 'cel-e-bra-tion'] }),
      S('Whoosh', WHOOSH, 'I can read! Will you read me the whole story?', 'Nakakabasa na ako! Babasahin mo ba sa akin ang buong kuwento?'),
      book({ ns: [1, 2, 3, 4, 5, 6, 7] }),
      order({ win: T('The last page is fixed!', 'Buo na ang huling pahina!'), s: 'It was a fantastic celebration.', x: ['station', 'fan'] }),
      page({ n: 8, key: 'c8',
        q: T('How should the story end? You choose!', 'Paano magtatapos ang kuwento? Ikaw ang pumili!'),
        opts: [
          { l: 'Then Shan and Chip sailed home on the ship.', set: 'ship', r: T('A cozy ending! Buklat writes it in.', 'Magandang wakas! Isinulat ito ni Buklat.') },
          { l: 'Then Shan invited them all to her shop.', set: 'shop', r: T('A friendly ending! Buklat writes it in.', 'Masayang wakas! Isinulat ito ni Buklat.') },
          { l: 'Then they made a band and played each week.', set: 'band', r: T('A musical ending! Buklat writes it in.', 'Makulay na wakas! Isinulat ito ni Buklat.') }] }),
      feel(WHOOSH, 'Whoosh heard a whole story at last. How does Whoosh feel?', 'Sa wakas, nakarinig si Whoosh ng buong kuwento. Ano ang nararamdaman niya?', [
        ['Included', 'Kasali', 'Someone made room for Whoosh.', 'May nagbigay ng lugar kay Whoosh.'],
        ['Amazed', 'Manghang-mangha', 'Squiggles turned into a story!', 'Naging kuwento ang mga guhit!'],
        ['Thankful', 'Nagpapasalamat', 'A friend took time to help.', 'May kaibigang naglaan ng oras.']]),
      S('Whoosh', WHOOSH, 'Thank you, {name}. May I come back and read with you?', 'Salamat, {name}. Puwede ba akong bumalik at bumasa kasama mo?'),
      S('Buklat', A.book, 'The book is whole again! Thank you, {name}!', 'Buo na ulit ang aklat! Salamat, {name}!')
    ]
  };

  /* ---------- Whoosh's Book. chapter 9: ar and or ---------- */
  var ch9 = {
    id: 'en-park',
    title: T('The Star Park', 'Ang Parke ng Bituin'),
    scenes: [
      S('Whoosh', WHOOSH, 'I want to make my own book, {name}. Will you help me?', 'Gusto kong gumawa ng sarili kong aklat, {name}. Tutulungan mo ba ako?'),
      S('Buklat', A.buklat, 'Listen for ar, like in star. And or, like in fork.', 'Pakinggan ang ar, gaya ng sa star. At ang or, gaya ng sa fork.'),
      tap({ skin: 'ramps', goal: 11088, win: T('You got to the star!', 'Narating mo ang bituin!'),
        rounds: [['star', 'stir', 'store'], ['park', 'pork', 'pack'], ['farm', 'form', 'firm'], ['short', 'shirt', 'shot'], ['born', 'barn', 'burn'], ['card', 'cord', 'cod']] }),
      sort({ p: T('Is it ar like car, or or like corn?', 'ar ba gaya ng car, o or gaya ng corn?'),
        win: T('Whoosh has a stack of new words!', 'Ang dami nang bagong salita ni Whoosh!'),
        bins: [{ l: 'car', i: '&#128663;' }, { l: 'corn', i: '&#127805;' }],
        items: [['star', 0], ['fork', 1], ['dark', 0], ['storm', 1], ['shark', 0], ['horse', 1], ['yarn', 0], ['sport', 1]] }),
      fill({ win: T('Whoosh can spell them now!', 'Kaya na itong baybayin ni Whoosh!'), o: ['ar', 'or', 'ir'],
        rounds: [{ pic: 11088, pre: 'st', post: '', a: 'ar' }, { pic: 127805, pre: 'c', post: 'n', a: 'or' }, { pic: 128663, pre: 'c', post: '', a: 'ar' },
          { pic: 128052, pre: 'h', post: 'se', a: 'or' }, { pic: 127860, pre: 'f', post: 'k', a: 'or' }] }),
      memo({ win: T('You and Whoosh found them all!', 'Nahanap ninyo ni Whoosh ang lahat!'),
        pairs: [['car', 128663], ['star', 11088], ['corn', 127805], ['horse', 128052], ['fork', 127860]] }),
      doIt({ p: T('Read the note. Pack it for the trip!', 'Basahin ang sulat. Ilagay sa bag!'),
        win: T('The bag is packed!', 'Puno na ang bag!'),
        things: [{ k: 'corn', pic: '&#127805;' }, { k: 'fork', pic: '&#127860;' }, { k: 'horn', pic: '&#128239;' }, { k: 'card', pic: '&#127183;' }, { k: 'jar', pic: '&#127855;' }],
        steps: [['Pack the corn.', 'corn'], ['Pack the jar.', 'jar'], ['Pack the fork.', 'fork'], ['Pack the horn.', 'horn'], ['Pack the card.', 'card']] }),
      order({ win: T('The line is ready for the book!', 'Handa na ang linya para sa aklat!'), s: 'A big star fell in the dark park.', x: ['pork', 'stir'] }),
      page({ n: 9, key: 'c9',
        q: T('You are in the story! How will you help the star?', 'Kasama ka sa kuwento! Paano mo tutulungan ang bituin?'),
        opts: [
          { l: 'Put the star in a cart.', set: 'cart', r: T('Smart! A cart can carry a hot star.', 'Ang talino! Kaya iyan ng kariton.') },
          { l: 'Get a horse for the star.', set: 'horse', r: T('Smart! The star can ride north.', 'Ang talino! Makakasakay ang bituin.') },
          { l: 'Hug the star.', no: true, r: T('Ouch! The star is too hot to hold.', 'Aray! Masyadong mainit ang bituin.') }] }),
      feel(A.star, 'The star is far from home. How does it feel?', 'Malayo sa bahay ang bituin. Ano ang nararamdaman nito?', [
        ['Homesick', 'Nami-miss ang bahay', 'It misses its own sky.', 'Nami-miss nito ang sariling langit.'],
        ['Frightened', 'Takot', 'It is dark and new down here.', 'Madilim at bago ang lahat dito.'],
        ['Hopeful', 'Umaasa', 'Two new friends want to help.', 'May dalawang bagong kaibigang tutulong.']]),
      S('Whoosh', WHOOSH, 'Page 1 of MY book! Next stop: the shirt shop!', 'Pahina 1 ng AKLAT KO! Sunod: ang tindahan ng damit!')
    ]
  };

  /* ---------- chapter 10: er, ir, ur. See the words first, then spell them ---------- */
  var ch10 = {
    id: 'en-shop',
    title: T('The Shirt Shop', 'Ang Tindahan ng Damit'),
    scenes: [
      IF('c9', 'cart', {
        cart: S('Whoosh', WHOOSH, 'In my book, the star rides in a cart. Brr, the north is cold!', 'Sa aklat ko, nakasakay sa kariton ang bituin. Brr, ang lamig sa hilaga!'),
        horse: S('Whoosh', WHOOSH, 'In my book, the star rides on a horse. Brr, the north is cold!', 'Sa aklat ko, nakasakay sa kabayo ang bituin. Brr, ang lamig sa hilaga!') }),
      S('Tala', null, 'A secret: er, ir and ur all sound the same! Her, bird, turn.', 'Sikreto: pareho ang tunog ng er, ir at ur! Her, bird, turn.'),
      tap({ skin: 'pages', goal: 128034, win: T('You are at the shirt shop!', 'Nasa tindahan ka na!'),
        rounds: [['bird', 'bard', 'bed'], ['shirt', 'short', 'shut'], ['turn', 'torn', 'tan'], ['hurt', 'hut', 'hot'], ['girl', 'grill', 'gull'], ['fur', 'far', 'for']] }),
      S('Myrtle', A.myrtle, 'I am Myrtle the turtle. All my shop labels fell off!', 'Ako si Myrtle, ang pagong. Natanggal ang lahat ng etiketa sa tindahan ko!'),
      memo({ win: T('Now you know these words!', 'Kilala mo na ang mga salitang ito!'),
        pairs: [['bird', 128038], ['shirt', 128085], ['turtle', 128034], ['girl', 128103], ['tiger', 128047]] }),
      fill({ p: T('Tap the picture. Which letters does this word use?', 'Pindutin ang larawan. Aling mga titik ang gamit ng salita?'),
        win: T('Every label is back!', 'Nakabalik na ang lahat ng etiketa!'), o: ['er', 'ir', 'ur'],
        bad: T('Same sound! But this word uses other letters.', 'Pareho ang tunog! Pero iba ang mga titik ng salitang ito.'),
        rounds: [{ pic: 128038, pre: 'b', post: 'd', a: 'ir' }, { pic: 128085, pre: 'sh', post: 't', a: 'ir' }, { pic: 128034, pre: 't', post: 'tle', a: 'ur' },
          { pic: 128103, pre: 'g', post: 'l', a: 'ir' }, { pic: 128047, pre: 'tig', post: '', a: 'er' }] }),
      paint({ win: T('So stylish!', 'Ang ganda!'),
        pots: ['purple', 'silver', 'green'], objs: ['shirt', 'skirt', 'dress'],
        steps: [['Paint the skirt purple.', 'skirt', 'purple'], ['Paint the shirt green.', 'shirt', 'green'], ['Paint the dress silver.', 'dress', 'silver']] }),
      drum({ win: T('Whoosh claps along!', 'Sumasabay si Whoosh!'),
        words: ['shirt', 'tur-tle', 'pur-ple', 'sis-ter', 'thun-der', 'skate-board-er'] }),
      order({ win: T('The line is ready for the book!', 'Handa na ang linya para sa aklat!'), s: 'A turtle had a shirt shop.', x: ['short', 'turn'] }),
      page({ n: 10, key: 'c10',
        q: T('What will you pick for the star?', 'Ano ang pipiliin mo para sa bituin?'),
        opts: [
          { l: 'A red shirt', set: 'shirt', r: T('Snug! The star stops shivering.', 'Sakto! Hindi na giniginaw ang bituin.') },
          { l: 'A fur hat', set: 'hat', r: T('Toasty! The star glows again.', 'Ang init! Kumikinang na ulit ang bituin.') },
          { l: 'A cold drink', no: true, r: T('Brr! The star is cold already.', 'Brr! Giniginaw na nga ang bituin.') }] }),
      feel(A.myrtle, 'You are cold, and someone shares something warm. How do you feel?', 'Giniginaw ka, at may nagpahiram ng pampainit. Ano ang nararamdaman mo?', [
        ['Cared for', 'Inaalagaan', 'Someone saw what you needed.', 'May nakapansin sa kailangan mo.'],
        ['Cozy', 'Komportable', 'Warm outside and inside.', 'Mainit sa labas at sa loob.'],
        ['Touched', 'Natutuwa ang puso', 'Kindness fills your heart.', 'Nakakataba ng puso ang kabutihan.']]),
      S('Whoosh', WHOOSH, 'One more page to go! Come to Moon Town!', 'Isang pahina na lang! Tara sa Bayan ng Buwan!')
    ]
  };

  /* ---------- chapter 11: oo first (moon, book), then ou and ow ---------- */
  var ch11 = {
    id: 'en-moon',
    title: T('Moon Town', 'Bayan ng Buwan'),
    scenes: [
      IF('c10', 'shirt', {
        shirt: S('Whoosh', WHOOSH, 'In my book, the star has a red shirt on. It is warm now!', 'Sa aklat ko, nakasuot ng pulang damit ang bituin. Mainit na ito!'),
        hat: S('Whoosh', WHOOSH, 'In my book, the star has a fur hat on. It is warm now!', 'Sa aklat ko, nakasuot ng mabalahibong sombrero ang bituin. Mainit na ito!') }),
      S('Tala', A.moon, 'Two o\'s say oo. Long in moon, short in book.', 'Dalawang o ang bumubuo ng oo. Mahaba sa moon, maikli sa book.'),
      sort({ p: T('Long like moon, or short like book?', 'Mahaba gaya ng moon, o maikli gaya ng book?'),
        win: T('All sorted!', 'Ayos na lahat!'),
        bins: [{ l: 'moon', i: '&#127769;' }, { l: 'book', i: '&#128214;' }],
        items: [['pool', 0], ['look', 1], ['food', 0], ['good', 1], ['roof', 0], ['foot', 1], ['zoom', 0], ['cook', 1]] }),
      S('Brown Cow', A.cow, 'Moo! ou and ow both say "ow", like in cow.', 'Moo! Parehong "aw" ang tunog ng ou at ow, gaya ng sa cow.'),
      tap({ skin: 'stones', goal: 127769, win: T('You are in Moon Town!', 'Nasa Bayan ng Buwan ka na!'),
        rounds: [['town', 'tone', 'ton'], ['cloud', 'clod', 'clad'], ['shout', 'shoot', 'shot'], ['house', 'hose', 'horse'], ['down', 'den', 'dine'], ['cow', 'coo', 'car']] }),
      fill({ win: T('The town signs are fixed!', 'Ayos na ang mga karatula!'), o: ['oo', 'ou', 'ow'],
        bad: T('Not yet. Try other letters.', 'Hindi pa. Subukan ang ibang mga titik.'),
        rounds: [{ pic: 127769, pre: 'm', post: 'n', a: 'oo' }, { pic: 128046, pre: 'c', post: '', a: 'ow' }, { pic: 127968, pre: 'h', post: 'se', a: 'ou' },
          { pic: 128214, pre: 'b', post: 'k', a: 'oo' }, { pic: 9729, pre: 'cl', post: 'd', a: 'ou' }, { pic: 128081, pre: 'cr', post: 'n', a: 'ow' }] }),
      memo({ win: T('There is the way up!', 'Ayan ang daan paakyat!'),
        pairs: [['moon', 127769], ['book', 128214], ['cow', 128046], ['house', 127968], ['cloud', 9729]] }),
      chop({ win: T('Chop, chop! Easy to read now.', 'Hati, hati! Madali nang basahin.'),
        words: ['bal-loon', 'roof-top', 'out-side', 'thun-der-cloud'] }),
      order({ win: T('The line is ready for the book!', 'Handa na ang linya para sa aklat!'), s: 'The moon was out in the town.', x: ['ton', 'moan'] }),
      page({ n: 11, key: 'c11',
        q: T('How will the star get home?', 'Paano makakauwi ang bituin?'),
        opts: [
          { l: 'Whoosh can lift the star up.', set: 'whoosh', r: T('Yes! A wind is just what a star needs.', 'Oo! Hangin ang kailangan ng bituin.') },
          { l: 'Go up in a balloon.', set: 'balloon', r: T('Yes! Up, up, with a push from Whoosh.', 'Oo! Paakyat, sa kaunting tulak ni Whoosh.') },
          { l: 'Dig down in the ground.', no: true, r: T('Down? Her home is up by the cloud!', 'Pababa? Nasa itaas ang bahay niya, sa may ulap!') }] }),
      IF('c11', 'whoosh', {
        whoosh: S('Whoosh', WHOOSH, 'I blow, soft and slow, and the star floats home. I wrote a book!', 'Umihip ako nang marahan, at nakauwi ang bituin. Nakasulat ako ng aklat!'),
        balloon: S('Whoosh', WHOOSH, 'I push the balloon, and the star gets home. I wrote a book!', 'Itinulak ko ang lobo, at nakauwi ang bituin. Nakasulat ako ng aklat!') }),
      book({ p: T('Read Whoosh\'s Book. You are in it!', 'Basahin ang Aklat ni Whoosh. Kasama ka rito!'), ns: [9, 10, 11] }),
      feel(A.book, 'You taught the wind to read! How do you feel about your reading?', 'Tinuruan mong bumasa ang hangin! Ano ang nararamdaman mo sa pagbasa mo?', [
        ['Confident', 'May tiwala sa sarili', 'You know so many sounds now.', 'Ang dami mo nang alam na tunog.'],
        ['Proud', 'Proud', 'You worked for every word.', 'Pinaghirapan mo ang bawat salita.'],
        ['Curious', 'Gusto pang matuto', 'There are always more stories.', 'Marami pang kuwentong naghihintay.']])
    ]
  };

  I.addTrack('reading', {
    id: 'en',
    name: T('English Shelf', 'Estante ng Ingles'),
    chapters: [ch1, ch2, ch3, ch4, ch5, ch6, ch7, ch8, ch9, ch10, ch11]
  });
}());
