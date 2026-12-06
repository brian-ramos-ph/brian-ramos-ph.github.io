/* The Plaza, chapter 13: the Friendship Fiesta. Strong and stretchy animal moves, a dance
   the player makes herself, teaching someone else, and welcoming a new team. */
(function () {
  var P = Island.plaza, S = P.s, Q = P.q;
  P.chapter({
    id: 'fiesta',
    title: { en: 'The Friendship Fiesta', fil: 'Pista ng Pagkakaibigan' },
    scenes: [
      P.view({ who: 'Tala', lit: 12,
        en: 'The boats are here! The children of Isla Hangin step onto the sand.',
        fil: 'Narito na ang mga bangka! Bumababa sa buhangin ang mga bata ng Isla Hangin.' }),
      P.sa('Tala', 'wave', { two: { skin: '#f3c9a0', shirt: '#7b5cc4', hair: 1 } },
        'A girl waves at you. Her name is Dalisay. She looks a little shy.',
        'May batang babaeng kumakaway sa iyo. Dalisay ang pangalan niya. Medyo nahihiya siya.'),
      P.check(),
      Q({ id: 'bear', a: 'bear', ia: 'plank', reps: 6,
        en: 'Fiesta warm-up: bear walk! Hands and feet on the floor, hips high. Walk 6 steps.',
        fil: 'Warm-up ng pista: lakad-oso! Kamay at paa sa sahig, taas ang balakang. Lumakad nang 6 na hakbang.',
        ien: 'No room to walk? Hold a plank on your arms and count to 6.',
        ifil: 'Walang lugar para lumakad? Mag-plank sa mga braso at bumilang hanggang 6.',
        yes: ['Your arms and tummy are getting strong.', 'Lumalakas ang mga braso at tiyan mo.'] }),
      Q({ id: 'crab', a: 'crab', reps: 6,
        en: 'Crab walk! Sit, hands behind you, lift your hips, and walk sideways like a crab.',
        fil: 'Lakad-alimango! Umupo, kamay sa likod, iangat ang balakang, at lumakad patagilid na parang alimango.',
        ien: 'Lift your hips and hold like a table. Count to 6.',
        ifil: 'Iangat ang balakang at manatiling parang mesa. Bumilang hanggang 6.' }),
      P.dance({ en: 'Every fiesta needs a dance! Tap 4 moves to make ours.',
        fil: 'Bawat pista ay may sayaw! Pumindot ng 4 na galaw para mabuo ang atin.' }),
      Q({ id: 'dance', a: 'dance', reps: 2,
        en: 'Now dance your dance! Follow me, and hum your favorite song.',
        fil: 'Ngayon, sayawin ang sayaw mo! Sundan ako, at humuni ng paborito mong awit.',
        ien: 'Make the moves small and smooth.', ifil: 'Gawing maliit at banayad ang mga galaw.',
        yes: ['You made that dance yourself!', 'Ikaw mismo ang gumawa ng sayaw na iyan!'] }),
      P.heart({ after: 1, en: 'Hand on your chest. How is your heart after dancing?',
        fil: 'Kamay sa dibdib. Kumusta ang puso mo pagkatapos sumayaw?' }),
      Q({ id: 'teach', a: 'teach', ia: 'tree',
        en: 'Dalisay wants to learn. Teach one skill to someone at home: show it, then let them try.',
        fil: 'Gustong matuto ni Dalisay. Magturo ng isang galaw sa kasama sa bahay: ipakita, tapos hayaan silang sumubok.',
        ien: 'Nobody near? Teach a toy, and say each step out loud.',
        ifil: 'Walang kasama? Turuan ang isang laruan, at sabihin nang malakas ang bawat hakbang.',
        yes: ['When you teach, you learn it twice.', 'Kapag nagturo ka, dalawang beses kang natututo.'] }),
      P.lab({ who: 'Lolo Berto', a: 'idle', cfg: { two: { skin: '#f3c9a0', shirt: '#7b5cc4', hair: 1 } },
        en: 'Time to pick teams for the fiesta games. Try each way and watch.',
        fil: 'Oras nang pumili ng koponan para sa mga laro. Subukan ang bawat paraan at panoorin.',
        opts: [
          { en: 'Our island against theirs', fil: 'Isla natin laban sa kanila', a: 'nobody', cfg: { ball: 0 }, r: ['Hmm. The visitors stand far away.', 'Hmm. Malayo ang tayo ng mga bisita.'] },
          { en: 'Best players together', fil: 'Magagaling, magkakasama', a: 'stompoff', r: ['Someone feels left out.', 'May nakaramdam na naiwan siya.'] },
          { en: 'Mix the islands', fil: 'Paghaluin ang mga isla', a: 'highfive', ok: 1, r: ['New teammates, new friends!', 'Bagong kakampi, bagong kaibigan!'] }
        ] }),
      Q({ id: 'partner', a: 'partner', ia: 'toss', reps: 10,
        en: 'Friendship toss! Toss and catch with a partner. Take one step back after each catch.',
        fil: 'Hagisan ng pagkakaibigan! Maghagisan kasama ang kapareha. Umatras nang isang hakbang pagkatapos ng bawat salo.',
        ien: 'Toss from hand to hand, a little wider each time.',
        ifil: 'Ihagis mula sa isang kamay papunta sa kabila, palayo nang palayo.' }),
      Q({ id: 'cheer', a: 'cheer2', ia: 'cheer',
        en: 'The games are over. Cheer for BOTH islands: "{cheer}"',
        fil: 'Tapos na ang mga laro. Palakpakan ang DALAWANG isla: "{cheer}"',
        ien: 'A quiet cheer with big arms works too.',
        ifil: 'Puwede rin ang mahinang cheer na malaki ang galaw ng braso.' }),
      P.im(P.still('highfive', { two: { skin: '#f3c9a0', shirt: '#7b5cc4', hair: 1 } }, 120, 1),
        'Dalisay sails home tomorrow. Imagine you are her. What will you remember?',
        'Uuwi na si Dalisay bukas. Isipin mong ikaw siya. Ano ang maaalala mo?', [
          ['The friend who taught me', 'Ang kaibigang nagturo sa akin', 'Coaches are remembered for kindness.', 'Naaalala ang coach dahil sa kabutihan.'],
          ['The dance we did', 'Ang sayaw namin', 'Moving together makes happy memories.', 'Masasayang alaala ang sabay-sabay na paggalaw.'],
          ['That I was brave', 'Na naging matapang ako', 'Yes! Trying new things takes courage.', 'Oo! Kailangan ng tapang sa pagsubok ng bago.']
        ]),
      P.book({ lit: 13, medal: 1,
        en: 'Two islands, one team. Keep moving every day, Coach {name}. The plaza is always open!',
        fil: 'Dalawang isla, iisang koponan. Gumalaw araw-araw, Coach {name}. Laging bukas ang plasa!' })
    ]
  });
}());
