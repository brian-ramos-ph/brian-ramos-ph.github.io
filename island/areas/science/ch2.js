/* Garden and Sky, chapter 2: What a Plant Needs. Plant needs and plant parts. */
(function () {
  var S = Island.sci, B = S.B, A = S.art, sp = S.sp, tf = S.tf, T = Island.t, E = Island.esc;
  var late = '-webkit-transition-delay:.9s;transition-delay:.9s;';
  var grow = '-webkit-transform-origin:50% 100%;transform-origin:50% 100%;';
  function box(w, h, css) { return '<i style="display:block;width:' + w + 'px;height:' + h + 'px;' + css + '"></i>'; }
  function flower(col) {
    var h = '', i;
    for (i = 0; i < 6; i++) { h += '<ellipse cx="20" cy="8" rx="6" ry="9" fill="' + col + '" stroke="#b9c1c7" stroke-width="0.6" transform="rotate(' + (i * 60) + ' 20 20)"/>'; }
    return S.svg('40 40', 1, 1, h + '<circle cx="20" cy="20" r="5" fill="#f2c81d"/>');
  }
  var radish = S.svg('30 40', 0.75, 1, '<path d="M15 14 Q5 2 9 0 M15 14 Q15 0 17 0 M15 14 Q25 3 22 0" stroke="#3fa66b" stroke-width="3" fill="none"/><path d="M7 16 Q15 8 23 16 Q22 32 15 40 Q8 32 7 16 Z" fill="#fff" stroke="#c9ced2" stroke-width="1.5"/>');
  var soil = S.svg('40 24', 1, 0.6, '<path d="M2 22 Q6 4 20 3 Q34 4 38 22 Z" fill="#7a5230"/>');

  /* Garden rescue: each plant says what is wrong. Tap what it needs. */
  var sick = [
    { say: B('My soil is dry and cracked. I am so thirsty!', 'Tuyo at bitak-bitak ang lupa ko. Uhaw na uhaw ako!'), need: 0,
      yes: B('Water! The roots drink it up.', 'Tubig! Sinisipsip ito ng mga ugat.'), prop: box(86, 22, 'background:#d9b98a;border-radius:50%;border:2px dashed #a37b45') },
    { say: B('I am in a dark corner. My leaves are pale.', 'Nasa madilim na sulok ako. Maputla ang mga dahon ko.'), need: 1,
      yes: B('Sunlight! Now the leaves can make food.', 'Sikat ng araw! Makagagawa na ng pagkain ang mga dahon.'), prop: box(104, 150, 'background:#39424a;border-radius:12px;opacity:.8') },
    { say: B('I am stuck under a jar. I cannot breathe!', 'Nakakulong ako sa garapon. Hindi ako makahinga!'), need: 2,
      yes: B('Fresh air! Plants need air too.', 'Sariwang hangin! Kailangan din ng halaman ang hangin.'), prop: box(96, 140, 'border:4px solid #7fb7d1;border-radius:30px 30px 8px 8px;background:rgba(255,255,255,.45)') },
    { say: B('My roots are on a hard stone. They cannot hold on.', 'Nasa matigas na bato ang mga ugat ko. Wala silang makapitan.'), need: 3,
      yes: B('Soil! Roots hold on to it and find food there.', 'Lupa! Dito kumakapit at kumukuha ng pagkain ang mga ugat.'), prop: S.svg('40 30', 2.2, 0.9, '<path d="M3 27 Q0 14 10 8 Q21 0 31 8 Q41 15 37 27 Z" fill="#8d9499"/>') }
  ];
  var tools = [
    { ch: '&#128167;', name: B('Water', 'Tubig') }, { ch: '&#9728;&#65039;', name: B('Sunlight', 'Sikat ng araw') },
    { ch: '&#127811;', name: B('Air', 'Hangin') }, { ch: soil, name: B('Soil', 'Lupa') }
  ];
  var rescue = S.scene(function (el, api) {
    var k = 0, i, h = '', c = '', missed = false, X = [14, 38, 62, 86], PY = [88, 56, 58, 86];
    for (i = 0; i < 4; i++) {
      h += sp(sick[i].prop, X[i], PY[i], { s: 40, id: 'sciP' + i }) +
        sp('&#127793;', X[i], 62, { s: 62, id: 'sciS' + i, cls: 'sci-gray', ist: tf('rotate(55deg)') + grow });
    }
    for (i = 0; i < 4; i++) { c += '<button class="btn sci-card" data-act="tool" data-i="' + i + '"><span class="sci-cardic">' + tools[i].ch + '</span>' + E(T(tools[i].name)) + '</button>'; }
    S.shell(el, sick[0].say, h + sp('&#128073;', X[0] - 9, 40, { s: 34, id: 'sciPtr', st: '-webkit-transition-duration:.5s;transition-duration:.5s;' }), null, c);
    api.on('tool', function (b) {
      var n = +b.getAttribute('data-i'), plant;
      if (k > 3) { return; }
      if (n === sick[k].need) {
        plant = S.$('sciS' + k);
        plant.className = plant.className.replace(' sci-gray', '');
        plant.firstChild.style.cssText += ';' + tf('rotate(0deg) scale(1.25)');
        S.$('sciP' + k).style.opacity = k === 3 ? '1' : '0';
        if (k === 3) { S.$('sciP3').firstChild.innerHTML = soil; S.$('sciP3').style.fontSize = '90px'; }
        S.fb(sick[k].yes, true);
        k++; missed = false;
        if (k > 3) {
          S.$('sciPtr').style.opacity = '0';
          S.ctl('');
          S.ask(B('All four plants are standing tall!', 'Nakatayo na nang tuwid ang apat na halaman!'));
          S.fin(rescue.note, true);
        } else {
          S.$('sciPtr').style.left = (X[k] - 9) + '%';
          S.ask(sick[k].say);
        }
      } else {
        if (!missed) { missed = true; api.mistake(); }
        S.wiggle(b, 'sci-no');
        S.fb(B('That is not what this plant needs. Listen again.', 'Hindi iyan ang kailangan ng halamang ito. Pakinggan ulit.'), false);
      }
    });
  }, ['needs', B('Plants need water, sunlight, air and soil.', 'Kailangan ng halaman ang tubig, sikat ng araw, hangin at lupa.')]);

  /* Plant parts: tap the part that does each job. */
  var parts = [
    { name: B('roots', 'ugat'), x: 50, y: 86, ask: B('Which part drinks water from the soil?', 'Aling bahagi ang sumisipsip ng tubig mula sa lupa?'), yes: B('The roots! They also hold the plant in the soil.', 'Ang mga ugat! Sila rin ang kumakapit sa lupa.') },
    { name: B('stem', 'tangkay'), x: 50, y: 50, ask: B('Which part carries water up to the leaves?', 'Aling bahagi ang nagdadala ng tubig paakyat sa mga dahon?'), yes: B('The stem! It also holds the plant up.', 'Ang tangkay! Ito rin ang nagpapatayo sa halaman.') },
    { name: B('leaf', 'dahon'), x: 20, y: 42, ask: B('Which part makes food from sunlight?', 'Aling bahagi ang gumagawa ng pagkain mula sa sikat ng araw?'), yes: B('The leaves! They are the plant\'s kitchen.', 'Ang mga dahon! Sila ang kusina ng halaman.') },
    { name: B('flower', 'bulaklak'), x: 50, y: 14, ask: B('Which part do bees visit? Later it becomes a fruit.', 'Aling bahagi ang dinadalaw ng bubuyog? Nagiging bunga ito.'), yes: B('The flower!', 'Ang bulaklak!') },
    { name: B('fruit', 'bunga'), x: 80, y: 52, ask: B('Which part keeps the seeds inside?', 'Aling bahagi ang may mga buto sa loob?'), yes: B('The fruit! New plants grow from its seeds.', 'Ang bunga! Tumutubo ang bagong halaman mula sa mga buto nito.') }
  ];
  var plantArt = '<svg viewBox="0 0 300 260" style="position:absolute;left:0;top:0;width:100%;height:100%">' +
    '<path d="M150 185 V50" stroke="#3f9a52" stroke-width="9" fill="none"/>' +
    '<path d="M150 130 Q100 140 60 108 Q105 80 150 130 Z" fill="#4fb85f"/>' +
    '<path d="M150 150 Q200 150 232 120" stroke="#3f9a52" stroke-width="5" fill="none"/>' +
    '<circle cx="240" cy="138" r="21" fill="#e5484d"/><path d="M232 119 l8 6 l8 -6" stroke="#3f9a52" stroke-width="4" fill="none"/>' +
    '<g fill="#f6d743"><circle cx="150" cy="16" r="13"/><circle cx="127" cy="33" r="13"/><circle cx="173" cy="33" r="13"/><circle cx="136" cy="58" r="13"/><circle cx="164" cy="58" r="13"/></g><circle cx="150" cy="38" r="12" fill="#a8703f"/>' +
    '<path d="M150 185 V250 M150 195 Q130 215 112 240 M150 195 Q170 215 190 240 M150 210 Q138 228 134 252 M150 210 Q162 228 168 252" stroke="#e8d3ad" stroke-width="4" fill="none" stroke-linecap="round"/></svg>';
  var partsGame = S.scene(function (el, api) {
    var k = 0, i, h = plantArt, missed = false;
    for (i = 0; i < parts.length; i++) { h += sp('<b class="sci-hot">?</b>', parts[i].x, parts[i].y, { s: 30, act: 'part', i: i, id: 'sciH' + i }); }
    S.shell(el, parts[0].ask, '<div class="sci-plant">' + h + '</div>', 'linear-gradient(#cfe9f5 0,#cfe9f5 71%,#8a6238 71%)', '', 290);
    api.on('part', function (b) {
      var n = +b.getAttribute('data-i');
      if (k >= parts.length) { return; }
      if (n === k) {
        b.firstChild.innerHTML = '<b class="sci-hot sci-hotok">' + E(T(parts[k].name)) + '</b>';
        b.disabled = true;
        S.fb(parts[k].yes, true);
        k++; missed = false;
        if (k < parts.length) { S.ask(parts[k].ask); }
        else { S.ask(B('You know every part of the plant!', 'Kilala mo na ang bawat bahagi ng halaman!')); S.fin(partsGame.note, true); }
      } else {
        if (!missed) { missed = true; api.mistake(); }
        S.wiggle(b, 'sci-no');
        S.fb(B('That part is the ' + parts[n].name.en + '. Try another part.', 'Iyan ang ' + parts[n].name.fil + '. Subukan ang ibang bahagi.'), false);
      }
    });
  }, ['parts', B('Roots, stem, leaves, flower, fruit: each part has a job.', 'Ugat, tangkay, dahon, bulaklak, bunga: may trabaho ang bawat isa.')]);

  S.chapter({
    id: 'plants',
    title: B('What a Plant Needs', 'Ang Kailangan ng Halaman'),
    scenes: [
      S.story('Lola Ising', A.lola, 'The garden is awake, but my plants are thin and droopy. What do plants need?', 'Gising na ang hardin, pero payat at lanta ang mga halaman ko. Ano kaya ang kailangan nila?'),

      S.lab({
        ask: B('Two munggo seeds. Only one pot gets water. Which seed will grow?', 'Dalawang buto ng munggo. Isang paso lang ang didiligan. Aling buto ang tutubo?'),
        opts: [B('With water', 'May tubig'), B('No water', 'Walang tubig'), B('Both', 'Pareho')], right: 0,
        tryLabel: B('Wait three days', 'Maghintay ng tatlong araw'),
        view: function () {
          return sp(A.pot, 30, 80, { s: 90 }) + sp(A.pot, 70, 80, { s: 90 }) +
            sp(A.seed, 30, 60, { s: 26, to: 'opacity:0', st: late }) + sp(A.seed, 70, 60, { s: 26 }) +
            sp('&#127793;', 30, 50, { s: 70, ist: tf('scale(0)') + grow + late, into: tf('scale(1)') }) +
            sp('&#128167;', 26, 8, { s: 34, to: 'top:58%;opacity:0' }) + sp('&#128167;', 34, 16, { s: 34, to: 'top:58%;opacity:0' });
        },
        wait: 2800,
        see: B('The seed with water grew. The dry seed is still asleep.', 'Tumubo ang butong may tubig. Tulog pa rin ang tuyong buto.'),
        note: ['water', B('Seeds need water to start growing.', 'Kailangan ng buto ang tubig para tumubo.')]
      }),

      S.lab({
        ask: B('Both plants get water. One stays in a dark box for a week. How will it look?', 'Parehong may tubig. Isang linggo sa madilim na kahon ang isa. Ano ang magiging itsura nito?'),
        opts: [B('Green and strong', 'Berde at malakas'), B('Pale and thin', 'Maputla at payat'), B('Just the same', 'Ganoon pa rin')], right: 1,
        tryLabel: B('Wait one week', 'Maghintay ng isang linggo'),
        view: function () {
          return sp('&#9728;&#65039;', 12, 20, { s: 64 }) + sp(A.pot, 30, 80, { s: 90 }) + sp(A.pot, 70, 80, { s: 90 }) +
            sp('&#127793;', 30, 50, { s: 60, ist: grow, into: tf('scale(1.4)') }) +
            sp('&#127793;', 70, 50, { s: 60, ist: grow, into: tf('scaleY(1.7) scaleX(0.6) rotate(-14deg)') + '-webkit-filter:sepia(1) saturate(2.5) brightness(1.25);filter:sepia(1) saturate(2.5) brightness(1.25);' }) +
            sp(box(120, 190, 'background:#39424a;border-radius:12px'), 70, 52, { s: 20, to: 'opacity:0', st: late });
        },
        wait: 3000,
        see: B('The plant from the dark box is pale, thin and bending.', 'Maputla, payat at nakayuko ang halamang galing sa madilim na kahon.'),
        note: ['sun', B('Leaves need sunlight to make food for the plant.', 'Kailangan ng dahon ang sikat ng araw para gumawa ng pagkain ng halaman.')]
      }),

      S.story('Tala', null, 'Listen! Four plants are calling for help. Give each one what it needs.', 'Makinig ka! Apat na halaman ang humihingi ng tulong. Ibigay ang kailangan ng bawat isa.'),
      rescue,

      S.lab({
        ask: B('Lola puts a white flower in blue water. What will the petals do?', 'Inilagay ni Lola ang puting bulaklak sa asul na tubig. Ano ang mangyayari sa mga talulot?'),
        opts: [B('Stay white', 'Puti pa rin'), B('Turn blue', 'Magiging asul'), B('Fall off', 'Malalaglag')], right: 1,
        tryLabel: B('Wait until tomorrow', 'Maghintay hanggang bukas'), bg: S.BG.table,
        view: function () {
          return sp(box(8, 120, 'background:#3f9a52;border-radius:4px'), 50, 48, { s: 20 }) +
            sp(box(90, 100, 'border:4px solid #9cc7df;border-top:0;border-radius:0 0 14px 14px;background:linear-gradient(rgba(255,255,255,.5) 0,rgba(255,255,255,.5) 25%,#3d8fe0 25%)'), 50, 62, { s: 20 }) +
            sp(flower('#ffffff'), 50, 20, { s: 96 }) +
            sp(flower('#5aa7ee'), 50, 20, { s: 96, st: 'opacity:0;-webkit-transition-duration:2.4s;transition-duration:2.4s;', to: 'opacity:1' });
        },
        wait: 2900,
        see: B('The petals turned blue! The water climbed up the stem.', 'Naging asul ang mga talulot! Umakyat ang tubig sa tangkay.'),
        note: ['stem', B('The stem carries water up to the leaves and flowers.', 'Dinadala ng tangkay ang tubig paakyat sa mga dahon at bulaklak.')]
      }),

      partsGame,

      S.sort({
        ask: B('Lola picked food from the garden. Which part of the plant do we eat?', 'Namitas si Lola sa hardin. Aling bahagi ng halaman ang kinakain natin?'),
        end: B('The basket is ready for cooking!', 'Handa na ang basket para sa pagluluto!'),
        bins: [{ ch: '<b style="color:#8a6238">&#9679;</b>', name: B('Root', 'Ugat') }, { ch: '<b style="color:#3fa66b">&#9679;</b>', name: B('Leaves', 'Dahon') }, { ch: '<b style="color:#e5484d">&#9679;</b>', name: B('Fruit', 'Bunga') }],
        items: [
          { ch: '&#127840;', name: B('sweet potato (kamote)', 'kamote'), bin: 0, hint: B('Kamote grows under the soil.', 'Tumutubo ang kamote sa ilalim ng lupa.') },
          { ch: radish, name: B('radish (labanos)', 'labanos'), bin: 0, hint: B('Labanos grows under the soil.', 'Tumutubo ang labanos sa ilalim ng lupa.') },
          { ch: '&#127807;', name: B('kangkong', 'kangkong'), bin: 1, hint: B('Look: kangkong is flat and green.', 'Tingnan: lapad at berde ang kangkong.') },
          { ch: '&#127811;', name: B('malunggay', 'malunggay'), bin: 1, hint: B('Malunggay is small and green, picked from a branch.', 'Maliit at berde ang malunggay, pinipitas sa sanga.') },
          { ch: '&#127813;', name: B('tomato', 'kamatis'), bin: 2, hint: B('A tomato has seeds inside.', 'May mga buto sa loob ang kamatis.') },
          { ch: '&#127814;', name: B('eggplant', 'talong'), bin: 2, hint: B('An eggplant has seeds inside.', 'May mga buto sa loob ang talong.') },
          { ch: '&#127820;', name: B('banana', 'saging'), bin: 2, hint: B('A banana grows from the flower of the plant.', 'Nagmumula ang saging sa bulaklak ng halaman.') }
        ],
        note: ['eat', B('We eat the roots, leaves and fruits of plants.', 'Kumakain tayo ng ugat, dahon at bunga ng mga halaman.')]
      }),

      S.order({
        ask: B('Help the tomato plant grow. Tap what comes first, then what comes next.', 'Tulungang lumaki ang kamatis. Pindutin ang nauuna, tapos ang kasunod.'),
        end: B('From seed to fruit! And the fruit has new seeds inside.', 'Mula buto hanggang bunga! At may bagong buto sa loob ng bunga.'),
        items: [
          { ch: A.seed, name: B('seed', 'buto') }, { ch: '&#127793;', name: B('sprout', 'usbong') }, { ch: '&#127807;', name: B('plant', 'halaman') },
          { ch: '&#127804;', name: B('flower', 'bulaklak') }, { ch: '&#127813;', name: B('fruit', 'bunga') }
        ],
        note: ['cycle', B('A seed grows into a plant. The plant makes new seeds.', 'Ang buto ay nagiging halaman. Gumagawa ang halaman ng bagong buto.')]
      }),

      S.imagine(A.e('&#127793;'), 'Imagine you are a little plant inside a dark cabinet. What would you do?', 'Isipin mong isa kang munting halaman sa loob ng madilim na aparador. Ano ang gagawin mo?', [
        ['Reach for the light', 'Aabutin ang liwanag', 'Yes! Real plants bend toward the light.', 'Oo! Talagang yumuyuko ang halaman papunta sa liwanag.'],
        ['Feel weak and hungry', 'Manghihina at magugutom', 'Yes. Without light, leaves cannot make food.', 'Oo. Kung walang liwanag, hindi makagagawa ng pagkain ang dahon.'],
        ['Call for help', 'Hihingi ng tulong', 'A drooping plant is asking for help!', 'Humihingi ng tulong ang halamang lanta!']
      ]),

      S.story('Lola Ising', A.lola, 'My garden is green again! Thank you, {name}.', 'Berde na ulit ang hardin ko! Salamat, {name}.'),
      S.story('Ulap', A.ulap(0, false), 'Mmm, I smell flowers... But it is so quiet. Where did the animals go?', 'Mmm, amoy bulaklak... Pero ang tahimik. Nasaan na ang mga hayop?')
    ]
  });
}());
