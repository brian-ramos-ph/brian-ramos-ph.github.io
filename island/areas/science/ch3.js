/* Garden and Sky, chapter 3: Animal Neighbors. Where animals live, how they move, what they eat. */
(function () {
  var S = Island.sci, B = S.B, A = S.art, sp = S.sp, tf = S.tf, T = Island.t, E = Island.esc;
  var late = '-webkit-transition-delay:1s;transition-delay:1s;';
  function flip(ch) { return '<span style="display:inline-block;' + tf('scaleX(-1)') + '">' + ch + '</span>'; }
  function blob(w, h, css) { return '<i style="display:block;width:' + w + 'px;height:' + h + 'px;border-radius:50%;' + css + '"></i>'; }
  var hill = S.svg('40 24', 1, 0.6, '<path d="M2 22 Q6 4 20 3 Q34 4 38 22 Z" fill="#7a5230"/><ellipse cx="20" cy="8" rx="4" ry="2.5" fill="#3d2814"/>');
  var tadpole = S.svg('40 20', 1, 0.5, '<ellipse cx="28" cy="10" rx="10" ry="8" fill="#333"/><path d="M20 10 Q10 2 2 10 Q10 15 20 10 Z" fill="#333"/><circle cx="32" cy="8" r="1.6" fill="#fff"/>');
  var shell = S.svg('40 26', 1, 0.65, '<path d="M3 24 Q4 3 20 3 Q36 3 37 24 Z" fill="#4f8f3a"/><path d="M12 24 L15 6 M28 24 L25 6 M6 15 H34" stroke="#2f6a25" stroke-width="2" fill="none"/>');

  /* How does it move? Look at the body, pick the move, watch it go home. */
  var MOV = [B('Hop', 'Talon'), B('Fly', 'Lipad'), B('Swim', 'Langoy'), B('Crawl', 'Gapang'), B('Walk', 'Lakad')];
  var NOPE = [B('A hop will not get it there.', 'Hindi ito makakarating sa patalon-talon.'), B('No wings, so it cannot fly!', 'Walang pakpak, kaya hindi makalipad!'),
    B('There is no water to swim in here.', 'Walang tubig na malalanguyan dito.'), B('Crawling on its belly is not its way.', 'Hindi ito gumagapang sa tiyan.'),
    B('Walking will not work for this one.', 'Hindi puwede ang paglakad dito.')];
  var movers = [
    { ch: '&#128056;', mv: 0, y: 78, home: '&#127807;', bg: S.BG.garden, ask: B('The frog has strong back legs. How will it cross the grass?', 'May malalakas na paa sa likod ang palaka. Paano ito tatawid sa damuhan?'), yes: B('Hop, hop! Strong legs push the frog up.', 'Talon, talon! Itinutulak ng malalakas na paa ang palaka.') },
    { ch: flip('&#128038;'), mv: 1, y: 70, top: 22, home: '&#127795;', hy: 40, bg: S.BG.garden, ask: B('The maya has two wings. How will it reach the tree top?', 'May dalawang pakpak ang maya. Paano ito makakarating sa tuktok ng puno?'), yes: B('Flap, flap! Wings lift the bird into the air.', 'Pagaspas! Inaangat ng mga pakpak ang ibon sa hangin.') },
    { ch: flip('&#128031;'), mv: 2, y: 70, home: '&#127807;', bg: S.BG.pond, ask: B('The fish has fins and a tail. How will it cross the pond?', 'May mga palikpik at buntot ang isda. Paano ito tatawid sa sapa?'), yes: B('Swish! Fins and tail push the fish through water.', 'Wiswis! Itinutulak ng palikpik at buntot ang isda sa tubig.') },
    { ch: flip('&#128013;'), mv: 3, y: 80, home: A.rock, bg: S.BG.garden, ask: B('The snake has no legs at all. How will it go home?', 'Walang paa ang ahas. Paano ito uuwi?'), yes: B('It crawls on its belly, bending left and right.', 'Gumagapang ito sa tiyan, paliko-liko.') },
    { ch: flip('&#128003;'), mv: 4, y: 76, home: '&#127806;', bg: S.BG.garden, ask: B('Kiko has four strong legs. How will he go to the rice field?', 'May apat na malalakas na paa si Kiko. Paano siya pupunta sa palayan?'), yes: B('Step, step, step. Legs carry Kiko along.', 'Hakbang, hakbang. Dinadala si Kiko ng kaniyang mga paa.') }
  ];
  var moveGame = S.scene(function (el, api) {
    var k = 0, busy = false, missed = false;
    function draw() {
      var m = movers[k], i, c = '';
      for (i = 0; i < MOV.length; i++) { c += '<button class="btn sci-o" data-act="mv" data-i="' + i + '">' + E(T(MOV[i])) + '</button>'; }
      S.shell(el, m.ask, sp(m.home, 90, m.hy || m.y, { s: 70 }) + sp(m.ch, 10, m.y, { s: 64, id: 'sciA', st: '-webkit-transition-duration:2.2s;transition-duration:2.2s;' }), m.bg, c);
    }
    api.on('mv', function (b) {
      var n = +b.getAttribute('data-i'), m = movers[k], a;
      if (busy || !m) { return; }
      S.speak(T(MOV[n]));
      if (n === m.mv) {
        busy = true; missed = false;
        a = S.$('sciA');
        a.firstChild.className += ' sci-m' + n;
        a.style.left = '80%';
        if (m.top) { a.style.top = m.top + '%'; }
        S.fb(m.yes, true);
        S.later(el, 2600, function () {
          k++; busy = false;
          if (k < movers.length) { draw(); }
          else { S.ctl(''); S.ask(B('Everyone moved in their own way!', 'Gumalaw ang bawat isa sa sarili nilang paraan!')); S.fin(moveGame.note, true); }
        });
      } else {
        if (!missed) { missed = true; api.mistake(); }
        S.wiggle(b, 'sci-no');
        S.wiggle(S.$('sciA'), 'sci-no');
        S.fb(NOPE[n], false);
      }
    });
    draw();
  }, ['moves', B('Animals move with legs, wings, fins, or their whole body.', 'Gumagalaw ang mga hayop gamit ang paa, pakpak, palikpik, o buong katawan.')]);

  S.chapter({
    id: 'animals',
    title: B('Animal Neighbors', 'Mga Kapitbahay na Hayop'),
    scenes: [
      S.story('Kiko', A.kiko, 'I am Kiko the carabao. My animal friends are lost!', 'Ako si Kiko, ang kalabaw. Naligaw ang mga kaibigan kong hayop!'),

      S.match({
        ask: B('Take each animal home. Tap an animal, then tap its home.', 'Iuwi ang bawat hayop. Pindutin ang hayop, tapos ang tirahan nito.'),
        end: B('Everyone is home, safe and happy!', 'Nakauwi na ang lahat, ligtas at masaya!'),
        no: B('That is not my home. I cannot live there!', 'Hindi iyan ang tirahan ko. Hindi ako mabubuhay riyan!'),
        h: 290, drop: 27,
        targets: [
          { ch: '&#127754;', x: 17, y: 22, tag: B('pond', 'sapa') }, { ch: '&#127795;', x: 50, y: 22, tag: B('tree', 'puno') },
          { ch: hill, x: 83, y: 22, tag: B('soil', 'lupa') }
        ],
        movers: [
          { ch: '&#128031;', x: 12, y: 84, to: 0, say: B('Fish live in water. They breathe with gills.', 'Sa tubig nakatira ang isda. Humihinga sila gamit ang hasang.') },
          { ch: '&#128038;', x: 31, y: 84, to: 1, say: B('The maya builds its nest in a tree.', 'Gumagawa ng pugad sa puno ang maya.') },
          { ch: '&#128028;', x: 50, y: 84, to: 2, say: B('Ants dig tunnels in the soil.', 'Humuhukay ng lungga sa lupa ang mga langgam.') },
          { ch: '&#128056;', x: 69, y: 84, to: 0, say: B('Frogs lay their eggs in the pond.', 'Nangingitlog sa sapa ang mga palaka.') },
          { ch: '&#128018;', x: 88, y: 84, to: 1, say: B('Monkeys climb and sleep in trees.', 'Umaakyat at natutulog sa puno ang mga unggoy.') }
        ]
      }),

      S.lab({
        ask: B('It is a hot noon, and Kiko lies in the mud. What will the mud do?', 'Mainit ang tanghali, at humiga si Kiko sa putik. Ano ang gagawin ng putik?'),
        opts: [B('Cool him down', 'Palalamigin siya'), B('Make him hotter', 'Paiinitin siya'), B('Nothing', 'Wala')], right: 0,
        view: function () {
          return sp('&#9728;&#65039;', 14, 20, { s: 70 }) + sp(blob(210, 60, 'background:#8a6238'), 70, 84, { s: 20 }) +
            sp('&#128166;', 24, 52, { s: 36, to: 'opacity:0' }) + sp(flip('&#128003;'), 30, 72, { s: 84, to: 'left:70%;top:76%' }) +
            sp('&#128154;', 82, 48, { s: 40, st: 'opacity:0;' + late, to: 'opacity:1' });
        },
        wait: 2600,
        see: B('Ahh! The wet mud cools Kiko\'s skin.', 'Ahh! Pinapalamig ng basang putik ang balat ni Kiko.'),
        note: ['home', B('An animal\'s home gives it food, water and a safe place.', 'Ang tirahan ng hayop ay nagbibigay ng pagkain, tubig at ligtas na lugar.')]
      }),

      S.story('Tala', null, 'Each animal moves in its own way. Look closely at its body!', 'May sariling paraan ng paggalaw ang bawat hayop. Tingnang mabuti ang katawan nito!'),
      moveGame,

      S.lab({
        ask: B('This tiny tadpole swims in the pond. What will it be when it grows up?', 'Lumalangoy sa sapa ang maliit na butete. Ano ito paglaki?'),
        opts: [B('A fish', 'Isda'), B('A frog', 'Palaka'), B('A snake', 'Ahas')], right: 1, bg: S.BG.pond,
        tryLabel: B('Wait many weeks', 'Maghintay ng maraming linggo'),
        view: function () {
          return sp(blob(150, 40, 'background:#4fb85f'), 72, 44, { s: 20 }) +
            sp(tadpole, 25, 72, { s: 70, to: 'left:45%;opacity:0', st: '-webkit-transition-duration:2s;transition-duration:2s;' }) +
            sp('&#128056;', 48, 70, { s: 30, st: 'opacity:0;' + late, to: 'opacity:1;left:72%;top:32%;font-size:70px' });
        },
        wait: 3200,
        see: B('It grew legs and lost its tail. Now it is a frog!', 'Tinubuan ito ng mga paa at nawala ang buntot. Palaka na ito!'),
        note: ['change', B('Young animals grow. Some change shape, like a tadpole.', 'Lumalaki ang mga batang hayop. May nagbabago ng anyo, gaya ng butete.')]
      }),

      S.story('Kiko', A.kiko, 'All this walking made everyone hungry. Who eats what?', 'Nagutom ang lahat sa kalalakad. Ano ang kinakain ng bawat isa?'),

      S.match({
        ask: B('Lunch time! Tap a food, then tap the animal that eats it.', 'Oras ng kain! Pindutin ang pagkain, tapos ang hayop na kumakain nito.'),
        end: B('Burp! Everyone is full.', 'Busog na ang lahat!'),
        no: B('Yuck! I do not eat that.', 'Ayoko! Hindi ko kinakain iyan.'),
        h: 290, drop: 30, bg: S.BG.garden,
        targets: [
          { ch: '&#128003;', x: 11, y: 22 }, { ch: '&#128018;', x: 30, y: 22 }, { ch: '&#128008;', x: 50, y: 22 },
          { ch: '&#128020;', x: 70, y: 22 }, { ch: '&#128056;', x: 89, y: 22 }
        ],
        movers: [
          { ch: '&#128031;', x: 12, y: 86, to: 2, say: B('Cats eat fish and meat.', 'Kumakain ng isda at karne ang pusa.') },
          { ch: '&#128028;', x: 31, y: 86, to: 4, say: B('Frogs catch insects with a sticky tongue.', 'Nanghuhuli ng insekto ang palaka gamit ang malagkit na dila.') },
          { ch: '&#127807;', x: 50, y: 86, to: 0, say: B('Carabaos eat grass. They eat only plants.', 'Kumakain ng damo ang kalabaw. Halaman lang ang kinakain nila.') },
          { ch: '&#127806;', x: 69, y: 86, to: 3, say: B('Hens peck at rice grains. They eat worms too!', 'Tumutuka ng palay ang inahin. Kumakain din sila ng bulate!') },
          { ch: '&#127820;', x: 88, y: 86, to: 1, say: B('Monkeys love fruit.', 'Mahilig sa prutas ang unggoy.') }
        ],
        note: ['food', B('Some animals eat plants. Others eat animals, or both.', 'May hayop na halaman ang kinakain. Ang iba, hayop o pareho.')]
      }),

      S.lab({
        ask: B('A dog runs to the turtle. What will the turtle do?', 'Tumakbo ang aso papunta sa pagong. Ano ang gagawin ng pagong?'),
        opts: [B('Run away fast', 'Tatakbo nang mabilis'), B('Hide in its shell', 'Magtatago sa bahay nito'), B('Fly away', 'Lilipad')], right: 1,
        view: function () {
          return sp('&#128034;', 30, 78, { s: 80, to: 'opacity:0', st: late }) + sp(shell, 30, 80, { s: 80, st: 'opacity:0;' + late, to: 'opacity:1' }) +
            sp('&#128021;', 94, 76, { s: 76, to: 'left:54%' });
        },
        wait: 3000,
        see: B('It pulled its head and legs into its hard shell.', 'Ipinasok nito ang ulo at mga paa sa matigas nitong bahay.'),
        note: ['safe', B('Body parts keep animals safe: shells, horns, claws.', 'May mga bahagi ng katawan na panangga ng hayop: bahay, sungay, kuko.')]
      }),

      S.imagine(A.e('&#128056;'), 'Imagine the pond dried up. How would the frog feel?', 'Isipin mong natuyo ang sapa. Ano ang mararamdaman ng palaka?', [
        ['Worried', 'Nag-aalala', 'Yes. Its eggs and tadpoles need water.', 'Oo. Kailangan ng tubig ng mga itlog at butete nito.'],
        ['Sad', 'Malungkot', 'Yes. The pond is its home.', 'Oo. Ang sapa ang tirahan nito.'],
        ['Ready to find a new pond', 'Hahanap ng bagong sapa', 'Yes! Animals look for a new home when theirs is gone.', 'Oo! Naghahanap ng bagong tirahan ang hayop kapag nawala ang dati.']
      ]),

      S.story('Ulap', A.ulap(1, true), 'I hear frogs singing! I feel a little fluffier already.', 'Naririnig kong umaawit ang mga palaka! Parang lumalambot na ako.')
    ]
  });
}());
