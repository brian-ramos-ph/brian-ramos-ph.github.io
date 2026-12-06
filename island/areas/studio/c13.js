/* The Studio, chapter 13: Show Night. She directs the play: story order, lights, music, actors, and sharing art. */
(function () {
  var S = Island.studio, T = Island.t, E = Island.esc, $ = S.$;

  function stage(tint, cast) {
    var i, h = '<span class="stagebox">' + S.drop(S.dropCode(), 400, null, tint) + '<span class="actors">';
    for (i = 0; i < cast.length; i++) { h += '<span id="dn' + i + '">' + cast[i] + '</span>'; }
    return h + '</span></span>';
  }
  function night() { return S.mask('1k02', 74); }
  function sun() { return S.fig('s', S.outfit('s'), 62); }
  function sea() { return S.fig('w', S.outfit('w'), 62); }
  function bird() { return S.fig('p', S.outfit('p'), 62); }

  var PARTS = [
    { t: { en: 'Night covers the island. The Bird cannot sing.', fil: 'Binalot ng Gabi ang isla. Hindi makaawit ang Ibon.' }, a: '&#127769;' },
    { t: { en: 'The Sun and the Sea teach the Bird high and low.', fil: 'Tinuruan ng Araw at Dagat ang Ibon ng mataas at mababa.' }, a: '&#127774;&#127754;' },
    { t: { en: 'The Bird sings. The colors come home!', fil: 'Umawit ang Ibon. Umuwi ang mga kulay!' }, a: '&#128038;&#127752;' }
  ];
  var order = S.sc(function (el, api) {
    var shown = [2, 0, 1], at = 0, i, h = '';
    for (i = 0; i < 3; i++) { h += '<button class="card mc ordc" id="oc' + shown[i] + '" data-act="part" data-i="' + shown[i] + '"><b class="num" id="on' + shown[i] + '"></b><span class="cardart">' + PARTS[shown[i]].a + '</span><span class="otx">' + E(T(PARTS[shown[i]].t)) + '</span></button>'; }
    S.lay(el, { who: S.who.lola, text: { en: 'Our play has three parts. Tap them in order: beginning, middle, end.', fil: 'May tatlong bahagi ang dula natin. Pindutin ayon sa ayos: simula, gitna, wakas.' }, body: '<div>' + h + '</div>' });
    S.want = 'oc0';
    api.on('part', function (b) {
      var k = +b.getAttribute('data-i');
      S.speak(T(PARTS[k].t));
      if (at > 2 || k < at) { return; }
      if (k !== at) { api.mistake(); S.note({ en: 'Not yet. What must happen before that?', fil: 'Hindi pa. Ano muna ang dapat mangyari bago iyan?' }); return; }
      $('on' + k).innerHTML = (at + 1);
      b.className += ' cur';
      S.tone(330 + at * 100, 0, 0.3, 0.35); S.note('');
      at++; S.want = 'oc' + at;
      if (at > 2) { S.win({ en: 'Beginning, middle, end. Now the story makes sense!', fil: 'Simula, gitna, wakas. Malinaw na ang kuwento!' }); }
    });
  });

  // One act of the play. She sets the light and the music, then calls Action.
  function act(o) {
    return S.sc(function (el, api) {
      var light = -1, feel = -1, busy = false, done = false, i, h = '<span class="lbl">' + E(T({ en: 'Light', fil: 'Ilaw' })) + '</span><br>';
      for (i = 0; i < 3; i++) { h += '<button class="sdot" id="lt' + i + '" data-act="light" data-i="' + i + '" style="background:' + S.LIGHTS[i].c + '"></button>'; }
      h += '<br><span class="lbl">' + E(T({ en: 'Music', fil: 'Musika' })) + '</span><br>';
      for (i = 0; i < 2; i++) { h += '<button class="btn sbtn" id="mu' + i + '" data-act="feel" data-i="' + i + '">' + o.feel[i].a + ' ' + E(T(o.feel[i].l)) + '</button>'; }
      h += '<br><button class="btn sopt go" id="go" data-act="go" disabled>&#127916; ' + E(T({ en: 'Action!', fil: 'Simula!' })) + '</button>';
      S.lay(el, { who: 'Tala', text: o.text, body: '<div class="side"><span id="stg"></span><span class="sidepal">' + h + '</span></div>' });
      function draw() {
        $('stg').innerHTML = stage(light < 0 ? '#555' : S.LIGHTS[light].c, o.cast());
        for (i = 0; i < 3; i++) { $('lt' + i).className = 'sdot' + (i === light ? ' on' : ''); }
        for (i = 0; i < 2; i++) { $('mu' + i).className = 'btn sbtn' + (i === feel ? ' on' : ''); }
        $('go').disabled = light < 0 || feel < 0;
        S.want = done ? 'snext' : (light < 0 ? 'lt' + o.best : (feel < 0 ? 'mu0' : 'go'));
      }
      draw();
      api.on('light', function (b) { if (!busy) { light = +b.getAttribute('data-i'); S.speak(T(S.LIGHTS[light].n)); draw(); } });
      api.on('feel', function (b) { if (!busy) { feel = +b.getAttribute('data-i'); S.speak(T(o.feel[feel].l)); draw(); } });
      api.on('go', function () {
        var tune = o.b ? S.tuneB() : S.tune(), beat = S.beat(), vol = 0.55, gap = 420, list = [], k;
        if (busy || light < 0 || feel < 0) { return; }
        if (o.feel[feel].soft !== undefined) { vol = o.feel[feel].soft ? 0.22 : 0.7; }
        if (o.feel[feel].fast !== undefined) { gap = o.feel[feel].fast ? 250 : 560; }
        for (k = 0; k < 8; k++) { list.push(k); }
        busy = true; S.want = null;
        S.seq(list, gap, function (n) {
          if (tune[n] !== undefined) { S.tone(S.N[tune[n]], 0, 0.5, vol); S.flash('dn' + (n % o.cast().length)); }
          if (o.drum) { S.hit(beat.charAt(n), beat.charAt(n) === 'b' ? vol * 1.3 : vol * 0.4); S.flash('dn0'); S.flash('dn1'); S.flash('dn2'); }
        }, function () { busy = false; done = true; draw(); S.win(light === o.best ? o.win : o.odd); });
      });
    });
  }
  var SOFT = [{ a: '&#128045;', l: { en: 'Soft', fil: 'Mahina' }, soft: 1 }, { a: '&#128024;', l: { en: 'Loud', fil: 'Malakas' }, soft: 0 }];
  var PACE = [{ a: '&#128034;', l: { en: 'Slow', fil: 'Mabagal' }, fast: 0 }, { a: '&#128007;', l: { en: 'Fast', fil: 'Mabilis' }, fast: 1 }];

  var bow = S.sc(function (el, api) {
    var cast = [sun, bird, sea], got = [0, 0, 0], n = 0, i, h = '';
    for (i = 0; i < 3; i++) { h += '<button class="pfig" id="pf' + i + '" data-act="bow" data-i="' + i + '">' + cast[i]().replace('width="62" height="99"', 'width="100" height="160"') + '</button>'; }
    S.lay(el, { who: 'Tala', text: { en: 'The play is over! Tap each actor to take a bow.', fil: 'Tapos na ang dula! Pindutin ang bawat aktor para yumukod.' }, body: '<div>' + h + '</div>' });
    S.want = 'pf0';
    function clap() { var k; for (k = 0; k < 10; k++) { S.tone(700 + Math.random() * 500, k * 0.09 + Math.random() * 0.04, 0.05, 0.15, 'square'); } }
    api.on('bow', function (b) {
      var k = +b.getAttribute('data-i');
      b.className = 'pfig bowed'; clap();
      S.later(function () { if ($('pf' + k)) { $('pf' + k).className = 'pfig'; } }, 700);
      if (got[k]) { return; }
      got[k] = 1; n++;
      S.want = n < 3 ? 'pf' + (k + 1) % 3 : null;
      if (n === 3) { S.later(function () { clap(); S.win({ en: 'Clap, clap, clap! Bravo! Bravo!', fil: 'Palakpakan! Bravo! Bravo!' }); }, 900); }
    });
  });

  var gifts = S.sc(function (el, api) {
    var list = [
      { i: '<span class="ico">&#127912;</span>', l: { en: 'paints', fil: 'mga pintura' } },
      { i: '<span class="ico">&#127929;</span>', l: { en: 'a xylophone', fil: 'xylophone' } },
      { i: S.clothSvg(S.cloth(), 46), l: { en: 'your woven cloth', fil: 'ang hinabi mong tela' } },
      { i: S.mask(S.maskCode(), 52), l: { en: 'a mask', fil: 'maskara' } },
      { i: '<span class="ico">&#127926;</span>', l: { en: 'your song', fil: 'ang awit mo' } },
      { i: '<span class="ico">&#128221;</span>', l: { en: 'a sketchbook', fil: 'sketchbook' } }
    ], n = 0, i, h = '<div class="options">';
    for (i = 0; i < list.length; i++) { h += '<button class="btn sopt item" id="it' + i + '" data-act="gift" data-i="' + i + '">' + list[i].i + '<br>' + E(T(list[i].l)) + '</button>'; }
    S.lay(el, { who: S.who.lola, art: S.em(9973), text: { en: 'Art grows when we share it. Choose three gifts for their boat.', fil: 'Lumalago ang sining kapag ibinabahagi. Pumili ng tatlong regalo para sa bangka nila.' }, body: h + '</div>' });
    S.want = 'it0';
    api.on('gift', function (b) {
      S.speak(T(list[+b.getAttribute('data-i')].l));
      if (n >= 3 || b.className.indexOf('good') >= 0) { return; }
      b.className += ' good'; n++;
      S.tone(392 + n * 80, 0, 0.3, 0.35);
      S.want = 'it' + n;
      if (n === 3) { S.win({ en: 'Three gifts of art! Now their island can make its own colors and songs.', fil: 'Tatlong regalong sining! Makakagawa na ang isla nila ng sarili nilang kulay at awit.' }); }
    });
  });

  S.add({
    id: 'show',
    title: { en: 'Show Night', fil: 'Gabi ng Palabas' },
    scenes: [
      S.talk('Tala', S.em(127917), { en: 'It is show night! The visitors are in their seats. Are you ready, director?', fil: 'Gabi na ng palabas! Nakaupo na ang mga bisita. Handa ka na ba, direktor?' }),
      order,
      act({ best: 2, feel: SOFT, cast: function () { return [night(), bird()]; },
        text: { en: 'Act 1. Night covers the island. The Bird cannot sing.', fil: 'Unang yugto. Binalot ng Gabi ang isla. Hindi makaawit ang Ibon.' },
        win: { en: 'So dark and gloomy! The audience shivers.', fil: 'Ang dilim at ang lungkot! Kinilabutan ang mga manonood.' },
        odd: { en: 'A surprising light for the Night! The audience is curious.', fil: 'Nakakagulat na ilaw para sa Gabi! Nagtataka ang mga manonood.' } }),
      act({ best: 1, feel: PACE, b: 1, cast: function () { return [sun(), bird(), sea()]; },
        text: { en: 'Act 2. The Sun and the Sea teach the Bird high and low.', fil: 'Ikalawang yugto. Tinuruan ng Araw at Dagat ang Ibon ng mataas at mababa.' },
        win: { en: 'Calm blue light. The audience leans in to listen.', fil: 'Payapang asul na ilaw. Nakikinig nang mabuti ang mga manonood.' },
        odd: { en: 'What a bold light! The audience leans in to listen.', fil: 'Matapang na ilaw! Nakikinig nang mabuti ang mga manonood.' } }),
      S.ask({ who: 'Tala', open: 1,
        text: { en: 'Imagine the lights went out in the middle of the show! What would you do?', fil: 'Isipin mong namatay ang ilaw sa gitna ng palabas! Ano ang gagawin mo?' },
        opts: [
          { l: { en: 'Keep singing', fil: 'Tuloy ang kanta' }, r: { en: 'Brave! The show must go on.', fil: 'Ang tapang! Tuloy ang palabas.' } },
          { l: { en: 'Tell a joke', fil: 'Magbibiro' }, r: { en: 'Laughing in the dark! The audience would love it.', fil: 'Tawanan sa dilim! Magugustuhan iyan ng mga manonood.' } },
          { l: { en: 'Ask for help', fil: 'Hihingi ng tulong' }, r: { en: 'Smart! A show is teamwork.', fil: 'Matalino! Sama-samang gawa ang palabas.' } }] }),
      act({ best: 0, feel: SOFT, drum: 1, cast: function () { return [sun(), bird(), sea()]; },
        text: { en: 'Act 3. The Bird sings! The colors come home.', fil: 'Ikatlong yugto. Umawit ang Ibon! Umuwi ang mga kulay.' },
        win: { en: 'Golden light! The audience jumps up and cheers!', fil: 'Gintong liwanag! Tumayo at naghiyawan ang mga manonood!' },
        odd: { en: 'A magical light! The audience jumps up and cheers!', fil: 'Mahiwagang ilaw! Tumayo at naghiyawan ang mga manonood!' } }),
      bow,
      S.talk('Kiko', function () { return S.mask(S.maskCode(), 130); }, { en: 'I was not shy at all! Thank you. Now we know how to bring colors home.', fil: 'Hindi ako nahiya kahit kaunti! Salamat. Alam na namin kung paano mag-uwi ng mga kulay.' }),
      gifts,
      S.talk(S.who.lola, S.art.lola, { en: 'You painted, played, wove, designed and directed. You are a true artist, {name}.', fil: 'Nagpinta ka, tumugtog, humabi, nagdisenyo at nagdirehe. Tunay kang alagad ng sining, {name}.' }),
      S.talk('Tala', function () { return S.mask(S.maskCode(), 90) + ' ' + S.drop(S.dropCode(), 190) + ' ' + bird(); },
        { en: 'The boat sails away. Far across the sea, a tiny dot of color begins to glow.', fil: 'Lumayag na ang bangka. Sa malayong dagat, may munting kulay na nagsimulang kuminang.' })
    ]
  });
}());
