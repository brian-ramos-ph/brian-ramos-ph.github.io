/* The Plaza, chapter 9: a new story begins. Friends from another island are coming.
   Quick feet: jump rope, piko (hopscotch), zigzag steps, breathing. */
(function () {
  var P = Island.plaza, S = P.s, Q = P.q;
  P.chapter({
    id: 'boat',
    title: { en: 'A Boat on the Sea', fil: 'Bangka sa Dagat' },
    scenes: [
      P.view({ who: 'Tala', lit: 8,
        en: 'Look at the sea, Coach! A boat is coming with a letter for you.',
        fil: 'Tingnan mo ang dagat, Coach! May bangkang paparating na may sulat para sa iyo.' }),
      S('Lolo Berto', P.art.lolo,
        'It is from Isla Hangin. They heard our songs! They want to visit for a Friendship Fiesta.',
        'Galing ito sa Isla Hangin. Narinig nila ang ating mga awit! Gusto nilang dumalaw para sa Pista ng Pagkakaibigan.'),
      P.band({ who: 'Amihan',
        en: 'Our team needs a color! Pick a headband for all of us.',
        fil: 'Kailangan ng kulay ng koponan natin! Pumili ng headband para sa ating lahat.' }),
      P.check(),
      Q({ id: 'rope', a: 'rope', ia: 'airrope', reps: 10,
        en: 'Jump rope! Turn the rope and hop over it with small jumps.',
        fil: 'Luksong lubid! Paikutin ang lubid at lundagan ito nang maliliit na talon.',
        ien: 'No rope or no room? Turn a pretend rope and hop softly.',
        ifil: 'Walang lubid o lugar? Paikutin ang kunwaring lubid at tumalon nang marahan.',
        yes: ['Small jumps save your energy.', 'Nakakatipid ng lakas ang maliliit na talon.'] }),
      Q({ id: 'piko', a: 'piko', reps: 3,
        en: 'Piko time! Make 3 boxes with tape or chalk. Hop on one foot, land on two, hop on one.',
        fil: 'Piko na! Gumawa ng 3 kahon gamit ang tape o tisa. Kandirit sa isang paa, dalawang paa, isang paa.',
        ien: 'Use 3 small towels or papers as boxes. Tape them so they do not slide.',
        ifil: 'Gumamit ng 3 maliit na tuwalya o papel bilang kahon. Idikit para hindi dumulas.' }),
      P.simon({ who: 'Miko', rounds: [[0, 2, 0], [2, 1, 0, 1], [0, 1, 2, 2, 0]],
        pads: [{ e: '&#11013;', a: 'zigzag', en: 'Left', fil: 'Kaliwa' }, { e: '&#11014;', a: 'cheer', en: 'Jump', fil: 'Talon' }, { e: '&#10145;', a: 'zigzag', en: 'Right', fil: 'Kanan' }],
        en: 'I made a quick-feet game! Watch my steps, then tap them back.',
        fil: 'Gumawa ako ng laro ng mabilis na paa! Panoorin ang hakbang ko, tapos ulitin.' }),
      Q({ id: 'zigzag', a: 'zigzag', reps: 6,
        en: 'Zigzag! Put 3 shoes in a row. Step quickly around them, left and right.',
        fil: 'Sigsag! Maghanay ng 3 sapatos. Humakbang nang mabilis paikot sa mga ito, kaliwa at kanan.',
        ien: 'Jump side to side over a line on the floor.',
        ifil: 'Tumalon pakaliwa at pakanan sa ibabaw ng guhit sa sahig.' }),
      P.lab({ who: 'Tala', a: 'hot', cfg: { as: 'miko', sweat: 0 },
        en: 'Miko is out of breath. What helps? Try each idea.',
        fil: 'Hinihingal si Miko. Ano ang makatutulong? Subukan ang bawat isa.',
        opts: [
          { en: 'Keep running', fil: 'Tumakbo pa rin', a: 'hot', cfg: { sweat: 1 }, r: ['He is getting more tired.', 'Lalo siyang napapagod.'] },
          { en: 'Hold his breath', fil: 'Pigilin ang hininga', a: 'hot', cfg: { sweat: 1 }, r: ['No! The body needs air.', 'Hindi! Kailangan ng katawan ang hangin.'] },
          { en: 'Slow breaths, hands up', fil: 'Mabagal na hinga, taas-kamay', a: 'breathe', ok: 1, r: ['In through the nose, out through the mouth. Better!', 'Pasok sa ilong, labas sa bibig. Mas mabuti na!'] }
        ] }),
      Q({ id: 'breathe', a: 'breathe', sec: 5,
        en: 'Breathe with me. Arms up, breathe in. Arms down, breathe out. Five slow breaths.',
        fil: 'Huminga kasabay ko. Taas ang braso, hinga. Baba ang braso, buga. Limang mabagal na hinga.',
        ien: 'You can do this sitting or lying down.', ifil: 'Puwede itong gawin nang nakaupo o nakahiga.',
        yes: ['Slow breathing calms your heart.', 'Pinakakalma ng mabagal na paghinga ang puso mo.'] }),
      P.im(P.art.miko, 'Imagine new children visit and you do not know them. What could you do first?',
        'Isipin mong may dumalaw na mga batang hindi mo kilala. Ano ang una mong puwedeng gawin?', [
          ['Smile and say hello', 'Ngumiti at bumati', 'A smile is the first pass in any game.', 'Ngiti ang unang pasa sa kahit anong laro.'],
          ['Ask them to play', 'Yayain silang maglaro', 'Yes! Games make fast friends.', 'Oo! Mabilis magkaibigan sa laro.'],
          ['Show them a game I know', 'Ituro ang larong alam ko', 'Good idea, Coach! Teaching is sharing.', 'Magandang ideya, Coach! Pagbabahagi ang pagtuturo.']
        ]),
      P.book({ lit: 9 })
    ]
  });
}());
