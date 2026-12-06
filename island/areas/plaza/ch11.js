/* The Plaza, chapter 11: volleyball, further. The set, wall passes, passing to a partner,
   and rotating so everyone plays every spot. */
(function () {
  var P = Island.plaza, S = P.s, Q = P.q;
  P.chapter({
    id: 'setpass',
    title: { en: 'Set and Pass', fil: 'Set at Pasa' },
    scenes: [
      P.view({ who: 'Tala', lit: 10,
        en: 'Two days until the Fiesta! Amihan wants our passes to be smooth.',
        fil: 'Dalawang araw na lang bago ang Pista! Gusto ni Amihan na maging maayos ang ating mga pasa.' }),
      P.check(),
      Q({ id: 'vtoss', a: 'vtoss', reps: 10,
        en: 'Warm up your hands: toss a soft ball up and catch it above your forehead.',
        fil: 'Painitin ang mga kamay: ihagis pataas ang malambot na bola at saluhin sa itaas ng noo.',
        ien: 'Use a balloon inside.', ifil: 'Lobo ang gamitin sa loob.', icfg: { ball: 'balloon' } }),
      Q({ id: 'set', a: 'set', reps: 8,
        en: 'The set: make a window with your fingers. Bend your knees, then push the ball up softly.',
        fil: 'Ang set: gumawa ng bintana gamit ang mga daliri. Baluktutin ang tuhod, tapos itulak pataas ang bola nang marahan.',
        ien: 'Set a balloon. It gives you more time.',
        ifil: 'Mag-set ng lobo. Mas mahaba ang oras mo dito.', icfg: { ball: 'balloon' },
        yes: ['Soft fingers, strong legs!', 'Malambot na daliri, malakas na binti!'] }),
      Q({ id: 'wallpass', a: 'wallpass', best: 'wall',
        en: 'Wall pass: stand 2 steps from a wall. Pass the ball to the wall and catch it. Count them!',
        fil: 'Pasa sa pader: tumayo nang 2 hakbang mula sa pader. Ipasa ang bola sa pader at saluhin. Bilangin!',
        ien: 'Ask first which wall is okay. Use a balloon or a sock ball.',
        ifil: 'Itanong muna kung aling pader ang puwede. Gumamit ng lobo o bolang medyas.' }),
      P.turns({ en: 'In volleyball we rotate. Everyone serves 2 times. Tap who serves next.',
        fil: 'Sa volleyball, umiikot tayo. Lahat ay magse-serve nang 2 beses. Pindutin kung sino ang susunod.' }),
      Q({ id: 'passtwo', a: 'passtwo', ia: 'bump', best: 'bump',
        en: 'Bump with a partner, back and forth. Call "Mine!" each time. How many in a row?',
        fil: 'Mag-bump kasama ang kapareha, pabalik-balik. Sumigaw ng "Akin!" bawat beses. Ilang sunod-sunod?',
        ien: 'Alone or inside? Bump a balloon and call "Mine!" each time.',
        ifil: 'Mag-isa o nasa loob? I-bump ang lobo at sumigaw ng "Akin!" bawat beses.' }),
      P.lab({ who: 'Amihan', a: 'idle', cfg: { two: { skin: '#a8703f', shirt: '#2f9bd6', hair: 0 } },
        en: 'A teammate is slower than you. What makes the team stronger? Try each idea.',
        fil: 'Mas mabagal sa iyo ang isang kakampi. Ano ang magpapalakas sa koponan? Subukan ang bawat isa.',
        opts: [
          { en: 'Take every ball myself', fil: 'Kunin ko lahat ng bola', a: 'bonk', cfg: { ball: 'ball' }, r: ['Bonk! And your teammate never gets to learn.', 'Bog! At hindi na natuto ang kakampi mo.'] },
          { en: 'Pass to them and cheer', fil: 'Ipasa sa kanya at palakpakan', a: 'cheer2', ok: 1, r: ['Yes! Each pass helps them get better.', 'Oo! Humuhusay siya sa bawat pasa.'] },
          { en: 'Show them how', fil: 'Ituro kung paano', a: 'teach', ok: 1, r: ['A coach shares what she knows.', 'Ibinabahagi ng coach ang alam niya.'] }
        ] }),
      Q({ id: 'serve', a: 'serve', reps: 8,
        en: 'Serve at a target! Put a towel on the floor 4 steps away. Serve softly and try to land on it.',
        fil: 'Serve sa target! Maglagay ng tuwalya sa sahig, 4 na hakbang ang layo. Mag-serve nang marahan at patamain doon.',
        ien: 'Serve a balloon toward a chair.', ifil: 'I-serve ang lobo papunta sa isang silya.', icfg: { ball: 'balloon' } }),
      P.pk(null, 'Your arms feel sore after many bumps. What does a smart coach do?',
        'Masakit ang mga braso mo pagkatapos ng maraming bump. Ano ang gagawin ng matalinong coach?', [
          ['Rest them and use a softer ball', 'Ipahinga at gumamit ng mas malambot na bola', 'Yes! Sore means the body needs a break.', 'Tama! Kapag masakit, kailangan ng katawan ang pahinga.'],
          ['Hit harder', 'Lakasan pa ang palo', 'No. That can hurt you more.', 'Hindi. Lalo kang masasaktan.'],
          ['Hide it and keep going', 'Itago at ituloy lang', 'No. Always tell a grown-up when something hurts.', 'Hindi. Sabihin palagi sa matanda kapag may masakit.']
        ]),
      Q({ id: 'armstretch', a: 'sidebend', sec: 10,
        en: 'Stretch time. Reach up and bend gently to each side. Then shake out your hands.',
        fil: 'Oras ng pag-uunat. Abutin ang itaas at yumuko nang marahan sa bawat gilid. Tapos ipagpag ang mga kamay.',
        ien: 'You can do this sitting down.', ifil: 'Puwede itong gawin nang nakaupo.' }),
      P.sa('Miko', 'set', { as: 'miko' },
        'Coach, look! My set went straight up. I used my legs, like you said.',
        'Coach, tingnan mo! Diretso pataas ang set ko. Ginamit ko ang binti, gaya ng sabi mo.'),
      P.book({ lit: 11 })
    ]
  });
}());
