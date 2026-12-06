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
        en: 'Tomorrow is the Island Games! But Miko wants to quit. Listen.',
        fil: 'Bukas na ang Palaro ng Isla! Pero gusto nang umayaw ni Miko. Pakinggan mo.' }),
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
        en: 'Mirror game! Stand in front of someone. Copy their slow moves. Then swap.',
        fil: 'Larong salamin! Tumayo sa harap ng kasama. Gayahin ang mababagal niyang galaw. Tapos magpalit.',
        ien: 'Alone? Use a real mirror, or copy me on the screen.',
        ifil: 'Mag-isa? Gumamit ng totoong salamin, o gayahin ako sa screen.',
        yes: ['Watching a teammate closely is a real skill.', 'Tunay na kakayahan ang pagmamasid sa kakampi.'] }),
      Q({ id: 'teamtap', a: 'handtap', best: 'team',
        en: 'Keep a balloon up with a partner. Take turns: you, me, you, me. Count the taps!',
        fil: 'Panatilihing nasa itaas ang lobo kasama ang kapareha. Salitan: ikaw, ako, ikaw, ako. Bilangin ang tapik!',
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
        en: 'Sorry, Miko. Let us make a team beat together! Watch, then tap it back.',
        fil: 'Pasensiya na, Miko. Gumawa tayo ng kumpas ng koponan! Panoorin, tapos ulitin.' }),
      Q({ id: 'relay', a: 'highfive', ia: 'march', reps: 3,
        en: 'Relay! Run or march to a wall, touch it, come back, and high-five the next player.',
        fil: 'Relay! Tumakbo o mag-martsa papunta sa pader, hipuin ito, bumalik, at makipag-apir sa susunod.',
        ien: 'March 10 steps in place, then give a high five.',
        ifil: 'Mag-martsa nang 10 hakbang sa puwesto, tapos makipag-apir.' }),
      Q({ id: 'cheer', a: 'cheer',
        en: 'Cheer for someone today! Watch them do something and call out: "{cheer}"',
        fil: 'Palakasin ang loob ng iba ngayon! Panoorin ang ginagawa nila at isigaw: "{cheer}"',
        ien: 'You can cheer for a pet, a toy, or yourself in the mirror!',
        ifil: 'Puwede sa alagang hayop, sa laruan, o sa sarili mo sa salamin!',
        yes: ['A cheer makes two people happy: them and you.', 'Dalawa ang napapasaya ng cheer: sila at ikaw.'] }),
      Q({ id: 'calm', a: 'sidebend', sec: 10,
        en: 'Before a big day, we go slow. Reach up and bend gently from side to side.',
        fil: 'Bago ang malaking araw, dahan-dahan lang tayo. Abutin ang itaas at yumuko nang marahan sa magkabilang gilid.',
        ien: 'You can do this sitting on your bed.', ifil: 'Puwede itong gawin nang nakaupo sa kama.' }),
      P.pk(null, 'It is the night before the Games. What helps your body get ready?',
        'Gabi na bago ang Palaro. Ano ang makatutulong sa katawan mo para maghanda?', [
          ['Sleep early and drink water', 'Matulog nang maaga at uminom ng tubig', 'Yes! Sleep is when the body fixes and grows.', 'Tama! Sa pagtulog nag-aayos at lumalaki ang katawan.'],
          ['Practice all night', 'Mag-ensayo buong gabi', 'No. Tired muscles need rest.', 'Hindi. Kailangan ng pahinga ang pagod na kalamnan.'],
          ['Skip dinner', 'Huwag maghapunan', 'No. Food is fuel for tomorrow.', 'Hindi. Pagkain ang lakas para bukas.']
        ]),
      P.sa('Miko', 'shake', { as: 'miko', two: { skin: '#d9a066', shirt: '#3fa66b', hair: 2 } },
        'Sorry I quit. One team? "One team!" says Amihan.',
        'Pasensiya, umayaw ako. Iisang koponan? "Iisang koponan!" sabi ni Amihan.'),
      P.book({ lit: 7 })
    ]
  });
}());
