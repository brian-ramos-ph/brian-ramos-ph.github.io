/* The Studio, chapter 2: The Bird Without a Song. Pitch: high and low, copying tunes, composing. */
(function () {
  var S = Island.studio, T = Island.t, E = Island.esc, $ = S.$;

  S.tune = function () { var t = S.D().tune; return (t && t.length) ? t : [0, 2, 4, 2, 0]; };
  // A tiny picture of a tune: colored dots that sit higher for higher notes.
  S.score = function (tune) {
    var i, h = '<div class="score">';
    for (i = 0; i < 8; i++) {
      h += '<span class="sn" id="sn' + i + '" style="' + (i < tune.length ? 'background:' + S.hex(S.NC[tune[i]]) + ';bottom:' + (tune[i] * 7) + 'px' : '') + '"></span>';
    }
    return h + '</div>';
  };

  var wake = S.sc(function (el, api) {
    var on = [], n = 0;
    S.lay(el, { who: S.who.lola, text: { en: 'My old xylophone is asleep. Tap every bar to wake it up!', fil: 'Tulog ang luma kong xylophone. Pindutin ang bawat bara para gisingin!' }, body: S.xylo(1) });
    S.want = 'bar0';
    api.on('bar', function (b) {
      var i = +b.getAttribute('data-i'), j;
      S.ring(i);
      if (on[i]) { return; }
      on[i] = 1; n++;
      b.className = 'xbar';
      for (j = 0; j < 8; j++) { if (!on[j]) { S.want = 'bar' + j; break; } }
      if (n === 8) { S.win({ en: 'Long bars sing LOW. Short bars sing HIGH.', fil: 'MABABA ang tunog ng mahahabang bara. MATAAS ang tunog ng maiikli.' }); }
    });
  });

  var hilo = S.sc(function (el, api) {
    var rounds = [7, 0, 6, 1], r = 0, busy = false;
    S.lay(el, { who: 'Tala', text: { en: 'Listen! Is the sound HIGH or LOW? Help Pipo fly to it.', fil: 'Makinig! MATAAS ba o MABABA ang tunog? Tulungan si Pipo na lumipad doon.' },
      body: '<div class="perch"><span class="pbird" id="pb">&#128038;</span></div><div class="row">' +
        '<button class="btn sopt" id="hi" data-act="hl" data-v="1">&#11014; ' + E(T({ en: 'High', fil: 'Mataas' })) + '</button>' +
        '<button class="btn sbtn" id="hear" data-act="hear">&#128266; ' + E(T(S.L.again)) + '</button>' +
        '<button class="btn sopt" id="lo" data-act="hl" data-v="0">&#11015; ' + E(T({ en: 'Low', fil: 'Mababa' })) + '</button></div>' });
    function play() { S.tone(S.N[rounds[r]], 0, 0.9, 0.5); S.want = rounds[r] > 3 ? 'hi' : 'lo'; }
    S.later(play, 500);
    api.on('hear', play);
    api.on('hl', function (b) {
      var high = b.getAttribute('data-v') === '1';
      if (busy) { return; }
      if (high !== (rounds[r] > 3)) { api.mistake(); S.note({ en: 'Listen again.', fil: 'Pakinggan ulit.' }); play(); return; }
      busy = true; S.want = null;
      $('pb').style.top = high ? '0px' : '96px';
      S.tone(S.N[rounds[r]], 0, 0.5, 0.4);
      S.note(high ? { en: 'Yes! A high sound.', fil: 'Tama! Mataas na tunog.' } : { en: 'Yes! A low sound.', fil: 'Tama! Mababang tunog.' });
      r++;
      S.later(function () {
        if (r >= rounds.length) { S.win({ en: 'Pipo can hear high and low!', fil: 'Naririnig na ni Pipo ang mataas at mababa!' }); return; }
        busy = false; $('pb').style.top = '48px'; play();
      }, 1300);
    });
  });

  // Listen to a short tune, then play it back. A wrong bar just plays the tune again.
  function echo(rounds, text) {
    return S.sc(function (el, api) {
      var r = 0, k = 0, busy = true;
      S.lay(el, { who: S.who.lola, art: S.art.pipo, text: text,
        body: S.xylo() + '<div class="row"><button class="btn sbtn" data-act="hear">&#128266; ' + E(T(S.L.again)) + '</button></div>' });
      function show() {
        busy = true; k = 0; S.want = null;
        S.seq(rounds[r], 620, function (n) { S.ring(n); }, function () { busy = false; S.want = 'bar' + rounds[r][0]; });
      }
      S.later(show, 500);
      api.on('hear', function () { if (!busy) { show(); } });
      api.on('bar', function (b) {
        var i = +b.getAttribute('data-i');
        if (busy) { return; }
        S.ring(i);
        if (r >= rounds.length) { return; }
        if (i !== rounds[r][k]) {
          api.mistake(); busy = true; S.want = null;
          S.note({ en: 'Almost! Listen again.', fil: 'Malapit na! Pakinggan ulit.' });
          S.later(show, 900);
          return;
        }
        k++;
        S.want = 'bar' + rounds[r][k];
        if (k < rounds[r].length) { return; }
        r++;
        if (r >= rounds.length) { S.win({ en: 'Tweet tweet! Pipo sang it too!', fil: 'Twit twit! Kinanta rin ito ni Pipo!' }); return; }
        S.note({ en: 'Yes! One more tune.', fil: 'Tama! Isa pang himig.' });
        busy = true; S.want = null;
        S.later(show, 1300);
      });
    });
  }

  var stairs = S.sc(function (el, api) {
    var k = 0;
    S.lay(el, { who: 'Tala', text: { en: 'Songs climb like stairs. Play the bars from LOWEST to HIGHEST.', fil: 'Umaakyat ang awit na parang hagdan. Tugtugin ang mga bara mula PINAKAMABABA hanggang PINAKAMATAAS.' }, body: S.xylo(1) });
    S.want = 'bar0';
    api.on('bar', function (b) {
      var i = +b.getAttribute('data-i');
      S.ring(i);
      if (k > 7) { return; }
      if (i !== k) { api.mistake(); S.note({ en: 'Find the next bar. It is a little shorter.', fil: 'Hanapin ang susunod na bara. Mas maikli ito nang kaunti.' }); return; }
      b.className = 'xbar'; k++; S.note('');
      S.want = 'bar' + k;
      if (k === 8) { S.win({ en: 'Do, re, mi, fa, so, la, ti, do! You climbed to the top.', fil: 'Do, re, mi, fa, so, la, ti, do! Nakarating ka sa tuktok.' }); }
    });
  });

  var compose = S.sc(function (el, api) {
    var tune = [], demo = [0, 2, 4, 7], played = false;
    S.lay(el, { who: S.who.lola, text: { en: 'Now make a NEW song for Pipo. Tap the bars. Any notes you like!', fil: 'Ngayon, gumawa ng BAGONG awit para kay Pipo. Pindutin ang mga bara. Kahit anong nota!' },
      body: '<div id="sco">' + S.score(tune) + '</div>' + S.xylo() + '<div class="row">' +
        '<button class="btn sbtn" id="tplay" data-act="tplay">&#9654; ' + E(T(S.L.play)) + '</button>' +
        '<button class="btn sbtn" data-act="undo">&#9100; ' + E(T(S.L.undo)) + '</button></div>' });
    function draw() {
      $('sco').innerHTML = S.score(tune);
      if (tune.length >= 3) { S.win({ en: 'Tap Play to hear your song.', fil: 'Pindutin ang Patugtugin para marinig ang awit mo.' }); } else { $('snext').className = 'btn big go hidden'; S.note(''); }
      S.want = tune.length < 4 ? 'bar' + demo[tune.length] : (played ? 'snext' : 'tplay');
    }
    draw();
    api.on('bar', function (b) {
      var i = +b.getAttribute('data-i');
      S.ring(i);
      if (tune.length < 8) { tune.push(i); draw(); }
    });
    api.on('undo', function () { tune.pop(); draw(); });
    api.on('tplay', function () {
      played = true;
      S.seq(tune, 420, function (n, k) { S.ring(n); S.flash('sn' + k); }, draw);
    });
    api.on('next', function () { S.D().tune = tune; Island.save(); api.done(); });
  });

  var react = S.sc(function (el, api) {
    var t = S.tune(), d = t[t.length - 1] - t[0], text;
    if (d > 0) { text = { en: 'Your song climbs up like a kite! Pipo loves it.', fil: 'Umaakyat ang awit mo na parang saranggola! Gustong-gusto ito ni Pipo.' }; }
    else if (d < 0) { text = { en: 'Your song slides down like a wave! Pipo loves it.', fil: 'Bumababa ang awit mo na parang alon! Gustong-gusto ito ni Pipo.' }; }
    else { text = { en: 'Your song goes out and comes home again! Pipo loves it.', fil: 'Umaalis at umuuwi ang awit mo! Gustong-gusto ito ni Pipo.' }; }
    S.lay(el, { who: 'Tala', big: 1, art: S.art.pipo, text: text, open: 1,
      body: S.score(t) + '<div class="row"><button class="btn sbtn" data-act="sing">&#128038; ' + E(T({ en: 'Hear Pipo sing it', fil: 'Pakinggan si Pipo' })) + '</button></div>' });
    api.on('sing', function () {
      S.seq(t, 380, function (n, k) { S.tone(S.N[n] * 2, 0, 0.35, 0.35, 'sine'); S.flash('sn' + k); });
    });
  });

  S.add({
    id: 'bird',
    title: { en: 'The Bird Without a Song', fil: 'Ang Ibong Walang Awit' },
    scenes: [
      S.talk('Tala', S.art.pipo, { en: 'This is Pipo the maya bird. When the colors left, Pipo lost his song.', fil: 'Ito si Pipo, ang ibong maya. Nang mawala ang mga kulay, nawala rin ang awit ni Pipo.' }),
      wake,
      hilo,
      S.talk(S.who.pipo, S.art.pipo, { en: 'Tweet? ... Tweet! Pipo made a tiny sound! He wants to learn a tune.', fil: 'Twit? ... Twit! May munting tunog si Pipo! Gusto niyang matuto ng himig.' }),
      echo([[0, 2, 4], [4, 2, 0]], { en: 'Listen to my tune. Then play it back for Pipo.', fil: 'Pakinggan ang himig ko. Pagkatapos, tugtugin mo ito para kay Pipo.' }),
      echo([[0, 1, 2, 0], [4, 5, 4, 2]], { en: 'A longer tune now. Listen well!', fil: 'Mas mahabang himig naman. Makinig nang mabuti!' }),
      S.ask({ who: 'Tala', open: 1,
        text: { en: 'Imagine a song with only ONE note, again and again. How would it sound?', fil: 'Isipin ang awit na IISA lang ang nota, paulit-ulit. Ano kaya ang tunog nito?' },
        opts: [
          { l: { en: 'Sleepy', fil: 'Nakakaantok' }, r: { en: 'Yes, like a slow clock. Tick, tick, tick.', fil: 'Oo, parang mabagal na orasan. Tik, tik, tik.' } },
          { l: { en: 'Funny', fil: 'Nakakatawa' }, r: { en: 'Ha ha! Like a bird that knows only one word.', fil: 'Ha ha! Parang ibong iisa lang ang alam na salita.' } },
          { l: { en: 'Like a robot', fil: 'Parang robot' }, r: { en: 'Beep, beep, beep! Songs need notes that go up and down.', fil: 'Bip, bip, bip! Kailangan ng awit ang mga notang tumataas at bumababa.' } }] }),
      stairs,
      compose,
      react,
      S.talk(S.who.lola, S.em(128211), { en: 'Pipo has a song again! He sings to my sketchbook. But its pages are empty. Next, we draw!', fil: 'May awit na ulit si Pipo! Kinakantahan niya ang sketchbook ko. Pero blangko ang mga pahina nito. Sunod, guguhit tayo!' })
    ]
  });
}());
