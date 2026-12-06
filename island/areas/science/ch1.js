/* Garden and Sky, chapter 1: The Sleeping Garden. Living and non-living things. */
(function () {
  var S = Island.sci, B = S.B, A = S.art, sp = S.sp, tf = S.tf;
  var late = '-webkit-transition-delay:.9s;transition-delay:.9s;';

  S.chapter({
    id: 'alive',
    title: B('The Sleeping Garden', 'Ang Natutulog na Hardin'),
    scenes: [
      S.story('Tala', A.e('&#127807;'), 'This is the garden, {name}. Oh no! It is all gray and sleepy.', 'Ito ang hardin, {name}. Naku! Kulay-abo ito at inaantok.'),
      S.story('Lola Ising', A.lola, 'I am Lola Ising. My garden will not wake up. Can a young scientist help me?', 'Ako si Lola Ising. Ayaw gumising ng hardin ko. Matutulungan ba ako ng isang batang siyentipiko?'),
      S.story('Tala', A.book, 'A scientist guesses, tries, looks, and tells why. Here is your notebook!', 'Ang siyentipiko ay humuhula, sumusubok, tumitingin, at nagsasabi kung bakit. Heto ang kuwaderno mo!'),

      S.find({
        ask: B('Tap everything that is ALIVE to wake it up.', 'Pindutin ang lahat ng MAY BUHAY para gisingin ito.'),
        end: B('All the living things are awake!', 'Gising na ang lahat ng may buhay!'),
        bg: S.BG.gray, gray: true,
        items: [
          { ch: '&#127795;', x: 14, y: 40, s: 84, ok: true, say: B('The tree is alive. It grows taller every year.', 'May buhay ang puno. Tumataas ito taon-taon.') },
          { ch: '&#127802;', x: 33, y: 72, ok: true, say: B('The gumamela is alive. It drinks water and grows.', 'May buhay ang gumamela. Umiinom ito ng tubig at lumalaki.') },
          { ch: A.rock, x: 50, y: 84, s: 60, say: B('A stone does not eat, breathe or grow. It is not alive.', 'Ang bato ay hindi kumakain, humihinga o lumalaki. Wala itong buhay.') },
          { ch: '&#128056;', x: 66, y: 74, ok: true, say: B('The frog is alive. It hops, eats and breathes.', 'May buhay ang palaka. Tumatalon, kumakain at humihinga ito.') },
          { ch: '&#9917;', x: 85, y: 84, s: 46, say: B('A ball moves only when you kick it. It is not alive.', 'Gumagalaw lang ang bola kapag sinipa mo. Wala itong buhay.') },
          { ch: '&#128027;', x: 47, y: 44, s: 46, ok: true, say: B('The caterpillar is alive. It eats leaves and grows.', 'May buhay ang higad. Kumakain ito ng dahon at lumalaki.') },
          { ch: '&#128082;', x: 68, y: 30, s: 50, say: B('A hat does not grow or eat. It is not alive.', 'Ang sombrero ay hindi lumalaki o kumakain. Wala itong buhay.') },
          { ch: '&#128020;', x: 88, y: 50, ok: true, say: B('The hen is alive. Her eggs hatch into chicks.', 'May buhay ang inahin. Napipisa ang mga itlog niya at nagiging sisiw.') }
        ]
      }),

      S.lab({
        ask: B('Lola waters a seed and a small stone. Which one will grow?', 'Diniligan ni Lola ang isang buto at isang maliit na bato. Alin ang tutubo?'),
        opts: [B('The seed', 'Ang buto'), B('The stone', 'Ang bato'), B('Both', 'Pareho')], right: 0,
        tryLabel: B('Water them and wait', 'Diligan at maghintay'),
        view: function () {
          return sp(A.pot, 30, 80, { s: 90 }) + sp(A.pot, 70, 80, { s: 90 }) +
            sp(A.seed, 30, 60, { s: 26, to: 'opacity:0', st: late }) + sp(A.rock, 70, 62, { s: 30 }) +
            sp('&#127793;', 30, 50, { s: 70, ist: tf('scale(0)') + '-webkit-transform-origin:50% 100%;transform-origin:50% 100%;' + late, into: tf('scale(1)') }) +
            sp('&#128167;', 30, 8, { s: 34, to: 'top:58%;opacity:0' }) + sp('&#128167;', 70, 8, { s: 34, to: 'top:58%;opacity:0' });
        },
        wait: 2800,
        see: B('Look! The seed grew. The stone stayed the same.', 'Tingnan mo! Tumubo ang buto. Hindi nagbago ang bato.'),
        note: ['grow', B('Living things grow. Non-living things do not.', 'Lumalaki ang mga may buhay. Ang mga walang buhay ay hindi.')]
      }),

      S.lab({
        ask: B('Yummy leaves! Which one will go to the food by itself?', 'Masarap na dahon! Alin ang kusang pupunta sa pagkain?'),
        opts: [B('The snail', 'Ang suso'), B('The toy car', 'Ang laruang kotse'), B('Both', 'Pareho')], right: 0,
        tryLabel: B('Wait and watch', 'Maghintay at manood'),
        view: function () {
          return sp('&#127807;', 88, 40, { s: 60 }) + sp('&#127807;', 88, 82, { s: 60 }) +
            sp('&#128012;', 14, 42, { s: 60, to: 'left:74%', st: '-webkit-transition-duration:2.6s;transition-duration:2.6s;', ist: tf('scaleX(-1)') }) +
            sp('&#128663;', 14, 84, { s: 60, ist: tf('scaleX(-1)') });
        },
        wait: 3000,
        see: B('The snail went to eat. The toy car did not move.', 'Pumunta ang suso para kumain. Hindi gumalaw ang laruang kotse.'),
        note: ['move', B('Living things need food. They can move by themselves.', 'Kailangan ng pagkain ang mga may buhay. Kaya nilang gumalaw nang kusa.')]
      }),

      S.story('Lola Ising', A.lola, 'My baskets are mixed up! Help me sort: alive, or not alive?', 'Nagkahalo ang mga basket ko! Tulungan mo akong ayusin: may buhay o walang buhay?'),

      S.sort({
        ask: B('Is it alive? Tap the right basket.', 'May buhay ba ito? Pindutin ang tamang basket.'),
        end: B('All sorted! Thank you, scientist.', 'Ayos na lahat! Salamat, siyentipiko.'),
        bins: [{ ch: '&#128154;', name: B('Alive', 'May buhay') }, { ch: A.rock, name: B('Not alive', 'Walang buhay') }],
        items: [
          { ch: '&#128003;', name: B('carabao', 'kalabaw'), bin: 0, hint: B('A carabao eats grass and grows.', 'Kumakain ng damo at lumalaki ang kalabaw.') },
          { ch: '&#128095;', name: B('shoe', 'sapatos'), bin: 1, hint: B('A shoe does not eat or grow.', 'Hindi kumakain o lumalaki ang sapatos.') },
          { ch: '&#127796;', name: B('coconut tree', 'puno ng niyog'), bin: 0, hint: B('A tree grows and needs water.', 'Lumalaki ang puno at kailangan nito ng tubig.') },
          { ch: '&#128035;', name: B('chick', 'sisiw'), bin: 0, hint: B('A chick eats and grows into a hen.', 'Kumakain ang sisiw at nagiging inahin.') },
          { ch: '&#128690;', name: B('bike', 'bisikleta'), bin: 1, hint: B('A bike moves only when you pedal.', 'Gumagalaw lang ang bisikleta kapag pinadyak mo.') },
          { ch: '&#128031;', name: B('fish', 'isda'), bin: 0, hint: B('A fish swims, eats and breathes.', 'Lumalangoy, kumakain at humihinga ang isda.') },
          { ch: '&#9973;', name: B('boat', 'bangka'), bin: 1, hint: B('The wind pushes the boat. It does not eat.', 'Hangin ang tumutulak sa bangka. Hindi ito kumakain.') }
        ],
        note: ['alive', B('Living things eat, breathe, grow and have young.', 'Ang mga may buhay ay kumakain, humihinga, lumalaki at nagkakaanak.')]
      }),

      S.imagine(A.e('&#128170;'), 'Imagine a stone came alive. What would it need first?', 'Isipin mong nabuhay ang isang bato. Ano ang una nitong kakailanganin?', [
        ['Food and water', 'Pagkain at tubig', 'Yes! Every living thing needs food and water.', 'Oo! Kailangan ng bawat may buhay ang pagkain at tubig.'],
        ['Air to breathe', 'Hanging malalanghap', 'Yes! Living things need air.', 'Oo! Kailangan ng hangin ang mga may buhay.'],
        ['A safe home', 'Ligtas na tirahan', 'Yes! Living things need a place to live.', 'Oo! Kailangan ng tirahan ang mga may buhay.']
      ]),

      S.story('Ulap', A.ulap(0, false), 'Yawn... I am Ulap, the little cloud. I am too sleepy to make rain.', 'Haay... Ako si Ulap, ang munting ulap. Antok na antok ako para magpaulan.'),
      S.story('Tala', null, 'Fill your notebook, {name}! Your discoveries will give the sky the colors of the rainbow.', 'Punuin mo ang kuwaderno, {name}! Ibabalik ng mga natuklasan mo ang mga kulay ng bahaghari sa langit.')
    ]
  });
}());
