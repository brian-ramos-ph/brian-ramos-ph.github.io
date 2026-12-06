/* The Studio, chapter 1: The Blank Studio. Primary colors, mixing secondary colors, a first drawing. */
(function () {
  var S = Island.studio, T = Island.t, $ = S.$;
  var MIX = { ry: 'o', by: 'g', br: 'v' };
  var LIKE = {
    r: { en: 'Red like a gumamela flower!', fil: 'Pula gaya ng gumamela!' },
    y: { en: 'Yellow like a ripe mango!', fil: 'Dilaw gaya ng hinog na mangga!' },
    b: { en: 'Blue like the deep sea!', fil: 'Asul gaya ng malalim na dagat!' },
    o: { en: 'Orange like the sunset!', fil: 'Kahel gaya ng paglubog ng araw!' },
    g: { en: 'Green like banana leaves!', fil: 'Berde gaya ng dahon ng saging!' },
    v: { en: 'Violet like ube ice cream!', fil: 'Lila gaya ng ube ice cream!' }
  };
  S.LIKE = LIKE;

  function cap(s) { return s.charAt(0).toUpperCase() + s.substring(1); }

  // Wipe the dust off three jars to find the primary colors.
  var dust = S.sc(function (el, api) {
    var keys = ['r', 'y', 'b'], left = [3, 3, 3], i, h = '';
    for (i = 0; i < 3; i++) {
      h += '<button class="jar" id="jar' + i + '" data-act="dust" data-i="' + i + '" style="background:' + S.hex(keys[i]) +
        '"><span class="dust" id="du' + i + '"></span></button>';
    }
    S.lay(el, { who: S.who.lola, text: { en: 'My paint jars are under the dust. Tap each jar to wipe it clean!', fil: 'Nasa ilalim ng alikabok ang mga pintura ko. Pindutin ang bawat garapon para linisin!' }, body: h });
    S.want = 'jar0';
    api.on('dust', function (b) {
      var k = +b.getAttribute('data-i'), j;
      if (left[k] <= 0) { Island.say(T(S.C[keys[k]].n)); return; }
      left[k]--;
      S.tik(0.12);
      $('du' + k).style.opacity = left[k] / 3;
      if (left[k] === 0) { Island.say(T(S.C[keys[k]].n)); S.tone(392 + k * 100, 0, 0.5, 0.4); }
      S.want = null;
      for (j = 0; j < 3; j++) { if (left[j] > 0 && !S.want) { S.want = 'jar' + j; } }
      if (!S.want) { S.win({ en: 'Red, yellow, blue! These are the primary colors.', fil: 'Pula, dilaw, asul! Ito ang mga pangunahing kulay.' }); }
    });
  });

  function pic(kind, c) {
    var s = '<svg class="spic" width="130" height="130" viewBox="0 0 100 100">', i;
    if (kind === 'o') {
      for (i = 0; i < 8; i++) { s += '<line x1="50" y1="6" x2="50" y2="20" stroke="' + c + '" stroke-width="6" stroke-linecap="round" transform="rotate(' + (i * 45) + ' 50 50)"/>'; }
      s += '<circle cx="50" cy="50" r="24" fill="' + c + '" stroke="#777" stroke-width="2"/>';
    } else if (kind === 'g') {
      s += '<path d="M12 88 Q8 14 88 12 Q90 86 12 88 Z" fill="' + c + '" stroke="#777" stroke-width="2"/><path d="M14 86 L70 30" stroke="#777" stroke-width="2"/>';
    } else {
      for (i = 0; i < 5; i++) { s += '<circle cx="50" cy="24" r="17" fill="' + c + '" stroke="#777" stroke-width="2" transform="rotate(' + (i * 72) + ' 50 50)"/>'; }
      s += '<circle cx="50" cy="50" r="12" fill="#ffd22e" stroke="#777" stroke-width="2"/>';
    }
    return s + '</svg>';
  }

  // Tap two jars to mix. Any mix is shown and named; the story moves on when the wanted color is made.
  function mix(target, who, text) {
    return S.sc(function (el, api) {
      var keys = ['r', 'y', 'b'], got = [], busy = false, i, h, need = [];
      h = '<div class="row"><span id="mpic">' + pic(target, '#e3e3e3') + '</span><span class="pot" id="pot"></span></div><div class="row">';
      for (i = 0; i < 3; i++) {
        h += '<button class="jar" id="jar' + i + '" data-act="jar" data-i="' + i + '" style="background:' + S.hex(keys[i]) + '"></button>';
        if (('rybybr'.indexOf(keys[i]) >= 0) && isIn(target, keys[i])) { need.push('jar' + i); }
      }
      S.lay(el, { who: who, text: text, body: h + '</div>' });
      S.want = need[0];
      function reset() {
        got = []; busy = false;
        $('pot').style.background = '#eef2f4';
        for (var j = 0; j < 3; j++) { $('jar' + j).className = 'jar'; }
        S.want = need[0];
      }
      api.on('jar', function (b) {
        var k = keys[+b.getAttribute('data-i')], pair, made, a, c;
        if (busy || got[0] === k) { return; }
        got.push(k);
        b.className = 'jar on';
        S.tone(300 + got.length * 120, 0, 0.3, 0.35);
        if (got.length === 1) { $('pot').style.background = S.hex(k); Island.say(T(S.C[k].n)); S.want = need[0] === b.id ? need[1] : need[0]; return; }
        pair = got.slice(0).sort().join('');
        made = MIX[pair];
        busy = true;
        $('pot').style.background = S.hex(made);
        a = pair.charAt(1); c = pair.charAt(0);
        if (pair === 'ry') { a = 'r'; c = 'y'; }
        if (made === target) {
          $('mpic').innerHTML = pic(target, S.hex(made));
          S.tone(523, 0, 0.5, 0.4); S.tone(659, 0.15, 0.6, 0.4);
          Island.say(T(S.C[made].n));
          S.win({ en: cap(S.cn(a, 'en')) + ' and ' + S.cn(c, 'en') + ' make ' + S.cn(made, 'en') + '!',
            fil: 'Ang ' + S.cn(a, 'fil') + ' at ' + S.cn(c, 'fil') + ' ay nagiging ' + S.cn(made, 'fil') + '!' });
        } else {
          S.note({ en: 'You made ' + S.cn(made, 'en') + '! Nice. But we need ' + S.cn(target, 'en') + '. Try again.',
            fil: 'Nakagawa ka ng ' + S.cn(made, 'fil') + '! Maganda. Pero ' + S.cn(target, 'fil') + ' ang kailangan. Subukan ulit.' });
          S.later(reset, 1700);
        }
      });
    });
  }
  function isIn(target, k) {
    var p;
    for (p in MIX) { if (MIX.hasOwnProperty(p) && MIX[p] === target) { return p.indexOf(k) >= 0; } }
    return false;
  }
  S.mix = mix;

  S.add({
    id: 'blank',
    title: { en: 'The Blank Studio', fil: 'Ang Blangkong Studio' },
    scenes: [
      S.talk('Tala', '<span class="gray">' + S.em(127912) + '</span>',
        { en: 'This is the Studio. Everything here is white. No color. No sound.', fil: 'Ito ang Studio. Puti ang lahat dito. Walang kulay. Walang tunog.' }),
      S.talk(S.who.lola, S.art.lola,
        { en: 'I am Lola Hiraya. My hands are tired. Will you be the island\'s artist, {name}?', fil: 'Ako si Lola Hiraya. Pagod na ang mga kamay ko. Ikaw ba ang magiging pintor ng isla, {name}?' }),
      dust,
      mix('o', S.who.lola, { en: 'I need ORANGE for the sun. Tap two jars to mix them!', fil: 'Kailangan ko ng KAHEL para sa araw. Pindutin ang dalawang garapon para paghaluin!' }),
      mix('g', S.who.lola, { en: 'Now GREEN for the leaf. Which two colors make green?', fil: 'Ngayon, BERDE para sa dahon. Aling dalawang kulay ang nagiging berde?' }),
      mix('v', S.who.lola, { en: 'Last one: VIOLET for the flower.', fil: 'Huli na: LILA para sa bulaklak.' }),
      S.talk(S.who.lola, S.em(127752),
        { en: 'Orange, green and violet are the secondary colors. Two primary colors make each one.', fil: 'Kahel, berde at lila ang mga pangalawang kulay. Dalawang pangunahing kulay ang bumubuo sa bawat isa.' }),
      S.ask({ who: 'Tala', open: 1,
        text: { en: 'Imagine you mix ALL the paints together. What do you think happens?', fil: 'Isipin mong pinaghalo mo ang LAHAT ng pintura. Ano kaya ang mangyayari?' },
        opts: [
          { l: { en: 'A rainbow', fil: 'Bahaghari' }, r: { en: 'A lovely idea! But real paint turns muddy brown.', fil: 'Magandang isip! Pero nagiging kulay putik ang totoong pintura.' } },
          { l: { en: 'Muddy brown', fil: 'Kulay putik' }, r: { en: 'Yes! All the paints together make muddy brown.', fil: 'Oo! Nagiging kulay putik ang lahat ng pintura.' } },
          { l: { en: 'A secret new color', fil: 'Lihim na bagong kulay' }, r: { en: 'The secret is... muddy brown! Mix only two for bright colors.', fil: 'Ang lihim ay... kulay putik! Dalawa lang ang ihalo para matingkad.' } }] }),
      S.free({ who: S.who.lola, keys: ['r', 'y', 'b', 'o', 'g', 'v', 'w'],
        text: { en: 'This white wall is yours. Draw anything you like with your finger!', fil: 'Sa iyo ang puting pader na ito. Iguhit ang kahit anong gusto mo gamit ang daliri!' },
        save: function (pad) { S.D().fav = S.top(pad.used) || 'r'; } }),
      S.talk('Tala', function () { return '<span class="sdot" style="display:inline-block;width:110px;height:110px;background:' + S.hex(S.D().fav || 'r') + '"></span>'; },
        function () {
          var k = S.D().fav || 'r';
          return { en: 'Wow! You used a lot of ' + S.cn(k, 'en') + '. ' + LIKE[k].en, fil: 'Wow! Marami kang ginamit na ' + S.cn(k, 'fil') + '. ' + LIKE[k].fil };
        }),
      S.talk(S.who.lola, S.art.pipo,
        { en: 'The wall is awake! But listen... it is so quiet. A little bird opens its beak. No song comes out.', fil: 'Gising na ang pader! Pero makinig ka... ang tahimik. Ibinuka ng munting ibon ang tuka niya. Walang awit na lumabas.' })
    ]
  });
}());
