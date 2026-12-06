/* The Studio, chapter 12: The Costume Trunk. The color wheel and opposite colors, costumes that tell who a character is. */
(function () {
  var S = Island.studio, T = Island.t, E = Island.esc, $ = S.$;
  var RING = ['r', 'o', 'y', 'g', 'b', 'v'];

  S.wheel = function (size, act, hot, done) {
    var i, a0, a1, r, s = '<svg class="spic" width="' + size + '" height="' + size + '" viewBox="0 0 120 120">';
    for (i = 0; i < 6; i++) {
      a0 = (i * 60 - 120) * Math.PI / 180; a1 = (i * 60 - 60) * Math.PI / 180; r = (i === hot || i === done) ? 58 : 50;
      s += '<path id="rg' + i + '"' + (act ? ' data-act="' + act + '" data-i="' + i + '"' : '') + ' d="M60 60 L' + (60 + Math.cos(a0) * r).toFixed(1) + ' ' + (60 + Math.sin(a0) * r).toFixed(1) +
        ' A' + r + ' ' + r + ' 0 0 1 ' + (60 + Math.cos(a1) * r).toFixed(1) + ' ' + (60 + Math.sin(a1) * r).toFixed(1) + ' Z" fill="' + S.hex(RING[i]) + '" stroke="' + (i === hot ? '#24323d' : '#fff') + '" stroke-width="' + (i === hot ? 3 : 2) + '"/>';
    }
    return s + '<circle cx="60" cy="60" r="9" fill="#fff"/></svg>';
  };

  var wheel = S.sc(function (el, api) {
    var rounds = [0, 4, 2], r = 0, busy = false;
    S.lay(el, { who: S.who.lola, text: { en: 'Find the opposite! Tap the color straight across the wheel.', fil: 'Hanapin ang kasalungat! Pindutin ang kulay na katapat sa gulong.' }, body: '<div id="pic"></div>' });
    function draw(done) { $('pic').innerHTML = S.wheel(250, 'wedge', rounds[r], done); S.want = 'rg' + ((rounds[r] + 3) % 6); }
    draw();
    api.on('wedge', function (p) {
      var i = +p.getAttribute('data-i'), a = RING[rounds[r]], b = RING[i];
      if (busy || r >= rounds.length) { return; }
      S.speak(T(S.C[b].n));
      if (i !== (rounds[r] + 3) % 6) { api.mistake(); S.note({ en: 'Not quite. Go straight across, through the middle.', fil: 'Hindi pa. Dumiretso patawid, daan sa gitna.' }); return; }
      busy = true; draw(i); S.want = null; S.tone(523, 0, 0.3, 0.35);
      S.note({ en: 'Yes! ' + S.cn(a, 'en') + ' and ' + S.cn(b, 'en') + ' are opposites.', fil: 'Tama! Magkasalungat ang ' + S.cn(a, 'fil') + ' at ' + S.cn(b, 'fil') + '.' });
      S.later(function () {
        r++; busy = false;
        if (r >= rounds.length) { S.win({ en: 'Opposite colors make each other look brighter.', fil: 'Pinatitingkad ng magkasalungat na kulay ang isa\'t isa.' }); return; }
        S.note(''); draw();
      }, 1500);
    });
  });

  var POP = [{ bg: 'v', opts: 'byr', ok: 'y' }, { bg: 'b', opts: 'gov', ok: 'o' }, { bg: 'r', opts: 'ogp', ok: 'g' }];
  var pop = S.sc(function (el, api) {
    var r = 0, busy = false;
    S.lay(el, { who: S.who.ami, text: { en: 'On stage, a costume must POP. Which star stands out the most on this cloth?', fil: 'Sa entablado, dapat LUMITAW ang kasuotan. Aling bituin ang pinakalitaw sa telang ito?' },
      body: '<div class="side"><span id="pic"></span><span class="sidepal" id="opts"></span></div>' });
    function star(c) {
      return '<svg class="spic view" width="260" height="200" viewBox="0 0 130 100"><rect width="130" height="100" fill="' + S.hex(POP[r].bg) + '"/>' +
        '<polygon points="65,12 76,40 106,40 82,58 91,88 65,70 39,88 48,58 24,40 54,40" fill="' + (c ? S.hex(c) : 'none') + '" stroke="#fff" stroke-width="' + (c ? 0 : 2) + '" stroke-dasharray="5 4"/></svg>';
    }
    function draw(c) {
      var i, h = '';
      S.ink = c || '';
      for (i = 0; i < 3; i++) { h += S.pal([POP[r].opts.charAt(i)]); }
      $('pic').innerHTML = star(c);
      $('opts').innerHTML = h;
      S.want = 'ink' + POP[r].ok;
    }
    draw();
    S.inks(api, function () {
      var c = S.ink;
      if (busy || r >= POP.length) { return; }
      $('pic').innerHTML = star(c);
      if (c !== POP[r].ok) { api.mistake(); S.note({ en: 'It blends in a little. Try the opposite color.', fil: 'Medyo humahalo ito. Subukan ang kasalungat na kulay.' }); return; }
      busy = true; S.want = null; S.tone(659, 0, 0.3, 0.35);
      S.note({ en: 'POP! The opposite color jumps out.', fil: 'LITAW! Tumatalon sa mata ang kasalungat na kulay.' });
      S.later(function () {
        r++; busy = false;
        if (r >= POP.length) { S.win({ en: 'Opposites pop! Costume makers love this trick.', fil: 'Litaw ang magkasalungat! Gustong-gusto ito ng mga gumagawa ng kasuotan.' }); return; }
        S.note(''); draw();
      }, 1500);
    });
  });

  function sv(d) { return '<svg class="ico" width="52" height="52" viewBox="0 0 40 40">' + d + '</svg>'; }
  var THINGS = [
    { w: 0, i: sv('<g stroke="#f58a1f" stroke-width="4" stroke-linecap="round"><path d="M20 6 V14 M8 12 L13 18 M32 12 L27 18"/></g><path d="M6 34 Q20 14 34 34 Z" fill="#ffd22e" stroke="#a80"/>'), l: { en: 'crown of rays', fil: 'koronang may sinag' } },
    { w: 1, i: sv('<path d="M2 14 Q8 6 14 14 T26 14 T38 14 V30 Q32 22 26 30 T14 30 T2 30 Z" fill="#2b9bd6" stroke="#1f6a8f"/>'), l: { en: 'wavy blue cape', fil: 'asul na kapang paalon' } },
    { w: 2, i: sv('<g fill="#fff" stroke="#667"><path d="M19 12 Q0 2 3 30 Q12 26 19 22 Z"/><path d="M21 12 Q40 2 37 30 Q28 26 21 22 Z"/></g>'), l: { en: 'wings', fil: 'mga pakpak' } },
    { w: 1, i: '<span class="ico">&#128026;</span>', l: { en: 'shell necklace', fil: 'kuwintas na kabibe' } },
    { w: 0, i: '<span class="ico">&#128293;</span>', l: { en: 'fire-colored scarf', fil: 'bandanang kulay-apoy' } },
    { w: 2, i: sv('<path d="M8 34 Q10 8 32 6 Q30 28 8 34 Z" fill="#8a4fc9" stroke="#555"/><path d="M8 34 L26 12" stroke="#fff" stroke-width="1.5"/>'), l: { en: 'feather', fil: 'balahibo' } }
  ];
  var WHO = [{ a: '&#127774;', n: { en: 'Sun', fil: 'Araw' } }, { a: '&#127754;', n: { en: 'Sea', fil: 'Dagat' } }, { a: '&#128038;', n: { en: 'Bird', fil: 'Ibon' } }];
  var wears = S.sc(function (el, api) {
    var at = 0, i, h = '';
    for (i = 0; i < 3; i++) { h += '<button class="btn sopt home" id="wh' + i + '" data-act="who" data-i="' + i + '"><span class="ico">' + WHO[i].a + '</span><br>' + E(T(WHO[i].n)) + '<br><span id="got' + i + '"></span></button>'; }
    S.lay(el, { who: S.who.lola, text: { en: 'A costume tells us who the character is. Who should wear each thing?', fil: 'Sinasabi ng kasuotan kung sino ang tauhan. Sino ang dapat magsuot ng bawat isa?' },
      body: '<div class="card" id="thing"></div><div class="row">' + h + '</div>' });
    function show() {
      if (at >= THINGS.length) { $('thing').innerHTML = '<span class="cardart">&#127917;</span>'; return; }
      $('thing').innerHTML = THINGS[at].i + S.line(THINGS[at].l);
      S.want = 'wh' + THINGS[at].w;
    }
    show();
    api.on('who', function (b) {
      var i2 = +b.getAttribute('data-i');
      if (at >= THINGS.length) { return; }
      if (i2 !== THINGS[at].w) { api.mistake(); S.note({ en: 'Hmm. Who would use that in the story?', fil: 'Hmm. Sino ang gagamit niyan sa kuwento?' }); return; }
      $('got' + i2).innerHTML += THINGS[at].i.replace(/52/g, '30').replace('class="ico"', 'class="ico tiny"');
      S.tone(392 + at * 40, 0, 0.3, 0.35); S.note('');
      at++; show();
      if (at >= THINGS.length) { S.win({ en: 'Now everyone can tell who is who!', fil: 'Makikilala na ng lahat kung sino ang sino!' }); }
    });
  });

  S.add({
    id: 'trunk',
    title: { en: 'The Costume Trunk', fil: 'Ang Baul ng Kasuotan' },
    scenes: [
      S.talk(S.who.ami, S.art.ami, { en: 'Here is Lola\'s old costume trunk! But everything inside is plain white.', fil: 'Heto ang lumang baul ng kasuotan ni Lola! Pero puti lahat ng nasa loob.' }),
      S.talk(S.who.lola, function () { return S.wheel(150); }, { en: 'This is the color wheel. Colors across from each other are OPPOSITES, like red and green.', fil: 'Ito ang gulong ng kulay. MAGKASALUNGAT ang mga kulay na magkatapat, gaya ng pula at berde.' }),
      wheel,
      pop,
      S.ask({ who: 'Tala', open: 1, art: S.em(128056),
        text: { en: 'Imagine a green frog costume on a green stage. What would the people see?', fil: 'Isipin ang berdeng kasuotan ng palaka sa berdeng entablado. Ano ang makikita ng mga tao?' },
        opts: [
          { l: { en: 'Only two eyes', fil: 'Dalawang mata lang' }, r: { en: 'Blink, blink! The frog would disappear.', fil: 'Kurap, kurap! Maglalaho ang palaka.' } },
          { l: { en: 'Nothing at all', fil: 'Wala talaga' }, r: { en: 'A hiding frog! Great for a surprise.', fil: 'Nagtatagong palaka! Maganda para sa sorpresa.' } },
          { l: { en: 'A jumping stage', fil: 'Tumatalong entablado' }, r: { en: 'Ha ha! The floor is hopping!', fil: 'Ha ha! Tumatalon ang sahig!' } }] }),
      wears,
      S.dress('s', S.who.ami, { en: 'I play the Sun! Make me shine.', fil: 'Ako ang gaganap na Araw! Pakinangin mo ako.' }),
      S.dress('w', 'Kiko', { en: 'I play the Sea. Make me flow like water, please.', fil: 'Ako ang Dagat. Gawin mo akong parang umaagos na tubig.' }),
      S.dress('p', 'Tala', { en: 'And you, {name}, play the Bird who finds its song!', fil: 'At ikaw, {name}, ang Ibong makakahanap ng awit niya!' }),
      S.talk('Tala', function () { return S.fig('s', S.outfit('s'), 96) + S.fig('p', S.outfit('p'), 96) + S.fig('w', S.outfit('w'), 96); }, function () {
        var warm = 'royp'.indexOf(S.outfit('s').charAt(1)) >= 0, cool = 'bgv'.indexOf(S.outfit('w').charAt(1)) >= 0;
        return (warm && cool) ?
          { en: 'A warm Sun and a cool Sea. Everyone will know who is who!', fil: 'Mainit na Araw at malamig na Dagat. Makikilala agad sila ng lahat!' } :
          { en: 'What surprising colors! In your show, YOU decide how the Sun and the Sea look.', fil: 'Nakakagulat na mga kulay! Sa palabas mo, IKAW ang magpapasya sa itsura ng Araw at Dagat.' };
      }),
      S.talk(S.who.lola, S.em(127917), { en: 'Masks, a song, a stage and costumes. Everything is ready. Tomorrow is show night!', fil: 'Maskara, awit, entablado at kasuotan. Handa na ang lahat. Bukas ng gabi ang palabas!' })
    ]
  });
}());
