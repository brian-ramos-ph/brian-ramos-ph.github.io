/* The Studio, chapter 4: The Fiesta Drum. Rhythm: loud and soft, copying a beat, fast and slow, making a beat. */
(function () {
  var S = Island.studio, T = Island.t, E = Island.esc, $ = S.$;

  S.beat = function () { var b = S.D().beat; return (b && b.length === 8) ? b : 'b-t-b-tt'; };
  S.gap = function () { return S.D().fast ? 240 : 430; };
  // A row of beat boxes: big dot = boom, small dot = tik, empty = rest.
  S.steps = function (beat, act) {
    var i, c, h = '<div class="stps">';
    for (i = 0; i < beat.length; i++) {
      c = beat.charAt(i);
      h += '<button class="stp" id="st' + i + '"' + (act ? ' data-act="' + act + '" data-i="' + i + '"' : ' data-act="none"') + '><span class="' +
        (c === 'b' ? 'sb' : (c === 't' ? 'stk' : 'sr')) + '"></span></button>';
    }
    return h + '</div>';
  };
  function strike(k, vol) {
    S.hit(k, vol);
    if (k === 'b') { S.flash('db'); } else if (k === 't') { S.flash('dt'); }
  }

  var wake = S.sc(function (el, api) {
    var n = { b: 0, t: 0 };
    S.lay(el, { who: S.who.bino, text: { en: 'Tap the MIDDLE for a loud BOOM. Tap the EDGE for a soft tik. Try each three times!', fil: 'Pindutin ang GITNA para sa malakas na BUM. Pindutin ang GILID para sa mahinang tik. Tig-tatlong beses!' }, body: S.drum() });
    S.want = 'db';
    api.on('hit', function (b) {
      var k = b.getAttribute('data-k');
      strike(k); n[k]++;
      S.want = n.b < 3 ? 'db' : 'dt';
      if (n.b >= 3 && n.t >= 3) { S.win({ en: 'Loud and soft! The drum is awake.', fil: 'Malakas at mahina! Gising na ang tambol.' }); }
    });
  });

  var CARDS = [
    { a: '&#128118;&#128164;', k: 't', t: { en: 'The baby is asleep. How will you play?', fil: 'Tulog ang sanggol. Paano ka tutugtog?' } },
    { a: '&#128675;', k: 'b', t: { en: 'Your friends are far away on a boat. Call them with the drum!', fil: 'Malayo ang mga kaibigan mo, nasa bangka. Tawagin sila gamit ang tambol!' } },
    { a: '&#128117;&#128214;', k: 't', t: { en: 'Lola is reading her book.', fil: 'Nagbabasa ng aklat si Lola.' } },
    { a: '&#127881;', k: 'b', t: { en: 'The Fiesta parade begins!', fil: 'Magsisimula na ang parada ng Pista!' } }
  ];
  var loud = S.sc(function (el, api) {
    var c = 0, n = 0;
    S.lay(el, { who: S.who.bino, text: { en: 'Loud or soft? Look at each picture. Play the drum the right way, three times.', fil: 'Malakas o mahina? Tingnan ang bawat larawan. Tugtugin nang tama ang tambol, tatlong beses.' },
      body: '<div class="card" id="card"></div>' + S.drum() });
    function show() {
      n = 0;
      $('card').innerHTML = '<span class="cardart">' + CARDS[c].a + '</span>' + S.line(CARDS[c].t);
      S.want = 'd' + CARDS[c].k;
    }
    show();
    api.on('hit', function (b) {
      var k = b.getAttribute('data-k');
      strike(k);
      if (c >= CARDS.length) { return; }
      if (k !== CARDS[c].k) {
        api.mistake();
        S.note(k === 'b' ? { en: 'Oh! Too loud. Try the soft edge.', fil: 'Naku! Masyadong malakas. Subukan ang mahinang gilid.' } :
          { en: 'Too soft to hear. Try the loud middle.', fil: 'Masyadong mahina. Subukan ang malakas na gitna.' });
        return;
      }
      n++; S.note('');
      if (n < 3) { return; }
      c++;
      if (c >= CARDS.length) { S.win({ en: 'You know when to play loud and when to play soft!', fil: 'Alam mo na kung kailan malakas at kailan mahina!' }); return; }
      S.note({ en: 'Just right!', fil: 'Tamang-tama!' });
      S.want = null;
      S.later(function () { S.note(''); show(); }, 900);
    });
  });

  var copy = S.sc(function (el, api) {
    var rounds = ['btt', 'bbt', 'btbt'], r = 0, k = 0, busy = true;
    S.lay(el, { who: S.who.bino, text: { en: 'Listen to my beat. Then play it back on the drum.', fil: 'Pakinggan ang kumpas ko. Pagkatapos, tugtugin mo ito sa tambol.' },
      body: '<div id="pat"></div><div class="row">' + S.drum() + ' <button class="btn sbtn" data-act="hear">&#128266; ' + E(T(S.L.again)) + '</button></div>' });
    function show() {
      busy = true; k = 0; S.want = null;
      $('pat').innerHTML = S.steps(rounds[r]);
      S.seq(rounds[r].split(''), 520, function (c, i) { strike(c); S.flash('st' + i); }, function () { busy = false; S.want = 'd' + rounds[r].charAt(0); });
    }
    S.later(show, 500);
    api.on('hear', function () { if (!busy && r < rounds.length) { show(); } });
    api.on('hit', function (b) {
      var c = b.getAttribute('data-k');
      if (busy) { return; }
      strike(c);
      if (r >= rounds.length) { return; }
      if (c !== rounds[r].charAt(k)) {
        api.mistake(); busy = true; S.want = null;
        S.note({ en: 'Almost! Listen again.', fil: 'Malapit na! Pakinggan ulit.' });
        S.later(show, 900);
        return;
      }
      S.flash('st' + k);
      k++;
      S.want = 'd' + rounds[r].charAt(k);
      if (k < rounds[r].length) { return; }
      r++;
      if (r >= rounds.length) { S.win({ en: 'You copied every beat! A beat is a pattern of sounds.', fil: 'Nagaya mo ang bawat kumpas! Ang kumpas ay pattern ng mga tunog.' }); return; }
      S.note({ en: 'Yes! Here is another.', fil: 'Tama! Heto pa ang isa.' });
      busy = true; S.want = null;
      S.later(show, 1300);
    });
  });

  var speed = S.sc(function (el, api) {
    var rounds = [1, 0, 0, 1], r = 0, busy = false, run = 0;
    S.lay(el, { who: 'Tala', text: { en: 'Is the beat FAST like a rabbit or SLOW like a turtle?', fil: 'MABILIS ba ang kumpas gaya ng kuneho, o MABAGAL gaya ng pagong?' },
      body: '<div class="dancers"><span id="dn0">&#128131;</span><span id="dn1">&#128102;</span><span id="dn2">&#128103;</span></div><div class="row">' +
        '<button class="btn sopt" id="slow" data-act="sp" data-v="0">&#128034; ' + E(T({ en: 'Slow', fil: 'Mabagal' })) + '</button>' +
        '<button class="btn sbtn" data-act="hear">&#128266; ' + E(T(S.L.again)) + '</button>' +
        '<button class="btn sopt" id="fast" data-act="sp" data-v="1">&#128007; ' + E(T({ en: 'Fast', fil: 'Mabilis' })) + '</button></div>' });
    function play(dance) {
      var me = ++run;
      S.want = rounds[r] ? 'fast' : 'slow';
      S.seq([0, 1, 2, 3, 4, 5], rounds[r] ? 230 : 680, function (x, i) {
        if (me !== run) { return; }
        S.hit(i % 2 ? 't' : 'b', 0.6);
        if (dance) { S.flash('dn0'); S.flash('dn1'); S.flash('dn2'); }
      });
    }
    S.later(function () { play(false); }, 500);
    api.on('hear', function () { if (!busy) { play(false); } });
    api.on('sp', function (b) {
      var v = +b.getAttribute('data-v');
      if (busy) { return; }
      if (v !== rounds[r]) { api.mistake(); S.note({ en: 'Listen again.', fil: 'Pakinggan ulit.' }); play(false); return; }
      busy = true;
      S.note(v ? { en: 'Yes! A fast beat. Look at them dance!', fil: 'Tama! Mabilis na kumpas. Tingnan mo silang sumayaw!' } : { en: 'Yes! A slow beat. Look at them sway!', fil: 'Tama! Mabagal na kumpas. Tingnan mo silang umindayog!' });
      play(true); S.want = null;
      S.later(function () {
        r++;
        if (r >= rounds.length) { S.win({ en: 'Fast and slow! The dancers follow the beat.', fil: 'Mabilis at mabagal! Sumusunod sa kumpas ang mga mananayaw.' }); return; }
        busy = false; S.note(''); play(false);
      }, rounds[r] ? 2000 : 4600);
    });
  });

  var maker = S.sc(function (el, api) {
    var beat = '--------'.split(''), fast = 0, played = false, demo = { 0: 'b', 2: 't', 4: 'b', 6: 't' }, cyc = { '-': 'b', b: 't', t: '-' };
    S.lay(el, { who: S.who.bino, text: { en: 'Make your own beat! Tap the boxes. Big dot is BOOM. Small dot is tik. Empty is a rest.', fil: 'Gumawa ng sarili mong kumpas! Pindutin ang mga kahon. Malaking tuldok ay BUM. Maliit ay tik. Walang laman ay pahinga.' },
      body: '<div id="grid"></div><div class="row">' +
        '<button class="btn sbtn on" id="bs0" data-act="bsp" data-v="0">&#128034; ' + E(T({ en: 'Slow', fil: 'Mabagal' })) + '</button>' +
        '<button class="btn sbtn" id="bplay" data-act="bplay">&#9654; ' + E(T(S.L.play)) + '</button>' +
        '<button class="btn sbtn" id="bs1" data-act="bsp" data-v="1">&#128007; ' + E(T({ en: 'Fast', fil: 'Mabilis' })) + '</button></div>' });
    function draw() {
      var i, n = 0;
      $('grid').innerHTML = S.steps(beat.join(''), 'cell');
      for (i = 0; i < 8; i++) { if (beat[i] !== '-') { n++; } }
      if (n >= 3) { S.win({ en: 'Tap Play to hear your beat.', fil: 'Pindutin ang Patugtugin para marinig ang kumpas mo.' }); } else { $('snext').className = 'btn big go hidden'; S.note(''); }
      S.want = played ? 'snext' : 'bplay';
      for (i = 0; i < 8; i++) { if (demo[i] && beat[i] !== demo[i]) { S.want = 'st' + i; break; } }
    }
    draw();
    api.on('cell', function (b) {
      var i = +b.getAttribute('data-i');
      beat[i] = cyc[beat[i]];
      S.hit(beat[i]);
      draw();
    });
    api.on('bsp', function (b) {
      fast = +b.getAttribute('data-v');
      $('bs0').className = 'btn sbtn' + (fast ? '' : ' on');
      $('bs1').className = 'btn sbtn' + (fast ? ' on' : '');
    });
    api.on('bplay', function () {
      played = true;
      S.seq(beat.concat(beat), fast ? 240 : 430, function (c, i) { S.hit(c); S.flash('st' + (i % 8)); }, draw);
    });
    api.on('next', function () { S.D().beat = beat.join(''); S.D().fast = fast; Island.save(); api.done(); });
  });

  // Her tune and her beat, played together. o: { who, text, extra } - used again at the Fiesta.
  S.jam = function (o) {
    return S.sc(function (el, api) {
      var tune = S.tune(), beat = S.beat().split(''), busy = false;
      S.lay(el, { who: o.who, text: o.text,
        body: '<div class="row">' + S.score(tune) + '<span class="dancers inl"><span id="dn0">&#128131;</span><span id="dn1">&#128038;</span><span id="dn2">&#128103;</span></span></div>' + S.steps(beat.join('')) +
          '<div class="row"><button class="btn sopt" id="jplay" data-act="jplay">&#9654; ' + E(T({ en: 'Play together', fil: 'Sabay-sabay' })) + '</button></div>' });
      S.want = 'jplay';
      api.on('jplay', function () {
        var vol = S.D().soft ? 0.25 : 0.6;
        if (busy) { return; }
        busy = true; S.want = null;
        S.seq(beat.concat(beat), S.gap(), function (c, i) {
          S.hit(c, c === 'b' ? vol * 1.5 : vol * 0.4);
          S.flash('st' + (i % 8));
          if (c !== '-') { S.flash('dn0'); S.flash('dn2'); }
          if (tune[i % 8] !== undefined) { S.tone(S.N[tune[i % 8]], 0, 0.5, vol * 0.8); S.flash('sn' + (i % 8)); S.flash('dn1'); }
        }, function () { busy = false; S.win(o.win); });
      });
    });
  };

  S.add({
    id: 'drum',
    title: { en: 'The Fiesta Drum', fil: 'Ang Tambol ng Pista' },
    scenes: [
      S.talk(S.who.bino, S.art.bino, { en: 'I am Kuya Bino. My drum forgot its beat. With no beat, nobody can dance at the Fiesta!', fil: 'Ako si Kuya Bino. Nakalimutan ng tambol ko ang kumpas nito. Kung walang kumpas, walang makakasayaw sa Pista!' }),
      wake,
      loud,
      S.talk(S.who.bino, S.art.bino, { en: 'Now the drum can whisper and shout. Next it needs a pattern. Boom, tik, tik!', fil: 'Kaya nang bumulong at sumigaw ng tambol. Sunod, kailangan nito ng pattern. Bum, tik, tik!' }),
      copy,
      speed,
      S.ask({ who: 'Tala', open: 1, art: S.em(128118),
        text: { en: 'Imagine a lullaby played very FAST and very LOUD. What would the baby do?', fil: 'Isipin ang oyayi na tinugtog nang napaka-BILIS at napaka-LAKAS. Ano kaya ang gagawin ng sanggol?' },
        opts: [
          { l: { en: 'Wake up and cry', fil: 'Magigising at iiyak' }, r: { en: 'Poor baby! A lullaby should be slow and soft.', fil: 'Kawawang sanggol! Dapat mabagal at mahina ang oyayi.' } },
          { l: { en: 'Dance in the crib', fil: 'Sasayaw sa kuna' }, r: { en: 'A dancing baby! But nobody would sleep.', fil: 'Sumasayaw na sanggol! Pero walang makakatulog.' } },
          { l: { en: 'Cover its ears', fil: 'Tatakpan ang tainga' }, r: { en: 'Yes! Music changes how we feel.', fil: 'Oo! Binabago ng musika ang nararamdaman natin.' } }] }),
      maker,
      S.talk(S.who.bino, function () { return S.steps(S.beat()); }, function () {
        var b = S.beat(), i, nb = 0, nt = 0;
        for (i = 0; i < 8; i++) { if (b.charAt(i) === 'b') { nb++; } else if (b.charAt(i) === 't') { nt++; } }
        if (nb > nt) { return { en: 'So many booms! Your beat is strong like a carabao.', fil: 'Ang daming bum! Malakas ang kumpas mo gaya ng kalabaw.' }; }
        if (nt > nb) { return { en: 'So many tiks! Your beat is light like rain on the roof.', fil: 'Ang daming tik! Magaan ang kumpas mo gaya ng ulan sa bubong.' }; }
        return { en: 'Booms and tiks together! Your beat walks like happy feet.', fil: 'Magkasama ang bum at tik! Parang masasayang paa ang kumpas mo.' };
      }),
      S.jam({ who: S.who.bino, text: { en: 'Pipo sings your song. I play your beat. Tap Play together!', fil: 'Kakantahin ni Pipo ang awit mo. Tutugtugin ko ang kumpas mo. Pindutin ang Sabay-sabay!' },
        win: { en: 'A song and a beat. That is music!', fil: 'Awit at kumpas. Iyan ang musika!' } }),
      S.talk('Tala', '<span class="gray">' + S.em(127749) + '</span>', { en: 'The studio is singing! But look outside. The sky has no color at all.', fil: 'Umaawit na ang studio! Pero tingnan mo sa labas. Walang kahit anong kulay ang langit.' })
    ]
  });
}());
