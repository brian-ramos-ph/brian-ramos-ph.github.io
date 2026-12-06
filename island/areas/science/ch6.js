/* Garden and Sky, chapter 6: Push and Pull. Forces: push, pull, bigger and smaller pushes,
   heavy and light, rough and smooth ground, gravity, magnets. */
(function () {
  var S = Island.sci, B = S.B, A = S.art, sp = S.sp, tf = S.tf, T = Island.t, E = Island.esc;
  var slow = '-webkit-transition-duration:2.2s;transition-duration:2.2s;';
  var quick = '-webkit-transition-duration:.5s;transition-duration:.5s;';
  function cart(full) {
    return S.svg('50 36', 1.4, 1, (full ? '<g fill="#7a5230"><circle cx="16" cy="12" r="7"/><circle cx="30" cy="12" r="7"/><circle cx="23" cy="6" r="6"/></g>' : '') +
      '<path d="M5 14 H41 L37 28 H9 Z" fill="#c2703d"/><path d="M41 15 L49 9" stroke="#7a5230" stroke-width="2.5"/><circle cx="14" cy="30" r="5" fill="#444"/><circle cx="32" cy="30" r="5" fill="#444"/>');
  }
  var jars = S.svg('50 36', 1.4, 1, '<g fill="#6cc3e8" stroke="#2f8fd6"><rect x="11" y="3" width="9" height="12" rx="3"/><rect x="25" y="3" width="9" height="12" rx="3"/></g>' +
    '<path d="M5 14 H41 L37 28 H9 Z" fill="#c2703d"/><circle cx="14" cy="30" r="5" fill="#444"/><circle cx="32" cy="30" r="5" fill="#444"/>');
  var board = S.svg('50 18', 1.6, 0.58, '<path d="M2 4 Q4 9 10 9 H40 Q46 9 48 4" stroke="#e05a7a" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="13" cy="14" r="3.5" fill="#444"/><circle cx="37" cy="14" r="3.5" fill="#444"/>');
  var magnet = S.svg('40 40', 1, 1, '<path d="M6 4 V22 Q6 36 20 36 Q34 36 34 22 V4 H25 V22 Q25 27 20 27 Q15 27 15 22 V4 Z" fill="#e5484d"/><rect x="6" y="4" width="9" height="8" fill="#d5d9dc"/><rect x="25" y="4" width="9" height="8" fill="#d5d9dc"/>');
  var needle = S.svg('40 10', 1, 0.25, '<path d="M2 5 H36" stroke="#8d9499" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="35" cy="5" rx="3.5" ry="2" fill="none" stroke="#8d9499" stroke-width="1.5"/>');
  var nail = S.svg('40 12', 1, 0.3, '<path d="M4 6 H36 L39 6" stroke="#6f777d" stroke-width="3.5" stroke-linecap="round"/><path d="M4 1 V11" stroke="#6f777d" stroke-width="3.5" stroke-linecap="round"/>');
  var vball = S.svg('30 30', 1, 1, '<circle cx="15" cy="15" r="13" fill="#fff" stroke="#2f8fd6" stroke-width="2"/><path d="M4 9 Q15 14 26 9 M15 2 Q10 15 15 28 M5 22 Q16 16 27 20" stroke="#f2c81d" stroke-width="2" fill="none"/>');
  function tri(w, h) { return '<i style="display:block;width:0;height:0;border-left:' + w + 'px solid #b08d57;border-top:' + h + 'px solid transparent"></i>'; }
  function blob(w, css) { return '<i style="display:block;width:' + w + 'px;height:' + w + 'px;border-radius:50%;' + css + '"></i>'; }
  var tala = '<span style="display:inline-block;width:1em;height:1em">' + Island.art.tala.replace('width="150" height="150"', 'style="width:1em;height:1em"') + '</span>';

  /* Push or pull the cart to the flag. */
  var levels = [
    { c: 2, f: 5, ask: B('The cart must reach the flag. Will you PUSH it away from you, or PULL it to you?', 'Dapat makarating ang kariton sa bandila. ITUTULAK mo ba palayo, o HIHILAHIN palapit?') },
    { c: 5, f: 2, ask: B('Now the flag is behind you! How will you move the cart?', 'Nasa likod mo na ang bandila! Paano mo igagalaw ang kariton?') },
    { c: 3, f: 6, ask: B('One more trip. Push or pull?', 'Isa pang biyahe. Tulak o hila?') }
  ];
  function X(i) { return 8 + i * 14; }
  var pushPull = S.scene(function (el, api) {
    var r = 0, c, busy = false;
    function place() { S.$('sciC').style.left = X(c) + '%'; S.$('sciH').style.left = X(c - 1) + '%'; }
    function draw() {
      c = levels[r].c;
      S.shell(el, levels[r].ask,
        sp('&#128681;', X(levels[r].f), 46, { s: 50 }) + sp(jars, X(c), 76, { s: 54, id: 'sciC', st: quick }) + sp(Island.heroSvg(Island.state.hero, 70), X(c - 1), 70, { s: 20, id: 'sciH', st: quick }),
        null, '<button class="btn opt sci-o" data-act="pp" data-i="-1">&#11013; ' + E(T(B('PULL', 'HILA'))) + '</button><button class="btn opt sci-o" data-act="pp" data-i="1">' + E(T(B('PUSH', 'TULAK'))) + ' &#10145;</button>');
    }
    api.on('pp', function (b) {
      var d = +b.getAttribute('data-i');
      if (busy) { return; }
      if (c + d < 1 || c + d > 6) { S.wiggle(b, 'sci-no'); S.fb(B('No more room that way!', 'Wala nang lugar diyan!'), false); return; }
      c += d; place();
      if (c === levels[r].f) {
        busy = true;
        S.fb(B('The cart is at the flag!', 'Nasa bandila na ang kariton!'), true);
        S.later(el, 1600, function () {
          busy = false; r++;
          if (r < levels.length) { draw(); }
          else { r = levels.length - 1; busy = true; S.ctl(''); S.ask(B('You moved the cart with pushes and pulls!', 'Naigalaw mo ang kariton gamit ang tulak at hila!')); S.fin(pushPull.note, true); }
        });
      } else {
        S.fb(d > 0 ? B('Push! The cart moves away from you.', 'Tulak! Lumalayo sa iyo ang kariton.') : B('Pull! The cart comes toward you.', 'Hila! Lumalapit sa iyo ang kariton.'), true);
      }
    });
    draw();
  }, ['pushpull', B('A push moves a thing away. A pull brings it closer.', 'Ang tulak ay nagpapalayo sa bagay. Ang hila ay nagpapalapit.')]);

  /* Volleyball: how hard should you hit so the ball reaches Tala? */
  var POW = [B('Gentle', 'Mahina'), B('Medium', 'Katamtaman'), B('Strong', 'Malakas')], PX = [40, 62, 84], spots = [1, 2, 0];
  var serve = S.scene(function (el, api) {
    var r = 0, busy = false, i, c = '';
    for (i = 0; i < 3; i++) { c += '<button class="btn opt sci-o" data-act="hit" data-i="' + i + '">' + E(T(POW[i])) + '</button>'; }
    S.shell(el, B('Hit the ball to Tala. How hard a push does it need?', 'Ihampas ang bola kay Tala. Gaano kalakas na tulak ang kailangan?'),
      sp(Island.heroSvg(Island.state.hero, 80), 8, 70, { s: 20 }) + sp(tala, PX[spots[0]], 70, { s: 76, id: 'sciTa', st: quick }) +
      sp(vball, 16, 62, { s: 40, id: 'sciBall', st: '-webkit-transition:left 1s linear;transition:left 1s linear;' }), null, c);
    api.on('hit', function (b) {
      var n = +b.getAttribute('data-i'), ball = S.$('sciBall'), want = spots[r];
      if (busy) { return; }
      busy = true;
      S.speak(T(POW[n]));
      ball.firstChild.className = 'sci-in';
      window.setTimeout(function () { ball.firstChild.className = 'sci-in sci-arc'; ball.style.left = (PX[n] - (n === want ? 5 : 0)) + '%'; }, 30);
      S.later(el, 1150, function () {
        if (n === want) {
          r++;
          S.fb(r < 3 ? B('Tala caught it! Now Tala moves.', 'Nasalo ni Tala! Lilipat naman si Tala.') : B('Tala caught it!', 'Nasalo ni Tala!'), true);
        } else {
          S.fb(n < want ? B('Too short! It needs a bigger push.', 'Kulang! Kailangan ng mas malakas na tulak.') : B('Too far! It needs a smaller push.', 'Sobra! Kailangan ng mas mahinang tulak.'), false);
        }
        S.later(el, 1300, function () {
          if (r > 2) { S.ctl(''); S.ask(B('Gentle, medium, strong: you chose the right push each time!', 'Mahina, katamtaman, malakas: tama ang piniling tulak mo!')); S.fin(serve.note, true); return; }
          ball.style.cssText += ';-webkit-transition:none;transition:none;left:16%';
          S.$('sciTa').style.left = PX[spots[r]] + '%';
          window.setTimeout(function () { ball.style.cssText += ';-webkit-transition:left 1s linear;transition:left 1s linear'; busy = false; }, 60);
        });
      });
    });
  }, ['force', B('A bigger push makes a thing go farther and faster.', 'Mas malakas na tulak, mas malayo at mas mabilis ang takbo.')]);

  var lanes = 'linear-gradient(#cfe9f5 0,#cfe9f5 18%,#c9ccd0 18%,#c9ccd0 58%,#8ccf7e 58%)';

  S.chapter({
    id: 'forces',
    title: B('Push and Pull', 'Tulak at Hila'),
    scenes: [
      S.story('Kiko', A.kiko, 'Ungaa! The cart of water jars is stuck. The far garden is so thirsty!', 'Ungaa! Hindi umuusad ang kariton ng mga banga ng tubig. Uhaw na uhaw ang malayong hardin!'),
      pushPull,

      S.lab({
        ask: B('Same push for both carts. One is empty. One is full of coconuts. Which rolls farther?', 'Parehong lakas ng tulak. Walang laman ang isa. Puno ng niyog ang isa. Alin ang mas malayo ang mararating?'),
        opts: [B('Empty cart', 'Walang laman'), B('Full cart', 'Punong kariton'), B('The same', 'Pareho')], right: 0,
        tryLabel: B('Push!', 'Itulak!'), bg: 'linear-gradient(#cfe9f5 0,#cfe9f5 20%,#d9c9a3 20%)',
        view: function () {
          return sp(cart(false), 14, 42, { s: 56, to: 'left:84%', st: slow }) + sp(cart(true), 14, 80, { s: 56, to: 'left:42%', st: slow });
        },
        wait: 2800,
        see: B('The empty cart rolled far. The heavy cart stopped early.', 'Malayo ang narating ng walang laman. Maagang huminto ang mabigat na kariton.'),
        note: ['heavy', B('Heavy things need a bigger push to move.', 'Kailangan ng mas malakas na tulak ang mabibigat na bagay.')]
      }),

      S.story('Lola Ising', A.lola, 'Oh dear! My sewing things fell in the grass. Tala says a magnet can pull without touching!', 'Naku! Nahulog sa damuhan ang mga gamit ko sa pananahi. Sabi ni Tala, kayang humila ng magnet kahit hindi dumidikit!'),

      S.find({
        ask: B('Hold the magnet over the grass. Tap the things you think it will pull.', 'Itapat ang magnet sa damuhan. Pindutin ang mga bagay na sa tingin mo ay hihilahin nito.'),
        end: B('The magnet pulled the needle, the nail and the paper clip!', 'Hinila ng magnet ang karayom, pako at paper clip!'),
        bg: 'linear-gradient(#cfe9f5 0,#cfe9f5 40%,#8ccf7e 40%)', extra: sp(magnet, 50, 18, { s: 80 }),
        items: [
          { ch: needle, x: 12, y: 66, s: 60, ok: true, to: 'left:42%;top:36%', say: B('Zip! The steel needle jumps to the magnet.', 'Zip! Tumalon sa magnet ang karayom na bakal.') },
          { ch: '&#127811;', x: 26, y: 84, s: 46, say: B('The leaf stays. A magnet does not pull leaves.', 'Hindi gumalaw ang dahon. Hindi ito hinihila ng magnet.') },
          { ch: nail, x: 40, y: 66, s: 60, ok: true, to: 'left:50%;top:40%', say: B('Zip! The iron nail jumps to the magnet.', 'Zip! Tumalon sa magnet ang pakong bakal.') },
          { ch: A.rock, x: 56, y: 84, s: 50, say: B('The stone stays. It has no iron to pull.', 'Hindi gumalaw ang bato. Walang bakal ito.') },
          { ch: '&#128206;', x: 70, y: 66, s: 46, ok: true, to: 'left:58%;top:36%', say: B('Zip! The steel paper clip jumps up.', 'Zip! Tumalon ang paper clip na bakal.') },
          { ch: '&#128095;', x: 88, y: 82, s: 46, say: B('The rubber shoe stays.', 'Hindi gumalaw ang sapatos na goma.') }
        ],
        note: ['magnet', B('A magnet pulls things made of iron and steel.', 'Hinihila ng magnet ang mga bagay na gawa sa bakal.')]
      }),

      S.story('Buboy', A.buboy, 'Break time! Let us play volleyball. Tala will catch.', 'Pahinga muna! Mag-volleyball tayo. Si Tala ang sasalo.'),
      serve,

      S.lab({
        ask: B('Same push. One skateboard rolls on smooth cement. One rolls on grass. Which goes farther?', 'Parehong tulak. Sa makinis na semento ang isang skateboard. Sa damuhan ang isa. Alin ang mas malayo?'),
        opts: [B('On cement', 'Sa semento'), B('On grass', 'Sa damuhan'), B('The same', 'Pareho')], right: 0, bg: lanes,
        tryLabel: B('Push!', 'Itulak!'),
        view: function () {
          return sp(board, 12, 44, { s: 54, to: 'left:86%', st: slow }) + sp(board, 12, 82, { s: 54, to: 'left:36%', st: slow });
        },
        wait: 2800,
        see: B('The one on cement went far. The grass slowed the wheels.', 'Malayo ang narating sa semento. Pinabagal ng damo ang mga gulong.'),
        note: ['rough', B('Rough ground slows things down. Smooth ground lets them roll.', 'Pinababagal ng magaspang na daan ang takbo. Mabilis sa makinis na daan.')]
      }),

      S.lab({
        ask: B('Two ramps: one low, one high. Which skateboard will roll farther?', 'Dalawang rampa: mababa at mataas. Aling skateboard ang mas malayo ang mararating?'),
        opts: [B('From the low ramp', 'Mula sa mababa'), B('From the high ramp', 'Mula sa mataas'), B('The same', 'Pareho')], right: 1,
        bg: 'linear-gradient(#cfe9f5 0,#cfe9f5 46%,#c9ccd0 46%,#c9ccd0 52%,#cfe9f5 52%,#cfe9f5 94%,#c9ccd0 94%)',
        tryLabel: B('Let go!', 'Bitawan!'),
        view: function () {
          return sp(tri(110, 26), 9, 41, { s: 20 }) + sp(tri(110, 80), 9, 77, { s: 20 }) +
            sp(board, 6, 31, { s: 44, to: 'left:44%;top:41%', st: slow }) + sp(board, 6, 60, { s: 44, to: 'left:88%;top:89%', st: slow });
        },
        wait: 2800,
        see: B('The skateboard from the high ramp rolled faster and farther.', 'Mas mabilis at mas malayo ang skateboard mula sa mataas na rampa.'),
        note: ['ramp', B('A higher start gives a faster ride down.', 'Mas mataas na simula, mas mabilis ang pagbaba.')]
      }),

      S.lab({
        ask: B('Tala drops a big coconut and a tiny calamansi at the same time. Which lands first?', 'Sabay na binitawan ni Tala ang malaking niyog at maliit na kalamansi. Alin ang unang babagsak?'),
        opts: [B('The coconut', 'Ang niyog'), B('The calamansi', 'Ang kalamansi'), B('Both together', 'Sabay sila')], right: 2,
        tryLabel: B('Drop them!', 'Bitawan!'),
        view: function () {
          var fall = '-webkit-transition:top 1.1s ease-in;transition:top 1.1s ease-in;';
          return sp('&#127796;', 12, 42, { s: 150 }) + sp(A.coconut, 40, 14, { s: 60, to: 'top:86%', st: fall }) +
            sp(blob(22, 'background:#7bc043'), 62, 14, { s: 20, to: 'top:90%', st: fall });
        },
        wait: 2200,
        see: B('Thump! They landed together.', 'Blag! Sabay silang bumagsak.'),
        note: ['gravity', B('The Earth pulls everything down. This pull is called gravity.', 'Hinihila ng mundo pababa ang lahat ng bagay. Grabidad ang tawag dito.')]
      }),

      S.imagine(A.e('&#127880;'), 'Imagine there was no gravity in the garden. What would happen?', 'Isipin mong walang grabidad sa hardin. Ano ang mangyayari?', [
        ['The water would float away', 'Lulutang palayo ang tubig', 'Yes! Nothing would pull the water down.', 'Oo! Walang hihila sa tubig pababa.'],
        ['I could jump very high', 'Makatatalon ako nang napakataas', 'Yes! And you would not come back down.', 'Oo! At hindi ka na bababa.'],
        ['The ball would never land', 'Hindi na babagsak ang bola', 'Yes! Gravity is what brings the ball down.', 'Oo! Grabidad ang nagpapabagsak sa bola.']
      ]),

      S.story('Ulap', A.ulap(2, true), 'Whee! The wind pushes me across the sky. Oh! Something bright is hiding behind me...', 'Yehey! Itinutulak ako ng hangin sa langit. Aba! May maliwanag na nagtatago sa likod ko...')
    ]
  });
}());
