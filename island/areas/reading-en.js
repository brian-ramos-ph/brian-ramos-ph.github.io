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
    sortAgain: T('Not there. Listen to the word again.', 'Hindi diyan. Pakinggan ulit ang salita.')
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
    return '<div><button class="btn hear re-hear" data-act="hear">&#128266; ' + E(I.t(I.L.listen)) + '</button></div>';
  }
  function foot(msg) {
    return '<p class="feedback good">' + E(I.t(msg || X.win)) + '</p><div class="row"><button class="btn big go" data-act="next">' + E(I.t(I.L.next)) + ' &#9654;</button></div>';
  }
  function fb(txt, good) {
    var f = byId('re-fb');
    if (f) { f.className = 'feedback' + (good ? ' good' : ''); f.innerHTML = E(txt); }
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
      g.bad = function () { if (!g.miss) { g.miss = true; api.mistake(); } }; // one mistake a round at most
      g.put = function (html, done, win) {
        el.innerHTML = head(c.p) + html + (done ? foot(win || c.win) : '<p class="feedback" id="re-fb"></p>');
      };
      g.raw = function (html) { el.innerHTML = html; };
      g.later = function (fn, ms) { later(el, fn, ms); };
      body(g, api);
    } };
  }

  /* tap: hear a word, tap the thing that shows it, and the hero moves along a path.
     { p, skin, goal, rounds:[[target, lookalike, lookalike], ...] } */
  function tap(c) {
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
    return game(c, function (g, api) {
      var q = I.shuffle(c.items), got = [], i;
      for (i = 0; i < c.bins.length; i++) { got.push([]); }
      function draw() {
        var j, h = '';
        if (q.length) { h += '<div><button class="btn re-card" data-act="hear">' + E(q[0][0]) + ' <span class="re-spk">&#128266;</span></button></div>'; }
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
        if (j === q[0][1]) { got[j].push(q[0][0]); q.shift(); draw(); }
        else { g.bad(); shake(b); fb(I.t(c.hint || X.sortAgain)); }
      });
      draw();
    });
  }

  /* fill: put the missing chunk back. A picture (tap to hear) or a sentence gives the meaning.
     { p, o:['sh','ch','s'], rounds:[{pic:128674, pre:'', post:'ip', a:'sh'}, {pre:'I wi', post:' I had a fish.', a:'sh'}] } */
  function fill(c) {
    return game(c, function (g, api) {
      var k = 0, n = c.rounds.length, r, lock, made = [];
      function word(o) { return r.pre.split(' ').pop() + o + r.post.split(/[ .,!?]/)[0]; }
      function draw() {
        if (k >= n) { g.put('<p class="re-word re-sen">' + E(made.join('  \u00b7  ')) + '</p>', true); return; }
        r = c.rounds[k]; lock = false; g.miss = false;
        var o = I.shuffle(r.o || c.o), i, h = '';
        h += r.pic ? '<div><button class="re-pic" data-act="hear">&#' + r.pic + ';<span class="re-spk">&#128266;</span></button></div>' : hearBtn();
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
        } else { g.bad(); shake(b); fb(I.t(T('Not there. Each chunk needs a vowel: a, e, i, o, u.', 'Hindi diyan. Kailangan ng bawat piraso ng patinig: a, e, i, o, u.'))); }
      });
      draw();
    });
  }

  /* drum: tap the drum once for each beat (chunk) in the word. { p, words:['bad-min-ton'] } */
  function drum(c) {
    return game(c, function (g, api) {
      var k = 0, n = c.words.length, cnt = 0, lock = false, hint = false;
      function dots() { var s = '', i; for (i = 0; i < cnt; i++) { s += '<span class="re-beat"></span>'; } return s || '&nbsp;'; }
      function draw() {
        if (k >= n) { g.put('<p class="re-word re-sen">' + E(c.words.join(',  ').replace(/-/g, '\u00b7')) + '</p>', true); return; }
        var w = c.words[k];
        g.put('<div><button class="btn re-card" data-act="hear">' + E(hint ? w.replace(/-/g, ' \u00b7 ') : w.replace(/-/g, '')) + ' <span class="re-spk">&#128266;</span></button></div>' +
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
          fb(I.t(T('Not yet. Say each chunk and tap once for each.', 'Hindi pa. Bigkasin ang bawat piraso at pumalo nang isang beses sa bawat isa.')));
        }
      });
      draw();
    });
  }

  /* teach: the player is the teacher. Whoosh reads the word on the card; was it right?
     { p, rounds:[['ship','chip'], ['thin','thin']] }  [the word shown, what Whoosh says] */
  function teach(c) {
    return game(c, function (g, api) {
      var k = 0, n = c.rounds.length, lock = false;
      function draw() {
        if (k >= n) { g.put('<div class="stage small">' + WHOOSH + '</div>', true); return; }
        lock = false; g.miss = false;
        g.put('<div class="re-card re-show">' + E(c.rounds[k][0]) + '</div>' +
          '<div><button class="btn hear re-hear" data-act="hear">&#128266; ' + E(I.t(T('Hear Whoosh read it', 'Pakinggan ang basa ni Whoosh'))) + '</button></div>' +
          '<div><button class="btn re-ok" data-act="judge" data-v="1">&#128077; ' + E(I.t(T('Yes, that is it!', 'Oo, tama!'))) + '</button>' +
          '<button class="btn re-ok" data-act="judge" data-v="0">&#9995; ' + E(I.t(T('Not yet. Try again!', 'Hindi pa. Ulitin mo!'))) + '</button></div>');
      }
      api.on('hear', function () { if (k < n) { sayEn(c.rounds[k][1]); } });
      api.on('judge', function (b) {
        if (lock || k >= n) { return; }
        var r = c.rounds[k], same = r[0] === r[1];
        if ((b.getAttribute('data-v') === '1') === same) {
          lock = true; sayEn(r[0]);
          fb(same ? I.t(T('Yes! Whoosh read it right:', 'Tama! Nabasa ito ni Whoosh:')) + ' ' + r[0] : I.t(T('Good catch! It says', 'Ang galing! Ang basa nito ay')) + ' \u201c' + r[0] + '\u201d.', true);
          k++; g.later(draw, 1900);
        } else { g.bad(); shake(b); fb(I.t(T('Look at the word. Listen to Whoosh again.', 'Tingnan ang salita. Pakinggan ulit si Whoosh.'))); }
      });
      draw();
    });
  }

  /* wand: tap a short word to give it the magic e and hear how it changes.
     { p, rounds:[['kite', 'kit', 'cap', 'hop'], ...] }  [the word needed, then short words; one of them + e makes it] */
  function wand(c) {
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

  /* ---------- chapter 1: sh and ch ---------- */
  var ch1 = {
    id: 'en-shore',
    title: T('The Shell Shore', 'Ang Dalampasigan ng mga Kabibe'),
    scenes: [
      S('Tala', A.shelf, 'This is the English Shelf, {name}. Meet Buklat the bookworm. He takes care of it.',
        'Ito ang Estante ng Ingles, {name}. Kilalanin si Buklat, ang uod na nag-aalaga rito.'),
      S('Buklat', A.buklat, 'Oh dear! My best book, "Shan and Chip", is empty. All its pages are gone!',
        'Naku! Wala nang laman ang paborito kong aklat na "Shan and Chip". Nawala ang lahat ng pahina!'),
      S('Whoosh', WHOOSH, 'Whoosh! I am Whoosh the wind. I took the pages. Catch me if you can!',
        'Wuush! Ako si Whoosh, ang hangin. Kinuha ko ang mga pahina. Habulin mo ako kung kaya mo!'),
      tap({ skin: 'stones', goal: 129408,
        p: T('Page 1 flew to the shore! Listen. Then hop on the stone with that word.', 'Lumipad ang Pahina 1 sa dalampasigan! Makinig. Tapos tumalon sa batong may salitang iyon.'),
        win: T('You crossed the water!', 'Nakatawid ka sa tubig!'),
        rounds: [['ship', 'chip', 'sip'], ['chop', 'shop', 'hop'], ['shin', 'chin', 'tin'], ['much', 'mush', 'mud'], ['chat', 'sat', 'hat']] }),
      S('Kiko', A.kiko, 'I am Kiko the crab. I have your page! But my shells are all mixed up. Help me first?',
        'Ako si Kiko, ang alimango. Nasa akin ang pahina mo! Pero nagkahalo-halo ang mga kabibe ko. Tulungan mo muna ako?'),
      sort({ p: T('Tap the shell to hear its word. Does it have sh or ch? Put it in the right chest.', 'Pindutin ang kabibe para marinig ang salita. May sh ba o ch? Ilagay sa tamang baul.'),
        win: T('All the shells are home!', 'Nasa tamang lugar na ang lahat ng kabibe!'),
        bins: [{ l: 'sh' }, { l: 'ch' }],
        items: [['ship', 0], ['chin', 1], ['shop', 0], ['chip', 1], ['fish', 0], ['much', 1], ['shed', 0], ['rich', 1]] }),
      S('Kiko', A.kiko, 'Thank you! Oh no. A wave washed some ink off the page. Can you put the sounds back?',
        'Salamat! Naku. Nabura ng alon ang ilang tinta sa pahina. Maibabalik mo ba ang mga tunog?'),
      fill({ p: T('Tap the picture to hear the word. Then pick the missing sound.', 'Pindutin ang larawan para marinig ang salita. Tapos piliin ang nawawalang tunog.'),
        win: T('The ink is back!', 'Bumalik na ang tinta!'), o: ['sh', 'ch', 's'],
        rounds: [{ pic: 128674, pre: '', post: 'ip', a: 'sh' }, { pic: 128037, pre: '', post: 'ick', a: 'ch' }, { pic: 128031, pre: 'fi', post: '', a: 'sh' },
          { pic: 127839, pre: '', post: 'ips', a: 'ch' }, { pic: 128026, pre: '', post: 'ell', a: 'sh' }] }),
      doIt({ p: T('Kiko wants to play first! Read the note. Then do what it says.', 'Gusto munang maglaro ni Kiko! Basahin ang sulat. Tapos gawin ang sinasabi nito.'),
        win: T('Kiko claps his claws!', 'Pumapalakpak ang mga sipit ni Kiko!'),
        things: [{ k: 'ship', pic: '&#128674;' }, { k: 'fish', pic: '&#128031;' }, { k: 'shell', pic: '&#128026;' }, { k: 'chick', pic: '&#128037;' }, { k: 'chips', pic: '&#127839;' }, { k: 'shop', pic: '&#127978;' }],
        steps: [['Tap the fish.', 'fish'], ['Tap the shop.', 'shop'], ['Tap the chips.', 'chips'], ['Tap the ship.', 'ship'], ['Tap the shell.', 'shell']] }),
      order({ p: T('Here is Page 1! But its first line fell apart. Tap the words in order.', 'Heto ang Pahina 1! Pero nagkahiwa-hiwalay ang unang linya. Pindutin ang mga salita nang sunod-sunod.'),
        win: T('The line is fixed!', 'Buo na ulit ang linya!'), s: 'Shan has a ship.', x: ['chip', 'shop'] }),
      page({ n: 1, key: 'c1',
        q: T('Imagine you are Shan. What would you do?', 'Isipin mong ikaw si Shan. Ano ang gagawin mo?'),
        opts: [
          { l: 'Fish for Chip.', set: 'fish', r: T('So kind! Shan gets her rod to fish for Chip.', 'Ang bait! Kukunin ni Shan ang pamingwit para kay Chip.') },
          { l: 'Get chips in the shop.', set: 'chips', r: T('Yum! Shan runs to get chips for Chip.', 'Sarap! Tatakbo si Shan para ikuha ng chips si Chip.') },
          { l: 'Shut the shop.', no: true, r: T('But Chip still has no lunch! Read the page again.', 'Pero wala pa ring pagkain si Chip! Basahin ulit ang pahina.') }] }),
      feel(A.buklat, 'Page 1 is back in the book! Imagine you are Buklat. How do you feel?', 'Nakabalik na ang Pahina 1 sa aklat! Isipin mong ikaw si Buklat. Ano ang nararamdaman mo?', [
        ['Relieved', 'Nakahinga nang maluwag', 'Relieved! His book is not empty now.', 'Nakahinga nang maluwag! May laman na ulit ang aklat niya.'],
        ['Hopeful', 'Umaasa', 'Hopeful! Maybe all the pages can come home.', 'Umaasa! Baka makauwi ang lahat ng pahina.'],
        ['Grateful', 'Nagpapasalamat', 'Grateful! Buklat is so glad you came.', 'Nagpapasalamat! Tuwang-tuwa si Buklat na dumating ka.']]),
      S('Whoosh', WHOOSH, 'Hee hee! You got one page. But Page 2 is up on the thin path. You will never get it!',
        'Hi hi! Isang pahina pa lang iyan. Nasa makitid na daan sa itaas ang Pahina 2. Hindi mo iyon makukuha!')
    ]
  };

  /* ---------- chapter 2: th, quiet (thin) and buzzing (this) ---------- */
  var ch2 = {
    id: 'en-path',
    title: T('The Thin Path', 'Ang Makitid na Daan'),
    scenes: [
      IF('c1', 'fish', {
        fish: S('Buklat', A.buklat, 'Page 1 is in the book! Shan got a fish for Chip. Now, where is Page 2?', 'Nasa aklat na ang Pahina 1! Ikinuha ni Shan ng isda si Chip. Nasaan naman kaya ang Pahina 2?'),
        chips: S('Buklat', A.buklat, 'Page 1 is in the book! Shan got chips for Chip. Now, where is Page 2?', 'Nasa aklat na ang Pahina 1! Ikinuha ni Shan ng chips si Chip. Nasaan naman kaya ang Pahina 2?') }),
      S('Tala', null, 'Whoosh went up the hill. The path is thin, and its planks have words. Listen well!',
        'Umakyat si Whoosh sa burol. Makitid ang daan, at may mga salita ang mga tabla. Makinig nang mabuti!'),
      tap({ skin: 'planks', goal: 9968,
        p: T('For th, peek your tongue out a little. Listen. Then step on the plank with that word.', 'Para sa th, ilabas nang kaunti ang dila. Makinig. Tapos tumapak sa tablang may salitang iyon.'),
        win: T('You are up the hill!', 'Nasa itaas ka na ng burol!'),
        rounds: [['thin', 'tin', 'chin'], ['thick', 'tick', 'chick'], ['then', 'ten', 'den'], ['path', 'pat', 'pass'], ['with', 'wish', 'wit'], ['bath', 'bat', 'bash']] }),
      S('Beth', A.beth, 'I am Beth the moth. I make cloth. Whoosh left a page in my thread! Help me sort, and it is yours.',
        'Ako si Beth, ang gamugamo. Gumagawa ako ng tela. Iniwan ni Whoosh ang isang pahina sa sinulid ko! Tulungan mo akong mag-ayos, at sa iyo na ito.'),
      sort({ p: T('Put your hand on your neck and say the word. Is it quiet like thin? Or does it buzz like this?', 'Ilagay ang kamay sa leeg at sabihin ang salita. Tahimik ba gaya ng thin? O umuugong gaya ng this?'),
        win: T('Beth\'s thread is sorted!', 'Ayos na ang sinulid ni Beth!'),
        hint: T('Feel your neck. Does it buzz?', 'Damhin ang leeg. Umuugong ba?'),
        bins: [{ l: 'thin', i: '&#127811;' }, { l: 'this', i: '&#128029;' }],
        items: [['thick', 0], ['that', 1], ['bath', 0], ['then', 1], ['path', 0], ['them', 1], ['moth', 0], ['the', 1]] }),
      fill({ p: T('Some words in the cloth lost a sound. Listen to the line. Pick the sound that fits.', 'May mga salita sa tela na nawalan ng tunog. Pakinggan ang linya. Piliin ang tamang tunog.'),
        win: T('The cloth is whole again!', 'Buo na ulit ang tela!'), o: ['th', 'sh', 'ch'],
        rounds: [{ pre: 'Beth had a ba', post: '.', a: 'th' }, { pre: 'I wi', post: ' I had a fish.', a: 'sh' }, { pre: 'Shan is wi', post: ' Chip.', a: 'th' },
          { pre: 'A ', post: 'ick sat on that log.', a: 'ch' }, { pre: 'The pa', post: ' is thin.', a: 'th' }] }),
      doIt({ p: T('Beth shows you her things. Read the note. Tap the right one.', 'Ipinapakita ni Beth ang mga gamit niya. Basahin ang sulat. Pindutin ang tama.'),
        win: T('Beth flaps her wings!', 'Ipinapagaspas ni Beth ang mga pakpak niya!'),
        things: [{ k: 'a', pic: '&#128031;', c: 're-thin' }, { k: 'b', pic: '&#128031;', c: 're-thick' }, { k: 'c', pic: '&#128674;', c: 're-thin' }, { k: 'd', pic: '&#128674;', c: 're-thick' }],
        steps: [['Tap the thin fish.', 'a'], ['Tap the thick ship.', 'd'], ['Tap the thick fish.', 'b'], ['Tap the thin ship.', 'c']] }),
      order({ p: T('Beth gives you Page 2! Mend its torn line. Tap the words in order.', 'Ibinigay ni Beth ang Pahina 2! Ayusin ang punit na linya. Pindutin ang mga salita nang sunod-sunod.'),
        win: T('The line is fixed!', 'Buo na ulit ang linya!'), s: 'This path is thin.', x: ['tin', 'That'] }),
      page({ n: 2, key: 'c2',
        q: T('Imagine you are on that path. What would you do?', 'Isipin mong nasa daang iyon ka. Ano ang gagawin mo?'),
        opts: [
          { l: 'Hop on the log, then hop off.', set: 'hop', r: T('Brave! Hop, hop, and they are past the log.', 'Ang tapang! Talon, talon, at nalampasan nila ang troso.') },
          { l: 'Chop that thick log.', set: 'chop', r: T('Strong! Chop, chop, and the path is open.', 'Ang lakas! Sibak, sibak, at bukas na ang daan.') },
          { l: 'Get in a bath.', no: true, r: T('A bath? The thick log is still on the path! Try again.', 'Maligo? Nasa daan pa rin ang malaking troso! Subukan ulit.') }] }),
      feel(A.beth, 'Beth shared her page with you. Imagine you are Beth. How does it feel to help a friend?', 'Ibinahagi ni Beth ang pahina sa iyo. Isipin mong ikaw si Beth. Ano ang pakiramdam kapag tumutulong sa kaibigan?', [
        ['Proud', 'Ipinagmamalaki', 'Proud! Beth did a good thing.', 'Dapat lang! Mabuti ang ginawa ni Beth.'],
        ['Warm inside', 'Magaan ang loob', 'Warm inside! Helping feels cozy.', 'Magaan ang loob! Masarap sa pakiramdam ang tumulong.'],
        ['Cheerful', 'Masigla', 'Cheerful! Beth hums as she works.', 'Masigla! Humuhuni si Beth habang nagtatrabaho.']]),
      S('Whoosh', WHOOSH, 'Two pages? Hmph! I hid Page 3 at the dock. Which rock? I will not tell!',
        'Dalawang pahina na? Hmp! Itinago ko ang Pahina 3 sa pantalan. Aling bato? Hindi ko sasabihin!')
    ]
  };

  /* ---------- chapter 3: wh, ck, ng ---------- */
  var ch3 = {
    id: 'en-dock',
    title: T('The Singing Dock', 'Ang Umaawit na Pantalan'),
    scenes: [
      IF('c2', 'hop', {
        hop: S('Buklat', A.buklat, 'Page 2 is in! Shan and Chip hopped over the log. Two pages are home.', 'Nasa aklat na ang Pahina 2! Tinalunan nina Shan at Chip ang troso. Dalawang pahina na ang nakauwi.'),
        chop: S('Buklat', A.buklat, 'Page 2 is in! Shan and Chip chopped the log. Two pages are home.', 'Nasa aklat na ang Pahina 2! Sinibak nina Shan at Chip ang troso. Dalawang pahina na ang nakauwi.') }),
      S('Tala', null, 'This is the dock. Whoosh hid Page 3 here. Ring the bell with the word you hear!',
        'Ito ang pantalan. Dito itinago ni Whoosh ang Pahina 3. Patunugin ang kampanang may salitang maririnig mo!'),
      tap({ skin: 'bells', goal: 128276,
        p: T('Listen. Then ring the bell with that word.', 'Makinig. Tapos patunugin ang kampanang may salitang iyon.'),
        win: T('Ding, dong! You are at the end of the dock.', 'Ding, dong! Nasa dulo ka na ng pantalan.'),
        rounds: [['sing', 'sick', 'sit'], ['long', 'lock', 'log'], ['king', 'kick', 'kin'], ['when', 'hen', 'then'], ['whip', 'ship', 'chip'], ['duck', 'dug', 'dung']] }),
      S('Ping', A.ping, 'I am Ping the kingfisher. Whoosh locked your page in my chest! The keys are under these cards.',
        'Ako si Ping, ang ibong kingfisher. Ikinandado ni Whoosh ang pahina mo sa baul ko! Nasa ilalim ng mga kard na ito ang mga susi.'),
      memo({ p: T('Flip two cards. Match each word with its picture.', 'Baligtarin ang dalawang kard. Itugma ang bawat salita sa larawan nito.'),
        win: T('You found all the keys!', 'Nahanap mo ang lahat ng susi!'),
        pairs: [['lock', 128274], ['ring', 128141], ['king', 128081], ['song', 127925], ['chick', 128037]] }),
      fill({ p: T('The lock has letter wheels. Tap the picture to hear it. Then pick the ending.', 'May mga gulong ng titik ang kandado. Pindutin ang larawan para marinig. Tapos piliin ang dulo.'),
        win: T('Click! The chest is open.', 'Klik! Bukas na ang baul.'), o: ['ck', 'ng', 'sh'],
        rounds: [{ pic: 128274, pre: 'lo', post: '', a: 'ck' }, { pic: 128141, pre: 'ri', post: '', a: 'ng' }, { pic: 128031, pre: 'fi', post: '', a: 'sh' },
          { pic: 128081, pre: 'ki', post: '', a: 'ng' }, { pic: 127925, pre: 'so', post: '', a: 'ng' }] }),
      S('Whoosh', WHOOSH, 'You opened it? Fine! But first you must answer my questions. What? When? Which?',
        'Nabuksan mo? Sige na nga! Pero sagutin mo muna ang mga tanong ko. What? When? Which?'),
      doIt({ p: T('Whoosh asks you questions. Read each one. Tap the answer.', 'May mga tanong si Whoosh. Basahin ang bawat isa. Pindutin ang sagot.'),
        win: T('Whoosh has no more questions!', 'Wala nang maitanong si Whoosh!'),
        things: [{ k: 'bell', pic: '&#128276;' }, { k: 'long', pic: '&#128031;', c: 're-long' }, { k: 'fish', pic: '&#128031;', c: 're-far' }, { k: 'bird', pic: '&#128038;' }, { k: 'door', pic: '&#128682;' }, { k: 'crown', pic: '&#128081;' }],
        steps: [['Which thing can ring?', 'bell'], ['Which fish is long?', 'long'], ['What can sing a song?', 'bird'], ['What has a lock?', 'door'], ['What is on a king?', 'crown']] }),
      order({ p: T('Page 3 is yours! Mend its torn line. Tap the words in order.', 'Sa iyo na ang Pahina 3! Ayusin ang punit na linya. Pindutin ang mga salita nang sunod-sunod.'),
        win: T('The line is fixed!', 'Buo na ulit ang linya!'), s: 'Sing me a long song.', x: ['sang', 'lock'] }),
      page({ n: 3, key: 'c3',
        q: T('Imagine you are Shan. What would you do?', 'Isipin mong ikaw si Shan. Ano ang gagawin mo?'),
        opts: [
          { l: 'Sing a long song.', set: 'long', r: T('Shan sings a long, long song. The king duck sways!', 'Umawit si Shan ng mahabang-mahabang awit. Umiindayog ang haring bibe!') },
          { l: 'Ring a bell and sing.', set: 'bell', r: T('Ding, dong! Shan rings a bell and sings.', 'Ding, dong! Nagpatunog si Shan ng kampana at umawit.') },
          { l: 'Kick the rock.', no: true, r: T('Ouch! The king duck asked for a song. Try again.', 'Aray! Awit ang hiling ng haring bibe. Subukan ulit.') }] }),
      feel(WHOOSH, 'Whoosh keeps taking the pages. Imagine you are Whoosh. Why would you do that?', 'Kuha nang kuha si Whoosh ng mga pahina. Isipin mong ikaw si Whoosh. Bakit mo kaya iyon gagawin?', [
        ['To play a game', 'Para makipaglaro', 'Maybe! Whoosh does love a chase.', 'Baka nga! Mahilig si Whoosh sa habulan.'],
        ['I feel lonely', 'Nalulungkot ako dahil mag-isa', 'Maybe! A wind has no one to sit with.', 'Baka nga! Walang katabi ang hangin.'],
        ['I want a story too', 'Gusto ko rin ng kuwento', 'Maybe! Let us keep that in mind.', 'Baka nga! Tandaan natin iyan.']]),
      S('Tala', null, 'Three pages are back! Whoosh blew off to the pond. I can hear drums there...',
        'Tatlong pahina na ang nakabalik! Lumipad si Whoosh papunta sa lawa-lawaan. May naririnig akong mga tambol doon...')
    ]
  };

  /* ---------- chapter 4: consonant blends ---------- */
  var ch4 = {
    id: 'en-pond',
    title: T('The Paint Pond', 'Ang Lawa ng Pintura'),
    scenes: [
      IF('c3', 'long', {
        long: S('Buklat', A.buklat, 'Page 3 is in! Shan sang a long song for the king duck. Three pages are home.', 'Nasa aklat na ang Pahina 3! Umawit si Shan ng mahabang awit para sa haring bibe. Tatlong pahina na ang nakauwi.'),
        bell: S('Buklat', A.buklat, 'Page 3 is in! Shan rang a bell and sang for the king duck. Three pages are home.', 'Nasa aklat na ang Pahina 3! Nagpatunog si Shan ng kampana at umawit para sa haring bibe. Tatlong pahina na ang nakauwi.') }),
      S('Tala', null, 'This is the pond. Its lily pads have words with two sounds stuck together, like st in step.',
        'Ito ang lawa. May mga salita ang mga dahon ng liryo na may dalawang tunog na magkadikit, gaya ng st sa step.'),
      tap({ skin: 'pads', goal: 128012,
        p: T('Listen for both sounds at the start. Then hop on the lily pad with that word.', 'Pakinggan ang dalawang tunog sa simula. Tapos tumalon sa dahong may salitang iyon.'),
        win: T('Splash! You crossed the pond.', 'Splash! Nakatawid ka sa lawa.'),
        rounds: [['stop', 'top', 'shop'], ['clap', 'cap', 'lap'], ['frog', 'fog', 'from'], ['drip', 'dip', 'trip'], ['slip', 'sip', 'ship'], ['black', 'back', 'block']] }),
      S('Skip', A.skip, 'I am Skip the snail. I am slow, but I paint fast! Whoosh blew the colors out of my pots. Help me paint?',
        'Ako si Skip, ang suso. Mabagal ako, pero mabilis akong magpinta! Hinipan ni Whoosh ang mga kulay sa mga lata ko. Tulungan mo akong magpinta?'),
      paint({ p: T('Read the line. Tap the pot with that color word. Then tap the thing to paint.', 'Basahin ang linya. Pindutin ang latang may salita ng kulay na iyon. Tapos pindutin ang pipintahan.'),
        win: T('What bright colors!', 'Ang titingkad ng mga kulay!'),
        pots: ['black', 'pink', 'red'], objs: ['flag', 'dress', 'drum', 'tent'],
        steps: [['Paint the flag red.', 'flag', 'red'], ['Paint the dress pink.', 'dress', 'pink'], ['Paint the drum black.', 'drum', 'black'], ['Paint the tent pink.', 'tent', 'pink']] }),
      fill({ p: T('Skip\'s labels lost their first sounds. Tap the picture to hear it. Pick the start of the word.', 'Nawala ang mga unang tunog sa mga etiketa ni Skip. Pindutin ang larawan para marinig. Piliin ang simula ng salita.'),
        win: T('Every label is fixed!', 'Ayos na ang lahat ng etiketa!'),
        rounds: [{ pic: 128056, pre: '', post: 'og', a: 'fr', o: ['fr', 'fl', 'f'] }, { pic: 128681, pre: '', post: 'ag', a: 'fl', o: ['fl', 'fr', 'f'] },
          { pic: 128087, pre: '', post: 'ess', a: 'dr', o: ['dr', 'tr', 'd'] }, { pic: 129408, pre: '', post: 'ab', a: 'cr', o: ['cr', 'gr', 'c'] },
          { pic: 127946, pre: '', post: 'im', a: 'sw', o: ['sw', 'sl', 's'] }] }),
      S('Skip', A.skip, 'Now, a dance show! I am too slow to dance. Read my cards and do the moves for me!',
        'Ngayon, sayawan naman! Masyado akong mabagal para sumayaw. Basahin ang mga kard ko at ikaw ang gumalaw para sa akin!'),
      doIt({ hero: true, p: T('Read the card. Tap the move, and you will do it!', 'Basahin ang kard. Pindutin ang galaw, at gagawin mo ito!'),
        win: T('What a dancer! Skip cheers.', 'Ang galing sumayaw! Naghihiyawan si Skip.'),
        things: [{ k: 'clap', pic: '&#128079;' }, { k: 'spin', pic: '&#127744;' }, { k: 'jump', pic: '&#9195;' }, { k: 'stop', pic: '&#9995;' }, { k: 'swim', pic: '&#127946;' }, { k: 'step', pic: '&#128099;' }],
        steps: [['Clap!', 'clap'], ['Spin!', 'spin'], ['Jump!', 'jump'], ['Step, step!', 'step'], ['Swim!', 'swim'], ['Stop!', 'stop']] }),
      order({ p: T('Skip slides Page 4 to you! Mend its torn line. Tap the words in order.', 'Iniabot ni Skip ang Pahina 4! Ayusin ang punit na linya. Pindutin ang mga salita nang sunod-sunod.'),
        win: T('The line is fixed!', 'Buo na ulit ang linya!'), s: 'The frog band had a flat drum.', x: ['fat', 'bad'] }),
      page({ n: 4, key: 'c4',
        q: T('Imagine you are Shan. How would you help the frog band?', 'Isipin mong ikaw si Shan. Paano mo tutulungan ang banda ng mga palaka?'),
        opts: [
          { l: 'Clap and stomp. Be the drum!', set: 'clap', r: T('Clap, stomp, clap! Shan is the drum now.', 'Palakpak, padyak, palakpak! Si Shan na ang tambol.') },
          { l: 'Fix the split with a strap.', set: 'fix', r: T('Snap! The strap holds. The drum is fixed.', 'Ayos! Kumapit ang tali. Buo na ang tambol.') },
          { l: 'Stop and nap.', no: true, r: T('A nap? The frog band still needs help! Try again.', 'Matulog? Kailangan pa rin ng tulong ng banda! Subukan ulit.') }] }),
      feel(em(128056), 'The best drum split just before the big day. Imagine you are Fran the frog. How do you feel?', 'Nasira ang pinakamagandang tambol bago ang malaking araw. Isipin mong ikaw si Fran na palaka. Ano ang nararamdaman mo?', [
        ['Worried', 'Nag-aalala', 'Worried. What if the band cannot play?', 'Nag-aalala. Paano kung hindi makatugtog ang banda?'],
        ['Frustrated', 'Naiinis', 'Frustrated. It broke at the worst time!', 'Naiinis. Ngayon pa talaga nasira!'],
        ['Nervous', 'Kinakabahan', 'Nervous. It helps when a friend steps in.', 'Kinakabahan. Buti na lang may kaibigang tumulong.']]),
      S('Whoosh', WHOOSH, 'Four pages! You are fast. But can you skate? Page 5 is down Skate Lane, by the bay!',
        'Apat na pahina na! Ang bilis mo. Pero marunong ka bang mag-skate? Nasa dulo ng Skate Lane ang Pahina 5, sa may look!')
    ]
  };

  /* ---------- chapter 5: long vowels (magic e, ee, ai/ay, oa) ---------- */
  var ch5 = {
    id: 'en-bay',
    title: T('Skate Lane', 'Skate Lane'),
    scenes: [
      IF('c4', 'clap', {
        clap: S('Buklat', A.buklat, 'Page 4 is in! Shan clapped and stomped like a drum. Half of the book is back!', 'Nasa aklat na ang Pahina 4! Pumalakpak at pumadyak si Shan na parang tambol. Kalahati na ng aklat ang nakabalik!'),
        fix: S('Buklat', A.buklat, 'Page 4 is in! Shan fixed the drum with a strap. Half of the book is back!', 'Nasa aklat na ang Pahina 4! Inayos ni Shan ang tambol gamit ang tali. Kalahati na ng aklat ang nakabalik!') }),
      S('Tala', A.spark, 'Meet the magic e, {name}. It sits at the end of a word and stays quiet. But it makes the vowel say its name!',
        'Kilalanin ang magic e, {name}. Nasa dulo ito ng salita at tahimik. Pero dahil dito, binibigkas ng patinig ang sarili nitong pangalan!'),
      wand({ p: T('Listen to the word you need. Tap a short word to give it the magic e.', 'Pakinggan ang salitang kailangan. Pindutin ang maikling salita para bigyan ito ng magic e.'),
        win: T('The magic e did it!', 'Nagawa ng magic e!'),
        rounds: [['kite', 'kit', 'cap', 'hop'], ['cape', 'cap', 'cub', 'pin'], ['hope', 'hop', 'hat', 'rid'], ['ride', 'rid', 'rod', 'cut'], ['cube', 'cub', 'cap', 'tub'], ['pine', 'pin', 'pan', 'man']] }),
      tap({ skin: 'ramps', goal: 128011,
        p: T('Now skate down Skate Lane! Listen. Then roll up the ramp with that word.', 'Mag-skate na pababa ng Skate Lane! Makinig. Tapos umakyat sa rampang may salitang iyon.'),
        win: T('What a ride! You are at the bay.', 'Ang saya! Nasa look ka na.'),
        rounds: [['cape', 'cap', 'cop'], ['kite', 'kit', 'Kate'], ['sheep', 'ship', 'shape'], ['rain', 'ran', 'run'], ['goat', 'got', 'gate'], ['white', 'wit', 'wheat']] }),
      S('Jade', A.jade, 'I am Jade the whale. Your page is stuck on my tail! But I am so hungry. Feed me some words first?',
        'Ako si Jade, ang balyena. Nakadikit sa buntot ko ang pahina mo! Pero gutom na gutom ako. Pakainin mo muna ako ng mga salita?'),
      fill({ p: T('Jade eats words with two vowels side by side. Tap the picture to hear it. Pick the vowels.', 'Kumakain si Jade ng mga salitang may dalawang patinig na magkatabi. Pindutin ang larawan para marinig. Piliin ang mga patinig.'),
        win: T('Yum! Jade is full.', 'Sarap! Busog na si Jade.'), o: ['ee', 'ai', 'oa'],
        rounds: [{ pic: 127795, pre: 'tr', post: '', a: 'ee' }, { pic: 9973, pre: 'b', post: 't', a: 'oa' }, { pic: 9748, pre: 'r', post: 'n', a: 'ai' },
          { pic: 128017, pre: 'sh', post: 'p', a: 'ee' }, { pic: 128016, pre: 'g', post: 't', a: 'oa' }] }),
      memo({ p: T('Jade hid treats under the cards! Flip two. Match each word with its picture.', 'Nagtago si Jade ng mga regalo sa ilalim ng mga kard! Baligtarin ang dalawa. Itugma ang bawat salita sa larawan nito.'),
        win: T('You found every treat!', 'Nahanap mo ang lahat!'),
        pairs: [['cake', 127874], ['bike', 128690], ['rose', 127801], ['whale', 128011], ['snail', 128012]] }),
      paint({ p: T('Jade wants a show on the bay! Read the line. Tap the paint pot, then the thing.', 'Gusto ni Jade ng palabas sa look! Basahin ang linya. Pindutin ang lata ng pintura, tapos ang bagay.'),
        win: T('The bay looks so bright!', 'Ang liwanag na ng look!'),
        pots: ['green', 'gray', 'white'], objs: ['skate', 'kite', 'boat'],
        steps: [['Paint the skate green.', 'skate', 'green'], ['Paint the boat gray.', 'boat', 'gray'], ['Paint the kite white.', 'kite', 'white']] }),
      order({ p: T('Jade flips Page 5 to you! Mend its torn line. Tap the words in order.', 'Inihagis ni Jade ang Pahina 5 sa iyo! Ayusin ang punit na linya. Pindutin ang mga salita nang sunod-sunod.'),
        win: T('The line is fixed!', 'Buo na ulit ang linya!'), s: 'The road to the lake was steep.', x: ['step', 'lack'] }),
      page({ n: 5, key: 'c5',
        q: T('Imagine you are Shan. What would you do?', 'Isipin mong ikaw si Shan. Ano ang gagawin mo?'),
        opts: [
          { l: 'Skate so fast!', set: 'skates', r: T('Zoom! Shan skates down the steep road.', 'Suuum! Nag-skate si Shan pababa ng matarik na daan.') },
          { l: 'Ride the bike.', set: 'bike', r: T('Whee! Shan rides the bike, and Chip holds on tight.', 'Wiii! Nagbisikleta si Shan, at kumapit nang mahigpit si Chip.') },
          { l: 'Take a nap in the shade.', no: true, r: T('But they are late! No time to sleep. Try again.', 'Pero huli na sila! Walang oras para matulog. Subukan ulit.') }] }),
      feel(null, 'Imagine you race down a steep road on wheels. How would you feel?', 'Isipin mong humaharurot ka pababa ng matarik na daan. Ano ang mararamdaman mo?', [
        ['Thrilled', 'Tuwang-tuwa', 'Thrilled! The wind is in your hair.', 'Tuwang-tuwa! Humahampas ang hangin sa buhok mo.'],
        ['A bit scared', 'Medyo takot', 'A bit scared. That is okay. Brave people feel that too.', 'Medyo takot. Ayos lang iyan. Nararamdaman din iyan ng matatapang.'],
        ['Free', 'Malaya', 'Free! Like a kite in the sky.', 'Malaya! Parang saranggola sa langit.']]),
      S('Whoosh', WHOOSH, 'Five pages... You read so well. I wish I could... oh, never mind! Page 6 is at the picnic hill!',
        'Limang pahina na... Ang galing mong bumasa. Sana ako rin... ay, wala! Nasa burol ng piknik ang Pahina 6!')
    ]
  };

  /* ---------- chapter 6: long words in chunks ---------- */
  var ch6 = {
    id: 'en-hill',
    title: T('Picnic Hill', 'Ang Burol ng Piknik'),
    scenes: [
      IF('c5', 'skates', {
        skates: S('Buklat', A.buklat, 'Page 5 is in! Shan skated down the steep road. Now for Page 6!', 'Nasa aklat na ang Pahina 5! Nag-skate si Shan pababa ng matarik na daan. Pahina 6 naman!'),
        bike: S('Buklat', A.buklat, 'Page 5 is in! Shan rode the bike down the steep road. Now for Page 6!', 'Nasa aklat na ang Pahina 5! Nagbisikleta si Shan pababa ng matarik na daan. Pahina 6 naman!') }),
      S('Tala', null, 'Long words look hard, {name}. Here is a trick: chop them into small chunks. Each chunk has a vowel.',
        'Mukhang mahirap ang mahahabang salita, {name}. Heto ang paraan: hatiin sa maliliit na piraso. May patinig ang bawat piraso.'),
      chop({ p: T('Chop each long word into chunks. Tap between two letters to cut there.', 'Hatiin ang bawat mahabang salita. Pindutin ang pagitan ng dalawang titik para hatiin doon.'),
        win: T('Chop, chop! Now they are easy to read.', 'Hati, hati! Madali na silang basahin.'),
        words: ['sun-set', 'bas-ket', 'rab-bit', 'pic-nic', 'bad-min-ton', 'fan-tas-tic'] }),
      S('Rocket', A.rocket, 'I am Rocket the rabbit. Welcome to my picnic! Can you hear the beats in a word? My drum will tell.',
        'Ako si Rocket, ang kuneho. Tuloy sa piknik ko! Naririnig mo ba ang mga kumpas sa isang salita? Malalaman natin sa tambol ko.'),
      drum({ p: T('Tap the word to hear it. Tap the drum once for each chunk. Then tap Done.', 'Pindutin ang salita para marinig. Paluin ang tambol nang isang beses sa bawat piraso. Tapos pindutin ang Tapos na.'),
        win: T('You have the beat!', 'Kuha mo ang kumpas!'),
        words: ['chick', 'pic-nic', 'bad-min-ton', 'skate-board', 'vol-ley-ball', 'mu-sic'] }),
      fill({ p: T('Rocket\'s picnic words broke in two! Tap the picture to hear it. Pick the other half.', 'Nahati sa dalawa ang mga salita ni Rocket! Pindutin ang larawan para marinig. Piliin ang kabilang kalahati.'),
        win: T('The words are whole again!', 'Buo na ulit ang mga salita!'),
        rounds: [{ pic: 127749, pre: 'sun', post: '', a: 'set', o: ['set', 'tub', 'pack'] }, { pic: 128705, pre: 'bath', post: '', a: 'tub', o: ['tub', 'set', 'cake'] },
          { pic: 127890, pre: 'back', post: '', a: 'pack', o: ['pack', 'set', 'time'] }, { pic: 127856, pre: 'cup', post: '', a: 'cake', o: ['cake', 'tub', 'pack'] },
          { pic: 127769, pre: 'bed', post: '', a: 'time', o: ['time', 'cake', 'set'] }] }),
      order({ p: T('A badminton rally! Listen to the word. Hit its chunks back in order.', 'Laro ng badminton! Pakinggan ang salita. Ibalik ang mga piraso nito nang sunod-sunod.'),
        win: T('Smash! What a rally.', 'Smash! Ang galing.'), s: 'badminton', w: ['bad', 'min', 'ton'], x: ['bat', 'mit', 'tin'] }),
      doIt({ p: T('Rocket packs for the picnic. Read the note in chunks. Tap what he needs.', 'Nag-iimpake si Rocket para sa piknik. Basahin ang sulat nang pira-piraso. Pindutin ang kailangan niya.'),
        win: T('The basket is packed!', 'Puno na ang basket!'),
        things: [{ k: 'rabbit', pic: '&#128048;' }, { k: 'rocket', pic: '&#128640;' }, { k: 'ticket', pic: '&#127915;' }, { k: 'kitten', pic: '&#128049;' }, { k: 'pumpkin', pic: '&#127875;' }, { k: 'banana', pic: '&#127820;' }, { k: 'octopus', pic: '&#128025;' }, { k: 'umbrella', pic: '&#127746;' }],
        steps: [['Tap the ticket.', 'ticket'], ['Tap the rocket.', 'rocket'], ['Tap the kitten.', 'kitten'], ['Tap the pumpkin.', 'pumpkin'], ['Tap the umbrella.', 'umbrella'], ['Tap the octopus.', 'octopus']] }),
      order({ p: T('Rocket gives you Page 6! Mend its torn line. Tap the words in order.', 'Ibinigay ni Rocket ang Pahina 6! Ayusin ang punit na linya. Pindutin ang mga salita nang sunod-sunod.'),
        win: T('The line is fixed!', 'Buo na ulit ang linya!'), s: 'A rabbit had a ticket for Shan.', x: ['rocket', 'basket'] }),
      page({ n: 6, key: 'c6',
        q: T('Which contest will Shan pick? You choose!', 'Aling paligsahan ang pipiliin ni Shan? Ikaw ang pumili!'),
        opts: [
          { l: 'Badminton', set: 'badminton', r: T('Swish! Shan grabs a racket.', 'Swish! Dinampot ni Shan ang raketa.') },
          { l: 'Volleyball', set: 'volleyball', r: T('Bump, set, spike! Shan runs to the net.', 'Bump, set, spike! Tumakbo si Shan sa net.') },
          { l: 'A picnic in a basket', no: true, r: T('Yum! But a picnic is not a contest. Read the page again.', 'Sarap! Pero hindi paligsahan ang piknik. Basahin ulit ang pahina.') }] }),
      feel(null, 'Shan will play in front of everyone. Imagine you are Shan. How do you feel?', 'Maglalaro si Shan sa harap ng lahat. Isipin mong ikaw si Shan. Ano ang nararamdaman mo?', [
        ['Excited', 'Sabik', 'Excited! You cannot wait to start.', 'Sabik! Hindi ka na makapaghintay.'],
        ['Jittery', 'Kabado', 'Jittery. Butterflies in your tummy are normal.', 'Kabado. Normal lang ang kaba sa tiyan.'],
        ['Determined', 'Buo ang loob', 'Determined! You will try your best.', 'Buo ang loob! Gagawin mo ang makakaya mo.']]),
      S('Tala', null, 'Six pages! Only two are left. Whoosh flew off to the old station. It looked a little sad...',
        'Anim na pahina na! Dalawa na lang ang kulang. Lumipad si Whoosh sa lumang istasyon. Parang malungkot ito...')
    ]
  };

  /* ---------- chapter 7: -tion and the endings -ing, -ed, -er ---------- */
  var ch7 = {
    id: 'en-station',
    title: T('Celebration Station', 'Celebration Station'),
    scenes: [
      IF('c6', 'badminton', {
        badminton: S('Buklat', A.buklat, 'Page 6 is in! Shan picked badminton. I cannot wait to read what happens!', 'Nasa aklat na ang Pahina 6! Badminton ang pinili ni Shan. Gusto ko nang mabasa ang susunod!'),
        volleyball: S('Buklat', A.buklat, 'Page 6 is in! Shan picked volleyball. I cannot wait to read what happens!', 'Nasa aklat na ang Pahina 6! Volleyball ang pinili ni Shan. Gusto ko nang mabasa ang susunod!') }),
      S('Tala', A.station, 'This is the old station. See its signs? At the end of a word, the letters t-i-o-n say "shun". Sta-tion!',
        'Ito ang lumang istasyon. Kita mo ang mga karatula? Sa dulo ng salita, ang mga titik na t-i-o-n ay binibigkas na "shun". Sta-tion!'),
      fill({ p: T('The signs lost their endings. Listen to the word. Pick the ending that spells "shun".', 'Nawala ang dulo ng mga karatula. Pakinggan ang salita. Piliin ang dulong bumabaybay sa "shun".'),
        win: T('The signs are fixed!', 'Ayos na ang mga karatula!'), o: ['tion', 'shun', 'ton'],
        bad: T('It sounds close! But at the end of a word, we spell it t-i-o-n.', 'Malapit sa tunog! Pero sa dulo ng salita, t-i-o-n ang baybay.'),
        rounds: [{ pre: 'sta', post: '', a: 'tion' }, { pre: 'ac', post: '', a: 'tion' }, { pre: 'mo', post: '', a: 'tion' }, { pre: 'ques', post: '', a: 'tion' }, { pre: 'po', post: '', a: 'tion' }] }),
      S('Motion', A.motion, 'I am Motion the monkey. This is my station! A celebration is coming. Help me with the big words?',
        'Ako si Motion, ang unggoy. Istasyon ko ito! May paparating na pagdiriwang. Tulungan mo ako sa mahahabang salita?'),
      drum({ p: T('Big words! Tap the word to hear it. Drum once for each chunk. Then tap Done.', 'Mahahabang salita! Pindutin ang salita para marinig. Pumalo nang isang beses sa bawat piraso. Tapos pindutin ang Tapos na.'),
        win: T('Even the big words have a beat!', 'Kahit mahahabang salita, may kumpas!'),
        words: ['sta-tion', 'ques-tion', 'in-vi-ta-tion', 'dec-o-ra-tion', 'cel-e-bra-tion'] }),
      doIt({ p: T('Motion is getting ready. Read the note. Tap what it says.', 'Naghahanda si Motion. Basahin ang sulat. Pindutin ang sinasabi nito.'),
        win: T('The station is ready!', 'Handa na ang istasyon!'),
        things: [{ k: 'station', pic: '&#128649;' }, { k: 'question', pic: '&#10067;' }, { k: 'invitation', pic: '&#128140;' }, { k: 'decoration', pic: '&#127880;' }, { k: 'action', pic: '&#127916;' }, { k: 'addition', pic: '&#10133;' }],
        steps: [['Tap the invitation.', 'invitation'], ['Tap the question.', 'question'], ['Tap the decoration.', 'decoration'], ['Tap the station.', 'station'], ['Tap the addition.', 'addition']] }),
      S('Motion', A.motion, 'Now we dress the words! A word can put on -ing, -ed or -er, like a new outfit.',
        'Ngayon, bihisan natin ang mga salita! Puwedeng magsuot ang salita ng -ing, -ed o -er, parang bagong damit.'),
      fill({ p: T('Dress each word in the right ending. Listen to the line. Which ending fits?', 'Bihisan ang bawat salita ng tamang dulo. Pakinggan ang linya. Aling dulo ang bagay?'),
        win: T('Every word looks great!', 'Ang gaganda ng mga salita!'), o: ['ing', 'ed', 'er'],
        rounds: [{ pre: 'Shan is jump', post: ' now.', a: 'ing' }, { pre: 'Chip is fast', post: ' than a snail.', a: 'er' }, { pre: 'Last week, Fran paint', post: ' a flag.', a: 'ed' },
          { pre: 'A sing', post: ' sings songs.', a: 'er' }, { pre: 'The band is play', post: ' a song.', a: 'ing' }, { pre: 'Then Chip jump', post: ' on the drum.', a: 'ed' }] }),
      tap({ skin: 'gusts', goal: 128220,
        p: T('Whoosh blows word clouds at you! Listen. Catch the cloud with that word.', 'Hinihipan ka ni Whoosh ng mga ulap ng salita! Makinig. Saluhin ang ulap na may salitang iyon.'),
        win: T('You caught them all!', 'Nasalo mo lahat!'),
        rounds: [['jumping', 'jumped', 'jumper'], ['painted', 'painter', 'painting'], ['singer', 'singing', 'sing'], ['played', 'player', 'playing'], ['action', 'acting', 'actor'], ['skated', 'skater', 'skating']] }),
      order({ p: T('Motion hands you Page 7! Mend its torn line. Tap the words in order.', 'Iniabot ni Motion ang Pahina 7! Ayusin ang punit na linya. Pindutin ang mga salita nang sunod-sunod.'),
        win: T('The line is fixed!', 'Buo na ulit ang linya!'), s: 'Then the celebration began.', x: ['station', 'begin'] }),
      page({ n: 7, key: 'c7',
        q: T('Imagine you are Shan. What would you do?', 'Isipin mong ikaw si Shan. Ano ang gagawin mo?'),
        opts: [
          { l: 'Make him an invitation.', set: 'invite', r: T('So thoughtful! Shan makes an invitation for the crab.', 'Ang bait! Gumawa si Shan ng imbitasyon para sa alimango.') },
          { l: 'Ask him to dance.', set: 'ask', r: T('So friendly! The crab\'s eyes light up.', 'Ang bait! Nagningning ang mga mata ng alimango.') },
          { l: 'Keep on dancing.', no: true, r: T('Hmm. The little crab is still alone. Read the page again.', 'Hmm. Mag-isa pa rin ang munting alimango. Basahin ulit ang pahina.') }] }),
      feel(A.kiko, 'A celebration is on, but you have no invitation. Imagine you are the little crab. How do you feel?', 'May pagdiriwang, pero wala kang imbitasyon. Isipin mong ikaw ang munting alimango. Ano ang nararamdaman mo?', [
        ['Left out', 'Naiiwan', 'Left out. Everyone is having fun but you.', 'Naiiwan. Masaya ang lahat maliban sa iyo.'],
        ['Lonely', 'Nalulungkot dahil mag-isa', 'Lonely. You wish someone would wave you over.', 'Mag-isa. Sana may kumaway at tumawag sa iyo.'],
        ['Shy', 'Nahihiya', 'Shy. It is hard to ask to join in.', 'Nahihiya. Mahirap humiling na sumali.']]),
      S('Whoosh', WHOOSH, 'Oh... I heard that. Nobody invites the wind. And I cannot read at all. That is why I took the pages.',
        'Ay... Narinig ko iyon. Walang nag-iimbita sa hangin. At hindi ako marunong bumasa. Kaya ko kinuha ang mga pahina.')
    ]
  };

  /* ---------- chapter 8: everything together ---------- */
  var ch8 = {
    id: 'en-wind',
    title: T('A Story for the Wind', 'Isang Kuwento para sa Hangin'),
    scenes: [
      IF('c7', 'invite', {
        invite: S('Buklat', A.buklat, 'Page 7 is in! Shan made an invitation for the little crab. Only the last page is missing.', 'Nasa aklat na ang Pahina 7! Gumawa si Shan ng imbitasyon para sa munting alimango. Huling pahina na lang ang kulang.'),
        ask: S('Buklat', A.buklat, 'Page 7 is in! Shan asked the little crab to dance. Only the last page is missing.', 'Nasa aklat na ang Pahina 7! Niyaya ni Shan na sumayaw ang munting alimango. Huling pahina na lang ang kulang.') }),
      S('Whoosh', WHOOSH, 'I have the last page. But what good is it? The letters are just squiggles to me.',
        'Nasa akin ang huling pahina. Pero para saan pa? Mga guhit-guhit lang ang mga titik para sa akin.'),
      feel(WHOOSH, 'Whoosh cannot read and feels left out. Imagine what would happen if you helped. What would you do?', 'Hindi marunong bumasa si Whoosh at pakiramdam niya ay naiiwan siya. Isipin kung ano ang mangyayari kapag tumulong ka. Ano ang gagawin mo?', [
        ['Teach Whoosh to read', 'Turuan si Whoosh na bumasa', 'Yes! You know the sounds. You can be the teacher.', 'Oo! Alam mo ang mga tunog. Kaya mong maging guro.'],
        ['Read the story to Whoosh', 'Basahan ng kuwento si Whoosh', 'Yes! Let us teach a little first, then read it all.', 'Oo! Magturo muna tayo nang kaunti, tapos basahin ang lahat.'],
        ['Invite Whoosh to the shelf', 'Imbitahin si Whoosh sa estante', 'Yes! Everyone is welcome at the English Shelf.', 'Oo! Lahat ay malugod na tinatanggap sa Estante ng Ingles.']]),
      teach({ p: T('You are the teacher now! Tap to hear Whoosh read the card. Did Whoosh read it right?', 'Ikaw na ang guro! Pindutin para marinig ang basa ni Whoosh sa kard. Tama ba ang basa ni Whoosh?'),
        win: T('Whoosh is learning fast, thanks to you!', 'Ang bilis matuto ni Whoosh, salamat sa iyo!'),
        rounds: [['ship', 'chip'], ['thin', 'thin'], ['king', 'kick'], ['frog', 'frog'], ['kite', 'kit'], ['sheep', 'ship'], ['rabbit', 'rabbit']] }),
      tap({ skin: 'gusts', goal: 128214,
        p: T('Now read with Whoosh. Listen. Tap the cloud with that word.', 'Bumasa na kasama si Whoosh. Makinig. Pindutin ang ulap na may salitang iyon.'),
        win: T('You and Whoosh make a good team!', 'Magaling kayong magkasama ni Whoosh!'),
        rounds: [['chin', 'shin', 'thin'], ['thick', 'chick', 'sick'], ['long', 'lock', 'log'], ['black', 'back', 'block'], ['shape', 'sheep', 'ship'], ['singing', 'singer', 'sing']] }),
      chop({ p: T('Show Whoosh the chunk trick. Tap between two letters to chop the long words.', 'Ipakita kay Whoosh ang paraan ng paghahati. Pindutin ang pagitan ng dalawang titik para hatiin ang mahahabang salita.'),
        win: T('Whoosh can read long words now!', 'Kaya nang basahin ni Whoosh ang mahahabang salita!'),
        words: ['pic-nic', 'bad-min-ton', 'in-vi-ta-tion', 'cel-e-bra-tion'] }),
      S('Whoosh', WHOOSH, 'Sta-tion. Cel-e-bra-tion. I can do it! Here, the last page is yours. Will you read me the whole story?',
        'Sta-tion. Cel-e-bra-tion. Kaya ko! Heto, sa iyo na ang huling pahina. Babasahin mo ba sa akin ang buong kuwento?'),
      book({ p: T('Read the story to Whoosh. Tap a line if you want help.', 'Basahin ang kuwento kay Whoosh. Pindutin ang linya kung kailangan mo ng tulong.'), ns: [1, 2, 3, 4, 5, 6, 7] }),
      order({ p: T('The last page! Mend its torn line. Tap the words in order.', 'Ang huling pahina! Ayusin ang punit na linya. Pindutin ang mga salita nang sunod-sunod.'),
        win: T('The line is fixed!', 'Buo na ulit ang linya!'), s: 'It was a fantastic celebration.', x: ['station', 'fan'] }),
      page({ n: 8, key: 'c8',
        q: T('The book has one empty line left. How should the story end? You choose!', 'May isa pang bakanteng linya ang aklat. Paano dapat magtapos ang kuwento? Ikaw ang pumili!'),
        opts: [
          { l: 'Then Shan and Chip sailed home on the ship.', set: 'ship', r: T('A cozy ending! Buklat writes it in the book.', 'Magandang wakas! Isinulat ito ni Buklat sa aklat.') },
          { l: 'Then Shan invited them all to her shop.', set: 'shop', r: T('A friendly ending! Buklat writes it in the book.', 'Magiliw na wakas! Isinulat ito ni Buklat sa aklat.') },
          { l: 'Then they made a band and played each week.', set: 'band', r: T('A musical ending! Buklat writes it in the book.', 'Masayang wakas! Isinulat ito ni Buklat sa aklat.') }] }),
      feel(WHOOSH, 'Whoosh heard a whole story for the first time. Imagine you are Whoosh. How do you feel?', 'Ngayon lang nakarinig si Whoosh ng buong kuwento. Isipin mong ikaw si Whoosh. Ano ang nararamdaman mo?', [
        ['Included', 'Kabilang', 'Included! Someone made room for you.', 'Kabilang! May nagbigay ng puwang para sa iyo.'],
        ['Amazed', 'Namamangha', 'Amazed! Squiggles turned into a story.', 'Namamangha! Naging kuwento ang mga guhit-guhit.'],
        ['Thankful', 'Nagpapasalamat', 'Thankful! A friend took time for you.', 'Nagpapasalamat! May kaibigang naglaan ng oras sa iyo.']]),
      S('Whoosh', WHOOSH, 'Thank you, {name}. I will not take pages again. May I come back and read with you?',
        'Salamat, {name}. Hindi na ako kukuha ng mga pahina. Puwede ba akong bumalik at bumasa kasama mo?'),
      S('Buklat', A.book, 'The book is whole again! And the English Shelf has a new reader: the wind. Thank you, {name}!',
        'Buo na ulit ang aklat! At may bagong mambabasa ang Estante ng Ingles: ang hangin. Salamat, {name}!')
    ]
  };

  /* ---------- Whoosh's Book. chapter 9: ar and or ---------- */
  var SAME = T('It sounds right! But this word uses other letters. Try again.', 'Tama ang tunog! Pero ibang mga titik ang gamit ng salitang ito. Subukan ulit.');
  var ch9 = {
    id: 'en-park',
    title: T('The Star Park', 'Ang Parke ng Bituin'),
    scenes: [
      S('Whoosh', WHOOSH, '{name}! I want to make my own book. But I need new words. Will you hunt for words with me?',
        '{name}! Gusto kong gumawa ng sarili kong aklat. Pero kailangan ko ng mga bagong salita. Sasamahan mo ba akong maghanap?'),
      S('Buklat', A.buklat, 'A fine plan! Start at the skate park. Listen for ar, like in star, and or, like in fork.',
        'Magandang balak! Magsimula sa skate park. Pakinggan ang ar, gaya ng sa star, at ang or, gaya ng sa fork.'),
      tap({ skin: 'ramps', goal: 11088,
        p: T('Skate to the star! Listen. Then roll up the ramp with that word.', 'Mag-skate papunta sa bituin! Makinig. Tapos umakyat sa rampang may salitang iyon.'),
        win: T('You got to the star!', 'Narating mo ang bituin!'),
        rounds: [['star', 'stir', 'store'], ['park', 'pork', 'pack'], ['farm', 'form', 'firm'], ['short', 'shirt', 'shot'], ['born', 'barn', 'burn'], ['card', 'cord', 'cod']] }),
      sort({ p: T('Whoosh blew word cards all over the park. Tap the card to hear it. Is it ar like car, or or like corn?', 'Ikinalat ni Whoosh ang mga kard sa parke. Pindutin ang kard para marinig. ar ba gaya ng car, o or gaya ng corn?'),
        win: T('Whoosh has a stack of new words!', 'May bunton na ng mga bagong salita si Whoosh!'),
        bins: [{ l: 'car', i: '&#128663;' }, { l: 'corn', i: '&#127805;' }],
        items: [['star', 0], ['fork', 1], ['dark', 0], ['storm', 1], ['shark', 0], ['horse', 1], ['yarn', 0], ['sport', 1]] }),
      fill({ p: T('Whoosh tries to spell. Tap the picture to hear the word. Pick the letters for the middle.', 'Sinusubukan ni Whoosh na magbaybay. Pindutin ang larawan para marinig ang salita. Piliin ang mga titik sa gitna.'),
        win: T('Whoosh can spell them now!', 'Kaya na itong baybayin ni Whoosh!'), o: ['ar', 'or', 'ir'],
        rounds: [{ pic: 11088, pre: 'st', post: '', a: 'ar' }, { pic: 127805, pre: 'c', post: 'n', a: 'or' }, { pic: 128663, pre: 'c', post: '', a: 'ar' },
          { pic: 128052, pre: 'h', post: 'se', a: 'or' }, { pic: 127860, pre: 'f', post: 'k', a: 'or' }] }),
      memo({ p: T('A memory game with Whoosh! Flip two cards. Match each word with its picture.', 'Laro ng memorya kasama si Whoosh! Baligtarin ang dalawang kard. Itugma ang bawat salita sa larawan nito.'),
        win: T('You and Whoosh found them all!', 'Nahanap ninyo ni Whoosh ang lahat!'),
        pairs: [['car', 128663], ['star', 11088], ['corn', 127805], ['horse', 128052], ['fork', 127860]] }),
      doIt({ p: T('Whoosh has questions for the book. Read each one. Tap the answer.', 'May mga tanong si Whoosh para sa aklat. Basahin ang bawat isa. Pindutin ang sagot.'),
        win: T('Whoosh writes it all down!', 'Isinulat lahat ni Whoosh!'),
        things: [{ k: 'star', pic: '&#11088;' }, { k: 'car', pic: '&#128663;' }, { k: 'horse', pic: '&#128052;' }, { k: 'corn', pic: '&#127805;' }, { k: 'fork', pic: '&#127860;' }],
        steps: [['What is far up in the dark?', 'star'], ['What can you ride on a farm?', 'horse'], ['What has a horn?', 'car'], ['What is sharp?', 'fork']] }),
      order({ p: T('Whoosh has a first line! But it is mixed up. Tap the words in order.', 'May unang linya na si Whoosh! Pero magulo ito. Pindutin ang mga salita nang sunod-sunod.'),
        win: T('The line is ready for the book!', 'Handa na ang linya para sa aklat!'), s: 'A big star fell in the dark park.', x: ['pork', 'stir'] }),
      page({ n: 9, key: 'c9',
        q: T('You are in the story now! How will you start to help the star?', 'Kasama ka na sa kuwento! Paano mo sisimulang tulungan ang bituin?'),
        opts: [
          { l: 'Put the star in a cart.', set: 'cart', r: T('Smart! A cart can carry a hot star.', 'Ang talino! Kayang dalhin ng kariton ang mainit na bituin.') },
          { l: 'Get a horse for the star.', set: 'horse', r: T('Smart! The star can ride north on a horse.', 'Ang talino! Makakasakay ang bituin sa kabayo pahilaga.') },
          { l: 'Hug the star.', no: true, r: T('Ouch! The star is too hot to hold. Read the page again.', 'Aray! Masyadong mainit ang bituin para hawakan. Basahin ulit ang pahina.') }] }),
      feel(A.star, 'The star is far from home. Imagine you are the star. How do you feel?', 'Malayo sa tahanan ang bituin. Isipin mong ikaw ang bituin. Ano ang nararamdaman mo?', [
        ['Homesick', 'Nangungulila', 'Homesick. You miss your own sky.', 'Nangungulila. Hinahanap-hanap mo ang sarili mong langit.'],
        ['Frightened', 'Takot na takot', 'Frightened. It is dark and new down here.', 'Takot na takot. Madilim at bago ang lahat dito.'],
        ['Hopeful', 'Umaasa', 'Hopeful. Two new friends want to help.', 'Umaasa. May dalawang bagong kaibigang gustong tumulong.']]),
      S('Whoosh', WHOOSH, 'Page 1 of MY book! Next I need words for cold days. To the shirt shop!',
        'Pahina 1 ng AKLAT KO! Kailangan ko naman ng mga salita para sa malalamig na araw. Tara sa tindahan ng kamiseta!')
    ]
  };

  /* ---------- chapter 10: er, ir, ur ---------- */
  var ch10 = {
    id: 'en-shop',
    title: T('The Shirt Shop', 'Ang Tindahan ng Kamiseta'),
    scenes: [
      IF('c9', 'cart', {
        cart: S('Whoosh', WHOOSH, 'In my book, we put the star in a cart. Now we go north. Brr, it is cold there!', 'Sa aklat ko, isinakay natin ang bituin sa kariton. Pahilaga na tayo. Brr, ang lamig doon!'),
        horse: S('Whoosh', WHOOSH, 'In my book, we put the star on a horse. Now we go north. Brr, it is cold there!', 'Sa aklat ko, isinakay natin ang bituin sa kabayo. Pahilaga na tayo. Brr, ang lamig doon!') }),
      S('Tala', null, 'Here is a secret, {name}. The letters er, ir and ur all say the same sound! Her. Bird. Turn.',
        'May sikreto ako, {name}. Iisa ang tunog ng mga titik na er, ir at ur! Her. Bird. Turn.'),
      tap({ skin: 'pages', goal: 128034,
        p: T('Word tags flap in the cold wind. Listen. Then catch the tag with that word.', 'Pumapagaspas ang mga etiketa sa malamig na hangin. Makinig. Tapos saluhin ang etiketang may salitang iyon.'),
        win: T('You are at the shirt shop!', 'Nasa tindahan ka na ng kamiseta!'),
        rounds: [['bird', 'bard', 'bed'], ['shirt', 'short', 'shut'], ['turn', 'torn', 'tan'], ['hurt', 'hut', 'hot'], ['girl', 'grill', 'gull'], ['fur', 'far', 'for']] }),
      S('Myrtle', A.myrtle, 'I am Myrtle the turtle. Welcome to my shirt shop! All my labels fell off. Will you help me?',
        'Ako si Myrtle, ang pagong. Tuloy sa tindahan ko ng kamiseta! Natanggal ang lahat ng etiketa ko. Tutulungan mo ba ako?'),
      fill({ p: T('The sound is the same, so look and remember! Tap the picture. Pick the letters this word uses.', 'Pareho ang tunog, kaya tingnan at tandaan! Pindutin ang larawan. Piliin ang mga titik na gamit ng salitang ito.'),
        win: T('Every label is back!', 'Nakabalik na ang lahat ng etiketa!'), o: ['er', 'ir', 'ur'], bad: SAME,
        rounds: [{ pic: 128038, pre: 'b', post: 'd', a: 'ir' }, { pic: 128085, pre: 'sh', post: 't', a: 'ir' }, { pic: 128034, pre: 't', post: 'tle', a: 'ur' },
          { pic: 128156, pre: 'p', post: 'ple', a: 'ur' }, { pic: 128047, pre: 'tig', post: '', a: 'er' }] }),
      paint({ p: T('Myrtle needs new colors for her shop. Read the line. Tap the paint pot, then the thing.', 'Kailangan ni Myrtle ng mga bagong kulay sa tindahan. Basahin ang linya. Pindutin ang lata ng pintura, tapos ang bagay.'),
        win: T('So stylish! Myrtle loves them.', 'Ang ganda! Gustong-gusto ni Myrtle.'),
        pots: ['purple', 'silver', 'green'], objs: ['shirt', 'skirt', 'dress'],
        steps: [['Paint the skirt purple.', 'skirt', 'purple'], ['Paint the shirt green.', 'shirt', 'green'], ['Paint the dress silver.', 'dress', 'silver']] }),
      drum({ p: T('Myrtle drums on her shell! Tap the word to hear it. Drum once for each chunk. Then tap Done.', 'Tumatambol si Myrtle sa talukab niya! Pindutin ang salita para marinig. Pumalo nang isang beses sa bawat piraso. Tapos pindutin ang Tapos na.'),
        win: T('Whoosh claps along!', 'Sumasabay sa palakpak si Whoosh!'),
        words: ['shirt', 'tur-tle', 'pur-ple', 'sis-ter', 'thun-der', 'skate-board-er'] }),
      order({ p: T('Whoosh has a new line! But it is mixed up. Tap the words in order.', 'May bagong linya si Whoosh! Pero magulo ito. Pindutin ang mga salita nang sunod-sunod.'),
        win: T('The line is ready for the book!', 'Handa na ang linya para sa aklat!'), s: 'A turtle had a shirt shop.', x: ['short', 'turn'] }),
      page({ n: 10, key: 'c10',
        q: T('What will you pick for the star?', 'Ano ang pipiliin mo para sa bituin?'),
        opts: [
          { l: 'A red shirt', set: 'shirt', r: T('Snug! The star stops shivering.', 'Sakto! Hindi na nanginginig ang bituin.') },
          { l: 'A fur hat', set: 'hat', r: T('Toasty! The star glows again.', 'Ang init! Kumikinang na ulit ang bituin.') },
          { l: 'A cold drink', no: true, r: T('Brr! The star is cold and shivering. Read the page again.', 'Brr! Giniginaw at nanginginig ang bituin. Basahin ulit ang pahina.') }] }),
      feel(A.myrtle, 'Imagine you are cold, and someone shares something warm with you. How do you feel?', 'Isipin mong giniginaw ka, at may nagbahagi sa iyo ng pampainit. Ano ang nararamdaman mo?', [
        ['Cared for', 'Inaalagaan', 'Cared for. Someone saw what you needed.', 'Inaalagaan. May nakapansin sa kailangan mo.'],
        ['Cozy', 'Maginhawa', 'Cozy. Warm outside and inside.', 'Maginhawa. Mainit sa labas at sa loob.'],
        ['Touched', 'Naantig', 'Touched. Kindness can make your heart full.', 'Naantig. Napupuno ng kabutihan ang puso.']]),
      S('Whoosh', WHOOSH, 'Two pages of my book! One more to go. How will the star get home? Come to Moon Town!',
        'Dalawang pahina na ng aklat ko! Isa na lang. Paano makakauwi ang bituin? Tara sa Bayan ng Buwan!')
    ]
  };

  /* ---------- chapter 11: oo (moon, book), ou and ow ---------- */
  var ch11 = {
    id: 'en-moon',
    title: T('Moon Town', 'Bayan ng Buwan'),
    scenes: [
      IF('c10', 'shirt', {
        shirt: S('Whoosh', WHOOSH, 'In my book, the star has a red shirt on now. It is warm! One page to go.', 'Sa aklat ko, nakasuot na ng pulang kamiseta ang bituin. Mainit na ito! Isang pahina na lang.'),
        hat: S('Whoosh', WHOOSH, 'In my book, the star has a fur hat on now. It is warm! One page to go.', 'Sa aklat ko, nakasuot na ng balahibong sombrero ang bituin. Mainit na ito! Isang pahina na lang.') }),
      S('Tala', A.moon, 'Two o\'s can say oo, long like moon or short like book. And ou and ow can both say ow, like cloud and town!',
        'Ang dalawang o ay puwedeng mahaba gaya ng sa moon o maikli gaya ng sa book. At ang ou at ow ay parehong puwedeng tumunog na "aw", gaya ng cloud at town!'),
      sort({ p: T('Tap the card to hear it. Is oo long like moon, or short like book?', 'Pindutin ang kard para marinig. Mahaba ba ang oo gaya ng moon, o maikli gaya ng book?'),
        win: T('The moon cards are sorted!', 'Ayos na ang mga kard!'),
        bins: [{ l: 'moon', i: '&#127769;' }, { l: 'book', i: '&#128214;' }],
        items: [['pool', 0], ['look', 1], ['food', 0], ['good', 1], ['roof', 0], ['foot', 1], ['zoom', 0], ['cook', 1]] }),
      tap({ skin: 'stones', goal: 127769,
        p: T('Step up the hill to Moon Town. Listen. Then hop on the stone with that word.', 'Umakyat sa burol papunta sa Bayan ng Buwan. Makinig. Tapos tumalon sa batong may salitang iyon.'),
        win: T('You are in Moon Town!', 'Nasa Bayan ng Buwan ka na!'),
        rounds: [['town', 'tone', 'ton'], ['cloud', 'clod', 'clown'], ['moon', 'moan', 'man'], ['shout', 'shoot', 'shot'], ['book', 'back', 'beak'], ['house', 'hose', 'horse']] }),
      S('Brown Cow', A.cow, 'Moo! I am Brown Cow. I look after Moon Town. Fix my signs, and I will show you the way up.',
        'Moo! Ako si Brown Cow. Ako ang nag-aalaga sa Bayan ng Buwan. Ayusin ang mga karatula ko, at ituturo ko ang daan paakyat.'),
      fill({ p: T('Tap the picture to hear the word. Pick the letters for the middle.', 'Pindutin ang larawan para marinig ang salita. Piliin ang mga titik sa gitna.'),
        win: T('The town signs are fixed!', 'Ayos na ang mga karatula ng bayan!'), o: ['oo', 'ou', 'ow'],
        bad: T('Not this time. Look at the word and try other letters.', 'Hindi pa. Tingnan ang salita at subukan ang ibang mga titik.'),
        rounds: [{ pic: 127769, pre: 'm', post: 'n', a: 'oo' }, { pic: 128046, pre: 'c', post: '', a: 'ow' }, { pic: 127968, pre: 'h', post: 'se', a: 'ou' },
          { pic: 128214, pre: 'b', post: 'k', a: 'oo' }, { pic: 9729, pre: 'cl', post: 'd', a: 'ou' }, { pic: 128081, pre: 'cr', post: 'n', a: 'ow' }] }),
      memo({ p: T('Brown Cow hid the way up under the cards! Flip two. Match each word with its picture.', 'Itinago ni Brown Cow ang daan sa ilalim ng mga kard! Baligtarin ang dalawa. Itugma ang bawat salita sa larawan nito.'),
        win: T('There is the way up!', 'Ayan ang daan paakyat!'),
        pairs: [['moon', 127769], ['book', 128214], ['cow', 128046], ['house', 127968], ['cloud', 9729]] }),
      chop({ p: T('Long words again! Tap between two letters to chop them into chunks.', 'Mahahabang salita ulit! Pindutin ang pagitan ng dalawang titik para hatiin ang mga ito.'),
        win: T('Chop, chop! Easy to read now.', 'Hati, hati! Madali nang basahin.'),
        words: ['bal-loon', 'roof-top', 'out-side', 'thun-der-cloud'] }),
      order({ p: T('Whoosh has one more line! Tap the words in order.', 'May isa pang linya si Whoosh! Pindutin ang mga salita nang sunod-sunod.'),
        win: T('The line is ready for the book!', 'Handa na ang linya para sa aklat!'), s: 'The moon was out in the town.', x: ['ton', 'moan'] }),
      page({ n: 11, key: 'c11',
        q: T('Imagine what would happen next. How will the star get home?', 'Isipin kung ano ang susunod na mangyayari. Paano makakauwi ang bituin?'),
        opts: [
          { l: 'Whoosh can lift the star up.', set: 'whoosh', r: T('Yes! A wind is just what a star needs.', 'Oo! Hangin ang kailangan ng bituin.') },
          { l: 'Go up in a balloon.', set: 'balloon', r: T('Yes! Up, up, with a little push from Whoosh.', 'Oo! Paakyat, paakyat, sa kaunting tulak ni Whoosh.') },
          { l: 'Dig down in the ground.', no: true, r: T('Down? Her home is up by the cloud! Read the page again.', 'Pababa? Nasa itaas ang tahanan niya, sa may ulap! Basahin ulit ang pahina.') }] }),
      IF('c11', 'whoosh', {
        whoosh: S('Whoosh', WHOOSH, 'So I blow, soft and slow, and the star floats home. The end! {name}, I wrote a book!', 'Kaya umihip ako nang marahan, at lumutang pauwi ang bituin. Wakas! {name}, nakasulat ako ng aklat!'),
        balloon: S('Whoosh', WHOOSH, 'So I push the balloon, soft and slow, and the star gets home. The end! {name}, I wrote a book!', 'Kaya itinulak ko nang marahan ang lobo, at nakauwi ang bituin. Wakas! {name}, nakasulat ako ng aklat!') }),
      book({ p: T('Read Whoosh\'s Book from the start. You are in it! Tap a line if you want help.', 'Basahin ang Aklat ni Whoosh mula sa simula. Kasama ka rito! Pindutin ang linya kung kailangan mo ng tulong.'), ns: [9, 10, 11] }),
      feel(A.book, 'You taught the wind to read, and now it writes books. How do you feel about your own reading?', 'Tinuruan mong bumasa ang hangin, at ngayon ay sumusulat na ito ng aklat. Ano ang nararamdaman mo sa sarili mong pagbasa?', [
        ['Confident', 'May tiwala sa sarili', 'Confident! You know so many sounds now.', 'May tiwala sa sarili! Ang dami mo nang alam na tunog.'],
        ['Proud', 'Ipinagmamalaki', 'Proud! You worked for every word.', 'Dapat lang! Pinaghirapan mo ang bawat salita.'],
        ['Curious', 'Gusto pang matuto', 'Curious! There are always more stories.', 'Gusto pang matuto! Marami pang kuwentong naghihintay.']])
    ]
  };

  I.addTrack('reading', {
    id: 'en',
    name: T('English Shelf', 'Estante ng Ingles'),
    chapters: [ch1, ch2, ch3, ch4, ch5, ch6, ch7, ch8, ch9, ch10, ch11]
  });
}());
