/* The Plaza, chapter 3: throwing and catching, rhythm and coordination, taking turns. */
(function () {
  var P = Island.plaza, S = P.s, Q = P.q;
  var PADS = [
    { e: '&#128079;', a: 'clap', en: 'Clap', fil: 'Palakpak' },
    { e: '&#128099;', a: 'stomp', en: 'Stomp', fil: 'Padyak' },
    { e: '&#9995;', a: 'pat', en: 'Pat knees', fil: 'Tapik-tuhod' }
  ];
  P.chapter({
    id: 'catch',
    title: { en: 'Throw, Catch, Clap', fil: 'Hagis, Salo, Palakpak' },
    scenes: [
      P.view({ who: 'Tala', lit: 2,
        en: 'Someone new runs into the plaza. It is Amihan, and she is fast!',
        fil: 'May bagong tumatakbo papasok sa plasa. Si Amihan iyon, at ang bilis niya!' }),
      S('Amihan', P.art.amihan,
        'I found the old box of balls! Me first! Me first!',
        'Nakita ko ang lumang kahon ng mga bola! Ako muna! Ako muna!'),
      P.turns({ en: 'Everyone gets 2 turns. Tap who should get the ball next.',
        fil: 'Lahat ay may 2 pagkakataon. Pindutin kung sino ang dapat sumunod sa bola.' }),
      P.im(P.art.amihan, 'Imagine nobody took turns in a game. What would happen?',
        'Isipin mong walang nagbibigayan sa laro. Ano kaya ang mangyayari?', [
          ['Some friends would feel sad', 'Malulungkot ang ibang kaibigan', 'Yes. Waiting and never playing feels bad.', 'Oo. Malungkot maghintay nang hindi nakakalaro.'],
          ['The game would stop', 'Titigil ang laro', 'True. A game needs everyone.', 'Tama. Kailangan ng laro ang lahat.'],
          ['There would be a fight', 'Magkakaaway', 'That can happen. Taking turns keeps friends.', 'Puwede iyan. Nananatiling magkaibigan kapag nagbibigayan.']
        ]),
      P.check(),
      Q({ id: 'toss', a: 'toss', reps: 10,
        en: 'Roll two socks into a ball. Toss it up and catch it.',
        fil: 'Bilugin ang dalawang medyas para maging bola. Ihagis pataas at saluhin.',
        ien: 'Low ceiling? Toss it only as high as your nose.',
        ifil: 'Mababa ang kisame? Ihagis lang hanggang ilong mo.',
        yes: ['Tip: watch the ball all the way into your hands.', 'Payo: sundan ng tingin ang bola hanggang sa kamay mo.'] }),
      Q({ id: 'tossclap', a: 'tossclap', reps: 5,
        en: 'Toss, clap, catch! Can you clap two times before you catch?',
        fil: 'Hagis, palakpak, salo! Kaya mo bang pumalakpak nang dalawa bago sumalo?',
        ien: 'Sit on the floor and toss low.', ifil: 'Umupo sa sahig at ihagis nang mababa.' }),
      Q({ id: 'basket', a: 'throw', best: 'basket', max: 10,
        en: 'Put a box or basket 3 big steps away. Throw your sock ball in. Try 10 throws.',
        fil: 'Maglagay ng kahon o basket na 3 malaking hakbang ang layo. Ihagis doon ang bolang medyas. 10 hagis.',
        ien: 'Small space? Sit and throw from 1 step away.',
        ifil: 'Maliit ang lugar? Umupo at ihagis mula sa 1 hakbang.' }),
      P.simon({ who: 'Lolo Berto', pads: PADS, rounds: [[0, 0, 1], [0, 2, 0, 1], [2, 2, 0, 1, 1]],
        en: 'This is the old plaza beat. Watch, then tap it back to me.',
        fil: 'Ito ang lumang kumpas ng plasa. Panoorin, tapos ulitin mo sa akin.' }),
      Q({ id: 'beat', a: 'clap', reps: 4,
        en: 'Now play the beat with your body: clap, clap, stomp!',
        fil: 'Ngayon, gawin ang kumpas gamit ang katawan: palakpak, palakpak, padyak!',
        ien: 'Neighbors below? Tap your toes instead of stomping.',
        ifil: 'May tao sa ibaba? Itapik ang daliri ng paa sa halip na pumadyak.' }),
      Q({ id: 'cross', a: 'cross', reps: 10,
        en: 'Touch your right hand to your left knee. Then switch sides. Go slowly.',
        fil: 'Idikit ang kanang kamay sa kaliwang tuhod. Tapos magpalit. Dahan-dahan lang.',
        ien: 'You can do this sitting on a chair.', ifil: 'Puwede itong gawin nang nakaupo sa silya.',
        yes: ['Both sides of your brain just worked as a team!', 'Nagtulungan ang dalawang panig ng utak mo!'] }),
      Q({ id: 'partner', a: 'partner', ia: 'toss', reps: 10,
        en: 'Find a partner. Toss and catch 10 times. Take turns throwing first.',
        fil: 'Humanap ng kapareha. Maghagisan at magsaluhan nang 10 beses. Magsalitan kung sino ang mauuna.',
        ien: 'No partner now? Toss from one hand to your other hand.',
        ifil: 'Walang kapareha ngayon? Ihagis mula sa isang kamay papunta sa kabila.' }),
      S('Amihan', P.art.amihan,
        'Taking turns is more fun. Nobody has to sit and watch!',
        'Mas masaya pala kapag nagbibigayan. Walang nakaupo lang at nanonood!'),
      P.book({ lit: 3 })
    ]
  });
}());
