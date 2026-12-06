/* The Plaza, chapter 2: balance, jumping and landing softly, muscles and rest. */
(function () {
  var P = Island.plaza, S = P.s, Q = P.q;
  P.chapter({
    id: 'tree',
    title: { en: 'Stand Like a Tree', fil: 'Tumayo na Parang Puno' },
    scenes: [
      P.view({ who: 'Tala', lit: 1,
        en: 'The first lantern glows! Look, Miko came early to the plaza.',
        fil: 'Umiilaw na ang unang parol! Tingnan mo, maagang dumating si Miko sa plasa.' }),
      S('Miko', P.art.miko,
        'I always fall over, Coach. Everyone will laugh at me at the Games.',
        'Lagi akong natutumba, Coach. Pagtatawanan ako ng lahat sa Palaro.'),
      P.im(P.art.miko, 'Imagine you are Miko. What would help you feel brave?',
        'Isipin mong ikaw si Miko. Ano ang makatutulong para lumakas ang loob mo?', [
          ['A friend who practices with me', 'Kaibigang kasama kong mag-ensayo', 'Then let us practice together!', 'Kung gayon, sabay tayong mag-ensayo!'],
          ['Trying a little each day', 'Pagsubok nang paunti-unti araw-araw', 'Yes! Small steps make strong legs.', 'Oo! Lumalakas ang binti sa maliliit na hakbang.'],
          ['Someone who cheers for me', 'May nagpapalakas ng loob ko', 'I will cheer for you, Miko!', 'Ako ang magpapalakas ng loob mo, Miko!']
        ]),
      P.check(),
      Q({ id: 'warm', a: 'march', sec: 10,
        en: 'Warm up first, Coach! March in place and swing your arms.',
        fil: 'Warm-up muna, Coach! Mag-martsa sa puwesto at iugoy ang mga braso.',
        ien: 'March softly on one spot.', ifil: 'Mag-martsa nang marahan sa iisang puwesto.' }),
      Q({ id: 'tree', a: 'tree', sec: 10,
        en: 'Stand on one foot like a tree. Arms out. Then try the other foot.',
        fil: 'Tumayo sa isang paa na parang puno. Unat ang braso. Tapos sa kabilang paa naman.',
        ien: 'Wobbly? Touch a wall or a chair with one finger.',
        ifil: 'Umuuga ka? Humawak sa pader o upuan gamit ang isang daliri.',
        yes: ['Tip: look at one spot that does not move.', 'Payo: tumingin sa isang bagay na hindi gumagalaw.'] }),
      Q({ id: 'line', a: 'linewalk',
        en: 'Walk on a line, heel to toe. Use tape, a string, or a line on the floor.',
        fil: 'Lumakad sa linya, sakong sa daliri. Gumamit ng tape, tali, o guhit sa sahig.',
        ien: 'Short line? Walk it forward, then backward.',
        ifil: 'Maikli ang linya? Lakarin paharap, tapos paatras.' }),
      P.lab({ who: 'Miko', a: 'idle', cfg: { as: 'miko' },
        en: 'I want to jump! How should I land? Try each idea and watch me.',
        fil: 'Gusto kong tumalon! Paano ako dapat bumagsak? Subukan ang bawat isa at panoorin ako.',
        opts: [
          { en: 'Straight legs', fil: 'Tuwid ang binti', a: 'thud', cfg: { sad: 1 }, r: ['THUD! Ouch. That is hard on the knees.', 'BLAG! Aray. Masakit iyan sa tuhod.'] },
          { en: 'Looking at the sky', fil: 'Nakatingin sa langit', a: 'skyfall', cfg: { sad: 1 }, r: ['Whoa! Look where you land.', 'Naku! Tumingin sa babagsakan mo.'] },
          { en: 'Bent knees', fil: 'Baluktot ang tuhod', a: 'jump', ok: 1, r: ['Soft like a cat! Bent knees work like springs.', 'Malambot na parang pusa! Parang spring ang baluktot na tuhod.'] }
        ] }),
      Q({ id: 'jump', a: 'jump', ia: 'squat', reps: 8,
        en: 'Jump up and land softly. Bend your knees. Be quiet like a cat.',
        fil: 'Tumalon at bumagsak nang marahan. Baluktutin ang tuhod. Tahimik na parang pusa.',
        ien: 'No jumping inside? Do 8 slow squats.',
        ifil: 'Bawal tumalon sa loob? Mag-squat nang 8 beses, dahan-dahan.' }),
      Q({ id: 'frog', a: 'frog', ia: 'frogspot', reps: 5,
        en: 'Frog jumps! Squat low, then jump forward.',
        fil: 'Talon-palaka! Umupo nang mababa, tapos tumalon paharap.',
        ien: 'Jump on one spot, like a frog on one leaf.',
        ifil: 'Tumalon sa iisang puwesto, parang palaka sa iisang dahon.' }),
      P.im(P.still('jump', {}, 120, 0), 'Which part of you worked the hardest?',
        'Aling bahagi ng katawan mo ang pinakanagtrabaho?', [
          ['My legs', 'Mga binti ko', 'Yes! Your leg muscles pushed you up.', 'Oo! Itinulak ka pataas ng mga kalamnan sa binti.'],
          ['My tummy', 'Tiyan ko', 'True! Tummy muscles keep you steady.', 'Tama! Pinatatatag ka ng kalamnan sa tiyan.'],
          ['My heart', 'Puso ko', 'Yes! The heart is a muscle too.', 'Oo! Kalamnan din ang puso.']
        ]),
      Q({ id: 'rest', a: 'restdrink',
        en: 'Sit down. Breathe in slowly, breathe out. Drink some water.',
        fil: 'Umupo. Huminga nang malalim, tapos ibuga. Uminom ng tubig.',
        ien: 'Any cool, quiet corner is a good rest spot.',
        ifil: 'Kahit anong malamig at tahimik na sulok ay puwedeng pahingahan.',
        yes: ['Muscles grow stronger while you rest.', 'Lumalakas ang kalamnan habang nagpapahinga ka.'] }),
      P.sa('Miko', 'tree', { as: 'miko' },
        'Look, Coach! I am a tree! I did not know I could do this.',
        'Tingnan mo, Coach! Puno na ako! Hindi ko alam na kaya ko pala ito.'),
      P.book({ lit: 2 })
    ]
  });
}());
