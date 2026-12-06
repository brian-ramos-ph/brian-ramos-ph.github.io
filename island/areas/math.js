/* Isla Liwanag - area: math (The Market). See ../BUILDING.md
   One continuing story: the quiet market wakes up, stall by stall, until Market Day.
   Grade 2 math done with the hands: count, pack tens, pay and give change, share, tell time, measure.
   The mini-games live in math/kit.js (Island.mathKit). Chapter ids are saved on the device: never rename. */
(function () {
  'use strict';
  var I = window.Island, K = I.mathKit, S = K.story, chapters = [];
  function x(en, fil) { return { en: en, fil: fil }; }
  function chapter(id, en, fil, scenes) { chapters.push({ id: id, title: x(en, fil), scenes: scenes }); }
  // If the page forgot the stylesheet, add it.
  (function () {
    var l = document.getElementsByTagName('link'), i, el;
    for (i = 0; i < l.length; i++) { if (String(l[i].href).indexOf('math.css') >= 0) { return; } }
    el = document.createElement('link'); el.rel = 'stylesheet'; el.href = 'css/math.css';
    document.getElementsByTagName('head')[0].appendChild(el);
  }());


  // The store in full color, drawn when shown so it has the roof the player chose.
  var shop = { toString: function () { return K.pic.store(false); } };

  /* ===== 1. The Quiet Store: counting, comparing, making ten, adding and taking away ===== */
  chapter('first-day', 'The Quiet Store', 'Ang Tahimik na Tindahan', [
    S('tala', K.pic.store(true), 'This is the market. It is so quiet! Nobody sells. Nobody buys.', 'Ito ang palengke. Ang tahimik dito! Walang nagtitinda. Walang bumibili.'),
    S('nena', null, 'I am Aling Nena. My little store lost its colors. Will you help me open it again?', 'Ako si Aling Nena. Nawalan ng kulay ang maliit kong tindahan. Tutulungan mo ba akong buksan ito ulit?'),
    K.tapAll({ who: 'nena', item: 'leaf', n: 9,
      text: x('Dry leaves are all over the floor. Tap each leaf to sweep it. Count them!', 'Maraming tuyong dahon sa sahig. Pindutin ang bawat dahon para walisin. Bilangin mo!'),
      win: x('9 leaves! The floor is clean now.', '9 na dahon! Malinis na ang sahig.') }),
    K.sort({ who: 'nena',
      text: x('The goods are mixed up. Tap the shelf where each one belongs.', 'Halo-halo ang mga paninda. Pindutin ang istante kung saan dapat ilagay ang bawat isa.'),
      bins: [{ id: 'f', label: x('Fruit', 'Prutas') }, { id: 'b', label: x('Bread', 'Tinapay') }, { id: 'c', label: x('Candy', 'Kendi') }],
      items: [{ art: 'banana', bin: 'f' }, { art: 'apple', bin: 'f' }, { art: 'pine', bin: 'f' }, { art: 'orange', bin: 'f' },
        { art: 'bread', bin: 'b' }, { art: 'pan', bin: 'b' }, { art: 'candy', bin: 'c' }, { art: 'lolli', bin: 'c' }, { art: 'choco', bin: 'c' }],
      win: x('Every shelf is neat. Thank you!', 'Maayos na ang bawat istante. Salamat!') }),
    S('sela', null, 'Is the store open? I am Lola Sela. I need eggs for my cooking.', 'Bukas na ba ang tindahan? Ako si Lola Sela. Kailangan ko ng itlog para sa lulutuin ko.'),
    K.count({ who: 'sela', wants: [{ item: 'egg', n: 6, pile: 12 }],
      text: x('Please put 6 eggs in my basket.', 'Pakilagay ng 6 na itlog sa basket ko.'),
      win: x('Six eggs. Just right! Thank you, {name}.', 'Anim na itlog. Tamang-tama! Salamat, {name}.') }),
    K.frame({ who: 'nena', a: 7,
      text: x('This tray holds 10 eggs. It has 7. Tap the empty places to fill it.', 'Kasya ang 10 itlog sa tray na ito. May 7 na. Pindutin ang mga bakanteng lugar para mapuno ito.'),
      ask: { text: x('How many eggs did you add?', 'Ilang itlog ang idinagdag mo?'), hint: x('Count the eggs with a yellow box.', 'Bilangin ang mga itlog na may dilaw na kahon.') },
      win: x('7 and 3 make 10. A full tray!', 'Ang 7 at 3 ay 10. Puno na ang tray!') }),
    K.count({ who: 'kiko', wants: [{ item: 'banana', n: 5, pile: 8 }, { item: 'apple', n: 3, pile: 6 }],
      text: x('Hi! I am Kiko. I want 5 bananas and 3 apples for my team.', 'Hi! Ako si Kiko. Gusto ko ng 5 saging at 3 mansanas para sa team ko.'),
      ask: { text: x('How many fruits are in the basket?', 'Ilang prutas ang nasa basket?') },
      win: x('5 + 3 = 8. Eight fruits for the team!', '5 + 3 = 8. Walong prutas para sa team!') }),
    K.take({ who: 'maya', o: 9, n: 4, item: 'pan', from: x('Tray', 'Bandehado'), to: x('Maya\'s bag', 'Supot ni Maya'),
      text: x('I am Maya. There are 9 pandesal. May I have 4, please?', 'Ako si Maya. May 9 na pandesal. Pabili po ng 4.'),
      ask: { text: x('How many pandesal are left on the tray?', 'Ilang pandesal ang natira sa bandehado?') },
      win: x('9 − 4 = 5. Five are left.', '9 − 4 = 5. Lima ang natira.') }),
    K.ask({ who: 'nena', text: x('Which jar has more candy? Tap it.', 'Aling garapon ang mas maraming kendi? Pindutin ito.'),
      options: [{ art: '<span class="mk-jar">' + K.units(12, 'candy') + '</span>', reply: x('Count again. One bag holds 10.', 'Bilangin ulit. 10 ang laman ng isang supot.') },
        { art: '<span class="mk-jar">' + K.units(15, 'candy') + '</span>', ok: true, reply: x('Yes! 15 is more than 12.', 'Tama! Mas marami ang 15 kaysa 12.') }] }),
    K.hop({ who: 'kiko', start: 6, delta: 7, jumps: [-1, 1],
      text: x('I will skate this bread to a house. I am at house 6. Move me 7 houses forward.', 'Ihahatid ko ang tinapay sakay ng skateboard. Nasa bahay 6 ako. Iabante mo ako ng 7 bahay.'),
      win: x('6 + 7 = 13. House 13! Thanks for the ride.', '6 + 7 = 13. Bahay 13! Salamat sa tulong.') }),
    K.stones({ who: 'nena', seq: [3, 8, 11, 14, 17, 20],
      text: x('Switch on the lights! Tap the numbers from smallest to biggest.', 'Buksan ang mga ilaw! Pindutin ang mga bilang mula pinakamaliit hanggang pinakamalaki.'),
      win: x('All the lights are on. The store shines!', 'Bukas na ang lahat ng ilaw. Ang liwanag ng tindahan!') }),
    K.paint({ who: 'nena', text: x('One last thing. Choose a new color for the store roof!', 'Isa na lang. Pumili ng bagong kulay para sa bubong ng tindahan!'),
      win: x('Beautiful! You can tap another color if you like.', 'Ang ganda! Puwede kang pumili ng iba kung gusto mo.') }),
    K.ask({ who: 'tala', open: true, fixed: true,
      text: x('The store is open again! Imagine you are Aling Nena. What would you do first?', 'Bukas na ulit ang tindahan! Isipin mong ikaw si Aling Nena. Ano ang una mong gagawin?'),
      options: [
        { label: x('Greet every customer', 'Batiin ang bawat mamimili'), reply: x('A warm hello makes people come back.', 'Babalik ang mga tao kapag masaya ang bati mo.') },
        { label: x('Sing a happy song', 'Kumanta ng masayang awit'), reply: x('The market loves music!', 'Mahilig sa musika ang palengke!') },
        { label: x('Give thanks to {name}', 'Magpasalamat kay {name}'), reply: x('She does thank you. Tomorrow, sacks of candy will come!', 'Nagpapasalamat nga siya. Bukas, darating ang mga sako ng kendi!') }] })
  ]);

  I.registerArea({
    id: 'math',
    name: { en: 'The Market', fil: 'Ang Palengke' },
    icon: '🍎',
    color: '#e8853a',
    intro: {
      en: 'The market went quiet. Help Aling Nena open her store and wake up every stall!',
      fil: 'Tumahimik ang palengke. Tulungan si Aling Nena na buksan ang tindahan at gisingin ang bawat puwesto!'
    },
    chapters: chapters
  });
}());
