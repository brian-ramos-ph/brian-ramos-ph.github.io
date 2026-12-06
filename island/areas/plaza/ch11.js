/* The Plaza, chapter 11: volleyball, further. The set, wall passes, passing to a partner,
   and rotating so everyone plays every spot. */
(function () {
  var P = Island.plaza, S = P.s, Q = P.q;
  P.chapter({
    id: 'setpass',
    title: { en: 'Set and Pass', fil: 'Set at Pasa' },
    scenes: [
      P.view({ who: 'Tala', lit: 10,
        en: 'Two days until the Fiesta! Let us practice our passes.',
        fil: 'Dalawang araw na lang bago ang Pista! Mag-ensayo tayo ng pasa.' }),
      P.check(),
      Q({ id: 'vtoss', a: 'vtoss', reps: 10,
        en: 'Warm up your hands: toss a soft ball up and catch it above your forehead.',
        fil: 'Painitin ang mga kamay: ihagis pataas ang malambot na bola at saluhin sa itaas ng noo.',
        ien: 'Use a balloon inside.', ifil: 'Lobo ang gamitin sa loob.', icfg: { ball: 'balloon' } }),
      Q({ id: 'set', a: 'set', reps: 8,
        en: 'Make a window with your fingers. Bend your knees and push the ball up.',
        fil: 'Gumawa ng bintana gamit ang daliri. Ibaluktot ang tuhod at itulak pataas ang bola.',
        ien: 'Set a balloon. It gives you more time.',
        ifil: 'Mag-set ng lobo. Mas mahaba ang oras mo dito.', icfg: { ball: 'balloon' },
        yes: ['Soft fingers, strong legs!', 'Malambot na daliri, malakas na binti!'] }),
      Q({ id: 'wallpass', a: 'wallpass', best: 'wall',
        en: 'Stand 2 steps from a wall. Pass, catch, and count!',
        fil: 'Tumayo nang 2 hakbang mula sa pader. Ipasa, saluhin, at magbilang!',
        ien: 'Ask first which wall is okay. Use a balloon or a sock ball.',
        ifil: 'Itanong muna kung aling pader ang puwede. Gumamit ng lobo o bolang medyas.' }),
      P.turns({ en: 'Everyone serves 2 times. Tap who serves next.',
        fil: 'Lahat ay magse-serve nang 2 beses. Pindutin kung sino ang susunod.' }),
      Q({ id: 'passtwo', a: 'passtwo', ia: 'bump', best: 'bump',
        en: 'Bump with a partner. Call "Mine!" each time.',
        fil: 'Mag-bump kasama ang kapareha. Sumigaw ng "Akin!" bawat beses.',
        ien: 'Bump a balloon. Call "Mine!" each time.',
        ifil: 'I-bump ang lobo. Sumigaw ng "Akin!" bawat beses.' }),
      P.lab({ who: 'Amihan', a: 'idle', cfg: { two: { skin: '#a8703f', shirt: '#2f9bd6', hair: 0 } },
        en: 'A teammate is slower than you. What helps the team?',
        fil: 'Mas mabagal sa iyo ang isang kakampi. Ano ang makatutulong sa koponan?',
        opts: [
          { en: 'Take every ball myself', fil: 'Kunin ko lahat ng bola', a: 'bonk', cfg: { ball: 'ball' }, r: ['Bonk! And your teammate never gets to learn.', 'Bog! At hindi na natuto ang kakampi mo.'] },
          { en: 'Pass to them and cheer', fil: 'Ipasa sa kanya at palakpakan', a: 'cheer2', ok: 1, r: ['Yes! Each pass helps them get better.', 'Oo! Humuhusay siya sa bawat pasa.'] },
          { en: 'Show them how', fil: 'Ituro kung paano', a: 'teach', ok: 1, r: ['A coach shares what she knows.', 'Ibinabahagi ng coach ang alam niya.'] }
        ] }),
      Q({ id: 'serve', a: 'serve', reps: 8,
        en: 'Put a towel 4 steps away. Serve softly and try to hit it.',
        fil: 'Maglagay ng tuwalya, 4 na hakbang ang layo. Mag-serve nang marahan at patamaan ito.',
        ien: 'Serve a balloon toward a chair.', ifil: 'I-serve ang lobo papunta sa isang silya.', icfg: { ball: 'balloon' } }),
      P.pk(null, 'Your arms feel sore after many bumps. What does a smart coach do?',
        'Masakit ang mga braso mo pagkatapos ng maraming bump. Ano ang gagawin ng matalinong coach?', [
          ['Rest them and use a softer ball', 'Ipahinga at gumamit ng mas malambot na bola', 'Yes! Sore means the body needs a break.', 'Tama! Kapag masakit, kailangan ng katawan ang pahinga.'],
          ['Hit harder', 'Lakasan pa ang palo', 'No. That can hurt you more.', 'Hindi. Lalo kang masasaktan.'],
          ['Hide it and keep going', 'Itago at ituloy lang', 'No. Always tell a grown-up when something hurts.', 'Hindi. Sabihin palagi sa matanda kapag may masakit.']
        ]),
      Q({ id: 'armstretch', a: 'sidebend', sec: 10,
        en: 'Reach up and bend gently to each side. Shake out your hands.',
        fil: 'Abutin ang itaas at yumuko sa bawat gilid. Ipagpag ang mga kamay.',
        ien: 'You can do this sitting down.', ifil: 'Puwede itong gawin nang nakaupo.' }),
      P.sa('Miko', 'set', { as: 'miko' },
        'Coach, look! My set went straight up.',
        'Coach, tingnan mo! Diretso pataas ang set ko.'),
      P.book({ lit: 11 })
    ]
  });
}());
