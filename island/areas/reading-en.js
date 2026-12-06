/* Isla Liwanag - reading, English track ("The English Shelf"). See ../BUILDING.md
   Story: the wind Whoosh blew the pages of the book "Shan and Chip" all over the island.
   Each chapter wins one page back and the player reads it. A choice at the end of each
   page is saved and changes how the next page starts.
   Order taught: sh/ch, th (thin/this), wh/ck/ng, blends, long vowels, chunks (syllables),
   -tion and -ing/-ed/-er, then a mixed finale. Words come back in later chapters on purpose.
   Engine additions live in this file only: the mini-games below (all `custom` scenes),
   the scene type `enIf` (picks a scene by a saved choice), and a <link> for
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
    shelf: em(128218), buklat: em(128027), kiko: em(129408), page: em(128220), book: em(128214)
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
  // Wraps a mini-game as a `custom` scene. c.p is the prompt (tap it to hear it).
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
          fb(I.t(X.says) + ' “' + w + '”. ' + I.t(X.relisten));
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
        if (k >= n) { g.put('<p class="re-word re-sen">' + E(made.join('  ·  ')) + '</p>', true); return; }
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
          g.bad(); sayEn(w); b.disabled = true;
          fb(I.t(X.makes) + ' “' + w + '”. ' + I.t(X.relisten));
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

  /* order: tap the words in order to mend a line. { p, s:'Shan has a ship.', x:['chip'] } */
  function order(c) {
    return game(c, function (g, api) {
      var words = c.s.split(' '), k = 0, tiles = [], i, mix = I.shuffle(words.concat(c.x || []));
      for (i = 0; i < mix.length; i++) { tiles.push({ w: mix[i], used: false }); }
      function draw() {
        var j, line = [], h = hearBtn();
        for (j = 0; j < words.length; j++) { line.push(j < k ? E(words[j]) : '<span class="re-blank">&nbsp;</span>'); }
        h += '<p class="re-word re-sen">' + line.join(' ') + '</p><div class="tiles">';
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
        } else { g.bad(); sayEn(tl.w); shake(b); fb(I.t(X.says) + ' “' + tl.w.replace(/[.!?,]/g, '') + '”. ' + I.t(X.relisten)); }
      });
      draw();
    });
  }

  /* ---------- the book "Shan and Chip" ----------
     PAGES[n]() gives the lines of page n. Some lines depend on choices saved in mem(). */
  var PAGES = [null,
    function () {
      return ['Shan has a ship.', 'Her ship is a shop.', 'Chip is her chick.', 'Chip has no lunch. Chip is sad.'];
    }
  ];

  /* page: read a page of the book (tap a line to hear it), then make a choice about it.
     { n, q, key, opts:[{l, set, r, no:true}] }  `no` marks a choice that does not fit the page. */
  function page(c) {
    c.p = c.q;
    return game(c, function (g, api) {
      var lines = PAGES[c.n](), opts = I.shuffle(c.opts || []), solved = false, i;
      var h = '<div class="re-page"><span class="re-pn">Shan and Chip &middot; ' + c.n + '</span>';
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

  // Picks one of several scenes by a saved choice: { type:'enIf', key:'c1', d:'fish', by:{ fish:scene, chips:scene } }
  I.sceneTypes.enIf = function (sc, run, next) {
    var s = sc.by[mem()[sc.key]] || sc.by[sc.d];
    (I.sceneTypes[s.type] || I.sceneTypes.story)(s, run, next);
  };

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

  I.addTrack('reading', {
    id: 'en',
    name: T('English Shelf', 'Estante ng Ingles'),
    chapters: [ch1]
  });
}());
