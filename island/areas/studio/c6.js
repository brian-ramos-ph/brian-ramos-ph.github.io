/* The Studio, chapter 6: Lola's Loom. Repeating patterns, weaving shapes, symmetry, designing a cloth. */
(function () {
  var S = Island.studio, T = Island.t, $ = S.$;
  var MOTIF = {
    D: '<polygon points="20,4 36,20 20,36 4,20" fill="#8a4fc9"/>',
    Z: '<polyline points="3,28 12,12 20,28 28,12 37,28" fill="none" stroke="#e23b3b" stroke-width="5"/>',
    L: '<path d="M4 10 H36 M4 20 H36 M4 30 H36" stroke="#2b6fdb" stroke-width="5"/>'
  };
  function thread(k, id, act) {
    var inner = MOTIF[k] ? '<svg width="44" height="44" viewBox="0 0 40 40">' + MOTIF[k] + '</svg>' : '';
    var st = (k && !MOTIF[k]) ? ' style="background:' + S.hex(k) + '"' : '';
    if (act) { return '<button class="th pick' + (MOTIF[k] ? ' mo' : '') + '" id="' + id + '" data-act="' + act + '" data-k="' + k + '"' + st + '>' + inner + '</button>'; }
    return '<span class="th' + (k ? (MOTIF[k] ? ' mo' : '') : ' gap') + '" id="' + id + '"' + st + '>' + inner + '</span>';
  }

  // S.cloth: her own woven design, saved as 9 letters (one corner of a 6 x 6 mirror design).
  S.cloth = function () { var c = S.D().cloth; return (c && c.length === 9) ? c : 'r-y-b-y-r'; };
  S.clothAt = function (cloth, r, c) { return cloth.charAt((r > 2 ? 5 - r : r) * 3 + (c > 2 ? 5 - c : c)); };
  S.clothSvg = function (cloth, size) {
    var r, c, k, s = '<svg class="spic" width="' + size + '" height="' + size + '" viewBox="0 0 60 60"><rect width="60" height="60" fill="#fbf3df"/>';
    for (r = 0; r < 6; r++) {
      for (c = 0; c < 6; c++) {
        k = S.clothAt(cloth, r, c);
        if (k !== '-') { s += '<rect x="' + (c * 10) + '" y="' + (r * 10) + '" width="10.3" height="10.3" fill="' + S.hex(k) + '"/>'; }
      }
    }
    return s + '</svg>';
  };

  // Finish a repeating pattern on the loom. unit: letters of one repeat; opts: threads to choose from.
  function weave(unit, opts, who, text) {
    return S.sc(function (el, api) {
      var total = 9, shown = 6, at = shown, i, h = '<div class="loom" id="loom">';
      for (i = 0; i < total; i++) { h += thread(i < shown ? unit.charAt(i % unit.length) : '', 'th' + i); }
      h += '</div><div class="row">';
      for (i = 0; i < opts.length; i++) { h += thread(opts.charAt(i), 'pk' + opts.charAt(i), 'thread'); }
      S.lay(el, { who: who, text: text, body: h + '</div>' });
      function want() { S.want = 'pk' + unit.charAt(at % unit.length); }
      want();
      api.on('thread', function (b) {
        var k = b.getAttribute('data-k'), slot;
        if (at >= total) { return; }
        if (!MOTIF[k]) { S.speak(T(S.C[k].n)); }
        if (k !== unit.charAt(at % unit.length)) { api.mistake(); S.note({ en: 'Not yet. Read the pattern from the start.', fil: 'Hindi pa. Basahin ang pattern mula sa simula.' }); return; }
        slot = $('th' + at);
        slot.className = 'th' + (MOTIF[k] ? ' mo' : '');
        if (MOTIF[k]) { slot.innerHTML = '<svg width="44" height="44" viewBox="0 0 40 40">' + MOTIF[k] + '</svg>'; } else { slot.style.background = S.hex(k); }
        S.tone(330 + (at - shown) * 60, 0, 0.3, 0.35); S.note('');
        at++; want();
        if (at === total) { S.win({ en: 'You finished the pattern! It repeats again and again.', fil: 'Natapos mo ang pattern! Paulit-ulit ito.' }); }
      });
    });
  }

  var HALF = ['--r', '-rb', '-rb', '--r'];
  var mirror = S.sc(function (el, api) {
    var r, c, k, left = 0, done = {}, h = '<div class="mgrid">';
    function target(rr, cc) { return HALF[rr].charAt(5 - cc); }
    for (r = 0; r < 4; r++) {
      for (c = 0; c < 6; c++) {
        k = c < 3 ? HALF[r].charAt(c) : '-';
        if (c < 3) { h += '<span class="cell' + (c === 2 ? ' edge' : '') + '" style="background:' + (k === '-' ? '#fbf3df' : S.hex(k)) + '"></span>'; }
        else { h += '<button class="cell" id="cl' + r + c + '" data-act="cell" data-r="' + r + '" data-c="' + c + '"></button>'; if (target(r, c) !== '-') { left++; } }
      }
      h += '<br>';
    }
    S.ink = 'r';
    S.lay(el, { who: S.who.lola, text: { en: 'Finish the right side. Make it the mirror of the left side.', fil: 'Tapusin ang kanang panig. Gawin itong salamin ng kaliwang panig.' },
      body: '<div class="side">' + h + '</div><div class="sidepal">' + S.pal(['r', 'b']) + '</div></div>' });
    function want() {
      var rr, cc, t;
      for (rr = 0; rr < 4; rr++) {
        for (cc = 3; cc < 6; cc++) {
          t = target(rr, cc);
          if (t !== '-' && !done['' + rr + cc]) { S.want = S.ink === t ? 'cl' + rr + cc : 'ink' + t; return; }
        }
      }
    }
    want();
    S.inks(api, want);
    api.on('cell', function (b) {
      var rr = +b.getAttribute('data-r'), cc = +b.getAttribute('data-c'), t = target(rr, cc);
      if (left <= 0 || done['' + rr + cc]) { return; }
      if (t === '-') { api.mistake(); S.note({ en: 'That square stays empty. Find its twin on the left.', fil: 'Walang laman ang parisukat na iyan. Hanapin ang kakambal nito sa kaliwa.' }); return; }
      if (t !== S.ink) { api.mistake(); S.note({ en: 'Look at its twin on the left. What color is it?', fil: 'Tingnan ang kakambal nito sa kaliwa. Anong kulay iyon?' }); return; }
      done['' + rr + cc] = 1; left--;
      b.style.background = S.hex(t);
      S.tone(392 + (8 - left) * 30, 0, 0.25, 0.3); S.note('');
      want();
      if (left === 0) { S.win({ en: 'Both sides match! That is symmetry.', fil: 'Magkatulad ang dalawang panig! Simetriya iyan.' }); }
    });
  });

  var design = S.sc(function (el, api) {
    var cloth = '---------'.split(''), demo = [0, 4, 8, 2];
    S.ink = 'r';
    S.lay(el, { who: S.who.lola, text: { en: 'A magic mirror loom! Tap a square and watch. Design your own cloth.', fil: 'Mahiwagang habihan na may salamin! Pindutin ang isang parisukat. Idisenyo ang sarili mong tela.' },
      body: '<div class="side"><div class="mgrid" id="cg"></div><div class="sidepal">' + S.pal(['r', 'o', 'y', 'g', 'b', 'v', 'w']) + '</div></div>' });
    function draw() {
      var r, c, k, n = 0, h = '';
      for (r = 0; r < 6; r++) {
        for (c = 0; c < 6; c++) {
          k = S.clothAt(cloth.join(''), r, c);
          h += '<button class="cell" id="cl' + r + c + '" data-act="cell" data-r="' + r + '" data-c="' + c + '" style="background:' + (k === '-' ? '#fbf3df' : S.hex(k)) + '"></button>';
        }
        h += '<br>';
      }
      $('cg').innerHTML = h;
      for (r = 0; r < 9; r++) { if (cloth[r] !== '-') { n++; } }
      if (n >= 3) { S.win(S.L.done); } else { $('snext').className = 'btn big go hidden'; S.note(''); }
      S.want = n < 4 ? 'cl' + Math.floor(demo[n] / 3) + (demo[n] % 3) : 'snext';
    }
    draw();
    S.inks(api);
    api.on('cell', function (b) {
      var r = +b.getAttribute('data-r'), c = +b.getAttribute('data-c');
      cloth[(r > 2 ? 5 - r : r) * 3 + (c > 2 ? 5 - c : c)] = S.ink === 'w' ? '-' : S.ink;
      S.tone(300 + r * 40 + c * 25, 0, 0.2, 0.25);
      draw();
    });
    api.on('next', function () { S.D().cloth = cloth.join(''); Island.save(); api.done(); });
  });

  S.add({
    id: 'loom',
    title: { en: 'Lola\'s Loom', fil: 'Ang Habihan ni Lola' },
    scenes: [
      S.talk(S.who.lola, S.art.lola, { en: 'This is my loom. I weave cloth on it, thread by thread. But I forgot my patterns!', fil: 'Ito ang habihan ko. Dito ako humahabi ng tela, sinulid sa sinulid. Pero nakalimutan ko ang mga pattern ko!' }),
      weave('ry', 'ryb', 'Tala', { en: 'A pattern repeats again and again. Which thread comes next?', fil: 'Paulit-ulit ang pattern. Aling sinulid ang susunod?' }),
      weave('bbg', 'gby', S.who.lola, { en: 'A harder one. Look at it from the start.', fil: 'Mas mahirap ito. Tingnan mula sa simula.' }),
      weave('ryb', 'bgry', S.who.lola, { en: 'Three colors now! What comes next?', fil: 'Tatlong kulay naman! Ano ang susunod?' }),
      weave('DZZ', 'ZLD', S.who.lola, { en: 'Weavers use shapes too: diamonds, zigzags and stripes.', fil: 'Gumagamit din ng mga hugis ang manghahabi: diyamante, sigsag at guhit.' }),
      S.ask({ who: 'Tala', open: 1,
        text: { en: 'Imagine a cloth with NO pattern. Every thread is a different color. How would it look?', fil: 'Isipin ang telang WALANG pattern. Iba-iba ang kulay ng bawat sinulid. Ano kaya ang itsura nito?' },
        opts: [
          { l: { en: 'Messy', fil: 'Magulo' }, r: { en: 'Maybe! A pattern helps our eyes rest.', fil: 'Siguro! Tinutulungan ng pattern na magpahinga ang mata natin.' } },
          { l: { en: 'Like confetti', fil: 'Parang confetti' }, r: { en: 'Fun! Sometimes artists like a wild mix.', fil: 'Masaya! Minsan gusto ng pintor ang halo-halo.' } },
          { l: { en: 'Like a rainbow', fil: 'Parang bahaghari' }, r: { en: 'A rainbow has an order too. Red, orange, yellow...', fil: 'May ayos din ang bahaghari. Pula, kahel, dilaw...' } }] }),
      S.talk(S.who.lola, S.art.lola, { en: 'Here is a weaver\'s secret: the mirror. One side matches the other. That is symmetry.', fil: 'Heto ang lihim ng manghahabi: ang salamin. Magkatulad ang dalawang panig. Simetriya ang tawag doon.' }),
      mirror,
      design,
      S.talk(S.who.lola, function () { var c = S.clothSvg(S.cloth(), 96); return '<span class="tiles">' + c + c + c + '</span>'; }, function () {
        var c = S.cloth(), seen = {}, n = 0, i;
        for (i = 0; i < 9; i++) { if (c.charAt(i) !== '-' && !seen[c.charAt(i)]) { seen[c.charAt(i)] = 1; n++; } }
        return n > 2 ?
          { en: 'So many colors! A real fiesta cloth. I wove it again and again. Now it is a pattern!', fil: 'Ang daming kulay! Tunay na telang pampista. Hinabi ko ito nang paulit-ulit. Pattern na ito ngayon!' } :
          { en: 'Simple and strong! I wove your design again and again. Now it is a pattern!', fil: 'Payak at matapang! Hinabi ko ang disenyo mo nang paulit-ulit. Pattern na ito ngayon!' };
      }),
      S.talk(S.who.ami, S.art.ami, { en: 'Lola! Lola! The Fiesta is in two days. And nobody has anything to wear!', fil: 'Lola! Lola! Dalawang araw na lang, Pista na. At walang maisusuot ang kahit sino!' })
    ]
  });
}());
