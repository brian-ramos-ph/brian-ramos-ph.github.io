/* Garden and Sky, chapter 8: Ulap Learns to Rain. Weather, recording it, the water cycle, storm safety. */
(function () {
  var S = Island.sci, B = S.B, A = S.art, sp = S.sp, tf = S.tf, T = Island.t, E = Island.esc;
  var late = '-webkit-transition-delay:1s;transition-delay:1s;';
  var quick = '-webkit-transition-duration:.7s;transition-duration:.7s;';
  var SEA = 'linear-gradient(#cfe9f5 0,#cfe9f5 66%,#3d8fe0 66%)';
  var RAINY = 'linear-gradient(#aeb9c2 0,#aeb9c2 62%,#7fae78 62%)';
  var kite = S.svg('30 40', 0.75, 1, '<path d="M15 2 L27 15 L15 30 L3 15 Z" fill="#e05a7a" stroke="#fff" stroke-width="1.5"/><path d="M15 30 Q20 34 14 39" stroke="#7d8a94" stroke-width="1.5" fill="none"/>');
  function ulap(shade, size) { return A.ulap(shade, true, size); }
  function drops(x0, n, y) {
    var h = '', i;
    for (i = 0; i < n; i++) { h += sp('&#128167;', x0 + i * 7, y + (i % 2) * 8, { s: 22, cls: 'sci-rain', ist: '-webkit-animation-delay:' + (i * 0.23) + 's;animation-delay:' + (i * 0.23) + 's' }); }
    return h;
  }

  /* Get ready for the weather: tap what fits today. */
  var gear = [
    { ch: '&#128082;', name: B('sun hat', 'sombrero') }, { ch: '&#128167;', name: B('water to drink', 'inuming tubig') },
    { ch: '&#9748;', name: B('umbrella', 'payong') }, { ch: '&#128098;', name: B('boots', 'bota') }, { ch: kite, name: B('kite', 'saranggola') }
  ];
  var days = [
    { ask: B('Today is SUNNY and hot. Tap two things {name} needs.', 'MAARAW at mainit ngayon. Pindutin ang dalawang kailangan ni {name}.'), bg: null,
      sky: function () { return sp('&#9728;&#65039;', 82, 22, { s: 90 }); },
      r: [[2, B('A hat shades your face.', 'Nililiman ng sombrero ang mukha mo.')], [2, B('Drink water to keep your body cool.', 'Uminom ng tubig para lumamig ang katawan.')], [1, B('Yes, an umbrella gives shade too!', 'Oo, nagbibigay din ng lilim ang payong!')], [0, B('Boots are too hot for a sunny day.', 'Masyadong mainit ang bota kapag maaraw.')], [0, B('There is no wind to lift a kite.', 'Walang hanging mag-aangat sa saranggola.')]] },
    { ask: B('Today is RAINY. Tap two things {name} needs.', 'MAULAN ngayon. Pindutin ang dalawang kailangan ni {name}.'), bg: RAINY,
      sky: function () { return sp(ulap(0, 150), 24, 18, { s: 20 }) + sp(ulap(0, 150), 76, 18, { s: 20 }) + drops(12, 4, 40) + drops(64, 4, 40); },
      r: [[0, B('A sun hat gets soggy in the rain.', 'Mababasa lang ang sombrero sa ulan.')], [1, B('Drinking water is always good.', 'Laging mabuti ang uminom ng tubig.')], [2, B('The umbrella keeps you dry.', 'Hindi ka mababasa dahil sa payong.')], [2, B('Boots keep your feet dry in puddles.', 'Hindi mababasa ang paa mo sa bota.')], [0, B('A wet kite cannot fly.', 'Hindi lilipad ang basang saranggola.')]] },
    { ask: B('Today is WINDY. Tap one thing that is fun in the wind.', 'MAHANGIN ngayon. Pindutin ang isang bagay na masaya kapag mahangin.'), bg: null,
      sky: function () { return sp('&#127811;', 14, 24, { s: 36, cls: 'sci-wind' }) + sp('&#127811;', 50, 14, { s: 30, cls: 'sci-wind', ist: '-webkit-animation-delay:.6s;animation-delay:.6s' }) + sp('&#127796;', 86, 50, { s: 120, ist: tf('rotate(14deg)') }); },
      r: [[0, B('Whoosh! The wind blows the hat away.', 'Naku! Tinangay ng hangin ang sombrero.')], [1, B('Drinking water is always good.', 'Laging mabuti ang uminom ng tubig.')], [0, B('The wind flips the umbrella inside out!', 'Binaligtad ng hangin ang payong!')], [0, B('There are no puddles today.', 'Walang tubig-baha ngayon.')], [2, B('The wind lifts the kite high!', 'Inaangat ng hangin ang saranggola!')]] }
  ];
  var dress = S.scene(function (el, api) {
    var r = 0, got, need, busy = false, missed;
    function draw() {
      var c = '', i, d = days[r];
      got = [0, 0, 0, 0, 0]; need = 0; missed = false;
      for (i = 0; i < 5; i++) {
        if (d.r[i][0] === 2) { need++; }
        c += '<button class="btn sci-card" data-act="gear" data-i="' + i + '"><span class="sci-cardic">' + gear[i].ch + '</span>' + E(T(gear[i].name)) + '</button>';
      }
      S.shell(el, d.ask, d.sky() + sp(Island.heroSvg(Island.state.hero, 120), 50, 70, { s: 20 }) + '<div id="sciGear"></div>', d.bg, c);
    }
    api.on('gear', function (b) {
      var i = +b.getAttribute('data-i'), rule = days[r].r[i], n = 0, k;
      if (busy) { return; }
      if (rule[0] === 0) {
        if (!missed) { missed = true; api.mistake(); }
        S.wiggle(b, 'sci-no'); S.fb(rule[1], false); return;
      }
      if (!got[i]) {
        got[i] = 1; b.className += ' sci-seen';
        for (k = 0; k < 5; k++) { n += got[k]; }
        S.$('sciGear').innerHTML += sp(gear[i].ch, n % 2 ? 34 : 66, 44 + n * 8, { s: 54, cls: 'sci-pop' });
        if (rule[0] === 2) { need--; }
      }
      S.fb(rule[1], true);
      if (need === 0) {
        busy = true;
        S.later(el, 2400, function () {
          busy = false; r++;
          if (r < days.length) { draw(); }
          else { r = days.length - 1; busy = true; S.ctl(''); S.ask(B('You are ready for any weather!', 'Handa ka sa anumang panahon!')); S.fin(dress.note, true); }
        });
      }
    });
    draw();
  }, ['weather', B('Weather changes: sunny, cloudy, rainy, windy, stormy. We get ready for it.', 'Nagbabago ang panahon: maaraw, maulap, maulan, mahangin, bumabagyo. Naghahanda tayo.')]);

  /* A weather chart: stack the days, then read which weather came most. */
  var KIND = [{ ch: '&#9728;&#65039;', name: B('Sunny', 'Maaraw') }, { ch: '&#9729;&#65039;', name: B('Cloudy', 'Maulap') }, { ch: '&#9748;', name: B('Rainy', 'Maulan') }];
  var week = [0, 1, 2, 2, 0, 2, 2];
  var DAY = [B('Mon', 'Lun'), B('Tue', 'Mar'), B('Wed', 'Miy'), B('Thu', 'Huw'), B('Fri', 'Biy'), B('Sat', 'Sab'), B('Sun', 'Lin')];
  var chart = S.scene(function (el, api) {
    var i, h = '', n = [0, 0, 0], left = 7, missed = false, CX = [24, 50, 76];
    for (i = 0; i < 3; i++) { h += sp('<i style="display:block;width:150px;height:6px;background:#a9713d;border-radius:3px"></i>', CX[i], 96, { s: 10 }); }
    for (i = 0; i < 7; i++) { h += sp(KIND[week[i]].ch, 8 + i * 14, 15, { s: 40, act: 'day', i: i, cls: 'sci-mov sci-tap', tag: DAY[i] }); }
    S.shell(el, B('Tala drew the weather for one week. Tap each day to put it on the chart.', 'Iginuhit ni Tala ang panahon sa isang linggo. Pindutin ang bawat araw para ilagay sa tsart.'), h, S.BG.table, '', 300);
    api.on('day', function (b) {
      var k = week[+b.getAttribute('data-i')], c = '', j;
      b.style.left = CX[k] + '%'; b.style.top = (86 - n[k] * 15) + '%';
      b.disabled = true; n[k]++; left--;
      S.fb(B(KIND[k].name.en + ': ' + n[k], KIND[k].name.fil + ': ' + n[k]), true);
      if (left === 0) {
        for (j = 0; j < 3; j++) { c += '<button class="btn sci-card" data-act="most" data-i="' + j + '"><span class="sci-cardic">' + KIND[j].ch + '</span>' + E(T(KIND[j].name)) + '</button>'; }
        S.ctl(c);
        S.ask(B('Look at the chart. Which weather came on the MOST days?', 'Tingnan ang tsart. Aling panahon ang PINAKAMARAMING araw?'));
      }
    });
    api.on('most', function (b) {
      if (+b.getAttribute('data-i') === 2) {
        S.ctl('');
        S.ask(B('Rainy: 4 days. Sunny: 2. Cloudy: 1. It is the rainy season!', 'Maulan: 4 na araw. Maaraw: 2. Maulap: 1. Tag-ulan na!'));
        S.fb('', true); S.fin(chart.note, true);
      } else {
        if (!missed) { missed = true; api.mistake(); }
        S.wiggle(b, 'sci-no'); S.fb(B('Count the pictures in each stack. Which stack is tallest?', 'Bilangin ang mga larawan sa bawat hanay. Alin ang pinakamataas?'), false);
      }
    });
  }, ['chart', B('Scientists count and record. A chart shows the weather pattern.', 'Nagbibilang at nagtatala ang mga siyentipiko. Ipinapakita ng tsart ang takbo ng panahon.')]);

  /* Make it rain: warm the sea, lift the drops, let the rain fall. */
  var rain = S.scene(function (el, api) {
    var step = 0, up = 0, i, h = sp('&#9728;&#65039;', 12, 20, { s: 84, act: 'sun', cls: 'sci-tap' }) +
      sp('<i style="display:block;width:230px;height:110px;border-radius:120px 120px 0 0;background:#7fae78"></i>', 84, 80, { s: 20 }) +
      sp('&#127793;', 78, 52, { s: 40, id: 'sciG1', cls: 'sci-gray', ist: tf('rotate(50deg)') }) + sp('&#127793;', 90, 54, { s: 40, id: 'sciG2', cls: 'sci-gray', ist: tf('rotate(-50deg)') }) +
      sp(ulap(3, 120), 50, 20, { s: 20, act: 'cloud', id: 'sciU', st: quick, ist: quick }) + '<div id="sciDrops"></div>';
    S.shell(el, B('Help Ulap make rain. First, tap the sun to warm the sea.', 'Tulungan si Ulap na magpaulan. Una, pindutin ang araw para painitin ang dagat.'), h, SEA, '', 290);
    api.on('sun', function (b) {
      var d = '';
      if (step !== 0) { return; }
      step = 1; S.wiggle(b, 'sci-yay');
      for (i = 0; i < 5; i++) { d += sp('&#128167;', 22 + i * 9, 78 + (i % 2) * 8, { s: 34, act: 'drop', i: i, cls: 'sci-tap sci-pop', st: quick }); }
      S.$('sciDrops').innerHTML = d;
      S.ask(B('The warm water turns to vapor. Tap each drop to send it up to Ulap.', 'Nagiging singaw ang mainit na tubig. Pindutin ang bawat patak para umakyat kay Ulap.'));
      S.speak(T(B('The warm water turns to vapor. Tap each drop to send it up to Ulap.', 'Nagiging singaw ang mainit na tubig. Pindutin ang bawat patak para umakyat kay Ulap.')));
    });
    api.on('drop', function (b) {
      if (step !== 1) { return; }
      b.disabled = true; b.style.top = '22%'; b.style.left = '50%'; b.style.opacity = '0'; b.style.pointerEvents = 'none';
      up++;
      S.$('sciU').firstChild.style.cssText += ';' + tf('scale(' + (1 + up * 0.13) + ')');
      if (up === 5) {
        step = 2;
        S.$('sciU').firstChild.innerHTML = ulap(1, 120);
        S.ask(B('Ulap is big, cool and heavy with water. Tap Ulap to let the rain fall!', 'Malaki, malamig at mabigat na sa tubig si Ulap. Pindutin si Ulap para bumuhos ang ulan!'));
        S.speak(T(B('Tap Ulap to let the rain fall!', 'Pindutin si Ulap para bumuhos ang ulan!')));
      }
    });
    api.on('cloud', function (b) {
      if (step < 2) { S.fb(B('Ulap is still too light to rain.', 'Masyado pang magaan si Ulap para umulan.'), false); return; }
      if (step > 2) { return; }
      step = 3;
      b.style.left = '80%';
      S.later(el, 900, function () {
        S.$('sciDrops').innerHTML = drops(70, 4, 40);
        S.$('sciG1').className = 'sci-sp'; S.$('sciG1').firstChild.style.cssText += ';' + tf('rotate(0deg) scale(1.3)');
        S.$('sciG2').className = 'sci-sp'; S.$('sciG2').firstChild.style.cssText += ';' + tf('rotate(0deg) scale(1.3)');
        S.ask(B('Rain! It waters the garden and runs back to the sea. Then it all starts again.', 'Ulan! Dinidiligan nito ang hardin at bumabalik sa dagat. Tapos magsisimula ulit.'));
        S.fin(rain.note);
      });
    });
  }, ['cycle2', B('Water rises as vapor, forms clouds, and falls as rain. Round and round!', 'Umaakyat ang tubig bilang singaw, nagiging ulap, at bumabagsak bilang ulan. Paulit-ulit!')]);

  S.chapter({
    id: 'weather',
    title: B('Ulap Learns to Rain', 'Natutong Umulan si Ulap'),
    scenes: [
      S.story('Ulap', A.ulap(3, true), 'I am full of water! But I forgot how rain works. And what is the weather today?', 'Punong-puno ako ng tubig! Pero nakalimutan ko kung paano umulan. At ano ba ang panahon ngayon?'),
      dress,
      chart,

      S.lab({
        ask: B('A wet shirt hangs in the sun. Two hours later it is dry. Where did the water go?', 'Nakasampay sa araw ang basang kamiseta. Tuyo na ito pagkaraan ng dalawang oras. Saan napunta ang tubig?'),
        opts: [B('Into the air', 'Sa hangin'), B('Into the shirt', 'Sa loob ng damit'), B('Into the ground', 'Sa lupa')], right: 0,
        tryLabel: B('Wait two hours', 'Maghintay ng dalawang oras'),
        view: function () {
          var h = sp('&#9728;&#65039;', 14, 20, { s: 76 }) + sp('&#128085;', 55, 58, { s: 130 }), i;
          for (i = 0; i < 5; i++) { h += sp('&#128167;', 40 + i * 8, 60 + (i % 2) * 14, { s: 30, to: 'top:6%;opacity:0;font-size:12px', st: '-webkit-transition-duration:2.4s;transition-duration:2.4s;' }); }
          return h;
        },
        wait: 3000,
        see: B('The sun warmed the water. It rose into the air as vapor, too tiny to see.', 'Pinainit ng araw ang tubig. Umakyat ito sa hangin bilang singaw na hindi nakikita.'),
        note: ['evap', B('Heat turns water into vapor. The vapor rises into the air.', 'Ginagawang singaw ng init ang tubig. Umaakyat ang singaw sa hangin.')]
      }),

      S.lab({
        ask: B('Buboy pours ice water into a dry glass. Soon the OUTSIDE of the glass is wet. Where did the drops come from?', 'Nagsalin si Buboy ng tubig na may yelo sa tuyong baso. Maya-maya, basa na ang LABAS ng baso. Saan galing ang mga patak?'),
        opts: [B('From the air', 'Mula sa hangin'), B('Through the glass', 'Tumagos sa baso'), B('From the ice', 'Mula sa yelo')], right: 0, bg: S.BG.table,
        tryLabel: B('Wait ten minutes', 'Maghintay ng sampung minuto'),
        view: function () {
          var h = sp('<i style="display:block;width:120px;height:170px;border:5px solid #9cc7df;border-top:0;border-radius:0 0 16px 16px;background:linear-gradient(rgba(255,255,255,.4) 0,rgba(255,255,255,.4) 18%,#bfe6f5 18%)"></i>', 50, 50, { s: 20 }) +
            sp('<i style="display:block;width:34px;height:34px;background:#fff;border:2px solid #cfe9f5;border-radius:6px"></i>', 46, 36, { s: 20 }) +
            sp('<i style="display:block;width:34px;height:34px;background:#fff;border:2px solid #cfe9f5;border-radius:6px"></i>', 54, 46, { s: 20 }), i;
          for (i = 0; i < 6; i++) { h += sp('&#128167;', i % 2 ? 61 : 39, 34 + i * 9, { s: 20, st: 'opacity:0;-webkit-transition-delay:' + (i * 0.3) + 's;transition-delay:' + (i * 0.3) + 's;', to: 'opacity:1' }); }
          return h;
        },
        wait: 3400,
        see: B('Vapor in the air touched the cold glass and turned back into drops.', 'Dumikit sa malamig na baso ang singaw sa hangin at naging patak ulit.'),
        note: ['cond', B('When vapor cools, it turns back into water drops. That is how clouds form.', 'Kapag lumamig ang singaw, nagiging patak ulit ito. Ganiyan nabubuo ang ulap.')]
      }),

      rain,

      S.find({
        ask: B('Oh no, the rain became a TYPHOON! Tap the things that keep us SAFE.', 'Naku, naging BAGYO ang ulan! Pindutin ang mga bagay na nagpapaligtas sa atin.'),
        end: B('We are ready and safe. The typhoon will pass.', 'Handa at ligtas na tayo. Lilipas din ang bagyo.'),
        bg: RAINY, strict: true, h: 250,
        items: [
          { ch: '&#127968;', x: 12, y: 34, s: 60, ok: true, tag: B('stay inside', 'manatili sa loob'), say: B('Yes! Stay inside, away from the windows.', 'Tama! Manatili sa loob, malayo sa bintana.') },
          { ch: kite, x: 32, y: 74, s: 60, tag: B('fly a kite', 'magpalipad ng saranggola'), say: B('No! The strong wind is dangerous.', 'Huwag! Mapanganib ang malakas na hangin.') },
          { ch: '&#128294;', x: 44, y: 32, s: 54, ok: true, tag: B('flashlight', 'flashlight'), say: B('Yes! A flashlight helps when the power goes out.', 'Tama! Kailangan ang flashlight kapag nawalan ng kuryente.') },
          { ch: '&#128167;', x: 62, y: 74, s: 54, ok: true, tag: B('clean water', 'malinis na tubig'), say: B('Yes! Store clean water to drink.', 'Tama! Mag-imbak ng malinis na inuming tubig.') },
          { ch: '&#127946;', x: 78, y: 32, s: 54, tag: B('swim in the sea', 'lumangoy sa dagat'), say: B('No! The waves are far too strong.', 'Huwag! Napakalakas ng mga alon.') },
          { ch: '&#128251;', x: 90, y: 74, s: 54, ok: true, tag: B('radio', 'radyo'), say: B('Yes! The radio tells us the news.', 'Tama! Balita ang hatid ng radyo.') }
        ],
        note: ['storm', B('In a typhoon: stay inside. Keep water, a flashlight and a radio ready.', 'Kapag may bagyo: manatili sa loob. Ihanda ang tubig, flashlight at radyo.')]
      }),

      S.imagine(A.e('&#127744;'), 'Imagine a typhoon is howling outside. What would help you feel safe?', 'Isipin mong umuugong ang bagyo sa labas. Ano ang makatutulong para maramdaman mong ligtas ka?', [
        ['Staying close to family', 'Katabi ang pamilya', 'Yes. Being together helps everyone feel brave.', 'Oo. Mas matapang ang lahat kapag magkakasama.'],
        ['Knowing we are ready', 'Alam kong handa kami', 'Yes! Getting ready makes a storm less scary.', 'Oo! Hindi gaanong nakakatakot ang bagyo kapag handa.'],
        ['Singing a song', 'Pagkanta ng awit', 'Yes! A song can calm a worried heart.', 'Oo! Napapakalma ng awit ang kinakabahang puso.']
      ]),

      S.story('Ulap', A.ulap(2, true), 'Sorry, everyone! I rained too hard. Now I know how rain works. But oh, look at the mess below...', 'Paumanhin sa lahat! Napalakas ang ulan ko. Alam ko na kung paano umulan. Pero naku, tingnan ang kalat sa ibaba...')
    ]
  });
}());
