/* The Plaza, chapter 7: being one team. Mistakes, cheering, losing and winning well,
   and resting before a big day. */
(function () {
  var P = Island.plaza, S = P.s, Q = P.q;
  var PADS = [
    { e: '&#128079;', a: 'clap', en: 'Clap', fil: 'Palakpak' },
    { e: '&#128099;', a: 'stomp', en: 'Stomp', fil: 'Padyak' },
    { e: '&#128588;', a: 'mine', en: 'Hands up', fil: 'Taas-kamay' }
  ];
  P.chapter({
    id: 'team',
    title: { en: 'One Team', fil: 'Iisang Koponan' },
    scenes: [
      P.view({ who: 'Tala', lit: 6,
        en: 'Tomorrow is the Island Games! But Miko wants to quit.',
        fil: 'Bukas na ang Palaro ng Isla! Pero gusto nang umayaw ni Miko.' }),
      S('Amihan', P.art.amihan,
        'Miko missed the ball! We lost because of him!',
        'Hindi nasalo ni Miko ang bola! Natalo tayo dahil sa kanya!'),
      P.im(P.art.miko, 'Imagine your teammate makes a mistake. What would a good coach say?',
        'Isipin mong nagkamali ang kakampi mo. Ano ang sasabihin ng mabuting coach?', [
          ['It is okay. Try again!', 'Ayos lang. Subukan ulit!', 'Kind words help a friend try again.', 'Nakatutulong ang mabuting salita para sumubok ulit ang kaibigan.'],
          ['I make mistakes too.', 'Nagkakamali rin ako.', 'True! Everyone does. That is how we learn.', 'Totoo! Lahat tayo. Ganyan tayo natututo.'],
          ['We are still a team.', 'Magkakampi pa rin tayo.', 'Yes! A team wins and loses together.', 'Oo! Sama-samang nananalo at natatalo ang koponan.']
        ]),
      P.check(),
      Q({ id: 'mirror', a: 'mirror', ia: 'reach',
        en: 'Mirror game! Copy someone\'s slow moves. Then swap.',
        fil: 'Larong salamin! Gayahin ang mabagal na galaw ng kasama. Tapos magpalit.',
        ien: 'Alone? Use a real mirror, or copy me on the screen.',
        ifil: 'Mag-isa? Gumamit ng totoong salamin, o gayahin ako sa screen.',
        yes: ['Watching a teammate closely is a real skill.', 'Tunay na kakayahan ang pagmamasid sa kakampi.'] }),
      Q({ id: 'teamtap', a: 'handtap', best: 'team',
        en: 'Keep a balloon up with a partner. Take turns and count!',
        fil: 'Huwag pabagsakin ang lobo, kasama ang kapareha. Magsalitan at magbilang!',
        ien: 'No partner now? Take turns with your two hands: left, right, left, right.',
        ifil: 'Walang kapareha ngayon? Salitan ang dalawang kamay: kaliwa, kanan, kaliwa, kanan.' }),
      P.lab({ who: 'Lolo Berto', a: 'idle', cfg: { two: { skin: '#a8703f', shirt: '#2f9bd6', hair: 0 } },
        en: 'The other team wins. Try each ending and watch what happens.',
        fil: 'Nanalo ang kabilang koponan. Subukan ang bawat wakas at panoorin ang mangyayari.',
        opts: [
          { en: 'Stomp away', fil: 'Padabog na umalis', a: 'stompoff', r: ['Hmm. Now nobody is having fun.', 'Hmm. Wala nang nag-eenjoy ngayon.'] },
          { en: 'Shake hands', fil: 'Makipagkamay', a: 'shake', ok: 1, r: ['"Good game!" Now both feel proud.', '"Magandang laro!" Pareho na silang masaya.'] },
          { en: 'Cheer for them', fil: 'Palakpakan sila', a: 'cheer2', ok: 1, r: ['They smile. Next time they will cheer for you.', 'Napangiti sila. Sa susunod, ikaw naman ang papalakpakan nila.'] }
        ] }),
      P.simon({ who: 'Amihan', pads: PADS, rounds: [[0, 1, 2], [0, 0, 1, 2], [1, 0, 1, 0, 2]],
        en: 'Sorry, Miko. Let us make a team beat! Watch, then tap.',
        fil: 'Sorry, Miko. Gumawa tayo ng kumpas ng koponan! Panoorin, tapos pindutin.' }),
      Q({ id: 'relay', a: 'highfive', ia: 'march', reps: 3,
        en: 'Relay! Go to a wall, touch it, come back, and high-five.',
        fil: 'Relay! Pumunta sa pader, hipuin, bumalik, at makipag-apir.',
        ien: 'March 10 steps in place, then give a high five.',
        ifil: 'Mag-martsa nang 10 hakbang sa puwesto, tapos makipag-apir.' }),
      Q({ id: 'cheer', a: 'cheer',
        en: 'Cheer for someone today! Call out: "{cheer}"',
        fil: 'I-cheer ang iba ngayon! Isigaw: "{cheer}"',
        ien: 'You can cheer for a pet, a toy, or yourself in the mirror!',
        ifil: 'Puwede sa alagang hayop, sa laruan, o sa sarili mo sa salamin!',
        yes: ['A cheer makes two people happy: them and you.', 'Dalawa ang napapasaya ng cheer: sila at ikaw.'] }),
      Q({ id: 'calm', a: 'sidebend', sec: 10,
        en: 'Go slow today. Reach up and bend gently side to side.',
        fil: 'Dahan-dahan lang ngayon. Abutin ang itaas at yumuko sa magkabilang gilid.',
        ien: 'You can do this sitting on your bed.', ifil: 'Puwede itong gawin nang nakaupo sa kama.' }),
      P.pk(null, 'It is the night before the Games. What helps your body get ready?',
        'Gabi na bago ang Palaro. Ano ang makatutulong sa katawan mo para maghanda?', [
          ['Sleep early and drink water', 'Matulog nang maaga at uminom ng tubig', 'Yes! Sleep is when the body fixes and grows.', 'Tama! Sa pagtulog nag-aayos at lumalaki ang katawan.'],
          ['Practice all night', 'Mag-ensayo buong gabi', 'No. Tired muscles need rest.', 'Hindi. Kailangan ng pahinga ang pagod na kalamnan.'],
          ['Skip dinner', 'Huwag maghapunan', 'No. Food is fuel for tomorrow.', 'Hindi. Pagkain ang lakas para bukas.']
        ]),
      P.sa('Miko', 'shake', { as: 'miko', two: { skin: '#d9a066', shirt: '#3fa66b', hair: 2 } },
        'Sorry I quit. One team?',
        'Sorry, umayaw ako. Iisang koponan?'),
      P.book({ lit: 7 })
    ]
  });
}());
