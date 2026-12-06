/* The Village, chapter 8: Mang Ambo's Beach Day.
   Grown-ups who sound angry may be worried. Heat, water, hot things and fire safety. */
(function () {
  var V = Island.village, B = V.B, h = V.h;

  // Everyone on the boat needs a life vest. Tap each friend to put one on.
  function vests() {
    var kids = ['mira', 'dado', 'luz', 'nene', 'me'];
    return V.game(function (el, api) {
      var on = [false, false, false, false, false], n = 0;
      function draw() {
        var i, s = h.bubble(h.T(B('Everyone on the boat needs a life vest. Tap each friend to put one on.', 'Kailangan ng life vest ng bawat sasakay sa bangka. Pindutin ang bawat isa para suotan.'))) + h.dots(n, 5, '&#9679;') + '<div class="v-boat">';
        for (i = 0; i < 5; i++) {
          s += '<button class="v-seat' + (on[i] ? ' on' : '') + '" data-act="vest" data-i="' + i + '">' + h.who(kids[i], on[i] ? 'happy' : 'flat', 84) + '<span class="v-vest">' + (on[i] ? V.ic.vest : '') + '</span></button>';
        }
        el.innerHTML = s + '<div class="v-hull"></div></div>' + h.foot();
        if (n === 5) { h.win(h.T(B('Everyone has a life vest. Sit down, hold on, and off we go!', 'May life vest na ang lahat. Umupo, kumapit, at tara na!'))); }
      }
      api.on('vest', function (b) {
        var i = +b.getAttribute('data-i');
        if (!on[i]) { on[i] = true; n++; V.tone(440 + n * 50, 0.15); draw(); }
      });
      draw();
    });
  }

  V.add({
    id: 'ambo',
    title: B('Mang Ambo\'s Beach Day', 'Ang Araw ni Mang Ambo sa Dalampasigan'),
    scenes: [
      V.say('lola', 'happy', B('Seven lanterns! The festival feast is at the beach. Mang Ambo watches the shore. He shouts "Careful!" all day long.', 'Pitong parol na! Sa dalampasigan ang handaan ng pista. Si Mang Ambo ang bantay doon. Maghapon siyang sumisigaw ng "Ingat!"'), { art: h.em('&#127754;') }),
      V.say('dado', 'flat', B('Mang Ambo is so grumpy. He always says no!', 'Ang sungit ni Mang Ambo. Lagi na lang bawal!'), { w: ['ambo', 'angry', 3] }),
      V.say('ambo', 'sad', B('I am not angry. I worry! I want every child to go home safe.', 'Hindi ako galit. Nag-aalala ako! Gusto kong makauwi nang ligtas ang bawat bata.'), { g: 3 }),
      V.ask({ who: 'ambo', mood: 'uneasy', g: 2,
        prompt: B('Mang Ambo sounds angry. But inside, he is afraid that someone might get hurt. What is he feeling?', 'Parang galit si Mang Ambo. Pero sa loob, takot siyang may masaktan. Ano ang nararamdaman niya?'),
        options: [
          { w: B('worried', 'nag-aalala'), mood: 'uneasy', ok: true, reply: B('Yes. Sometimes grown-ups sound angry when they are really worried about you.', 'Tama. Minsan, parang galit ang matatanda pero ang totoo, nag-aalala sila sa iyo.') },
          { w: B('bored', 'naiinip'), mood: 'flat', reply: B('Bored is when there is nothing to do. Think about why he shouts.', 'Naiinip ka kapag walang magawa. Isipin kung bakit siya sumisigaw.') },
          { w: B('jealous', 'naiinggit'), mood: 'sad', reply: B('Jealous is wishing for what others have. Think about why he shouts.', 'Naiinggit ka kapag gusto mo ang mayroon ang iba. Isipin kung bakit siya sumisigaw.') }] }),
      V.cool({ who: 'me', hot: 'tired', start: 4,
        prompt: B('The sun is very hot today, and your body is too warm. Tap what cools you down.', 'Napakainit ng araw ngayon, at sobrang init na ng katawan mo. Pindutin ang magpapalamig sa iyo.'),
        tools: [
          { icon: '&#128167;', w: B('drink water', 'uminom ng tubig'), cool: true, reply: B('Drink often, even before you feel thirsty.', 'Uminom nang madalas, kahit hindi ka pa nauuhaw.') },
          { icon: '&#128082;', w: B('wear a hat', 'magsuot ng sumbrero'), cool: true, reply: B('A hat keeps the sun off your head.', 'Pinoprotektahan ng sumbrero ang ulo mo sa araw.') },
          { icon: '&#127796;', w: B('rest in the shade', 'magpahinga sa lilim'), cool: true, reply: B('Shade is cooler. Rest a while.', 'Mas malamig sa lilim. Magpahinga sandali.') },
          { icon: '&#128085;', w: B('wear light clothes', 'magsuot ng manipis na damit'), cool: true, reply: B('Light clothes let your body cool.', 'Nakakapresko ang manipis na damit.') },
          { icon: '&#127939;', w: B('keep running in the sun', 'tumakbo pa sa arawan'), reply: B('Running makes you hotter. Rest first.', 'Lalo kang iinit kapag tumakbo. Magpahinga muna.') },
          { icon: '&#9728;', w: B('play under the noon sun', 'maglaro sa tanghaling tapat'), reply: B('The noon sun is the hottest. Find shade.', 'Pinakamainit ang araw sa tanghali. Humanap ng lilim.') }],
        end: B('Cool and safe! Now you can play again.', 'Presko at ligtas! Puwede ka nang maglaro ulit.') }),
      V.body({ who: 'me', mood: 'tired',
        prompt: B('How does your body tell you it is TOO hot? Tap the glowing spots.', 'Paano sinasabi ng katawan mo na SOBRANG init na? Pindutin ang mga umiilaw.'),
        spots: [
          { at: 'head', icon: '&#128171;', text: B('You feel dizzy, or your head hurts.', 'Nahihilo ka, o sumasakit ang ulo mo.') },
          { at: 'chest', icon: '&#128147;', text: B('Your heart beats fast and you feel very tired.', 'Mabilis ang tibok ng puso mo at pagod na pagod ka.') },
          { at: 'legs', icon: '&#12336;', text: B('Your legs feel weak.', 'Nanghihina ang mga binti mo.') }],
        end: B('If you feel these: stop, go to the shade, drink water, and tell a grown-up.', 'Kapag naramdaman mo ito: huminto, pumunta sa lilim, uminom ng tubig, at magsabi sa nakatatanda.') }),
      V.find({ who: 'ambo', mood: 'happy', g: 2,
        prompt: B('Before we swim, tap the things that keep us safe.', 'Bago tayo lumangoy, pindutin ang mga magpapanatili sa ating ligtas.'),
        tiles: [
          { icon: '&#128064;', label: B('a grown-up is watching', 'may nakatatandang nagbabantay'), ok: true, reply: B('Yes. We never swim alone. A grown-up must be watching.', 'Tama. Hindi tayo lumalangoy nang mag-isa. Dapat may nakatatandang nagbabantay.') },
          { icon: V.ic.vest, label: B('a life vest on the boat', 'life vest sa bangka'), ok: true, reply: B('Yes. A life vest helps you float.', 'Tama. Tinutulungan ka ng life vest na lumutang.') },
          { icon: '&#127946;', label: B('stay where it is shallow', 'manatili sa mababaw'), ok: true, reply: B('Yes. Stay where your feet can touch the sand.', 'Tama. Manatili kung saan abot ng paa mo ang buhangin.') },
          { icon: '&#128100;', label: B('swim all alone', 'lumangoy nang mag-isa'), reply: B('Never swim alone. Find a grown-up to watch.', 'Huwag lumangoy nang mag-isa. Humanap ng nakatatandang magbabantay.') },
          { icon: '&#128075;', label: B('push a friend into the water', 'itulak ang kaibigan sa tubig'), reply: B('Pushing is not safe near water.', 'Hindi ligtas ang tulakan malapit sa tubig.') },
          { icon: '&#127754;', label: B('swim in big waves', 'lumangoy sa malalaking alon'), reply: B('Big waves are strong. We wait for calm water.', 'Malakas ang malalaking alon. Hintayin nating kumalma ang tubig.') }],
        end: B('Now you know the water rules!', 'Alam mo na ang mga tuntunin sa tubig!') }),
      V.imagine({ who: 'dado', mood: 'wow', art: V.ic.vball,
        prompt: B('The ball floats away into deep water.', 'Inanod ang bola papunta sa malalim na tubig.'),
        ask: B('What should Dado do?', 'Ano ang dapat gawin ni Dado?'),
        paths: [
          { icon: '&#127946;', label: B('Dado swims out to get it.', 'Lalanguyin ito ni Dado.'), faces: [['dado', 'scared'], ['ambo', 'uneasy']],
            text: B('The water gets deep fast. Dado feels scared. Mang Ambo has to bring him back.', 'Biglang lumalim ang tubig. Natakot si Dado. Kinailangan siyang sunduin ni Mang Ambo.') },
          { icon: '&#128227;', label: B('Dado calls Mang Ambo.', 'Tatawagin ni Dado si Mang Ambo.'), good: true, faces: [['dado', 'happy'], ['ambo', 'happy']],
            text: B('Mang Ambo gets the ball with his boat. Everyone is safe.', 'Kinuha ni Mang Ambo ang bola gamit ang bangka niya. Ligtas ang lahat.') }],
        win: B('A ball can be replaced. You cannot. Call a grown-up.', 'Napapalitan ang bola. Ikaw, hindi. Tumawag ng nakatatanda.') }),
      vests(),
      V.find({ who: 'lola', mood: 'happy',
        prompt: B('Lola is cooking the feast. Tap everything that is HOT or can burn. Only grown-ups touch these.', 'Nagluluto si Lola ng handa. Pindutin ang lahat ng MAINIT o nakakapaso. Matatanda lang ang humahawak nito.'),
        tiles: [
          { icon: '&#127858;', label: B('the pot on the stove', 'kaldero sa kalan'), ok: true, reply: B('Hot! Stay back from the stove.', 'Mainit! Lumayo sa kalan.') },
          { icon: '&#128293;', label: B('the cooking fire', 'apoy sa lutuan'), ok: true, reply: B('Fire burns. Only grown-ups go near it.', 'Nakakapaso ang apoy. Matatanda lang ang lumalapit dito.') },
          { icon: '&#9749;', label: B('a hot drink', 'mainit na inumin'), ok: true, reply: B('Hot drinks can spill and burn.', 'Puwedeng matapon at makapaso ang mainit na inumin.') },
          { icon: h.svg(44, 44, '0 0 40 40', '<rect x="15" y="16" width="10" height="22" rx="2" fill="#fff3cf" stroke="#d6a62f" stroke-width="2"/><path d="M20 2 Q27 10 20 15 Q13 10 20 2 Z" fill="#ff8a1a"/>'), label: B('matches and candles', 'posporo at kandila'), ok: true, reply: B('Matches and candles are for grown-ups only.', 'Para sa matatanda lang ang posporo at kandila.') },
          { icon: '&#127820;', label: B('bananas', 'saging'), reply: B('Bananas are safe to touch. Yum!', 'Ligtas hawakan ang saging. Sarap!') },
          { icon: '&#127860;', label: B('spoon and fork', 'kutsara at tinidor'), reply: B('Those are on the table and safe.', 'Nasa mesa iyan at ligtas.') }],
        end: B('You found all the hot things. We look, but we do not touch.', 'Nahanap mo ang lahat ng mainit. Tinitingnan lang, hindi hinahawakan.') }),
      V.order({
        prompt: B('If you ever see a fire that is not for cooking, what do you do? Put the steps in order.', 'Kapag may nakita kang apoy na hindi panluto, ano ang gagawin mo? Ayusin ang mga hakbang.'),
        steps: [
          { icon: '&#127939;', label: B('Get out fast.', 'Lumabas agad.') },
          { icon: '&#128682;', label: B('Stay out. Do not go back for anything.', 'Manatili sa labas. Huwag nang bumalik para sa kahit ano.') },
          { icon: '&#128227;', label: B('Shout for a grown-up to help.', 'Sumigaw para tumawag ng nakatatanda.') }],
        end: B('Get out. Stay out. Call for help.', 'Lumabas. Manatili sa labas. Tumawag ng tulong.') }),
      V.say('lola', 'happy', B('And if you ever touch something hot: hold it under cool running water, and tell a grown-up right away.', 'At kapag nakahawak ka ng mainit: itapat ito sa malamig na tubig mula sa gripo, at magsabi agad sa nakatatanda.'), { art: h.em('&#128688;') }),
      V.say('ambo', 'happy', B('Now you know why I shout "Careful!" Thank you for understanding me.', 'Ngayon alam mo na kung bakit ako sumisigaw ng "Ingat!" Salamat sa pag-unawa mo sa akin.'), { g: 1, w: ['dado', 'happy'] }),
      V.glow({ who: 'ambo',
        prompt: B('Tap the lantern to bring back Mang Ambo\'s colors!', 'Pindutin ang parol para ibalik ang mga kulay ni Mang Ambo!'),
        words: [B('worried', 'nag-aalala'), B('careful', 'maingat'), B('understood', 'nauunawaan'), B('thankful', 'nagpapasalamat')],
        text: B('Mang Ambo\'s lantern is glowing! Safety rules are one way grown-ups show they care.', 'Umiilaw na ang parol ni Mang Ambo! Ang mga tuntunin sa kaligtasan ay isang paraan ng pagmamahal ng matatanda.') })
    ]
  });
}());
