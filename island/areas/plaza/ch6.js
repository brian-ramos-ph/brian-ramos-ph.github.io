/* The Plaza, chapter 6: roller skates and skateboard. Gear first, safe place, stance,
   balance, how to fall safely, pushing off. Every quest has a no-wheels way. */
(function () {
  var P = Island.plaza, S = P.s, Q = P.q;
  var HELM = '<svg width="48" height="48" viewBox="0 0 48 48"><path d="M6 30 Q5 8 24 8 Q43 8 42 30 Z" fill="#e8853a"/><path d="M4 30 H44" stroke="#b55f1f" stroke-width="4" stroke-linecap="round"/></svg>';
  var PAD = '<svg width="48" height="48" viewBox="0 0 48 48"><rect x="10" y="8" width="28" height="32" rx="12" fill="#3d4654"/><rect x="16" y="15" width="16" height="18" rx="8" fill="#8793a3"/></svg>';
  var GEARED = { helmet: 1, pads: 1, wrist: 1 };
  function g(extra) { var o = { helmet: 1, pads: 1, wrist: 1 }, k; for (k in extra) { if (extra.hasOwnProperty(k)) { o[k] = extra[k]; } } return o; }
  P.chapter({
    id: 'wheels',
    title: { en: 'Wheels Day', fil: 'Araw ng mga Gulong' },
    scenes: [
      P.view({ who: 'Tala', lit: 5,
        en: 'Amihan rolls in on skates! And a skateboard is waiting by the stage.',
        fil: 'Dumating si Amihan na naka-skates! At may skateboard na naghihintay sa tabi ng entablado.' }),
      S('Amihan', P.art.amihan,
        'Before wheels, we gear up. Every time. Even champions do it.',
        'Bago gumulong, magsuot muna ng gamit pangkaligtasan. Palagi. Kahit mga kampeon.'),
      P.collect({ who: 'Amihan', wear: 1, as: 'amihan',
        en: 'Help me gear up! Tap what a skater needs.',
        fil: 'Tulungan mo akong maghanda! Pindutin ang kailangan ng nag-i-skate.',
        items: [
          { e: HELM, en: 'Helmet', fil: 'Helmet', ok: 1, g: 'helmet', r: ['A helmet keeps your head safe.', 'Pinoprotektahan ng helmet ang ulo mo.'] },
          { e: PAD, en: 'Knee and elbow pads', fil: 'Pad sa tuhod at siko', ok: 1, g: 'pads', r: ['Pads take the bump, not your skin.', 'Ang pad ang tatama, hindi ang balat mo.'] },
          { e: '&#9995;', en: 'Wrist guards', fil: 'Wrist guard', ok: 1, g: 'wrist', r: ['Wrist guards protect your hands.', 'Pinoprotektahan ng wrist guard ang kamay mo.'] },
          { e: '&#128097;', en: 'Slippers', fil: 'Tsinelas', r: ['Slippers slide off. Wear closed shoes.', 'Natatanggal ang tsinelas. Magsapatos.'] },
          { e: '&#127911;', en: 'Headphones', fil: 'Headphones', r: ['No. Your ears must hear people and cars.', 'Hindi. Dapat marinig mo ang mga tao at sasakyan.'] }
        ] }),
      P.collect({ who: 'Lolo Berto',
        en: 'Where is it safe to roll? Tap the safe places.',
        fil: 'Saan ligtas gumulong? Pindutin ang mga ligtas na lugar.',
        items: [
          { e: '&#127936;', en: 'Smooth court', fil: 'Makinis na court', ok: 1, r: ['Smooth and flat, with no cars. Good!', 'Makinis at patag, walang sasakyan. Ayos!'] },
          { e: '&#127968;', en: 'Garage with a grown-up', fil: 'Garahe na may kasamang matanda', ok: 1, r: ['Safe, shady, and someone is watching.', 'Ligtas, malilim, at may nagbabantay.'] },
          { e: '&#128663;', en: 'Street', fil: 'Kalsada', r: ['Never! Cars come fast.', 'Huwag! Mabilis ang mga sasakyan.'] },
          { e: '&#127906;', en: 'Steep hill', fil: 'Matarik na daan', r: ['Too fast! You could not stop.', 'Sobrang bilis! Hindi ka makakahinto.'] },
          { e: '&#128507;', en: 'Rocky path', fil: 'Mabatong daan', r: ['Stones stop small wheels.', 'Pinahihinto ng bato ang maliliit na gulong.'] }
        ] }),
      P.check(),
      Q({ id: 'stance', a: 'stance', sec: 10, gear: 1, cfg: g({ skates: 1 }), icfg: { skates: 0, helmet: 0, pads: 0, wrist: 0 },
        en: 'Skater stance on grass or a mat: feet apart, knees bent, hands in front.',
        fil: 'Tindig ng skater sa damo o banig: buka ang paa, baluktot ang tuhod, kamay sa harap.',
        ien: 'Do the stance in socks on a mat. It still counts!',
        ifil: 'Gawin ang tindig nang nakamedyas sa banig. Kasama pa rin iyan sa bilang!' }),
      Q({ id: 'onefoot', a: 'onefoot', sec: 5, gear: 1, cfg: g({ skates: 1 }), icfg: { skates: 0, helmet: 0, pads: 0, wrist: 0 },
        en: 'Hold a grown-up\'s hand or a wall. Lift one foot a little. Then the other.',
        fil: 'Humawak sa kamay ng matanda o sa pader. Iangat nang kaunti ang isang paa. Tapos ang kabila.',
        ien: 'Balance on one foot in socks, near a wall.',
        ifil: 'Tumayo sa isang paa nang nakamedyas, malapit sa pader.' }),
      P.lab({ who: 'Amihan', a: 'stance', cfg: g({ as: 'amihan', skates: 1 }),
        en: 'Uh-oh, a wobble! What is the safest way to fall? Try each idea.',
        fil: 'Naku, umuuga! Ano ang pinakaligtas na paraan ng pagbagsak? Subukan ang bawat isa.',
        opts: [
          { en: 'Arms straight back', fil: 'Tuwid ang braso sa likod', a: 'fallback', r: ['Ouch! Stiff arms can hurt your wrists.', 'Aray! Masasaktan ang pulso kapag tuwid ang braso.'] },
          { en: 'Grab a friend', fil: 'Kumapit sa kaibigan', a: 'grab', r: ['Oh no. Now two friends fall.', 'Naku. Dalawa na ang natumba.'] },
          { en: 'Get small, sit to the side', fil: 'Magpaliit, umupo patagilid', a: 'fall', cfg: { mat: 0 }, ok: 1, r: ['Yes! Bend low, get small, and roll.', 'Tama! Yumuko, magpaliit, at gumulong.'] }
        ] }),
      Q({ id: 'fall', a: 'fall', reps: 5,
        en: 'No wheels for this one. On a mat, a bed or grass: squat low, sit to one side, roll like a ball.',
        fil: 'Walang gulong dito. Sa banig, kama o damo: umupo nang mababa, umupo patagilid, gumulong na parang bola.',
        ien: 'A bed or a thick mat is perfect for this.',
        ifil: 'Tamang-tama ang kama o makapal na banig para dito.',
        yes: ['Now your body knows how to fall small.', 'Alam na ng katawan mo kung paano bumagsak nang maliit.'] }),
      Q({ id: 'duck', a: 'duck', reps: 10, gear: 1, cfg: g({ skates: 1 }), icfg: { skates: 0, helmet: 0, pads: 0, wrist: 0 },
        en: 'On skates, on grass: march with little steps, toes out like a duck.',
        fil: 'Naka-skates, sa damo: mag-martsa nang maliliit na hakbang, palabas ang daliri ng paa na parang bibe.',
        ien: 'Duck-walk in your socks.', ifil: 'Maglakad na parang bibe nang nakamedyas.' }),
      Q({ id: 'sbstance', a: 'sbstance', sec: 10, gear: 1, cfg: g({}), icfg: { board: 0, helmet: 0, pads: 0, wrist: 0 },
        en: 'Skateboard on grass or a rug: step on, feet over the wheels, knees bent, arms out.',
        fil: 'Skateboard sa damo o basahan: tumuntong, paa sa tapat ng mga gulong, baluktot ang tuhod, unat ang braso.',
        ien: 'Use a pillow or a folded towel as your board.',
        ifil: 'Gumamit ng unan o tiniklop na tuwalya bilang board mo.' }),
      Q({ id: 'sbpush', a: 'sbpush', reps: 5, gear: 1, cfg: g({}), icfg: { board: 0, helmet: 0, pads: 0, wrist: 0 },
        en: 'With a grown-up beside you: front foot on the board, back foot pushes the ground once. Then step on.',
        fil: 'Katabi ang matanda: unahang paa sa board, itulak ng likurang paa ang lupa nang isang beses. Tapos tumuntong.',
        ien: 'Practice the push with one foot on a towel.',
        ifil: 'Ensayuhin ang tulak nang nakatuntong ang isang paa sa tuwalya.' }),
      P.im(P.still('stance', g({ as: 'amihan', skates: 1 }), 120), 'Imagine a small stone stops your wheel. What keeps you safe?',
        'Isipin mong may maliit na batong pumigil sa gulong mo. Ano ang magpoprotekta sa iyo?', [
          ['My helmet and pads', 'Ang helmet at mga pad ko', 'Yes! That is why we gear up every time.', 'Oo! Kaya palagi tayong nagsusuot ng gamit.'],
          ['Bending my knees', 'Pagbaluktot ng tuhod', 'Yes! Low and bendy is steady.', 'Oo! Matatag kapag mababa at baluktot.'],
          ['Going slowly', 'Dahan-dahang pagtakbo', 'Yes! Slow is smart when you are learning.', 'Oo! Matalino ang dahan-dahan kapag nag-aaral pa.']
        ]),
      P.book({ lit: 6 })
    ]
  });
}());
