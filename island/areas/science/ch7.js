/* Garden and Sky, chapter 7: Sun and Shadow. Light, shadows, the sun, day and night. */
(function () {
  var S = Island.sci, B = S.B, A = S.art, sp = S.sp, tf = S.tf, T = Island.t, E = Island.esc, W = S.W;
  var late = '-webkit-transition-delay:1s;transition-delay:1s;';
  var quick = '-webkit-transition-duration:.6s;transition-duration:.6s;';
  var DARK = '#2c3550';
  function box(w, h, css) { return '<i style="display:block;width:' + w + 'px;height:' + h + 'px;' + css + '"></i>'; }
  function black(ch) { return '<span style="display:inline-block;-webkit-filter:brightness(0);filter:brightness(0);opacity:.8">' + ch + '</span>'; }
  var beam = '<i style="display:block;width:0;height:0;border-top:70px solid transparent;border-bottom:70px solid transparent;border-right:520px solid rgba(255,235,120,.3)"></i>';
  var glass = S.svg('30 36', 0.83, 1, '<path d="M5 3 H25 L22 33 H8 Z" fill="rgba(255,255,255,.25)" stroke="#cfe9f5" stroke-width="2"/>');
  var thin = S.svg('30 36', 0.83, 1, '<rect x="4" y="3" width="22" height="30" fill="rgba(255,255,255,.75)" stroke="#fff"/>');
  var mirror = S.svg('30 40', 0.75, 1, '<ellipse cx="15" cy="14" rx="11" ry="13" fill="#cfe9f5" stroke="#b08d57" stroke-width="3"/><path d="M15 27 V39" stroke="#b08d57" stroke-width="4"/>');
  var firefly = S.svg('30 30', 1, 1, '<circle cx="15" cy="15" r="12" fill="#f6f08a" opacity=".35"/><ellipse cx="15" cy="15" rx="4" ry="6" fill="#333"/><circle cx="15" cy="20" r="4" fill="#e9f24a"/>');
  function shirt(col) { return S.svg('40 36', 1.1, 1, '<path d="M12 3 Q20 9 28 3 L38 10 L33 17 L29 14 V33 H11 V14 L7 17 L2 10 Z" fill="' + col + '" stroke="#7d8a94" stroke-width="1.5"/>'); }
  function cards(list, act) {
    var c = '', i;
    for (i = 0; i < list.length; i++) { c += '<button class="btn sci-card" data-act="' + act + '" data-i="' + i + '"><span class="sci-cardic">' + list[i].ch + '</span>' + E(T(list[i].name)) + '</button>'; }
    return c;
  }

  /* Which thing makes the darkest shadow? Guess, then test all three in the beam. */
  var blockers = [
    { ch: '&#128213;', name: B('book', 'aklat'), op: 0.9, say: B('No light gets through the book. A dark shadow!', 'Walang liwanag na lumulusot sa aklat. Madilim ang anino!') },
    { ch: glass, name: B('clear glass', 'malinaw na baso'), op: 0.05, say: B('Light goes right through clear glass. Almost no shadow.', 'Lumulusot ang liwanag sa malinaw na baso. Halos walang anino.') },
    { ch: thin, name: B('thin paper', 'manipis na papel'), op: 0.35, say: B('A little light gets through thin paper. A pale shadow.', 'May kaunting liwanag na lumulusot sa manipis na papel. Malabo ang anino.') }
  ];
  var block = S.scene(function (el, api) {
    var guess = -1, seen = [0, 0, 0], n = 0;
    S.shell(el, B('The flashlight shines on the wall. Which thing will make the DARKEST shadow?', 'Nakatutok ang flashlight sa dingding. Alin ang gagawa ng PINAKAMADILIM na anino?'),
      sp(beam, 51, 55, { s: 20 }) + sp(box(40, 220, 'background:#e8e2d0'), 93, 50, { s: 20 }) + sp('&#128294;', 8, 55, { s: 70 }) +
      sp('', 52, 55, { s: 76, id: 'sciObj' }) + sp(box(26, 100, 'background:#111;border-radius:8px'), 93, 55, { s: 20, id: 'sciSh', st: 'opacity:0;' + quick }),
      DARK, '<p class="sci-q">' + E(T(W.guess)) + '</p>' + cards(blockers, 'blk'));
    api.on('blk', function (b) {
      var i = +b.getAttribute('data-i');
      if (guess < 0) {
        guess = i;
        S.ask(B('Your guess: the ' + blockers[i].name.en + '. Now test all three! Tap each one.', 'Ang hula mo: ' + blockers[i].name.fil + '. Subukan ang tatlo! Pindutin ang bawat isa.'));
        S.ctl(cards(blockers, 'blk'));
        return;
      }
      S.$('sciObj').firstChild.innerHTML = blockers[i].ch;
      S.$('sciSh').style.opacity = blockers[i].op;
      S.fb(blockers[i].say, true);
      if (!seen[i]) { seen[i] = 1; n++; }
      if (n === 3 && guess < 9) {
        S.ask(B('The book made the darkest shadow. Light cannot pass through it.', 'Ang aklat ang may pinakamadilim na anino. Hindi makalusot ang liwanag dito.'));
        S.ctl('');
        S.fin(block.note, true);
        guess = guess === 0 ? 10 : 11;
      }
    });
  }, ['shadow', B('A shadow forms when a thing blocks the light.', 'Nabubuo ang anino kapag may humarang sa liwanag.')]);

  /* Move the puppet closer to the light. What happens to its shadow? */
  var PX = [28, 46, 64], PS = [2.1, 1.4, 0.9];
  var puppet = S.scene(function (el, api) {
    var guess = -1, at = 2, done = false, i, h = '<p class="sci-q">' + E(T(W.guess)) + '</p>';
    var opts = [B('Bigger', 'Lalaki'), B('Smaller', 'Liliit'), B('The same', 'Ganoon pa rin')];
    for (i = 0; i < 3; i++) { h += '<button class="btn opt sci-o" data-act="g" data-i="' + i + '">' + E(T(opts[i])) + '</button>'; }
    S.shell(el, B('Buboy makes a rabbit shadow. If the rabbit moves CLOSER to the flashlight, its shadow will get...', 'Gumawa si Buboy ng aninong kuneho. Kapag LUMAPIT ang kuneho sa flashlight, ang anino nito ay...'),
      sp(beam, 51, 55, { s: 20 }) + sp(box(150, 250, 'background:#e8e2d0'), 90, 50, { s: 20 }) + sp('&#128294;', 8, 55, { s: 70 }) +
      sp(black('&#128007;'), 88, 55, { s: 60, id: 'sciSh', ist: tf('scale(' + PS[2] + ')') + quick }) +
      sp('&#128007;', PX[2], 58, { s: 54, id: 'sciObj', st: quick }), DARK, h);
    api.on('g', function (b) {
      guess = +b.getAttribute('data-i');
      S.ask(B('Your guess: ' + opts[guess].en.toLowerCase() + '. Now move the rabbit and watch the shadow!', 'Ang hula mo: ' + opts[guess].fil.toLowerCase() + '. Igalaw ang kuneho at panoorin ang anino!'));
      S.ctl('<button class="btn opt sci-o" data-act="mv" data-i="-1">&#11013; ' + E(T(B('Closer to the light', 'Palapit sa ilaw'))) + '</button>' +
        '<button class="btn opt sci-o" data-act="mv" data-i="1">' + E(T(B('Farther', 'Palayo'))) + ' &#10145;</button>');
    });
    api.on('mv', function (b) {
      var d = +b.getAttribute('data-i');
      if (at + d < 0 || at + d > 2) { S.wiggle(b, 'sci-no'); return; }
      at += d;
      S.$('sciObj').style.left = PX[at] + '%';
      S.$('sciSh').firstChild.style.cssText += ';' + tf('scale(' + PS[at] + ')');
      if (at === 0 && !done) {
        done = true;
        S.ask(B('Close to the light, the shadow is huge! Far from it, the shadow is small.', 'Kapag malapit sa ilaw, napakalaki ng anino! Kapag malayo, maliit ito.'));
        S.fb(guess === 0 ? W.right : W.wow, guess === 0, true);
        S.fin(puppet.note, true);
      }
    });
  }, ['size', B('Closer to the light, a shadow gets bigger.', 'Kapag mas malapit sa ilaw, mas malaki ang anino.')]);

  /* The sun moves across the sky. Where will the shade be? Find Kiko a cool spot to nap. */
  var times = [
    { sun: [10, 26], sh: [72, 230], spot: 2, ask: B('It is morning. The sun is low on the left. Tap the spot where the tree\'s shade will be.', 'Umaga na. Mababa ang araw sa kaliwa. Pindutin kung saan mapupunta ang lilim ng puno.') },
    { sun: [50, 10], sh: [50, 110], spot: 1, ask: B('It is noon. The sun is high above. Where is the shade now?', 'Tanghali na. Nasa itaas ang araw. Nasaan na ang lilim?') },
    { sun: [90, 26], sh: [28, 230], spot: 0, ask: B('It is afternoon. The sun is low on the right. Where is the shade?', 'Hapon na. Mababa ang araw sa kanan. Nasaan ang lilim?') }
  ];
  var SX = [26, 50, 74];
  var tracker = S.scene(function (el, api) {
    var r = 0, busy = false;
    function draw() {
      var t = times[r], i, h = sp('&#9728;&#65039;', t.sun[0], t.sun[1], { s: 64 }) +
        sp(box(t.sh[1], 40, 'border-radius:50%;background:#1d3a24'), t.sh[0], 88, { s: 20, id: 'sciSh', st: 'opacity:0;' + quick }) +
        sp('&#127795;', 50, 50, { s: 130 });
      for (i = 0; i < 3; i++) { h += sp('<b class="sci-hot">?</b>', SX[i], 86, { s: 30, act: 'spot', i: i }); }
      S.shell(el, t.ask, h + sp('&#128003;', 50, 130, { s: 56, id: 'sciK', st: quick }), null, '');
    }
    api.on('spot', function (b) {
      var i = +b.getAttribute('data-i'), t = times[r], k = S.$('sciK');
      if (busy) { return; }
      busy = true;
      S.$('sciSh').style.opacity = '0.45';
      k.style.top = '84%'; k.style.left = SX[i] + '%';
      if (i === t.spot) { S.fb(B('Yes! Kiko naps in the cool shade.', 'Tama! Natutulog si Kiko sa malamig na lilim.'), true); }
      else {
        S.fb(B('Oh! The shade fell on another spot. Kiko walks over to it.', 'Aba! Sa ibang lugar napunta ang lilim. Lumipat si Kiko roon.'), false);
        S.later(el, 1300, function () { k.style.left = SX[t.spot] + '%'; });
      }
      S.later(el, 3000, function () {
        busy = false; r++;
        if (r < times.length) { draw(); }
        else { r = 2; busy = true; S.ask(B('The shadow is always on the side away from the sun.', 'Laging nasa panig na malayo sa araw ang anino.')); S.fin(tracker.note, true); }
      });
    });
    draw();
  }, ['sunmove', B('Shadows point away from the sun. At noon they are short.', 'Palayo sa araw ang anino. Maikli ito sa tanghali.')]);

  /* Spin the Earth to make night and day. */
  var PH = [
    B('Our island faces the sun. It is DAY.', 'Nakaharap sa araw ang ating isla. ARAW ngayon.'),
    B('Our island is turning away. The sun is setting.', 'Tumatalikod na ang ating isla. Lumulubog na ang araw.'),
    B('Our island faces away from the sun. It is NIGHT.', 'Nakatalikod sa araw ang ating isla. GABI ngayon.'),
    B('Our island is turning back. The sun is rising!', 'Bumabalik na ang ating isla. Sumisikat na ang araw!')
  ];
  var earthArt = '<i style="display:block;position:relative;width:170px;height:170px;border-radius:50%;background:#3d8fe0;overflow:hidden">' +
    '<i style="position:absolute;left:52px;top:26px;width:70px;height:54px;border-radius:50%;background:#58c47a"></i>' +
    '<i style="position:absolute;left:88px;top:100px;width:56px;height:44px;border-radius:50%;background:#58c47a"></i>' +
    '<i style="position:absolute;left:2px;top:60px;width:34px;height:50px;border-radius:50%;background:#f2c81d;border:3px solid #fff"></i></i>';
  var spin = S.scene(function (el, api) {
    var guess = -1, turn = 0, goal = 2, i, h = '<p class="sci-q">' + E(T(W.guess)) + '</p>';
    var opts = [B('It goes to sleep', 'Natutulog ito'), B('It shines on the other side of the Earth', 'Sumisikat ito sa kabilang panig ng mundo'), B('It turns off', 'Namamatay ito')];
    for (i = 0; i < 3; i++) { h += '<button class="btn opt sci-o" data-act="g" data-i="' + i + '">' + E(T(opts[i])) + '</button>'; }
    S.shell(el, B('The yellow spot is our island. At night, where is the sun?', 'Ang dilaw na bilog ang ating isla. Sa gabi, nasaan ang araw?'),
      sp('&#9728;&#65039;', 12, 50, { s: 100 }) + sp(earthArt, 62, 50, { s: 20, id: 'sciE', ist: '-webkit-transition-duration:1s;transition-duration:1s;' }) +
      sp(box(170, 170, 'border-radius:50%;background:linear-gradient(90deg,rgba(0,0,30,0) 50%,rgba(0,0,30,.62) 50%)'), 62, 50, { s: 20 }), '#16203a', h);
    api.on('g', function (b) {
      guess = +b.getAttribute('data-i');
      S.ask(B('Let us find out. Spin the Earth until it is NIGHT on our island.', 'Alamin natin. Paikutin ang mundo hanggang maging GABI sa ating isla.'));
      S.ctl('<button class="btn big go" data-act="spin">&#8635; ' + E(T(B('Spin the Earth', 'Paikutin ang mundo'))) + '</button>');
    });
    api.on('spin', function () {
      var ph;
      if (goal < 0) { return; }
      turn++; ph = turn % 4;
      S.$('sciE').firstChild.style.cssText += ';' + tf('rotate(' + (turn * 90) + 'deg)');
      S.fb(PH[ph], ph === 0 || ph === 2);
      if (ph === goal && goal === 2) { goal = 0; S.ask(B('Night! The sun still shines, on the other side. Now spin until it is DAY again.', 'Gabi na! Sumisikat pa rin ang araw, sa kabilang panig. Paikutin hanggang maging ARAW ulit.')); }
      else if (ph === goal && goal === 0) {
        goal = -1; S.ctl('');
        S.ask(B('The sun did not go anywhere. The Earth turned!', 'Hindi umalis ang araw. Ang mundo ang umikot!'));
        S.fb(guess === 1 ? W.right : W.wow, guess === 1, true);
        S.fin(spin.note, true);
      }
    });
  }, ['daynight', B('The Earth turns. Facing the sun is day. Facing away is night.', 'Umiikot ang mundo. Araw kapag nakaharap sa araw. Gabi kapag nakatalikod.')]);

  S.chapter({
    id: 'light',
    title: B('Sun and Shadow', 'Araw at Anino'),
    scenes: [
      S.story('Araw', A.e('&#127774;'), 'Peekaboo! I am Araw, the sun. Ulap was hiding me all this time!', 'Bulaga! Ako si Araw. Natatakpan pala ako ni Ulap sa buong panahong ito!'),
      S.story('Tala', null, 'Light is back! And look, {name}: now everything has a shadow.', 'Bumalik na ang liwanag! At tingnan mo, {name}: may anino na ang lahat.'),
      block,
      puppet,
      tracker,

      S.lab({
        ask: B('Two shirts dry in the sun: one black, one white. Which will feel hotter?', 'Dalawang kamiseta ang nakabilad: isang itim, isang puti. Alin ang mas iinit?'),
        opts: [B('The black shirt', 'Ang itim'), B('The white shirt', 'Ang puti'), B('The same', 'Pareho')], right: 0,
        tryLabel: B('Wait one hour, then touch', 'Maghintay ng isang oras, tapos hipuin'),
        view: function () {
          return sp('&#9728;&#65039;', 50, 16, { s: 76 }) + sp(shirt('#2b2b2b'), 28, 62, { s: 110 }) + sp(shirt('#ffffff'), 72, 62, { s: 110 }) +
            sp('&#128293;', 28, 30, { s: 20, st: 'opacity:0;' + late, to: 'opacity:1;font-size:50px' }) +
            sp('&#128166;', 12, 60, { s: 40, st: 'opacity:0;' + late, to: 'opacity:1' }) +
            sp('&#128077;', 88, 60, { s: 44, st: 'opacity:0;' + late, to: 'opacity:1' });
        },
        wait: 2800,
        see: B('Ouch! The black shirt is much hotter. The white one is only warm.', 'Aray! Mas mainit ang itim na kamiseta. Maligamgam lang ang puti.'),
        note: ['heat', B('The sun gives light and heat. Dark colors take in more heat.', 'Nagbibigay ng liwanag at init ang araw. Mas maraming init ang sinisipsip ng madilim na kulay.')]
      }),

      S.story('Tala', A.e('&#127751;'), 'The sun is going down. Where does it go at night? Let us look from space!', 'Lumulubog na ang araw. Saan ito pumupunta sa gabi? Tingnan natin mula sa kalawakan!'),
      spin,

      S.find({
        ask: B('It is dark now. Tap the things that MAKE their own light.', 'Madilim na. Pindutin ang mga bagay na GUMAGAWA ng sarili nilang liwanag.'),
        end: B('You found every maker of light!', 'Nahanap mo ang lahat ng gumagawa ng liwanag!'),
        bg: S.BG.night, gray: true,
        items: [
          { ch: '&#127769;', x: 12, y: 22, s: 60, say: B('The moon makes no light. It shines with light from the sun.', 'Hindi gumagawa ng liwanag ang buwan. Liwanag ng araw ang nagpapakinang dito.') },
          { ch: '&#11088;', x: 36, y: 16, s: 44, ok: true, say: B('A star is a far-away sun. It makes light.', 'Ang bituin ay malayong araw. Gumagawa ito ng liwanag.') },
          { ch: firefly, x: 62, y: 36, s: 56, ok: true, say: B('A firefly makes its own tiny light!', 'Gumagawa ng sariling munting liwanag ang alitaptap!') },
          { ch: mirror, x: 88, y: 50, s: 70, say: B('A mirror only bounces light back.', 'Pinatatalbog lang ng salamin ang liwanag.') },
          { ch: '&#128294;', x: 16, y: 80, s: 56, ok: true, say: B('A flashlight makes light.', 'Gumagawa ng liwanag ang flashlight.') },
          { ch: A.rock, x: 40, y: 84, s: 56, say: B('A stone makes no light.', 'Hindi gumagawa ng liwanag ang bato.') },
          { ch: '&#128293;', x: 66, y: 80, s: 56, ok: true, say: B('Fire makes light and heat. Never touch it!', 'Gumagawa ng liwanag at init ang apoy. Huwag itong hahawakan!') }
        ],
        note: ['light', B('The sun, stars, fire and lamps make light. The moon only bounces it.', 'Gumagawa ng liwanag ang araw, bituin, apoy at ilaw. Pinatatalbog lang ito ng buwan.')]
      }),

      S.lab({
        ask: B('Tala is a tarsier with huge eyes. When does a tarsier hunt for food?', 'Si Tala ay tarsier na may malalaking mata. Kailan naghahanap ng pagkain ang tarsier?'),
        opts: [B('In the day', 'Sa araw'), B('At night', 'Sa gabi')], right: 1,
        tryLabel: B('Watch all day and night', 'Manood buong araw at gabi'),
        view: function () {
          var tala = '<span style="display:inline-block;width:1em;height:1em">' + Island.art.tala.replace('width="150" height="150"', 'style="width:1em;height:1em"') + '</span>';
          return sp('&#127795;', 22, 44, { s: 150 }) + sp('&#128028;', 80, 80, { s: 40 }) +
            sp(box(720, 300, 'background:#16203a'), 50, 50, { s: 20, st: 'opacity:0', to: 'opacity:.6' }) +
            sp('&#128164;', 36, 22, { s: 40, to: 'opacity:0' }) + sp('&#127769;', 86, 18, { s: 50, st: 'opacity:0', to: 'opacity:1' }) +
            sp(tala, 26, 44, { s: 70, to: 'left:72%;top:76%', st: '-webkit-transition-delay:1.4s;transition-delay:1.4s;' });
        },
        wait: 3600,
        see: B('Tala sleeps all day and hunts at night. Big eyes catch more light in the dark.', 'Tulog si Tala buong araw at naghahanap ng pagkain sa gabi. Mas maraming liwanag ang nasasalo ng malalaking mata.'),
        note: ['night', B('Some animals are awake at night. Big eyes help them see in the dark.', 'May mga hayop na gising sa gabi. Tumutulong ang malalaking mata para makakita sa dilim.')]
      }),

      S.imagine(A.e('&#127749;'), 'Imagine the sun did not rise tomorrow. What would happen in the garden?', 'Isipin mong hindi sumikat ang araw bukas. Ano ang mangyayari sa hardin?', [
        ['It would be dark', 'Magiging madilim', 'Yes. The sun is our biggest light.', 'Oo. Ang araw ang pinakamalaking ilaw natin.'],
        ['It would get cold', 'Lalamig', 'Yes. The sun gives heat too.', 'Oo. Nagbibigay din ng init ang araw.'],
        ['Plants could not make food', 'Hindi makagagawa ng pagkain ang halaman', 'Yes! Leaves need sunlight. You remembered!', 'Oo! Kailangan ng dahon ang sikat ng araw. Natandaan mo!']
      ]),

      S.story('Ulap', A.ulap(3, true), 'Araw warmed the sea all day. So many tiny drops flew up to me. I feel heavy... I think I can rain!', 'Pinainit ni Araw ang dagat buong araw. Napakaraming patak ang lumipad papunta sa akin. Bumibigat ako... Kaya ko na yatang umulan!')
    ]
  });
}());
