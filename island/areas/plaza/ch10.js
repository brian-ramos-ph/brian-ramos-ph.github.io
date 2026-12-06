/* The Plaza, chapter 10: badminton, further. Serve, backhand, moving to the shuttle,
   a rally, and calling the lines honestly. */
(function () {
  var P = Island.plaza, S = P.s, Q = P.q;
  P.chapter({
    id: 'rally',
    title: { en: 'Rally!', fil: 'Rally!' },
    scenes: [
      P.view({ who: 'Tala', lit: 9,
        en: 'The children of Isla Hangin love badminton. Let us get ready for them!',
        fil: 'Mahilig sa badminton ang mga bata ng Isla Hangin. Maghanda tayo para sa kanila!' }),
      P.check(),
      Q({ id: 'ready', a: 'chasse', sec: 10,
        en: 'Warm up with ready steps: side to side on your toes, racket up.',
        fil: 'Warm-up gamit ang handang hakbang: pakaliwa at pakanan sa mga daliri ng paa, taas ang raketa.',
        ien: 'Bounce on one spot with your racket hand up.',
        ifil: 'Tumalbog sa iisang puwesto, taas ang kamay na may raketa.' }),
      Q({ id: 'bserve', a: 'bserve', reps: 8,
        en: 'Serve: hold the shuttlecock in front. Swing the racket low and tap it up and away.',
        fil: 'Serve: hawakan ang shuttlecock sa harap. Iugoy ang raketa mula sa ibaba at itapik pataas at palayo.',
        ien: 'Serve a paper ball softly into a pillow.',
        ifil: 'I-serve nang marahan ang bolang papel papunta sa unan.',
        yes: ['A serve starts every rally.', 'Sa serve nagsisimula ang bawat rally.'] }),
      Q({ id: 'backhand', a: 'backhand', reps: 8,
        en: 'Backhand: bring the racket across your tummy, then swing it out. Thumb behind the handle.',
        fil: 'Backhand: dalhin ang raketa sa tapat ng tiyan, tapos ipalo palabas. Hinlalaki sa likod ng hawakan.',
        ien: 'Swing slowly with an empty hand.', ifil: 'Pumalo nang dahan-dahan, walang hawak.' }),
      P.simon({ who: 'Amihan', cfg: { racket: 1 }, rounds: [[0, 1, 2], [2, 1, 0, 1], [0, 1, 0, 1, 2]],
        pads: [{ e: '&#11013;', a: 'back', en: 'Back', fil: 'Atras' }, { e: '&#11014;', a: 'ready', en: 'Middle', fil: 'Gitna' }, { e: '&#10145;', a: 'lunge', en: 'Front', fil: 'Harap' }],
        en: 'After every hit, go back to the middle! Watch, then tap it back.',
        fil: 'Pagkatapos ng bawat palo, bumalik sa gitna! Panoorin, tapos ulitin.' }),
      Q({ id: 'corners', a: 'lunge', reps: 4,
        en: 'Put a sock in each corner of your space. Run to one, touch it, and come back to the middle.',
        fil: 'Maglagay ng medyas sa bawat sulok ng lugar mo. Takbuhin ang isa, hipuin, at bumalik sa gitna.',
        ien: 'Take one big step toward each corner, then step back.',
        ifil: 'Isang malaking hakbang papunta sa bawat sulok, tapos bumalik.' }),
      Q({ id: 'rally', a: 'rally', ia: 'handtap', best: 'rally',
        en: 'Rally with a partner! Hit the shuttlecock back and forth. How many hits together?',
        fil: 'Mag-rally kasama ang kapareha! Paluin ang shuttlecock nang pabalik-balik. Ilang palo ninyong dalawa?',
        ien: 'Rally a balloon with your hands. Alone? Tap it left hand, right hand.',
        ifil: 'Mag-rally ng lobo gamit ang kamay. Mag-isa? Kaliwang kamay, kanang kamay.' }),
      P.lab({ who: 'Lolo Berto', a: 'ready', cfg: { racket: 1 },
        en: 'Your shuttlecock lands just outside the line. Only you saw it. Try each ending.',
        fil: 'Bumagsak ang shuttlecock mo sa labas lang ng guhit. Ikaw lang ang nakakita. Subukan ang bawat wakas.',
        opts: [
          { en: 'Say "It was in!"', fil: 'Sabihing "Pasok!"', a: 'hot', cfg: { racket: 1, sweat: 0, sad: 1 }, r: ['You get the point, but it does not feel good.', 'Nakuha mo ang puntos, pero hindi masarap sa pakiramdam.'] },
          { en: 'Say nothing', fil: 'Manahimik lang', a: 'idle', cfg: { racket: 1, sad: 1 }, r: ['Hmm. Your friend is not sure what happened.', 'Hmm. Hindi alam ng kaibigan mo ang nangyari.'] },
          { en: 'Call "Out!"', fil: 'Sabihing "Labas!"', a: 'linecall', ok: 1, r: ['Honest! Now everyone trusts your calls.', 'Tapat! Pinagkakatiwalaan na ng lahat ang tawag mo.'] }
        ] }),
      P.im(P.art.amihan, 'Imagine a friend always tells the truth in games. How do you feel playing with them?',
        'Isipin mong laging tapat ang kaibigan mo sa laro. Ano ang pakiramdam mo kapag kalaro siya?', [
          ['Safe', 'Panatag', 'Yes. Honest games feel safe.', 'Oo. Panatag ang loob sa tapat na laro.'],
          ['Happy', 'Masaya', 'Fair play is more fun for everyone.', 'Mas masaya para sa lahat ang patas na laro.'],
          ['I want to be honest too', 'Gusto ko ring maging tapat', 'That is how good teams grow.', 'Ganyan lumalago ang mabuting koponan.']
        ]),
      Q({ id: 'tapup', a: 'tapup', ia: 'handtap', best: 'shuttle',
        en: 'Shuttle taps again! Remember your best? Try for one more.',
        fil: 'Tapik-shuttlecock ulit! Naaalala mo ang pinakamataas mo? Subukang dagdagan ng isa.',
        ien: 'Tap a balloon or a paper ball with your hand.',
        ifil: 'Itapik ang lobo o bolang papel gamit ang kamay.' }),
      Q({ id: 'rest', a: 'restdrink',
        en: 'Cool down in the shade. Shake out your racket arm and drink water.',
        fil: 'Magpalamig sa lilim. Ipagpag ang brasong may raketa at uminom ng tubig.',
        ien: 'Sit by a window or a fan.', ifil: 'Umupo malapit sa bintana o bentilador.' }),
      P.book({ lit: 10 })
    ]
  });
}());
