/* The Plaza, chapter 4: badminton in small steps, and playing safely in the heat. */
(function () {
  var P = Island.plaza, S = P.s, Q = P.q;
  var STEPS = [
    { e: '&#11013;', a: 'back', en: 'Back', fil: 'Atras' },
    { e: '&#11014;', a: 'ready', en: 'Middle', fil: 'Gitna' },
    { e: '&#10145;', a: 'lunge', en: 'Front', fil: 'Harap' }
  ];
  P.chapter({
    id: 'shuttle',
    title: { en: 'The Shuttle Flies', fil: 'Lumilipad ang Shuttlecock' },
    scenes: [
      P.view({ who: 'Tala', lit: 3,
        en: 'Lolo Berto opens a dusty bag. Rackets! And one white shuttlecock.',
        fil: 'Binuksan ni Lolo Berto ang maalikabok na bag. Mga raketa! At isang puting shuttlecock.' }),
      P.lab({ who: 'Lolo Berto', a: 'idle', cfg: { as: 'miko' },
        en: 'The sun is strong on our island. When should Miko play? Try each time.',
        fil: 'Malakas ang araw sa isla natin. Kailan dapat maglaro si Miko? Subukan ang bawat oras.',
        opts: [
          { e: '&#127749;', en: 'Early morning', fil: 'Maagang umaga', a: 'cheer', ok: 1, cfg: { sky: '#ffe9c9', sun: [36, 150] }, r: ['Cool air! A good time to play.', 'Malamig ang hangin! Magandang oras maglaro.'] },
          { e: '&#9728;&#65039;', en: 'Noon', fil: 'Tanghali', a: 'hot', cfg: { sky: '#fff3b0', sun: [100, 30] }, r: ['Too hot! At noon we rest in the shade.', 'Sobrang init! Sa tanghali, sa lilim tayo nagpapahinga.'] },
          { e: '&#127751;', en: 'Late afternoon', fil: 'Hapon na', a: 'cheer', ok: 1, cfg: { sky: '#ffd9c2', sun: [166, 150] }, r: ['The sun is low. A good time to play.', 'Mababa na ang araw. Magandang oras maglaro.'] }
        ] }),
      P.collect({ who: 'Lolo Berto',
        en: 'Pack the coach\'s bag for a hot day. Tap what we need.',
        fil: 'Ihanda ang bag ng coach para sa mainit na araw. Pindutin ang kailangan natin.',
        items: [
          { e: '&#128167;', en: 'Water', fil: 'Tubig', ok: 1, r: ['Water first, always!', 'Tubig muna, palagi!'] },
          { e: '&#128082;', en: 'Hat', fil: 'Sombrero', ok: 1, r: ['A hat is shade you can carry.', 'Ang sombrero ay lilim na nadadala mo.'] },
          { e: '&#127817;', en: 'Fruit', fil: 'Prutas', ok: 1, r: ['Juicy fruit gives energy.', 'Nagbibigay ng lakas ang makatas na prutas.'] },
          { e: '&#128085;', en: 'Dry shirt', fil: 'Tuyong damit', ok: 1, r: ['Good. Change when you are sweaty.', 'Ayos. Magpalit kapag pawisan ka na.'] },
          { e: '&#128098;', en: 'Boots', fil: 'Bota', r: ['Too hot and heavy for today!', 'Masyadong mainit at mabigat para ngayon!'] },
          { e: '&#127851;', en: 'Chocolate', fil: 'Tsokolate', r: ['It will melt in the sun!', 'Matutunaw iyan sa araw!'] }
        ] }),
      P.check(),
      Q({ id: 'grip', a: 'grip',
        en: 'Hold the racket like you are shaking a hand. Not too tight!',
        fil: 'Hawakan ang raketa na parang nakikipagkamay. Huwag masyadong mahigpit!',
        ien: 'No racket? Use a fan, a slipper, or a paper plate.',
        ifil: 'Walang raketa? Gumamit ng pamaypay, tsinelas, o platong papel.',
        yes: ['A soft grip lets your wrist move fast.', 'Mabilis gumalaw ang pulso kapag maluwag ang hawak.'] }),
      Q({ id: 'ready', a: 'ready', sec: 10,
        en: 'Ready position: feet apart, knees bent, racket up. Bounce on your toes.',
        fil: 'Handang posisyon: buka ang paa, baluktot ang tuhod, taas ang raketa. Tumalbog sa mga daliri ng paa.',
        ien: 'This fits anywhere. Bounce softly.', ifil: 'Kasya ito kahit saan. Tumalbog nang marahan.' }),
      P.simon({ who: 'Amihan', pads: STEPS, cfg: { racket: 1 }, rounds: [[2, 1, 0], [0, 1, 2, 1], [2, 1, 2, 1, 0]],
        en: 'Fast feet win in badminton! Watch my steps, then tap them back.',
        fil: 'Mabilis na paa ang panalo sa badminton! Panoorin ang mga hakbang ko, tapos ulitin.' }),
      Q({ id: 'chasse', a: 'chasse', reps: 5,
        en: 'Side-step to the right, then back to the middle. Then to the left.',
        fil: 'Humakbang pakanan, tapos balik sa gitna. Tapos pakaliwa naman.',
        ien: 'Tiny space? Take just one step each way.',
        ifil: 'Maliit ang lugar? Isang hakbang lang sa bawat panig.' }),
      Q({ id: 'lunge', a: 'lunge', reps: 5,
        en: 'Take a big step forward and reach with your racket. Then push back to ready.',
        fil: 'Humakbang nang malaki paharap at abutin ng raketa. Tapos bumalik sa handang posisyon.',
        ien: 'Take a smaller step and reach with your hand.',
        ifil: 'Mas maliit na hakbang lang, at abutin ng kamay.' }),
      Q({ id: 'swing', a: 'swing', reps: 8,
        en: 'Shadow swing! Reach high and swing over your head. First check: is anyone near?',
        fil: 'Kunwaring palo! Abutin sa itaas at ipalo sa ibabaw ng ulo. Tingnan muna: may tao bang malapit?',
        ien: 'Swing slowly with an empty hand.', ifil: 'Pumalo nang dahan-dahan, walang hawak.' }),
      Q({ id: 'tapup', a: 'tapup', ia: 'handtap', best: 'shuttle',
        en: 'Tap the shuttlecock up with your racket. How many taps in a row?',
        fil: 'Itapik pataas ang shuttlecock gamit ang raketa. Ilang sunod-sunod na tapik?',
        ien: 'Inside? Tap a balloon or a paper ball up with your hand.',
        ifil: 'Nasa loob? Itapik pataas ang lobo o bolang papel gamit ang kamay.' }),
      P.pk(null, 'Miko says, "I feel dizzy." What does the coach do?',
        'Sabi ni Miko, "Nahihilo ako." Ano ang gagawin ng coach?', [
          ['Stop. Sit in the shade and drink water.', 'Tumigil. Umupo sa lilim at uminom ng tubig.', 'Yes! Stop, cool down, and tell a grown-up.', 'Tama! Tumigil, magpalamig, at sabihin sa matanda.'],
          ['Run one more lap.', 'Tumakbo pa ng isang ikot.', 'No. Dizzy means stop right away.', 'Hindi. Kapag nahihilo, tumigil agad.'],
          ['Keep playing in the sun.', 'Maglaro pa rin sa araw.', 'No. The body is asking for rest.', 'Hindi. Humihingi ng pahinga ang katawan.']
        ]),
      P.sa('Miko', 'rest', { as: 'miko' },
        'I feel better in the shade. Today I made 3 taps. Tomorrow I will try for 4!',
        'Mas mabuti na ang pakiramdam ko sa lilim. 3 tapik ako ngayon. Bukas, susubukan ko ang 4!'),
      P.book({ lit: 4 })
    ]
  });
}());
