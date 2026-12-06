/* The Studio, chapter 9: The Mask Maker. Lines that show feelings, symmetry in drawing, designing a mask. */
(function () {
  var S = Island.studio, T = Island.t, E = Island.esc, $ = S.$;
  var BROW = [
    '<path d="M28 34 H48 M72 34 H92"',
    '<path d="M28 32 Q38 20 48 30 M72 30 Q82 20 92 32"',
    '<path d="M28 26 L48 38 M92 26 L72 38"',
    '<path d="M28 38 L48 26 M92 38 L72 26"'
  ];
  var MOUTH = [
    '<path d="M40 72 Q60 92 80 72"',
    '<path d="M40 84 Q60 66 80 84"',
    '<ellipse cx="60" cy="78" rx="10" ry="12"',
    '<path d="M42 78 H78"'
  ];
  function face(b, m) {
    return '<svg class="spic" width="170" height="170" viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" fill="#ffd66b" stroke="#a87b00" stroke-width="3"/>' +
      '<circle cx="40" cy="50" r="6" fill="#24323d"/><circle cx="80" cy="50" r="6" fill="#24323d"/>' +
      '<g fill="none" stroke="#24323d" stroke-width="5" stroke-linecap="round">' + BROW[b] + '/>' + MOUTH[m] + '/></g></svg>';
  }

  // A mask is 4 characters: shape number, color letter, pattern number, look (eyebrow) number.
  S.maskCode = function () { var m = S.D().mask; return (m && m.length === 4) ? m : '1o01'; };
  S.mask = function (code, size) {
    var sh = +code.charAt(0), pt = S.pat(+code.charAt(2), S.hex(code.charAt(1))), look = +code.charAt(3), i;
    var s = '<svg class="spic" width="' + size + '" height="' + Math.round(size * 0.9) + '" viewBox="0 0 120 108">' + pt.defs + '<g fill="' + pt.fill + '" stroke="#555" stroke-width="2">';
    if (sh === 1) { s += '<polygon points="22,34 28,4 52,22"/><polygon points="98,34 92,4 68,22"/>'; }
    if (sh === 3) { for (i = 0; i < 12; i++) { s += '<polygon points="54,16 60,2 66,16" transform="rotate(' + (i * 30) + ' 60 54)"/>'; } }
    s += '<ellipse cx="60" cy="54" rx="' + (sh === 3 ? 38 : 46) + '" ry="' + (sh === 3 ? 36 : 38) + '"/></g>';
    if (sh === 2) { s += '<polygon points="48,64 72,64 60,96" fill="#f58a1f" stroke="#555" stroke-width="2"/>'; }
    s += '<g fill="#24323d" stroke="#fff" stroke-width="2.5"><ellipse cx="42" cy="52" rx="10" ry="8"/><ellipse cx="78" cy="52" rx="10" ry="8"/></g>' +
      '<g fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" transform="translate(0 2)">' + BROW[look] + '/></g>' +
      '<g fill="none" stroke="#24323d" stroke-width="5" stroke-linecap="round" transform="translate(0 2)">' + BROW[look] + '/></g>';
    return s + '</svg>';
  };

  var FEEL = [
    { t: { en: 'Make a HAPPY face.', fil: 'Gumawa ng MASAYANG mukha.' }, w: { en: 'Yes! A happy face.', fil: 'Tama! Masayang mukha.' }, b: [0, 1], m: [0] },
    { t: { en: 'Make an ANGRY face.', fil: 'Gumawa ng GALIT na mukha.' }, w: { en: 'Grr! An angry face.', fil: 'Grr! Galit na mukha.' }, b: [2], m: [1, 3] },
    { t: { en: 'Make a SURPRISED face.', fil: 'Gumawa ng GULAT na mukha.' }, w: { en: 'Oh! A surprised face.', fil: 'O! Gulat na mukha.' }, b: [1], m: [2] },
    { t: { en: 'Make a SAD face.', fil: 'Gumawa ng MALUNGKOT na mukha.' }, w: { en: 'Aww. A sad face.', fil: 'Naku. Malungkot na mukha.' }, b: [3, 0], m: [1] }
  ];
  function has(list, v) { return list[0] === v || list[1] === v; }
  var faces = S.sc(function (el, api) {
    var b = 0, m = 3, at = 0, busy = false;
    S.lay(el, { who: S.who.lola, text: { en: 'A face shows a feeling with lines. Change the eyebrows and the mouth.', fil: 'Ipinapakita ng mukha ang damdamin gamit ang mga linya. Baguhin ang kilay at bibig.' },
      body: '<div id="job" class="gtxt"></div><div class="dz"><span id="fc"></span><span class="dzc">' +
        '<button class="btn sopt" id="cyB" data-act="fc" data-f="b">' + E(T({ en: 'Eyebrows', fil: 'Kilay' })) + ' &#9654;</button><br>' +
        '<button class="btn sopt" id="cyM" data-act="fc" data-f="m">' + E(T({ en: 'Mouth', fil: 'Bibig' })) + ' &#9654;</button></span></div>' });
    function draw() {
      $('fc').innerHTML = face(b, m);
      if (at < FEEL.length) { $('job').innerHTML = S.line(FEEL[at].t); S.want = has(FEEL[at].b, b) ? 'cyM' : 'cyB'; }
    }
    draw();
    api.on('fc', function (btn) {
      if (busy || at >= FEEL.length) { return; }
      if (btn.getAttribute('data-f') === 'b') { b = (b + 1) % 4; } else { m = (m + 1) % 4; }
      S.tone(330 + b * 40 + m * 60, 0, 0.2, 0.3);
      draw();
      if (has(FEEL[at].b, b) && has(FEEL[at].m, m)) {
        busy = true; S.want = null; S.note(FEEL[at].w);
        S.later(function () {
          at++; busy = false;
          if (at >= FEEL.length) { S.win({ en: 'Lines can show feelings!', fil: 'Kayang ipakita ng mga linya ang damdamin!' }); return; }
          S.note(''); draw();
        }, 1400);
      }
    });
  });

  var design = S.sc(function (el, api) {
    var o = S.maskCode().split(''), n = 0, plan = ['cyS', 'inkv', 'cyP', 'cyL'];
    S.ink = o[1];
    S.lay(el, { who: 'Kiko', text: { en: 'Will you make a mask for me? Choose its shape, color, pattern and look.', fil: 'Igagawa mo ba ako ng maskara? Piliin ang hugis, kulay, pattern at itsura nito.' },
      body: '<div class="dz"><span id="fig" class="figbox"></span><span class="dzc">' +
        '<button class="btn sopt" id="cyS" data-act="cyc" data-f="0" data-n="4">&#127917; ' + E(T({ en: 'Shape', fil: 'Hugis' })) + ' &#9654;</button><br>' +
        '<button class="btn sopt" id="cyP" data-act="cyc" data-f="2" data-n="5">&#10070; Pattern &#9654;</button><br>' +
        '<button class="btn sopt" id="cyL" data-act="cyc" data-f="3" data-n="4">&#128064; ' + E(T({ en: 'Look', fil: 'Itsura' })) + ' &#9654;</button></span></div>' +
        '<div class="row">' + S.pal(['r', 'o', 'y', 'g', 'b', 'v', 'p']) + '</div>' });
    function draw() {
      $('fig').innerHTML = S.mask(o.join(''), 190);
      if (n > 0) { S.win(S.L.done); }
      S.want = n < plan.length ? plan[n] : 'snext';
    }
    draw();
    api.on('cyc', function (b) {
      var f = +b.getAttribute('data-f');
      o[f] = '' + ((+o[f] + 1) % (+b.getAttribute('data-n')));
      S.tone(392 + (+o[f]) * 50, 0, 0.2, 0.3);
      n++; draw();
    });
    S.inks(api, function () { o[1] = S.ink; n++; draw(); });
    api.on('next', function () { S.D().mask = o.join(''); Island.save(); api.done(); });
  });

  var ROLE = [
    { n: { en: 'Sun', fil: 'Araw' }, sh: '3', ok: 'roy', h: { en: 'The Sun is hot. Try a warm color.', fil: 'Mainit ang Araw. Subukan ang mainit na kulay.' } },
    { n: { en: 'Sea', fil: 'Dagat' }, sh: '0', ok: 'bgv', h: { en: 'The Sea is cool. Try a cool color.', fil: 'Malamig ang Dagat. Subukan ang malamig na kulay.' } },
    { n: { en: 'Night', fil: 'Gabi' }, sh: '1', ok: 'kvb', h: { en: 'Night is dark. Try a dark color.', fil: 'Madilim ang Gabi. Subukan ang madilim na kulay.' } }
  ];
  var three = S.sc(function (el, api) {
    var at = 0, i, h = '';
    for (i = 0; i < 3; i++) { h += '<span class="card mc" id="mk' + i + '"><span id="mf' + i + '">' + S.mask(ROLE[i].sh + 'w00', 120) + '</span>' + S.line(ROLE[i].n) + '</span>'; }
    S.ink = '';
    S.lay(el, { who: S.who.lola, text: { en: 'Paint each mask. Which color fits the Sun? The Sea? The Night?', fil: 'Pintahan ang bawat maskara. Aling kulay ang bagay sa Araw? Sa Dagat? Sa Gabi?' },
      body: '<div>' + h + '</div><div class="row">' + S.pal(['r', 'o', 'y', 'g', 'b', 'v', 'k']) + '</div>' });
    function mark() { var k; for (k = 0; k < 3; k++) { $('mk' + k).className = 'card mc' + (k === at ? ' cur' : ''); } if (at < 3) { S.want = 'ink' + ROLE[at].ok.charAt(0); } }
    mark();
    S.inks(api, function () {
      if (at > 2) { return; }
      if (ROLE[at].ok.indexOf(S.ink) < 0) { api.mistake(); S.note(ROLE[at].h); return; }
      $('mf' + at).innerHTML = S.mask(ROLE[at].sh + S.ink + '0' + (at === 2 ? '2' : '1'), 120);
      S.note('');
      at++; mark();
      if (at > 2) { S.win({ en: 'Warm Sun, cool Sea, dark Night. Color tells who they are!', fil: 'Mainit na Araw, malamig na Dagat, madilim na Gabi. Ipinapakilala sila ng kulay!' }); }
    });
  });

  function kiko() { return S.fig('k', S.outfit('k'), 100); }
  var SAYS = [
    { en: 'Hello, world! Nobody knows it is me.', fil: 'Kumusta, mundo! Walang nakakaalam na ako ito.' },
    { en: 'Meow... I mean, ROAR!', fil: 'Miyaw... este, RAWR!' },
    { en: 'Tweet! I feel like I can fly!', fil: 'Twit! Parang kaya kong lumipad!' },
    { en: 'I am shining! I am not shy now.', fil: 'Nagniningning ako! Hindi na ako nahihiya.' }
  ];

  S.add({
    id: 'mask',
    title: { en: 'The Mask Maker', fil: 'Ang Gumagawa ng Maskara' },
    scenes: [
      S.talk('Tala', S.em(9973), { en: 'A boat! Children from the next island are here. Their island is still gray.', fil: 'May bangka! Dumating ang mga bata mula sa kabilang isla. Kulay-abo pa rin ang isla nila.' }),
      S.talk('Kiko', kiko, { en: 'I am Kiko. We want to bring colors home too. But I am too shy to ask...', fil: 'Ako si Kiko. Gusto rin naming mag-uwi ng mga kulay. Pero nahihiya akong humingi...' }),
      S.talk(S.who.lola, S.em(127917), { en: 'Let us put on a SHOW for them! In a show, a mask can help a shy person feel brave.', fil: 'Magtanghal tayo ng PALABAS para sa kanila! Sa palabas, tinutulungan ng maskara ang mahiyain na maging matapang.' }),
      faces,
      S.ask({ who: 'Tala', open: 1, art: S.em(128047),
        text: { en: 'Imagine you wear the mask of a fierce tiger. How would you walk?', fil: 'Isipin mong suot mo ang maskara ng mabangis na tigre. Paano ka maglalakad?' },
        opts: [
          { l: { en: 'Slow and strong', fil: 'Mabagal at malakas' }, r: { en: 'Stomp, stomp! A mask changes how we move.', fil: 'Dabog, dabog! Binabago ng maskara ang kilos natin.' } },
          { l: { en: 'Quiet and sneaky', fil: 'Tahimik at palihim' }, r: { en: 'Shh... the tiger is hunting!', fil: 'Shh... nangangaso ang tigre!' } },
          { l: { en: 'Jumping and roaring', fil: 'Tumatalon at umuungol' }, r: { en: 'ROAR! Everyone would run away!', fil: 'RAWR! Tatakbo ang lahat!' } }] }),
      S.free({ who: S.who.lola, keys: ['k', 'r', 'o', 'y', 'g', 'b', 'v'], ink: 'v', mirror: 1,
        text: { en: 'Draw on one side. The magic mirror draws the other side! Make a mask.', fil: 'Gumuhit sa isang panig. Iguguhit ng mahiwagang salamin ang kabila! Gumawa ng maskara.' },
        guide: function (c) {
          c.strokeStyle = '#c3ccd3'; c.lineWidth = 4;
          if (c.setLineDash) { c.setLineDash([9, 9]); }
          c.beginPath(); c.moveTo(320, 0); c.lineTo(320, 270); c.stroke();
          c.beginPath(); c.save(); c.translate(320, 135); c.scale(1.5, 1); c.arc(0, 0, 112, 0, 6.3); c.restore(); c.stroke();
          if (c.setLineDash) { c.setLineDash([]); }
        } }),
      design,
      S.talk('Kiko', function () { return S.mask(S.maskCode(), 150); }, function () { return SAYS[+S.maskCode().charAt(0)]; }),
      S.talk(S.who.lola, S.em(127774) + S.em(127754) + S.em(127769), { en: 'Our show has the Sun, the Sea and the Night in it. Each one needs a mask in the right color.', fil: 'May Araw, Dagat at Gabi sa palabas natin. Kailangan ng bawat isa ng maskarang tama ang kulay.' }),
      three,
      S.talk(S.who.bino, S.art.bino, { en: 'The masks are ready! But our Fiesta song is too short for a show.', fil: 'Handa na ang mga maskara! Pero masyadong maikli ang awit natin sa Pista para sa palabas.' })
    ]
  });
}());
