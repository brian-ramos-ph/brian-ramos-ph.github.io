/* The Plaza, chapter 12: wheels, further. Gliding, stopping, turning, stepping off.
   Gear and a grown-up for every wheels quest; each one has a no-wheels way. */
(function () {
  var P = Island.plaza, S = P.s, Q = P.q;
  var OFF = { skates: 0, board: 0, helmet: 0, pads: 0, wrist: 0 };
  function g(extra) { var o = { helmet: 1, pads: 1, wrist: 1 }, k; for (k in extra) { if (extra.hasOwnProperty(k)) { o[k] = extra[k]; } } return o; }
  P.chapter({
    id: 'glide',
    title: { en: 'Glide and Stop', fil: 'Dulas at Hinto' },
    scenes: [
      P.view({ who: 'Tala', lit: 11,
        en: 'One day until the Fiesta. Today we roll, safely.',
        fil: 'Isang araw na lang bago ang Pista. Ngayon, gugulong tayo nang ligtas.' }),
      S('Amihan', P.art.amihan,
        'Going is easy. Today we learn to stop!',
        'Madali ang umandar. Ngayon, matututo tayong huminto!'),
      P.check(),
      Q({ id: 'stance', a: 'stance', sec: 10, gear: 1, cfg: g({ skates: 1 }), icfg: OFF,
        en: 'Gear on first. Then skater stance on grass: knees bent, hands in front.',
        fil: 'Isuot muna ang gamit. Tapos tindig ng skater sa damo: baluktot ang tuhod, kamay sa harap.',
        ien: 'Do the stance in socks on a mat.', ifil: 'Gawin ang tindig nang nakamedyas sa banig.' }),
      Q({ id: 'fall', a: 'fall', reps: 3, adult: 1,
        en: 'No wheels. On a soft mat: get small, sit to the side, roll.',
        fil: 'Walang gulong. Sa malambot na banig: magpaliit, umupo patagilid, gumulong.',
        ien: 'A bed or a thick mat is perfect.', ifil: 'Tamang-tama ang kama o makapal na banig.' }),
      Q({ id: 'glide', a: 'glide', reps: 3, gear: 1, cfg: g({ skates: 1 }), icfg: OFF,
        en: 'Hold a grown-up\'s hand. Three duck steps, then feet together and roll.',
        fil: 'Humawak sa kamay ng matanda. Tatlong hakbang-bibe, tapos pagdikitin ang paa at gumulong.',
        ien: 'In socks on a mat: three duck steps, then skater stance.',
        ifil: 'Nakamedyas sa banig: tatlong hakbang-bibe, tapos tindig ng skater.' }),
      P.lab({ who: 'Amihan', a: 'glide', cfg: g({ as: 'amihan', skates: 1 }),
        en: 'I am rolling and I want to stop. Try each idea and watch.',
        fil: 'Gumugulong ako at gusto kong huminto. Subukan ang bawat isa at panoorin.',
        opts: [
          { en: 'Grab a pole', fil: 'Kumapit sa poste', a: 'skyfall', cfg: { sad: 1 }, r: ['Whoa! My feet keep going without me.', 'Naku! Tuloy-tuloy ang paa ko kahit huminto ako.'] },
          { en: 'Lean back', fil: 'Sumandal paatras', a: 'fallback', r: ['Ouch. Leaning back makes you fall.', 'Aray. Natutumba kapag sumandal paatras.'] },
          { en: 'Knees bent, toes in', fil: 'Baluktot ang tuhod, paloob ang daliri ng paa', a: 'plow', ok: 1, r: ['Yes! Toes in like a slice of pizza. Slow... and stop.', 'Tama! Paloob ang paa na parang hiwa ng pizza. Bagal... at hinto.'] }
        ] }),
      Q({ id: 'plow', a: 'plow', reps: 3, gear: 1, cfg: g({ skates: 1 }), icfg: OFF,
        en: 'Pizza stop! Roll slowly, bend your knees, and point your toes in.',
        fil: 'Hintong pizza! Gumulong nang mabagal, ibaluktot ang tuhod, at ipaloob ang dulo ng paa.',
        ien: 'In socks on a mat: bend your knees and make the pizza shape.',
        ifil: 'Nakamedyas sa banig: ibaluktot ang tuhod at ihugis-pizza ang mga paa.',
        yes: ['Now you can stop when you choose.', 'Kaya mo nang huminto kung kailan mo gusto.'] }),
      Q({ id: 'sbturn', a: 'sbturn', sec: 10, gear: 1, cfg: g({}), icfg: OFF,
        en: 'Board on grass. Lean a little on your toes, then on your heels.',
        fil: 'Board sa damo. Sumandal nang kaunti sa dulo ng paa, tapos sa sakong.',
        ien: 'Stand on a pillow and rock gently, toes then heels.',
        ifil: 'Tumayo sa unan at umugoy nang marahan, daliri tapos sakong.' }),
      Q({ id: 'stepoff', a: 'stepoff', reps: 3, gear: 1, cfg: g({}), icfg: OFF,
        en: 'Board on grass. Step off with your back foot first.',
        fil: 'Board sa damo. Bumaba, likurang paa muna.',
        ien: 'Step off a towel "board": back foot down first.',
        ifil: 'Bumaba mula sa tuwalyang "board": likurang paa muna.' }),
      Q({ id: 'sbpush', a: 'sbpush', reps: 3, gear: 1, cfg: g({}), icfg: OFF,
        en: 'Hold a grown-up\'s hand. One small push, roll a little, then step off.',
        fil: 'Humawak sa kamay ng matanda. Isang maliit na tulak, gumulong nang kaunti, tapos bumaba.',
        ien: 'Practice the push and step off with a towel as your board.',
        ifil: 'Ensayuhin ang tulak at pagbaba gamit ang tuwalya bilang board.' }),
      P.pk(null, 'You are tired and your legs feel wobbly on your wheels. What now?',
        'Pagod ka na at umuuga ang mga binti mo sa gulong. Ano na?', [
          ['Stop, take the wheels off, rest and drink', 'Huminto, hubarin ang gulong, magpahinga at uminom', 'Yes! Tired legs fall more. Rest is smart.', 'Tama! Mas madaling matumba ang pagod na binti. Matalino ang magpahinga.'],
          ['One more fast lap', 'Isa pang mabilis na ikot', 'No. Most falls happen when we are tired.', 'Hindi. Madalas matumba kapag pagod na.'],
          ['Take off my helmet to cool down', 'Hubarin ang helmet para lumamig', 'No. The helmet stays on until the wheels are off.', 'Hindi. Suot ang helmet hangga\'t suot ang gulong.']
        ]),
      P.sa('Amihan', 'plow', g({ as: 'amihan', skates: 1 }),
        'You can go and you can stop. Well done, Coach!',
        'Kaya mong umandar at huminto. Ang galing mo, Coach!'),
      P.book({ lit: 12 })
    ]
  });
}());
