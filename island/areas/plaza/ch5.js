/* The Plaza, chapter 5: volleyball in small steps, calling the ball, losing well, cheering. */
(function () {
  var P = Island.plaza, S = P.s, Q = P.q;
  P.chapter({
    id: 'bump',
    title: { en: 'Up Goes the Ball', fil: 'Pataas ang Bola' },
    scenes: [
      P.view({ who: 'Tala', lit: 4,
        en: 'A net hangs between two coconut trees. Amihan found the volleyball!',
        fil: 'May net sa pagitan ng dalawang puno ng niyog. Nakita ni Amihan ang bola ng volleyball!' }),
      S('Amihan', P.art.amihan,
        'Volleyball is a team game. Do not let the ball touch the ground!',
        'Laro ng koponan ang volleyball. Huwag hayaang tumama sa lupa ang bola!'),
      P.check(),
      Q({ id: 'vtoss', a: 'vtoss', reps: 10,
        en: 'Use a soft ball or a balloon. Toss it up and catch it above your forehead.',
        fil: 'Gumamit ng malambot na bola o lobo. Ihagis pataas at saluhin sa itaas ng noo.',
        ien: 'Inside, a balloon is best. It floats slowly.',
        ifil: 'Sa loob, lobo ang pinakamainam. Mabagal itong lumutang.',
        cfg: {}, icfg: { ball: 'balloon' } }),
      Q({ id: 'bumpform', a: 'bumpform', reps: 8,
        en: 'Make a platform: one hand in the other, arms straight. Bend your knees and lift.',
        fil: 'Gumawa ng plataporma: isang kamay sa loob ng isa, tuwid ang braso. Baluktutin ang tuhod at umangat.',
        ien: 'This fits anywhere. No ball needed.', ifil: 'Kasya ito kahit saan. Hindi kailangan ng bola.',
        yes: ['Your legs do the lifting, not your arms.', 'Ang binti ang nag-aangat, hindi ang braso.'] }),
      Q({ id: 'bump', a: 'bump', best: 'bump',
        en: 'Bump a balloon up with your arms. How many bumps in a row?',
        fil: 'I-bump pataas ang lobo gamit ang mga braso. Ilang sunod-sunod na bump?',
        ien: 'Kneel on a mat and bump the balloon gently.',
        ifil: 'Lumuhod sa banig at i-bump nang marahan ang lobo.' }),
      P.lab({ who: 'Amihan', a: 'idle',
        en: 'The ball falls between two friends. What should they do? Try each idea.',
        fil: 'Bumabagsak ang bola sa pagitan ng dalawang magkaibigan. Ano ang dapat gawin? Subukan ang bawat isa.',
        opts: [
          { en: 'Both run for it', fil: 'Sabay na tumakbo', a: 'bonk', r: ['Bonk! They bump into each other.', 'Bog! Nagkabanggaan sila.'] },
          { en: 'Both wait', fil: 'Sabay na maghintay', a: 'nobody', r: ['Plop. Nobody got the ball.', 'Plok. Walang nakakuha ng bola.'] },
          { en: 'One calls "Mine!"', fil: 'May sisigaw ng "Akin!"', a: 'call', ok: 1, r: ['"Mine!" Now everyone knows who will get it.', '"Akin!" Alam na ng lahat kung sino ang kukuha.'] }
        ] }),
      Q({ id: 'mine', a: 'mine', reps: 5,
        en: 'Toss your ball up, call "Mine!" in a big voice, and catch it.',
        fil: 'Ihagis pataas ang bola, sumigaw ng "Akin!" nang malakas, at saluhin.',
        ien: 'Is someone sleeping? Use a strong whisper.',
        ifil: 'May natutulog? Malakas na bulong na lang.' }),
      Q({ id: 'serve', a: 'serve', reps: 8,
        en: 'Serve: hold the ball low in one hand. Swing your other arm and tap it forward, softly.',
        fil: 'Serve: hawakan ang bola nang mababa sa isang kamay. Iugoy ang kabilang braso at itapik paharap, marahan.',
        ien: 'Inside? Use a balloon, or swing with no ball.',
        ifil: 'Nasa loob? Gumamit ng lobo, o umugoy nang walang bola.',
        cfg: {}, icfg: { ball: 'balloon' } }),
      P.sa('Tala', 'hot', { as: 'miko', sweat: 0 },
        'The first game ends. Miko\'s team lost. He looks down at the sand.',
        'Tapos na ang unang laro. Natalo ang koponan ni Miko. Nakatungo siya sa buhangin.'),
      P.im(P.art.miko, 'Imagine you are Miko. What could you say to the other team?',
        'Isipin mong ikaw si Miko. Ano ang puwede mong sabihin sa kabilang koponan?', [
          ['Good game!', 'Magandang laro!', 'That is how a good sport talks.', 'Ganyan magsalita ang tunay na manlalaro.'],
          ['Nice serve!', 'Ang ganda ng serve mo!', 'Kind words make both teams smile.', 'Napapangiti ang dalawang koponan sa mabuting salita.'],
          ['Let us play again tomorrow!', 'Laro ulit tayo bukas!', 'Yes! Losing is a chance to learn.', 'Oo! Pagkakataong matuto ang pagkatalo.']
        ]),
      Q({ id: 'shake', a: 'shake', ia: 'clap',
        en: 'Give someone at home a "good game" handshake or a high five.',
        fil: 'Makipagkamay o makipag-apir sa kasama sa bahay at sabihing "Magandang laro!"',
        ien: 'Nobody near? High-five your own two hands!',
        ifil: 'Walang kasama? Mag-apir sa sarili mong dalawang kamay!' }),
      P.cheer({ en: 'Let us make a cheer for our friends! Pick the words and a move.',
        fil: 'Gumawa tayo ng cheer para sa mga kaibigan! Pumili ng salita at galaw.' }),
      P.book({ lit: 5 })
    ]
  });
}());
