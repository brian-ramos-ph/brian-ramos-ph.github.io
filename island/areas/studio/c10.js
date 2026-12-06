/* The Studio, chapter 10: The Song Grows. Long and short sounds, rests, question and answer, parts of a song (A and B). */
(function () {
  var S = Island.studio, T = Island.t, E = Island.esc, $ = S.$;

  S.tuneB = function () { var t = S.D().tuneB; return (t && t.length) ? t : [4, 5, 4, 2]; };
  S.form = function () { var f = S.D().form; return (f && f.length === 3) ? f : 'ABA'; };
  function blocks(form, n) {
    var i, h = '<span class="fblocks">';
    for (i = 0; i < n; i++) { h += '<span class="fb' + (form.charAt(i) ? ' f' + form.charAt(i) : '') + '" id="fb' + i + '">' + (form.charAt(i) || '&nbsp;') + '</span>'; }
    return h + '</span>';
  }
  function chain(list, each, end) { // like S.seq, but each item says how long it lasts
    var at = 60, i;
    function go(k, when) { S.later(function () { each(list[k], k); }, when); }
    for (i = 0; i < list.length; i++) { go(i, at); at += list[i].ms; }
    if (end) { S.later(end, at); }
  }

  var longShort = S.sc(function (el, api) {
    var rounds = [1, 0, 0, 1], r = 0, busy = false;
    S.lay(el, { who: 'Tala', text: { en: 'LONG like a snake, or SHORT like an ant? Which do you hear?', fil: 'MAHABA gaya ng ahas, o MAIKLI gaya ng langgam? Alin ang naririnig mo?' },
      body: '<div class="row"><button class="btn sopt home" id="lg" data-act="ls" data-v="1"><span class="ico">&#128013;</span><br>' + E(T({ en: 'Long', fil: 'Mahaba' })) + '</button>' +
        '<button class="btn sbtn" data-act="hear">&#128266; ' + E(T(S.L.again)) + '</button>' +
        '<button class="btn sopt home" id="sh" data-act="ls" data-v="0"><span class="ico">&#128028;</span><br>' + E(T({ en: 'Short', fil: 'Maikli' })) + '</button></div>' });
    function play() { S.tone(392, 0, rounds[r] ? 1.3 : 0.16, 0.45); S.want = rounds[r] ? 'lg' : 'sh'; }
    S.later(play, 500);
    api.on('hear', function () { if (!busy) { play(); } });
    api.on('ls', function (b) {
      var v = +b.getAttribute('data-v');
      if (busy) { return; }
      if (v !== rounds[r]) { api.mistake(); S.note({ en: 'Listen again.', fil: 'Pakinggan ulit.' }); play(); return; }
      busy = true; S.want = null;
      S.note(v ? { en: 'Yes! A long sound.', fil: 'Tama! Mahabang tunog.' } : { en: 'Yes! A short sound.', fil: 'Tama! Maikling tunog.' });
      S.later(function () {
        r++;
        if (r >= rounds.length) { S.win({ en: 'Long and short sounds make rhythm!', fil: 'Bumubuo ng ritmo ang mahaba at maikling tunog!' }); return; }
        busy = false; S.note(''); play();
      }, 1300);
    });
  });

  // Copy a pattern made of two kinds of sound. keys: { letter: { h: button html, ms: length, play: fn, sym: css class } }
  function copy(o) {
    return S.sc(function (el, api) {
      var r = 0, k = 0, busy = true, c, h = '<div id="pat"></div><div class="row">';
      for (c in o.keys) { if (o.keys.hasOwnProperty(c)) { h += '<button class="btn sopt home key2" id="k' + o.keys[c].id + '" data-act="key" data-k="' + c + '">' + o.keys[c].h + '</button>'; } }
      S.lay(el, { who: S.who.bino, text: o.text, body: h + '<button class="btn sbtn" data-act="hear">&#128266; ' + E(T(S.L.again)) + '</button></div>' });
      function row() {
        var i, s = '<div class="stps">';
        for (i = 0; i < o.rounds[r].length; i++) { s += '<span class="stp sym" id="st' + i + '"><span class="' + o.keys[o.rounds[r].charAt(i)].sym + '"></span></span>'; }
        $('pat').innerHTML = s + '</div>';
      }
      function show() {
        var list = [], i;
        busy = true; k = 0; S.want = null; row();
        for (i = 0; i < o.rounds[r].length; i++) { list.push({ c: o.rounds[r].charAt(i), ms: o.keys[o.rounds[r].charAt(i)].ms }); }
        chain(list, function (it, n) { o.keys[it.c].play(); S.flash('st' + n); }, function () { busy = false; S.want = 'k' + o.keys[o.rounds[r].charAt(0)].id; });
      }
      S.later(show, 500);
      api.on('hear', function () { if (!busy && r < o.rounds.length) { show(); } });
      api.on('key', function (b) {
        var ch = b.getAttribute('data-k');
        if (busy) { return; }
        o.keys[ch].play();
        if (r >= o.rounds.length) { return; }
        if (ch !== o.rounds[r].charAt(k)) {
          api.mistake(); busy = true; S.want = null;
          S.note({ en: 'Almost! Listen again.', fil: 'Malapit na! Pakinggan ulit.' });
          S.later(show, 900);
          return;
        }
        S.flash('st' + k);
        k++;
        if (k < o.rounds[r].length) { S.want = 'k' + o.keys[o.rounds[r].charAt(k)].id; return; }
        r++;
        if (r >= o.rounds.length) { S.win(o.win); return; }
        S.note({ en: 'Yes! Here is another.', fil: 'Tama! Heto pa ang isa.' });
        busy = true; S.want = null;
        S.later(show, 1300);
      });
    });
  }

  var QA = [
    { q: [0, 2, 4, 5], a: [[4, 2, 1, 0], [4, 5, 4, 1]], ok: 0 },
    { q: [4, 5, 6], a: [[5, 4, 2, 1], [6, 5, 6, 7]], ok: 1 }
  ];
  var answer = S.sc(function (el, api) {
    var r = 0, cur = -1, busy = false;
    S.lay(el, { who: S.who.lola, text: { en: 'A tune can ask a question. Which answer sounds FINISHED?', fil: 'Kayang magtanong ng himig. Aling sagot ang parang TAPOS na?' },
      body: '<div class="row"><button class="btn sbtn" id="qq" data-act="q">&#10067; ' + E(T({ en: 'Question', fil: 'Tanong' })) + '</button></div><div class="row">' +
        '<button class="btn sopt home key2" id="an0" data-act="an" data-i="0"><span class="ico">&#128266;</span><br>1</button>' +
        '<button class="btn sopt home key2" id="an1" data-act="an" data-i="1"><span class="ico">&#128266;</span><br>2</button>' +
        '<button class="btn sopt" id="pa" data-act="pa" disabled>&#10004; ' + E(T({ en: 'This one', fil: 'Ito' })) + '</button></div>' });
    function tune(list) { S.seq(list, 400, function (n) { S.tone(S.N[n], 0, 0.5, 0.45); }); }
    function mark() {
      $('an0').className = 'btn sopt home key2' + (cur === 0 ? ' on2' : '');
      $('an1').className = 'btn sopt home key2' + (cur === 1 ? ' on2' : '');
      $('pa').disabled = cur < 0;
      if (r < QA.length) { S.want = cur === QA[r].ok ? 'pa' : 'an' + QA[r].ok; }
    }
    mark();
    S.later(function () { tune(QA[r].q); }, 500);
    api.on('q', function () { if (r < QA.length) { tune(QA[r].q); } });
    api.on('an', function (b) { if (!busy && r < QA.length) { cur = +b.getAttribute('data-i'); tune(QA[r].a[cur]); mark(); } });
    api.on('pa', function () {
      if (busy || cur < 0 || r >= QA.length) { return; }
      if (cur !== QA[r].ok) { api.mistake(); S.note({ en: 'That one is still waiting. Try the other.', fil: 'Naghihintay pa ang isang iyan. Subukan ang isa pa.' }); return; }
      busy = true; S.want = null;
      S.note({ en: 'Yes! It comes home.', fil: 'Tama! Umuuwi ito.' });
      S.later(function () {
        r++; busy = false; cur = -1;
        if (r >= QA.length) { S.win({ en: 'Songs like to come home to do.', fil: 'Gustong umuwi ng mga awit sa do.' }); return; }
        S.note(''); mark(); tune(QA[r].q);
      }, 1600);
    });
  });

  var partB = S.sc(function (el, api) {
    var tune = [], demo = [4, 5, 4, 2], played = false;
    S.lay(el, { who: S.who.lola, text: { en: 'Your first tune is part A. Now make a different part B!', fil: 'Bahagi A ang una mong himig. Gumawa naman ng ibang bahagi B!' },
      body: '<div class="row"><button class="btn sopt fA" data-act="heara">&#128266; A</button> &nbsp; <span class="fb fB">B</span> <span id="sco"></span> ' +
        '<button class="btn sbtn" id="tplay" data-act="tplay">&#9654; ' + E(T(S.L.play)) + '</button>' +
        '<button class="btn sbtn" data-act="undo">&#9100;</button></div>' + S.xylo() });
    function draw() {
      $('sco').innerHTML = S.score(tune);
      if (tune.length >= 3) { S.win({ en: 'Tap Play to hear part B.', fil: 'Pindutin ang Patugtugin para marinig ang bahagi B.' }); } else { $('snext').className = 'btn big go hidden'; S.note(''); }
      S.want = tune.length < 4 ? 'bar' + demo[tune.length] : (played ? 'snext' : 'tplay');
    }
    draw();
    api.on('bar', function (b) { var i = +b.getAttribute('data-i'); S.ring(i); if (tune.length < 8) { tune.push(i); draw(); } });
    api.on('undo', function () { tune.pop(); draw(); });
    api.on('heara', function () { S.seq(S.tune(), 420, function (n) { S.ring(n); }); });
    api.on('tplay', function () { played = true; S.seq(tune, 420, function (n, k) { S.ring(n); S.flash('sn' + k); }, draw); });
    api.on('next', function () { S.D().tuneB = tune; Island.save(); api.done(); });
  });

  // Plays the whole song (its parts in order) over her beat. each(partIndex) is called as each part starts.
  S.playSong = function (vol, end) {
    var form = S.form(), beat = S.beat(), list = [], p, i, t;
    for (p = 0; p < 3; p++) {
      t = form.charAt(p) === 'A' ? S.tune() : S.tuneB();
      for (i = 0; i < 8; i++) { list.push({ n: t[i], p: p, b: beat.charAt(i) }); }
    }
    S.seq(list, S.gap(), function (it) {
      S.hit(it.b, it.b === 'b' ? vol * 1.4 : vol * 0.4);
      if (it.n !== undefined) { S.tone(S.N[it.n], 0, 0.5, vol * 0.8); S.flash('dn1'); }
      if (it.b !== '-') { S.flash('dn0'); S.flash('dn2'); }
      S.flash('fb' + it.p);
    }, end);
  };

  var order = S.sc(function (el, api) {
    var form = '', played = false;
    S.lay(el, { who: S.who.bino, text: { en: 'Build your song! Tap A or B three times.', fil: 'Buuin ang awit mo! Pindutin ang A o B nang tatlong beses.' },
      body: '<div id="fbs" class="row"></div><div class="row"><button class="btn sopt fA" id="addA" data-act="add" data-p="A">A</button><button class="btn sopt fB" id="addB" data-act="add" data-p="B">B</button>' +
        '<button class="btn sbtn" data-act="undo">&#9100; ' + E(T(S.L.undo)) + '</button><button class="btn sbtn" id="fplay" data-act="fplay">&#9654; ' + E(T(S.L.play)) + '</button></div>' +
        '<div class="dancers hidden"><span id="dn0"></span><span id="dn1"></span><span id="dn2"></span></div>' });
    function draw() {
      $('fbs').innerHTML = blocks(form, 3);
      S.want = form.length < 3 ? (form.length === 1 ? 'addB' : 'addA') : (played ? 'snext' : 'fplay');
      if (form.length < 3) { $('snext').className = 'btn big go hidden'; S.note(''); return; }
      if (form.charAt(0) === form.charAt(2) && form.charAt(0) !== form.charAt(1)) { S.win({ en: 'Like a sandwich! The first part comes back at the end.', fil: 'Parang sandwich! Bumabalik sa dulo ang unang bahagi.' }); }
      else if (form === 'AAA' || form === 'BBB') { S.win({ en: 'The same part three times! Easy to remember.', fil: 'Tatlong beses ang parehong bahagi! Madaling tandaan.' }); }
      else { S.win({ en: 'Parts that repeat, then change. That keeps a song fresh!', fil: 'Mga bahaging umuulit, tapos nag-iiba. Laging bago ang awit!' }); }
    }
    draw();
    api.on('add', function (b) { if (form.length < 3) { form += b.getAttribute('data-p'); S.tone(b.getAttribute('data-p') === 'A' ? 330 : 440, 0, 0.3, 0.4); draw(); } });
    api.on('undo', function () { form = form.substring(0, form.length - 1); draw(); });
    api.on('fplay', function () {
      if (form.length < 3) { return; }
      played = true; S.D().form = form;
      S.playSong(0.5, draw);
    });
    api.on('next', function () { S.D().form = form; Island.save(); api.done(); });
  });

  // The whole song with dancers. o: { who, text, win } - used again on show night.
  S.concert = function (o) {
    return S.sc(function (el, api) {
      var busy = false;
      S.lay(el, { who: o.who, text: o.text,
        body: '<div class="row">' + blocks(S.form(), 3) + '<span class="dancers inl"><span id="dn0">&#128131;</span><span id="dn1">&#128038;</span><span id="dn2">&#128103;</span></span></div>' + S.steps(S.beat()) +
          '<div class="row"><button class="btn sopt" id="jplay" data-act="jplay">&#9654; ' + E(T(S.L.play)) + '</button></div>' });
      S.want = 'jplay';
      api.on('jplay', function () {
        if (busy) { return; }
        busy = true; S.want = null;
        S.playSong(S.D().soft ? 0.3 : 0.6, function () { busy = false; S.win(o.win); });
      });
    });
  };

  S.add({
    id: 'song',
    title: { en: 'The Song Grows', fil: 'Humahaba ang Awit' },
    scenes: [
      S.talk(S.who.bino, S.art.bino, { en: 'A show needs a long song. Let us make our song grow!', fil: 'Kailangan ng palabas ang mahabang awit. Pahabain natin ang awit natin!' }),
      longShort,
      copy({ rounds: ['LSS', 'SSL', 'LSSL'],
        text: { en: 'Listen: taa is long, ti is short. Copy my pattern!', fil: 'Makinig: mahaba ang taa, maikli ang ti. Gayahin ang pattern ko!' },
        win: { en: 'Taa, ti, ti! You can read rhythm.', fil: 'Taa, ti, ti! Nababasa mo na ang ritmo.' },
        keys: {
          L: { id: 'L', h: '<span class="slong"></span><br>taa', ms: 1000, sym: 'slong', play: function () { S.tone(392, 0, 0.85, 0.45); } },
          S: { id: 'S', h: '<span class="stk"></span><br>ti', ms: 450, sym: 'stk', play: function () { S.tone(392, 0, 0.16, 0.45); } } } }),
      S.talk(S.who.lola, S.em(128586), { en: 'Silence is music too. A quiet beat is called a REST.', fil: 'Musika rin ang katahimikan. PAHINGA ang tawag sa tahimik na kumpas.' }),
      copy({ rounds: ['bb-b', 'b-b-', 'bbb-'],
        text: { en: 'Copy my beat. When I rest, tap Shh!', fil: 'Gayahin ang kumpas ko. Kapag nagpahinga ako, pindutin ang Shh!' },
        win: { en: 'You played the silence too!', fil: 'Natugtog mo pati ang katahimikan!' },
        keys: {
          b: { id: 'b', h: '<span class="sb"></span><br>BUM', ms: 520, sym: 'sb', play: function () { S.boom(); } },
          '-': { id: 'r', h: '<span class="ico">&#128586;</span><br>Shh', ms: 520, sym: 'sr', play: function () {} } } }),
      S.ask({ who: 'Tala', open: 1,
        text: { en: 'Imagine a singer who never stops to breathe. What would happen?', fil: 'Isipin ang mang-aawit na hindi humihinto para huminga. Ano kaya ang mangyayari?' },
        opts: [
          { l: { en: 'The singer gets tired', fil: 'Mapapagod ang mang-aawit' }, r: { en: 'Yes! Rests let singers breathe.', fil: 'Oo! Nakakahinga ang mang-aawit dahil sa pahinga.' } },
          { l: { en: 'The song gets messy', fil: 'Gugulo ang awit' }, r: { en: 'Yes! Rests keep the music clear.', fil: 'Oo! Pinalilinaw ng pahinga ang musika.' } },
          { l: { en: 'Their face turns red', fil: 'Mamumula ang mukha nila' }, r: { en: 'Ha ha! Quick, give them a rest!', fil: 'Ha ha! Dali, bigyan sila ng pahinga!' } }] }),
      answer,
      partB,
      order,
      S.concert({ who: S.who.bino, text: { en: 'Here is your whole song, with your beat. Tap Play!', fil: 'Heto ang buo mong awit, kasama ang kumpas mo. Pindutin ang Patugtugin!' },
        win: { en: 'A long song with parts, rests and rhythm. Bravo!', fil: 'Mahabang awit na may mga bahagi, pahinga at ritmo. Bravo!' } }),
      S.talk(S.who.lola, S.art.lola, { en: 'We have masks and a song. But look, the stage is empty!', fil: 'May maskara at awit na tayo. Pero tingnan mo, walang laman ang entablado!' })
    ]
  });
}());
