/* Garden and Sky, chapter 4: The Mystery Box. The five senses and keeping healthy. */
(function () {
  var S = Island.sci, B = S.B, A = S.art, sp = S.sp, tf = S.tf, T = Island.t, E = Island.esc;
  var late = '-webkit-transition-delay:1s;transition-delay:1s;';
  var FOG = 'linear-gradient(#e3e7ea 0,#e3e7ea 62%,#c5cdc6 62%)';
  var germ = S.svg('30 30', 1, 1, '<g fill="#7bc043"><circle cx="15" cy="15" r="9"/><circle cx="15" cy="3" r="2.5"/><circle cx="15" cy="27" r="2.5"/><circle cx="3" cy="15" r="2.5"/><circle cx="27" cy="15" r="2.5"/><circle cx="6" cy="6" r="2.2"/><circle cx="24" cy="6" r="2.2"/><circle cx="6" cy="24" r="2.2"/><circle cx="24" cy="24" r="2.2"/></g><circle cx="12" cy="13" r="1.8" fill="#234"/><circle cx="18" cy="13" r="1.8" fill="#234"/><path d="M11 19 Q15 16 19 19" stroke="#234" stroke-width="1.5" fill="none"/>');
  var soap = S.svg('40 30', 1, 0.75, '<rect x="4" y="10" width="30" height="17" rx="7" fill="#f7a8c4"/><circle cx="30" cy="8" r="5" fill="#fff" stroke="#9cc7df"/><circle cx="37" cy="14" r="3" fill="#fff" stroke="#9cc7df"/><circle cx="22" cy="5" r="3" fill="#fff" stroke="#9cc7df"/>');
  function dot(n) { return '<i style="display:block;width:' + n + 'px;height:' + n + 'px;border-radius:50%;background:#333"></i>'; }

  /* Mystery box: it is too foggy to see. Collect clues with the other senses, then guess. */
  var SENSES = [
    { ch: '&#128064;', name: B('Look', 'Tingnan') }, { ch: '&#128066;', name: B('Listen', 'Pakinggan') }, { ch: '&#128067;', name: B('Smell', 'Amuyin') },
    { ch: '&#9995;', name: B('Touch', 'Hipuin') }, { ch: '&#128069;', name: B('Taste', 'Tikman') }
  ];
  var foggy = B('Too foggy to see! Use another sense.', 'Masyadong maulap para makita! Gumamit ng ibang pandama.');
  var noTaste = B('Stop! Never taste a thing you do not know.', 'Huwag! Huwag titikim ng bagay na hindi mo kilala.');
  var rounds = [
    { clues: [foggy, B('Your ears hear: Tik-ti-la-ok!', 'Naririnig ng tainga mo: Tik-ti-la-ok!'), B('Your nose smells: hay and a farm.', 'Naaamoy ng ilong mo: dayami at bukid.'), B('Your hand feels: soft feathers, a sharp beak.', 'Nadarama ng kamay mo: malambot na balahibo, matulis na tuka.'), noTaste],
      opts: ['&#128008;', '&#128019;', '&#128276;'], right: 1, yes: B('A rooster! Your ears and hands found it.', 'Tandang! Nahanap ito ng iyong tainga at kamay.') },
    { clues: [foggy, B('Your ears hear: nothing at all.', 'Naririnig ng tainga mo: wala.'), B('Your nose smells: sweet fruit.', 'Naaamoy ng ilong mo: matamis na prutas.'), B('Your hand feels: rough skin and spiky leaves.', 'Nadarama ng kamay mo: magaspang na balat at matutulis na dahon.'), B('It smells like food, so a tiny taste: sweet and a little sour.', 'Amoy pagkain, kaya kaunting tikim: matamis na medyo maasim.')],
      opts: ['&#127821;', '&#127820;', '&#9917;'], right: 0, yes: B('A pineapple! Nose, hands and tongue worked together.', 'Pinya! Nagtulungan ang ilong, kamay at dila.') },
    { clues: [foggy, B('Your ears hear: nothing at all.', 'Naririnig ng tainga mo: wala.'), B('Your nose smells: sweet perfume.', 'Naaamoy ng ilong mo: mabangong pabango.'), B('Your hand feels: tiny, soft petals.', 'Nadarama ng kamay mo: maliliit at malalambot na talulot.'), noTaste],
      opts: ['&#128031;', A.rock, '&#127804;'], right: 2, yes: B('Lola\'s flowers! Your nose knew first.', 'Mga bulaklak ni Lola! Ilong mo ang unang nakaalam.') }
  ];
  var mystery = S.scene(function (el, api) {
    var r = 0, seen, n, busy = false, missed;
    function controls() {
      var h = '', i;
      for (i = 0; i < 5; i++) { h += '<button class="btn sci-card' + (seen[i] ? ' sci-seen' : '') + '" data-act="sense" data-i="' + i + '"><span class="sci-cardic">' + SENSES[i].ch + '</span>' + E(T(SENSES[i].name)) + '</button>'; }
      if (n >= 2) {
        h += '<p class="sci-q">' + E(T(B('What is in the box?', 'Ano ang nasa kahon?'))) + '</p>';
        for (i = 0; i < 3; i++) { h += '<button class="btn sci-card sci-pick" data-act="pick" data-i="' + i + '"><span class="sci-cardic">' + rounds[r].opts[i] + '</span></button>'; }
      }
      S.ctl(h);
    }
    function start() {
      seen = [0, 0, 0, 0, 0]; n = 0; missed = false;
      S.shell(el, B('Box ' + (r + 1) + ' of 3. Tap a sense to get a clue.', 'Kahon ' + (r + 1) + ' sa 3. Pindutin ang isang pandama para sa palatandaan.'),
        sp('&#128230;', 50, 55, { s: 110, id: 'sciBox' }) + sp('&#10067;', 50, 16, { s: 40 }), FOG, '', 180);
      controls();
    }
    api.on('sense', function (b) {
      var i = +b.getAttribute('data-i');
      if (busy) { return; }
      if (i > 0 && !seen[i]) { seen[i] = 1; n++; controls(); }
      S.fb(rounds[r].clues[i], i > 0);
    });
    api.on('pick', function (b) {
      var i = +b.getAttribute('data-i');
      if (busy) { return; }
      if (i === rounds[r].right) {
        busy = true;
        S.$('sciBox').className += ' sci-pop';
        S.$('sciBox').firstChild.innerHTML = rounds[r].opts[i];
        S.ctl('');
        S.fb(rounds[r].yes, true);
        S.later(el, 2600, function () {
          busy = false; r++;
          if (r < rounds.length) { start(); }
          else { r = 2; S.ask(B('You are a five-senses detective!', 'Isa kang detektib ng limang pandama!')); S.fin(mystery.note, true); }
        });
      } else {
        if (!missed) { missed = true; api.mistake(); }
        S.wiggle(b, 'sci-no');
        S.fb(B('Hmm, that does not match the clues. Check them again.', 'Hmm, hindi tugma sa mga palatandaan. Balikan ang mga ito.'), false);
      }
    });
    start();
  }, ['senses', B('Five senses: eyes see, ears hear, nose smells, tongue tastes, skin feels.', 'Limang pandama: mata, tainga, ilong, dila at balat.')]);

  /* Wash hands: wet, soap, scrub every germ, rinse. */
  var STEPS = [
    B('Buboy\'s hands have germs! First, tap the water to wet them.', 'May mikrobyo ang mga kamay ni Buboy! Una, pindutin ang tubig para basain.'),
    B('Now tap the soap.', 'Ngayon, pindutin ang sabon.'),
    B('Scrub! Tap every germ.', 'Kuskusin! Pindutin ang bawat mikrobyo.'),
    B('All scrubbed. Tap the water to rinse.', 'Nakuskos na lahat. Pindutin ang tubig para banlawan.')
  ];
  var scrub = S.scene(function (el, api) {
    var step = 0, left = 6, i, h = sp('&#9995;', 34, 55, { s: 150 }) + sp('<span style="display:inline-block;' + tf('scaleX(-1)') + '">&#9995;</span>', 66, 55, { s: 150 });
    var GX = [26, 36, 42, 58, 66, 74], GY = [40, 70, 30, 66, 34, 60];
    for (i = 0; i < 6; i++) { h += sp(germ, GX[i], GY[i], { s: 44, act: 'germ', i: i, cls: 'sci-tap' }); }
    h += '<div id="sciSuds"></div>';
    S.shell(el, STEPS[0], h, '#e3f3fa',
      '<button class="btn sci-card" data-act="water"><span class="sci-cardic">&#128167;</span>' + E(T(B('Water', 'Tubig'))) + '</button>' +
      '<button class="btn sci-card" data-act="soap"><span class="sci-cardic">' + soap + '</span>' + E(T(B('Soap', 'Sabon'))) + '</button>');
    function suds(on) {
      var s = '', j;
      if (on) { for (j = 0; j < 9; j++) { s += sp('<i style="display:block;width:26px;height:26px;border-radius:50%;background:#fff;border:2px solid #9cc7df"></i>', 22 + j * 7, 30 + (j * 37) % 50, { s: 20, cls: 'sci-pop' }); } }
      S.$('sciSuds').innerHTML = s;
    }
    function go(n) { step = n; S.ask(STEPS[n]); S.speak(T(STEPS[n])); }
    api.on('water', function (b) {
      if (step === 0) { go(1); }
      else if (step === 3) {
        step = 4; suds(false); S.ctl('');
        S.$('sciStage').innerHTML += sp('&#10024;', 34, 30, { s: 50, cls: 'sci-pop' }) + sp('&#10024;', 68, 34, { s: 50, cls: 'sci-pop' });
        S.ask(B('Clean hands! Now dry them on a clean towel.', 'Malinis na ang mga kamay! Patuyuin sa malinis na tuwalya.'));
        S.fin(scrub.note);
      } else { S.wiggle(b, 'sci-no'); S.fb(B('The hands are wet already.', 'Basa na ang mga kamay.'), false); }
    });
    api.on('soap', function (b) {
      if (step === 1) { suds(true); go(2); }
      else { S.wiggle(b, 'sci-no'); S.fb(step === 0 ? B('Wet the hands first.', 'Basain muna ang mga kamay.') : B('The soap is on. Keep going!', 'May sabon na. Ituloy mo!'), false); }
    });
    api.on('germ', function (b) {
      if (step < 2) { S.wiggle(b, 'sci-no'); S.fb(B('The germ holds on tight! Water alone cannot beat it.', 'Kapit na kapit ang mikrobyo! Hindi sapat ang tubig lang.'), false); return; }
      if (step > 2) { return; }
      b.disabled = true; b.style.opacity = '0'; left--;
      if (left === 0) { S.fb('', true); go(3); }
    });
  }, ['wash', B('Wash hands with soap and water: wet, soap, scrub, rinse.', 'Maghugas ng kamay gamit ang sabon at tubig: basain, sabunin, kuskusin, banlawan.')]);

  S.chapter({
    id: 'senses',
    title: B('The Mystery Box', 'Ang Mahiwagang Kahon'),
    scenes: [
      S.story('Tala', A.ulap(1, false), 'Oh! Ulap fell asleep ON the garden. Now everything is foggy!', 'Naku! Nakatulog si Ulap SA hardin. Maulap tuloy ang buong paligid!'),
      S.story('Buboy', A.buboy, 'Achoo! I am Buboy, Lola\'s grandson. I cannot see my things in this fog.', 'Hatsing! Ako si Buboy, apo ni Lola. Hindi ko makita ang mga gamit ko sa ulap na ito.'),
      S.story('Tala', null, 'Eyes are only one sense. You have five! Use them like a detective.', 'Isa lang ang mata sa mga pandama. Lima ang mayroon ka! Gamitin mo na parang detektib.'),
      mystery,

      S.lab({
        ask: B('Buboy shuts his eyes and pinches his nose. He bites an apple, then a pear. Can he tell which is which?', 'Pumikit si Buboy at pinisil ang ilong. Kumagat siya ng mansanas, tapos peras. Malalaman ba niya kung alin?'),
        opts: [B('Yes, easily', 'Oo, madali lang'), B('No, it is hard', 'Hindi, mahirap')], right: 1, bg: S.BG.table,
        view: function () {
          return sp('&#128102;', 50, 50, { s: 110 }) + sp('&#127822;', 16, 60, { s: 64, to: 'left:38%;top:62%;font-size:34px' }) + sp('&#127824;', 84, 60, { s: 64, to: 'left:62%;top:62%;font-size:34px', st: late }) +
            sp('&#10067;', 50, 12, { s: 20, st: 'opacity:0;-webkit-transition-delay:2s;transition-delay:2s;', to: 'opacity:1;font-size:56px' });
        },
        wait: 3800,
        see: B('He cannot tell! With his nose shut, they taste the same.', 'Hindi niya malaman! Kapag sarado ang ilong, pareho ang lasa.'),
        note: ['nose', B('Your nose helps your tongue taste food.', 'Tinutulungan ng ilong ang dila sa paglasa ng pagkain.')]
      }),

      S.story('Buboy', A.buboy, 'Achoo! My nose is runny. I think germs made me sick.', 'Hatsing! Tumutulo ang sipon ko. Mikrobyo siguro ang dahilan ng sakit ko.'),

      S.lab({
        ask: B('Pepper floats on water like tiny germs. Buboy dips in a soapy finger. What will the pepper do?', 'Lumulutang ang paminta sa tubig na parang mikrobyo. Isinawsaw ni Buboy ang daliring may sabon. Ano ang gagawin ng paminta?'),
        opts: [B('Stick to the finger', 'Didikit sa daliri'), B('Run to the sides', 'Tatakbo sa gilid'), B('Sink', 'Lulubog')], right: 1, bg: S.BG.table,
        tryLabel: B('Dip the soapy finger', 'Isawsaw ang daliring may sabon'),
        view: function () {
          var h = sp('<i style="display:block;width:330px;height:190px;border-radius:50%;background:#bfe6f5;border:8px solid #fff"></i>', 50, 56, { s: 20 }), i, a;
          for (i = 0; i < 14; i++) {
            a = i * 0.449;
            h += sp(dot(7), 50 + Math.cos(a * 5) * (3 + i % 5), 56 + Math.sin(a * 3) * (4 + i % 7), { s: 10, st: late + '-webkit-transition-duration:.5s;transition-duration:.5s;', to: 'left:' + (50 + Math.cos(a) * 19) + '%;top:' + (56 + Math.sin(a) * 33) + '%' });
          }
          return h + sp('&#128071;', 50, -12, { s: 64, to: 'top:38%', st: '-webkit-transition-duration:1s;transition-duration:1s;' });
        },
        wait: 2600,
        see: B('Whoosh! The pepper ran away from the soap.', 'Wow! Tumakbo palayo sa sabon ang paminta.'),
        note: ['soap', B('Soap chases dirt and germs away.', 'Itinataboy ng sabon ang dumi at mikrobyo.')]
      }),

      scrub,

      S.story('Lola Ising', A.lola, 'Good food helps Buboy get well. Go foods, Grow foods, Glow foods!', 'Tutulong ang masustansiyang pagkain para gumaling si Buboy. Go, Grow at Glow na pagkain!'),

      S.match({
        ask: B('Fill Buboy\'s tray. Tap a food, then tap its group.', 'Punuin ang tray ni Buboy. Pindutin ang pagkain, tapos ang pangkat nito.'),
        end: B('A healthy tray: Go, Grow and Glow!', 'Masustansiyang tray: Go, Grow at Glow!'),
        h: 290, drop: 28, bg: S.BG.table,
        targets: [
          { ch: '&#9889;', x: 13, y: 20, tag: B('GO: energy', 'GO: lakas') }, { ch: '&#128170;', x: 38, y: 20, tag: B('GROW: strong body', 'GROW: paglaki') },
          { ch: '&#10024;', x: 63, y: 20, tag: B('GLOW: stay well', 'GLOW: iwas-sakit') }, { ch: '&#9203;', x: 88, y: 20, tag: B('only sometimes', 'paminsan-minsan') }
        ],
        movers: [
          { ch: '&#127834;', x: 8, y: 86, to: 0, say: B('Rice is a Go food. It gives energy to play.', 'Go ang kanin. Nagbibigay ito ng lakas sa paglalaro.'), no: B('Rice gives you energy to run and play.', 'Nagbibigay ng lakas sa pagtakbo at paglalaro ang kanin.') },
          { ch: '&#128031;', x: 22, y: 86, to: 1, say: B('Fish is a Grow food. It builds muscles.', 'Grow ang isda. Nagpapalaki ito ng kalamnan.'), no: B('Fish helps your muscles grow.', 'Tumutulong ang isda sa paglaki ng kalamnan.') },
          { ch: '&#127820;', x: 36, y: 86, to: 2, say: B('Banana is a Glow food. Fruits help you stay well.', 'Glow ang saging. Tumutulong ang prutas para hindi ka magkasakit.'), no: B('Fruits help your body fight sickness.', 'Tumutulong ang prutas na labanan ang sakit.') },
          { ch: '&#127853;', x: 50, y: 86, to: 3, say: B('Candy is only for sometimes. Too much sugar hurts teeth.', 'Paminsan-minsan lang ang kendi. Nakasisira ng ngipin ang sobrang asukal.'), no: B('Candy is just sugar. It does not help the body much.', 'Asukal lang ang kendi. Hindi ito gaanong nakatutulong sa katawan.') },
          { ch: '&#127859;', x: 64, y: 86, to: 1, say: B('Egg is a Grow food. It builds a strong body.', 'Grow ang itlog. Nagpapalakas ito ng katawan.'), no: B('Eggs help your body grow strong.', 'Tumutulong ang itlog sa paglaki at paglakas.') },
          { ch: '&#127838;', x: 78, y: 86, to: 0, say: B('Bread is a Go food. It gives energy.', 'Go ang tinapay. Nagbibigay ito ng lakas.'), no: B('Bread gives you energy, like rice.', 'Nagbibigay ng lakas ang tinapay, gaya ng kanin.') },
          { ch: '&#127813;', x: 92, y: 86, to: 2, say: B('Tomato is a Glow food. Vegetables keep you well.', 'Glow ang kamatis. Pampalusog ang mga gulay.'), no: B('Vegetables help your body fight sickness.', 'Tumutulong ang gulay na labanan ang sakit.') }
        ],
        note: ['food3', B('Go foods give energy. Grow foods build the body. Glow foods fight sickness.', 'Go: nagbibigay ng lakas. Grow: nagpapalaki ng katawan. Glow: panlaban sa sakit.')]
      }),

      S.lab({
        ask: B('Buboy sits still. Then he plays badminton for five minutes. What will his heart do?', 'Nakaupo lang si Buboy. Tapos naglaro siya ng badminton nang limang minuto. Ano ang gagawin ng puso niya?'),
        opts: [B('Beat faster', 'Bibilis ang tibok'), B('Beat slower', 'Babagal ang tibok'), B('Stay the same', 'Ganoon pa rin')], right: 0,
        tryLabel: B('Play!', 'Laro na!'),
        view: function () {
          return sp('&#127939;', 20, 64, { s: 90, to: 'left:78%', st: '-webkit-transition-duration:2.4s;transition-duration:2.4s;' }) +
            sp('&#10084;&#65039;', 50, 26, { s: 60, cls: 'sci-beat', to: '-webkit-animation-duration:.3s;animation-duration:.3s' });
        },
        wait: 3400,
        see: B('Thump-thump-thump! His heart beats faster and he breathes faster.', 'Dug-dug-dug! Bumilis ang tibok ng puso niya at ang paghinga niya.'),
        note: ['heart', B('Exercise makes the heart and lungs strong.', 'Pinalalakas ng ehersisyo ang puso at baga.')]
      }),

      S.imagine(A.e('&#128164;'), 'Imagine you stayed awake all night. How would your body feel at play time?', 'Isipin mong hindi ka natulog buong gabi. Ano ang mararamdaman ng katawan mo sa oras ng laro?', [
        ['Tired', 'Pagod', 'Yes. The body fixes itself while you sleep.', 'Oo. Inaayos ng katawan ang sarili habang tulog ka.'],
        ['Slow', 'Mabagal', 'Yes. A sleepy body cannot move fast.', 'Oo. Hindi makakilos nang mabilis ang antok na katawan.'],
        ['Grumpy', 'Mainit ang ulo', 'Yes. Sleep helps your feelings too.', 'Oo. Nakatutulong din ang tulog sa damdamin mo.']
      ]),

      S.story('Ulap', A.ulap(1, true), 'What a good nap! Sleep made me strong. Up, up I go!', 'Ang sarap ng tulog ko! Lumakas ako dahil sa tulog. Aakyat na ako!')
    ]
  });
}());
