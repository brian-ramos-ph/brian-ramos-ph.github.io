/* Garden and Sky, chapter 9: The Rainbow Returns. Caring for the environment, and how a rainbow forms. */
(function () {
  var S = Island.sci, B = S.B, A = S.art, sp = S.sp, tf = S.tf, T = Island.t, E = Island.esc;
  var late = '-webkit-transition-delay:1s;transition-delay:1s;';
  var RAINY = 'linear-gradient(#aeb9c2 0,#aeb9c2 62%,#7fae78 62%)';
  var bottle = S.svg('20 40', 0.5, 1, '<rect x="7" y="1" width="6" height="6" fill="#2f8fd6"/><path d="M5 12 Q5 8 8 7 H12 Q15 8 15 12 V36 Q15 39 12 39 H8 Q5 39 5 36 Z" fill="#bfe6f5" stroke="#6cc3e8" stroke-width="1.5"/>');
  var can = S.svg('24 34', 0.7, 1, '<rect x="3" y="3" width="18" height="28" rx="3" fill="#c9ced2" stroke="#8d9499" stroke-width="1.5"/><rect x="3" y="11" width="18" height="12" fill="#e5484d"/>');
  var bag = S.svg('30 36', 0.83, 1, '<path d="M5 12 H25 L27 34 H3 Z" fill="#f4f6f8" stroke="#b9c1c7" stroke-width="1.5"/><path d="M10 12 Q10 3 15 3 Q20 3 20 12" fill="none" stroke="#b9c1c7" stroke-width="2"/>');
  var mound = S.svg('40 24', 1, 0.6, '<path d="M2 22 Q6 6 20 5 Q34 6 38 22 Z" fill="#7a5230"/>');
  function blob(w, h, css) { return '<i style="display:block;width:' + w + 'px;height:' + h + 'px;' + css + '"></i>'; }
  function drops(x0, n, y) {
    var h = '', i;
    for (i = 0; i < n; i++) { h += sp('&#128167;', x0 + i * 8, y + (i % 2) * 8, { s: 20, cls: 'sci-rain', ist: '-webkit-animation-delay:' + (i * 0.2) + 's;animation-delay:' + (i * 0.2) + 's' }); }
    return h;
  }

  /* Paint the rainbow, one band at a time, from the outside in. */
  var paint = S.scene(function (el, api) {
    var k = 0, missed = false, order = Island.shuffle([0, 1, 2, 3, 4, 5, 6]), i, c = '';
    for (i = 0; i < 7; i++) {
      c += '<button class="btn sci-card" data-act="pot" data-i="' + order[i] + '"><span class="sci-cardic" style="color:' + S.RAIN[order[i]] + '">&#9679;</span>' + E(T(S.RNAME[order[i]])) + '</button>';
    }
    S.shell(el, B('Paint the rainbow from the top band down. RED comes first!', 'Kulayan ang bahaghari mula sa pinakaitaas. PULA ang una!'),
      sp(S.rainbow(0, 400), 50, 54, { s: 20, id: 'sciBow' }), 'linear-gradient(#cfe9f5 0,#cfe9f5 100%)', c, 220);
    api.on('pot', function (b) {
      var n = +b.getAttribute('data-i');
      if (n === k) {
        k++; missed = false;
        b.disabled = true; b.className += ' sci-used';
        S.$('sciBow').firstChild.innerHTML = S.rainbow(k, 400);
        S.fb(S.RNAME[n], true);
        if (k === 7) { S.ctl(''); S.ask(B('Red, orange, yellow, green, blue, indigo, violet!', 'Pula, kahel, dilaw, berde, asul, indigo, lila!')); S.fin(paint.note, true); }
      } else if (n > k) {
        if (!missed) { missed = true; api.mistake(); }
        S.wiggle(b, 'sci-no');
        S.fb(B('Not yet. Look for ' + S.RNAME[k].en + '.', 'Hindi pa. Hanapin ang ' + S.RNAME[k].fil + '.'), false);
      }
    });
  }, ['colors', B('A rainbow has seven colors, always in the same order.', 'May pitong kulay ang bahaghari, laging pareho ang ayos.')]);

  S.chapter({
    id: 'rainbow',
    title: B('The Rainbow Returns', 'Ang Pagbabalik ng Bahaghari'),
    scenes: [
      S.story('Lola Ising', A.lola, 'The typhoon has passed. But look! Trash is everywhere, and it fills the canal.', 'Lumipas na ang bagyo. Pero tingnan mo! Nagkalat ang basura, at puno nito ang kanal.'),

      S.lab({
        ask: B('Trash blocks the canal. More rain falls. What will happen to the street?', 'Barado ng basura ang kanal. Umulan pa. Ano ang mangyayari sa kalsada?'),
        opts: [B('It will flood', 'Babaha'), B('It will stay dry', 'Mananatiling tuyo'), B('The trash will melt', 'Matutunaw ang basura')], right: 0,
        bg: 'linear-gradient(#aeb9c2 0,#aeb9c2 55%,#8d9499 55%)', tryLabel: B('Let it rain', 'Paulanin'),
        view: function () {
          return sp('&#127968;', 20, 40, { s: 90 }) + sp('&#127969;', 70, 40, { s: 90 }) + drops(8, 11, 8) +
            sp(blob(240, 40, 'background:#39424a;border-radius:8px'), 50, 90, { s: 20 }) + sp(bottle, 42, 88, { s: 34 }) + sp(bag, 50, 88, { s: 34 }) + sp(can, 58, 88, { s: 34 }) +
            sp(blob(740, 150, 'background:#6b8fb0'), 50, 135, { s: 20, to: 'top:86%;opacity:.85', st: '-webkit-transition-duration:2.4s;transition-duration:2.4s;' });
        },
        wait: 3200,
        see: B('The rain water had nowhere to go. The street flooded!', 'Walang madaanan ang tubig-ulan. Bumaha sa kalsada!'),
        note: ['flood', B('Trash in canals blocks the water and causes floods.', 'Hinaharangan ng basura sa kanal ang tubig kaya bumabaha.')]
      }),

      S.sort({
        ask: B('Clean the canal! Will it rot back into soil, or not? Tap the right bin.', 'Linisin ang kanal! Mabubulok ba ito at magiging lupa, o hindi? Pindutin ang tamang basurahan.'),
        end: B('The canal is clear. The water can flow again!', 'Malinis na ang kanal. Makadadaloy na ulit ang tubig!'),
        bins: [{ ch: '&#127810;', name: B('Rots', 'Nabubulok') }, { ch: '&#9851;&#65039;', name: B('Does not rot', 'Di-nabubulok') }],
        items: [
          { ch: '&#127820;', name: B('banana peel', 'balat ng saging'), bin: 0, hint: B('A peel rots and feeds the soil.', 'Nabubulok ang balat at nagiging pataba sa lupa.') },
          { ch: '&#127810;', name: B('dry leaves', 'tuyong dahon'), bin: 0, hint: B('Leaves rot and feed the soil.', 'Nabubulok ang dahon at nagiging pataba.') },
          { ch: '&#128031;', name: B('fish bones', 'tinik ng isda'), bin: 0, hint: B('Food scraps rot.', 'Nabubulok ang tira-tirang pagkain.') },
          { ch: bottle, name: B('plastic bottle', 'boteng plastik'), bin: 1, hint: B('Plastic stays for hundreds of years. Recycle it.', 'Daan-daang taon bago masira ang plastik. I-recycle ito.') },
          { ch: can, name: B('tin can', 'lata'), bin: 1, hint: B('Metal does not rot. It can be recycled.', 'Hindi nabubulok ang bakal. Puwede itong i-recycle.') },
          { ch: bag, name: B('plastic bag', 'supot na plastik'), bin: 1, hint: B('A plastic bag does not rot. Use it again.', 'Hindi nabubulok ang supot na plastik. Gamitin ulit.') },
          { ch: '&#127852;', name: B('candy wrapper', 'balat ng kendi'), bin: 1, hint: B('A candy wrapper is plastic. It does not rot.', 'Plastik ang balat ng kendi. Hindi ito nabubulok.') }
        ],
        note: ['trash', B('Sort trash. Things that rot feed the soil. Plastic does not rot.', 'Ihiwalay ang basura. Nagiging pataba ang nabubulok. Hindi nabubulok ang plastik.')]
      }),

      S.lab({
        ask: B('Rain falls on two hills. One has trees. One is bare. Which hill will lose more soil?', 'Umulan sa dalawang burol. May mga puno ang isa. Kalbo ang isa. Aling burol ang mas maraming lupang maaanod?'),
        opts: [B('The bare hill', 'Ang kalbong burol'), B('The hill with trees', 'Ang may mga puno'), B('The same', 'Pareho')], right: 0, bg: RAINY,
        tryLabel: B('Let it rain', 'Paulanin'),
        view: function () {
          return sp(blob(250, 200, 'background:#58a55c;border-radius:50% 50% 0 0'), 26, 82, { s: 20 }) + sp(blob(250, 200, 'background:#b08d57;border-radius:50% 50% 0 0'), 74, 82, { s: 20 }) +
            sp('&#127795;', 18, 38, { s: 64 }) + sp('&#127795;', 32, 34, { s: 64 }) + drops(8, 11, 4) +
            sp(blob(90, 40, 'background:#7a5230;border-radius:50%'), 74, 46, { s: 20, to: 'top:92%;left:56%', st: late, ist: '-webkit-transition-delay:1s;transition-delay:1s;', into: tf('scale(2.4,1)') });
        },
        wait: 3200,
        see: B('Mud slid down the bare hill. Tree roots held the soil on the other.', 'Dumausdos ang putik sa kalbong burol. Hinawakan ng mga ugat ng puno ang lupa sa kabila.'),
        note: ['roots', B('Tree roots hold the soil. Trees protect us from floods and landslides.', 'Hinahawakan ng ugat ng puno ang lupa. Panangga ang mga puno sa baha at pagguho.')]
      }),

      S.find({
        ask: B('Be a helper of nature. Tap what wastes water or power, or hurts the island.', 'Maging katulong ng kalikasan. Pindutin ang nagsasayang ng tubig o kuryente, o nakasisira sa isla.'),
        end: B('The island thanks you, nature helper!', 'Salamat sa iyo, katulong ng kalikasan!'),
        h: 250,
        items: [
          { ch: '&#128688;<span style="font-size:.5em">&#128167;</span>', x: 12, y: 36, s: 56, ok: true, swap: '&#128688;', tag: B('dripping tap', 'tumutulong gripo'), say: B('You closed the tap. Water saved!', 'Isinara mo ang gripo. Natipid ang tubig!') },
          { ch: '&#128690;', x: 30, y: 78, s: 56, tag: B('bike', 'bisikleta'), say: B('A bike makes no smoke. It is already kind to the air!', 'Walang usok ang bisikleta. Mabait na ito sa hangin!') },
          { ch: '&#128161;', x: 46, y: 30, s: 56, ok: true, swap: '<span style="-webkit-filter:grayscale(1);filter:grayscale(1);opacity:.45">&#128161;</span>', tag: B('light on at noon', 'bukas na ilaw sa tanghali'), say: B('Light off in the daytime. Power saved!', 'Patay ang ilaw kapag araw. Natipid ang kuryente!') },
          { ch: bottle, x: 62, y: 78, s: 50, ok: true, swap: '&#128686;', tag: B('litter', 'kalat'), say: B('Into the bin it goes!', 'Sa basurahan ang basura!') },
          { ch: '&#128038;', x: 76, y: 30, s: 50, tag: B('bird', 'ibon'), say: B('The bird is happy. Nothing to fix here.', 'Masaya ang ibon. Walang aayusin dito.') },
          { ch: mound, x: 90, y: 78, s: 64, ok: true, swap: '&#127795;', tag: B('bare soil', 'kalbong lupa'), say: B('You planted a tree. Its roots will hold the soil.', 'Nagtanim ka ng puno. Hahawakan ng ugat nito ang lupa.') }
        ],
        note: ['care', B('Save water and power. Put trash in the bin. Plant trees.', 'Magtipid ng tubig at kuryente. Itapon sa basurahan ang basura. Magtanim ng puno.')]
      }),

      S.story('Tala', A.ulap(3, true), 'The island is clean! Ulap sends a soft, gentle rain. And look who is peeking out...', 'Malinis na ang isla! Mahinang ambon ang padala ni Ulap. At tingnan mo kung sino ang sumisilip...'),

      S.lab({
        ask: B('Soft rain is falling, and Araw shines at the same time. What will we see in the sky?', 'Umaambon, at sabay na sumisikat si Araw. Ano ang makikita natin sa langit?'),
        opts: [B('A rainbow', 'Bahaghari'), B('Lightning', 'Kidlat'), B('Snow', 'Niyebe')], right: 0,
        tryLabel: B('Look up!', 'Tumingala!'),
        view: function () {
          return sp(S.rainbow(7, 430), 52, 52, { s: 20, st: 'opacity:0;-webkit-transition-duration:2.4s;transition-duration:2.4s;', to: 'opacity:1' }) +
            sp('&#9728;&#65039;', 10, 20, { s: 80 }) + sp(A.ulap(3, true, 130), 84, 18, { s: 20 }) + drops(74, 4, 40);
        },
        wait: 3200,
        see: B('A rainbow! Sunlight went through the raindrops and split into seven colors.', 'Bahaghari! Dumaan ang sikat ng araw sa mga patak ng ulan at nahati sa pitong kulay.'),
        note: ['rainbow', B('Sunlight and raindrops together make a rainbow.', 'Sikat ng araw at patak ng ulan ang gumagawa ng bahaghari.')]
      }),

      paint,

      S.imagine(A.e('&#127752;'), 'Imagine everyone on the island cares for nature. How will the island look next year?', 'Isipin mong lahat sa isla ay nag-aalaga sa kalikasan. Ano ang itsura ng isla sa susunod na taon?', [
        ['Green and full of trees', 'Luntian at puno ng mga puno', 'Yes! Trees give shade, fruit and clean air.', 'Oo! Nagbibigay ang mga puno ng lilim, bunga at malinis na hangin.'],
        ['Clean water everywhere', 'Malinis ang tubig kahit saan', 'Yes! Fish and frogs will have happy homes.', 'Oo! Magkakaroon ng masayang tirahan ang mga isda at palaka.'],
        ['Full of animals', 'Maraming hayop', 'Yes! Animals stay where their homes are safe.', 'Oo! Nananatili ang mga hayop kung ligtas ang kanilang tirahan.']
      ]),

      S.story('Ulap', A.ulap(3, true), 'Sun and rain together! We made a rainbow, {name}. I will never forget how to rain again.', 'Araw at ulan nang sabay! Nakagawa tayo ng bahaghari, {name}. Hindi ko na malilimutan kung paano umulan.'),
      S.story('Lola Ising', A.lola, 'The garden blooms and the sky is bright. Thank you, our island scientist. Keep asking why!', 'Namumulaklak ang hardin at maaliwalas ang langit. Salamat, siyentipiko ng ating isla. Patuloy kang magtanong kung bakit!')
    ]
  });
}());
