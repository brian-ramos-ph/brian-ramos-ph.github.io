/* The Studio, chapter 5: Warm and Cool. Warm and cool colors, light and dark, painting the sky by day and night. */
(function () {
  var S = Island.studio, T = Island.t, E = Island.esc, $ = S.$;
  var WARM = 'royp', COOL = 'bgv';

  // The island view. `fills` is 8 color letters ('-' = not painted yet). Tap a part to paint it.
  var PARTS = [
    '<rect x="0" y="0" width="320" height="122"',
    '<path d="M0 122 Q60 46 130 122 Z"',
    '<path d="M90 122 Q170 26 250 122 Z"',
    '<rect x="0" y="120" width="320" height="52"',
    '<path d="M0 172 Q160 150 320 172 L320 200 L0 200 Z"',
    '<path d="M128 150 L192 150 L182 163 L138 163 Z"',
    '<polygon points="160,104 160,146 190,146"',
    ''
  ];
  S.view = function (fills, night, w, act) {
    var i, c, s = '<svg class="spic view" width="' + w + '" height="' + Math.round(w * 0.625) + '" viewBox="0 0 320 200">';
    for (i = 0; i < 8; i++) {
      c = fills.charAt(i);
      s += (i === 7 ? (night ? '<path d="M262 22 A26 26 0 1 0 282 66 A20 20 0 1 1 262 22 Z"' : '<circle cx="262" cy="44" r="24"') : PARTS[i]) +
        ' id="rg' + i + '"' + (act ? ' data-act="' + act + '" data-i="' + i + '"' : '') + ' fill="' + (c === '-' ? '#fff' : S.hex(c)) + '" stroke="#667" stroke-width="2"/>';
      if (i === 0 && night) { s += '<g fill="#ffe680"><circle cx="40" cy="26" r="3"/><circle cx="104" cy="16" r="2.5"/><circle cx="170" cy="20" r="3"/><circle cx="212" cy="50" r="2.5"/><circle cx="70" cy="56" r="2"/></g>'; }
    }
    return s + '</svg>';
  };
  function count(fills) {
    var i, w = 0, c = 0;
    for (i = 0; i < fills.length; i++) { if (WARM.indexOf(fills.charAt(i)) >= 0) { w++; } else if (COOL.indexOf(fills.charAt(i)) >= 0) { c++; } }
    return [w, c];
  }
  function paint(key, night, text) {
    return S.sc(function (el, api) {
      var fills = '--------'.split('');
      S.ink = night ? 'b' : 'o';
      S.lay(el, { who: 'Tala', text: text, body: '<div class="side"><div id="vw"></div><div class="sidepal">' + S.pal(['r', 'o', 'y', 'p', 'b', 'g', 'v', 'n', 'k']) + '</div></div>' });
      function draw() {
        var i, n = 0;
        $('vw').innerHTML = S.view(fills.join(''), night, 400, 'fill');
        S.want = null;
        for (i = 0; i < 8; i++) { if (fills[i] !== '-') { n++; } else if (!S.want) { S.want = 'rg' + i; } }
        if (n >= 6) { S.win(n === 8 ? { en: 'Every part is painted!', fil: 'Napintahan na ang bawat bahagi!' } : S.L.done); if (n < 8) { S.want = 'rg' + fills.join('').indexOf('-'); } }
      }
      draw();
      S.inks(api);
      api.on('fill', function (b) {
        fills[+b.getAttribute('data-i')] = S.ink;
        S.tone(300 + Math.random() * 300, 0, 0.2, 0.25);
        draw();
      });
      api.on('next', function () { S.D()[key] = fills.join(''); Island.save(); api.done(); });
    });
  }
  function seen(key, night, warmText, coolText) {
    return S.talk('Tala', function () { return S.view(S.D()[key] || '--------', night, 260); }, function () {
      var n = count(S.D()[key] || '');
      return (night ? n[0] > n[1] : n[0] >= n[1]) ? warmText : coolText;
    });
  }

  var sort = S.sc(function (el, api) {
    var list = ['r', 'b', 'y', 'v', 'o', 'g'], at = 0;
    S.lay(el, { who: S.who.lola, text: { en: 'Is this color WARM like fire, or COOL like water? Send it home.', fil: 'MAINIT ba ang kulay na ito gaya ng apoy, o MALAMIG gaya ng tubig? Iuwi mo ito.' },
      body: '<div class="row"><button class="btn sopt home" id="hw" data-act="home" data-v="w">&#128293;<br>' + E(T({ en: 'Warm', fil: 'Mainit' })) + '<br><span id="pw"></span></button>' +
        '<span class="blob" id="blob"></span>' +
        '<button class="btn sopt home" id="hc" data-act="home" data-v="c">&#128167;<br>' + E(T({ en: 'Cool', fil: 'Malamig' })) + '<br><span id="pc"></span></button></div>' });
    function show() {
      $('blob').style.background = at < list.length ? S.hex(list[at]) : 'none';
      $('blob').style.borderColor = at < list.length ? '#fff' : 'transparent';
      if (at < list.length) { S.want = WARM.indexOf(list[at]) >= 0 ? 'hw' : 'hc'; S.speak(T(S.C[list[at]].n)); }
    }
    show();
    api.on('home', function (b) {
      var v = b.getAttribute('data-v'), k = list[at];
      if (at >= list.length) { return; }
      if ((WARM.indexOf(k) >= 0) !== (v === 'w')) { api.mistake(); S.note({ en: 'Hmm. Does it feel like fire or like water?', fil: 'Hmm. Parang apoy ba ito o parang tubig?' }); return; }
      $('p' + v).innerHTML += '<i class="mini" style="background:' + S.hex(k) + '"></i>';
      S.tone(v === 'w' ? 494 : 330, 0, 0.3, 0.35); S.note('');
      at++; show();
      if (at === list.length) { S.win({ en: 'Red, orange, yellow are warm. Blue, green, violet are cool.', fil: 'Mainit ang pula, kahel at dilaw. Malamig ang asul, berde at lila.' }); }
    });
  });

  function blend(hex, lv) {
    var i, v, out = '#', to = lv > 0 ? 255 : 0, f = Math.abs(lv) * 0.24;
    for (i = 0; i < 3; i++) {
      v = parseInt(hex.substr(1 + i * 2, 2), 16);
      v = Math.round(v + (to - v) * f).toString(16);
      out += v.length < 2 ? '0' + v : v;
    }
    return out;
  }
  var tint = S.sc(function (el, api) {
    var jobs = [
      { k: 'r', up: 1, t: { en: 'Make a LIGHT red for the morning clouds.', fil: 'Gumawa ng MAPUSYAW na pula para sa ulap sa umaga.' }, w: { en: 'Light red is pink!', fil: 'Rosas ang mapusyaw na pula!' } },
      { k: 'b', up: 0, t: { en: 'Make a DARK blue for the deep sea.', fil: 'Gumawa ng MADILIM na asul para sa malalim na dagat.' }, w: { en: 'Dark blue, like the deep sea!', fil: 'Madilim na asul, gaya ng malalim na dagat!' } }
    ], j = 0, lv = 0, busy = false;
    S.lay(el, { who: S.who.lola, text: { en: 'Add white to make a color lighter. Add black to make it darker.', fil: 'Magdagdag ng puti para pumusyaw ang kulay. Magdagdag ng itim para dumilim.' },
      body: '<div id="job" class="gtxt"></div><div class="row">' +
        '<button class="btn sopt" id="tw" data-act="drop" data-v="1"><i class="mini big" style="background:#fff"></i> + ' + E(T(S.C.w.n)) + '</button>' +
        '<span class="blob" id="blob"></span>' +
        '<button class="btn sopt" id="tk" data-act="drop" data-v="-1"><i class="mini big" style="background:#2b2b2b"></i> + ' + E(T(S.C.k.n)) + '</button></div>' });
    function show() {
      $('job').innerHTML = S.line(jobs[j].t);
      $('blob').style.background = blend(S.hex(jobs[j].k), lv);
      S.want = jobs[j].up ? 'tw' : 'tk';
    }
    show();
    api.on('drop', function (b) {
      if (busy || j >= jobs.length) { return; }
      lv = Math.max(-3, Math.min(3, lv + (+b.getAttribute('data-v'))));
      S.tone(440 + lv * 60, 0, 0.25, 0.3);
      show();
      if ((jobs[j].up && lv >= 2) || (!jobs[j].up && lv <= -2)) {
        busy = true; S.want = null; S.note(jobs[j].w);
        S.later(function () {
          j++; lv = 0; busy = false;
          if (j >= jobs.length) { S.win({ en: 'Light and dark! Now you have many more colors.', fil: 'Mapusyaw at madilim! Marami ka nang kulay ngayon.' }); return; }
          S.note(''); show();
        }, 1500);
      }
    });
  });

  var mood = S.sc(function (el, api) {
    var cards = [
      { a: '&#128293;', t: { en: 'The fire dancers leap!', fil: 'Lumulundag ang mga mananayaw ng apoy!' } },
      { a: '&#9748;', t: { en: 'Rain falls softly on the roof.', fil: 'Mahinang umuulan sa bubong.' } },
      { a: '&#128003;', t: { en: 'The carabao naps under a tree.', fil: 'Natutulog ang kalabaw sa ilalim ng puno.' } }
    ], at = 0, i, h = '';
    for (i = 0; i < 3; i++) { h += '<div class="card mc" id="mc' + i + '"><span class="cardart">' + cards[i].a + '</span>' + S.line(cards[i].t) + '</div>'; }
    S.ink = '';
    S.lay(el, { who: S.who.lola, text: { en: 'Colors can tell a story. Pick a color for each card.', fil: 'Nakapagkukuwento ang mga kulay. Pumili ng kulay para sa bawat kard.' },
      body: '<div>' + h + '</div><div class="row">' + S.pal(['r', 'o', 'y', 'b', 'g', 'v']) + '</div>' });
    function mark() { var k; for (k = 0; k < 3; k++) { $('mc' + k).className = 'card mc' + (k === at ? ' cur' : ''); } }
    mark(); S.want = 'inkr';
    S.inks(api, function () {
      if (at > 2) { at = 0; }
      $('mc' + at).style.borderColor = S.hex(S.ink);
      $('mc' + at).style.borderWidth = '14px';
      at++; S.want = 'inkb';
      if (at > 2) { S.win({ en: 'A color story! Warm colors feel busy. Cool colors feel calm.', fil: 'Isang kuwentong kulay! Masigla ang mainit na kulay. Payapa ang malamig na kulay.' }); at = 3; }
      mark();
    });
  });

  S.add({
    id: 'warm',
    title: { en: 'Warm and Cool', fil: 'Mainit at Malamig' },
    scenes: [
      S.talk('Tala', '<span class="gray">' + S.em(127749) + '</span>', { en: 'The sky forgot its colors. Day and night look the same!', fil: 'Nakalimutan ng langit ang mga kulay nito. Magkamukha ang araw at gabi!' }),
      S.talk(S.who.lola, '<span class="sdot" style="display:inline-block;background:#e23b3b"></span><span class="sdot" style="display:inline-block;background:#f58a1f"></span><span class="sdot" style="display:inline-block;background:#ffd22e"></span> &nbsp; <span class="sdot" style="display:inline-block;background:#2b6fdb"></span><span class="sdot" style="display:inline-block;background:#3aa655"></span><span class="sdot" style="display:inline-block;background:#8a4fc9"></span>',
        { en: 'Red, orange and yellow are WARM colors, like fire. Blue, green and violet are COOL colors, like water.', fil: 'MAINIT na kulay ang pula, kahel at dilaw, gaya ng apoy. MALAMIG na kulay ang asul, berde at lila, gaya ng tubig.' }),
      sort,
      paint('day', 0, { en: 'Paint a HOT sunny afternoon. Tap a color, then tap a part of the picture.', fil: 'Pintahan ang MAINIT na hapon. Pumili ng kulay, tapos pindutin ang bahagi ng larawan.' }),
      seen('day', 0, { en: 'Phew! Your afternoon feels HOT. I want an ice candy!', fil: 'Hay! Ang INIT ng hapon mo. Gusto ko ng ice candy!' },
        { en: 'Ooh, your afternoon feels cool and breezy. I like your idea!', fil: 'Uy, malamig at mahangin ang hapon mo. Gusto ko ang naisip mo!' }),
      paint('night', 1, { en: 'Now paint a quiet, COOL night.', fil: 'Ngayon, pintahan ang tahimik at MALAMIG na gabi.' }),
      seen('night', 1, { en: 'Wow, a warm, glowing night! It looks like a bonfire party.', fil: 'Wow, mainit at maliwanag na gabi! Parang may siga at kasiyahan.' },
        { en: 'Shh. Your night is calm and cool. Even the waves are sleepy.', fil: 'Shh. Payapa at malamig ang gabi mo. Inaantok pati ang mga alon.' }),
      tint,
      mood,
      S.ask({ who: 'Tala', open: 1,
        text: { en: 'Imagine the sea was red and the sun was blue. How would the island feel?', fil: 'Isipin mong pula ang dagat at asul ang araw. Ano kaya ang pakiramdam sa isla?' },
        opts: [
          { l: { en: 'Strange', fil: 'Kakaiba' }, r: { en: 'Very strange! But an artist may paint it that way.', fil: 'Kakaibang-kakaiba! Pero puwede itong ipinta ng pintor.' } },
          { l: { en: 'Funny', fil: 'Nakakatawa' }, r: { en: 'A blue sun! Maybe its sunshine is cold.', fil: 'Asul na araw! Baka malamig ang sikat nito.' } },
          { l: { en: 'Like a dream', fil: 'Parang panaginip' }, r: { en: 'Yes. In art, you choose the colors.', fil: 'Oo. Sa sining, ikaw ang pumipili ng kulay.' } }] }),
      S.talk('Tala', S.em(127749), { en: 'The sky has its colors back! The villagers look up. Then they look at their gray clothes. Oh no!', fil: 'Bumalik na ang kulay ng langit! Tumingala ang mga tao. Tapos tiningnan nila ang kulay-abo nilang damit. Naku!' })
    ]
  });
}());
