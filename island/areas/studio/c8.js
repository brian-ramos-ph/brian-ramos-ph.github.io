/* The Studio, chapter 8: The Fiesta of Colors. Everything she made comes together: flags, poster, music, outfits, lights. */
(function () {
  var S = Island.studio, T = Island.t, $ = S.$;

  S.flags = function () { var f = S.D().flags; return (f && f.length === 8) ? f : 'rybrybry'; };
  S.flagsSvg = function (flags, w, act) {
    var i, x, t, y, c, s = '<svg class="spic" width="' + w + '" height="' + Math.round(w * 0.2) + '" viewBox="0 0 400 80" style="max-width:100%"><path d="M0 8 Q200 44 400 8" fill="none" stroke="#7a5a3a" stroke-width="3"/>';
    for (i = 0; i < 8; i++) {
      x = 32 + i * 48; t = x / 400; y = 8 + 2 * t * (1 - t) * 36; c = flags.charAt(i);
      s += '<polygon id="fl' + i + '"' + (act ? ' data-act="' + act + '" data-i="' + i + '"' : '') + ' points="' + (x - 20) + ',' + y + ' ' + (x + 20) + ',' + y + ' ' + x + ',' + (y + 44) +
        '" fill="' + (c === '-' ? '#fff' : S.hex(c)) + '" stroke="#667" stroke-width="2"/>';
    }
    return s + '</svg>';
  };

  var flags = S.sc(function (el, api) {
    var f = '--------'.split('');
    S.ink = 'r';
    S.lay(el, { who: S.who.lola, text: { en: 'Hang the banderitas! Color every flag. Can you make a pattern?', fil: 'Isabit ang mga banderitas! Kulayan ang bawat bandila. Kaya mo bang gumawa ng pattern?' },
      body: '<div id="fbox"></div><div class="row">' + S.pal(['r', 'o', 'y', 'g', 'b', 'v', 'p']) + '</div>' });
    function draw() {
      var i, p, ok, left = f.join('').indexOf('-');
      $('fbox').innerHTML = S.flagsSvg(f.join(''), 640, 'flag');
      if (left >= 0) { S.want = 'fl' + left; return; }
      for (p = 1; p <= 4; p++) {
        ok = true;
        for (i = p; i < 8; i++) { if (f[i] !== f[i % p]) { ok = false; } }
        if (ok) { break; }
      }
      if (p === 1) { S.win({ en: 'All one color! Bold and bright.', fil: 'Iisang kulay lahat! Matapang at matingkad.' }); }
      else if (p <= 4) { S.win({ en: 'I see your pattern! It repeats every ' + p + ' flags.', fil: 'Nakikita ko ang pattern mo! Umuulit ito tuwing ' + p + ' bandila.' }); }
      else { S.win({ en: 'A wild, happy mix! The plaza looks alive.', fil: 'Masayang halo-halo! Buhay na buhay ang plasa.' }); }
    }
    draw();
    S.inks(api);
    api.on('flag', function (b) {
      f[+b.getAttribute('data-i')] = S.ink;
      S.tone(330 + (+b.getAttribute('data-i')) * 40, 0, 0.2, 0.3);
      draw();
    });
    api.on('next', function () { S.D().flags = f.join(''); Island.save(); api.done(); });
  });

  var parade = S.sc(function (el, api) {
    var who = ['a', 'me', 'b'], got = [0, 0, 0], n = 0, i, h = '';
    var say = [
      { en: 'Amihan: I can spin and skate in this!', fil: 'Amihan: Nakakaikot at nakakapag-skate ako rito!' },
      { en: 'You look wonderful, {name}!', fil: 'Ang ganda mo, {name}!' },
      { en: 'Kuya Bino: Boom, boom! Thank you for my outfit!', fil: 'Kuya Bino: Bum, bum! Salamat sa damit ko!' }
    ];
    for (i = 0; i < 3; i++) { h += '<button class="pfig off" id="pf' + i + '" data-act="join" data-i="' + i + '">' + S.fig(who[i], S.outfit(who[i]), 110) + '</button>'; }
    S.lay(el, { who: 'Tala', text: { en: 'Call your friends to the parade! Tap each one.', fil: 'Tawagin ang mga kaibigan mo sa parada! Pindutin ang bawat isa.' },
      body: S.flagsSvg(S.flags(), 520) + '<div>' + h + '</div>' });
    S.want = 'pf0';
    api.on('join', function (b) {
      var k = +b.getAttribute('data-i');
      S.note(say[k]);
      S.tone(S.N[k * 2], 0, 0.4, 0.4); S.tone(S.N[k * 2 + 2], 0.15, 0.5, 0.4);
      S.flash('pf' + k);
      if (got[k]) { return; }
      got[k] = 1; n++;
      b.className = 'pfig';
      S.want = 'pf' + (k + 1);
      if (n === 3) { S.later(function () { S.win({ en: 'Everyone is here. The parade begins!', fil: 'Narito na ang lahat. Simula na ang parada!' }); }, 900); S.want = null; }
    });
  });

  var lights = S.sc(function (el, api) {
    var cv, ctx, n = 0;
    S.ink = 'y';
    S.lay(el, { who: 'Tala', text: { en: 'Night is here. Tap the sky to paint it with lights!', fil: 'Gabi na. Pindutin ang langit para pintahan ito ng makukulay na ilaw!' },
      body: '<div class="side"><canvas id="sky" class="pad" width="640" height="270"></canvas><div class="sidepal">' + S.pal(['y', 'r', 'o', 'g', 'b', 'v', 'p', 'w']) + '</div></div>' });
    cv = $('sky'); ctx = cv.getContext('2d');
    ctx.fillStyle = '#14213d'; ctx.fillRect(0, 0, 640, 270);
    S.inks(api);
    S.want = 'sky';
    function ring(x, y, len, c) {
      var i, a;
      ctx.strokeStyle = c; ctx.fillStyle = c; ctx.lineWidth = 3; ctx.lineCap = 'round';
      for (i = 0; i < 12; i++) {
        a = i * 0.5236;
        ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * (len - 16), y + Math.sin(a) * (len - 16)); ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); ctx.stroke();
        ctx.beginPath(); ctx.arc(x + Math.cos(a) * (len + 5), y + Math.sin(a) * (len + 5), 2.5, 0, 6.3); ctx.fill();
      }
    }
    function burst(ev) {
      var r = cv.getBoundingClientRect(), q = (ev.touches && ev.touches[0]) || ev;
      var x = (q.clientX - r.left) * 640 / r.width, y = (q.clientY - r.top) * 270 / r.height, c = S.hex(S.ink);
      ev.preventDefault();
      S.tone(300, 0, 0.25, 0.3, 'sine', 900); S.tone(1200, 0.25, 0.3, 0.15, 'square');
      ring(x, y, 20, c);
      S.later(function () { ring(x, y, 40, c); }, 110);
      S.later(function () { ring(x, y, 62, c); }, 220);
      n++;
      if (n === 5) { S.win({ en: 'The whole sky is glowing with your colors!', fil: 'Nagniningning ang buong langit sa mga kulay mo!' }); }
    }
    cv.addEventListener('touchstart', burst, false);
    cv.addEventListener('mousedown', burst, false);
  });

  S.add({
    id: 'fiesta',
    title: { en: 'The Fiesta of Colors', fil: 'Ang Pista ng mga Kulay' },
    scenes: [
      S.talk('Tala', S.em(127881), { en: 'Today is the Fiesta of Colors! But the plaza is not ready. Quick, artist!', fil: 'Ngayon ang Pista ng mga Kulay! Pero hindi pa handa ang plasa. Bilis, pintor!' }),
      flags,
      S.mix('v', S.who.lola, { en: 'The lantern makers need VIOLET! Mix it for them.', fil: 'Kailangan ng LILA ng mga gumagawa ng parol! Ihalo mo ito.' }),
      S.free({ who: S.who.lola, keys: ['r', 'o', 'y', 'g', 'b', 'v', 'p', 'k'],
        text: { en: 'Paint the Fiesta poster! Fill it with color.', fil: 'Ipinta ang poster ng Pista! Punuin ito ng kulay.' },
        save: function (pad) { S.D().fav = S.top(pad.used) || S.D().fav || 'r'; } }),
      S.ask({ who: S.who.bino, art: S.art.bino, open: 1, key: 'soft',
        text: { en: 'Time for music! How should the Fiesta song begin?', fil: 'Oras na ng musika! Paano dapat magsimula ang awit ng Pista?' },
        opts: [
          { l: { en: 'Soft, like a secret', fil: 'Mahina, parang lihim' }, k: 1, r: { en: 'Shh... then a big surprise!', fil: 'Shh... tapos malaking sorpresa!' } },
          { l: { en: 'Loud, like thunder', fil: 'Malakas, parang kulog' }, k: 0, r: { en: 'BOOM! Everyone will come running!', fil: 'BUM! Tatakbo ang lahat papunta rito!' } }] }),
      S.jam({ who: S.who.bino, text: { en: 'Your song, your beat, your way. Tap Play together!', fil: 'Awit mo, kumpas mo, paraan mo. Pindutin ang Sabay-sabay!' },
        win: { en: 'The whole plaza is dancing!', fil: 'Sumasayaw na ang buong plasa!' } }),
      parade,
      S.ask({ who: 'Tala', open: 1,
        text: { en: 'Imagine an island with NO art. No pictures, no songs, no patterns. What would be missing?', fil: 'Isipin ang islang WALANG sining. Walang larawan, walang awit, walang pattern. Ano kaya ang mawawala?' },
        opts: [
          { l: { en: 'The colors', fil: 'Ang mga kulay' }, r: { en: 'Yes. Art gives the world its colors.', fil: 'Oo. Sining ang nagbibigay-kulay sa mundo.' } },
          { l: { en: 'The fun', fil: 'Ang saya' }, r: { en: 'Yes. Art makes ordinary days feel special.', fil: 'Oo. Pinapasaya ng sining ang karaniwang araw.' } },
          { l: { en: 'Our stories', fil: 'Ang mga kuwento natin' }, r: { en: 'Yes. Art is how we tell who we are.', fil: 'Oo. Sa sining natin naikukuwento kung sino tayo.' } }] }),
      lights,
      S.talk(S.who.lola, S.art.lola, { en: 'The studio is yours now, {name}. An artist is someone who keeps on making things.', fil: 'Sa iyo na ang studio, {name}. Ang pintor ay taong patuloy na lumilikha.' }),
      S.talk('Tala', function () { return S.flagsSvg(S.flags(), 420) + '<br>' + S.clothSvg(S.cloth(), 90) + ' ' + S.fig('me', S.outfit('me'), 80) + ' ' + S.score(S.tune()); },
        { en: 'The colors are home. The songs are home. Thank you, artist of Isla Liwanag!', fil: 'Nakauwi na ang mga kulay. Nakauwi na ang mga awit. Salamat, pintor ng Isla Liwanag!' })
    ]
  });
}());
