/* The Village, chapter 15: Mira and the Stormy Night.
   Night-time fears: scary or really unsafe, calming down, asking for comfort, what helps me feel safe. */
(function () {
  var V = Island.village, B = V.B, h = V.h;

  // Turn on the light: tap each shadow to see what it really is.
  function shadows() {
    var S = [
      { icon: '&#128085;', w: B('a shirt on a chair', 'damit sa upuan') },
      { icon: '&#127795;', w: B('a tree branch', 'sanga ng puno') },
      { icon: '&#128049;', w: B('the cat', 'ang pusa') },
      { icon: '&#127890;', w: B('your school bag', 'ang bag mo') }];
    return V.game(function (el, api) {
      var on = [false, false, false, false], n = 0;
      function draw() {
        var i, s = h.top({ who: 'mira', mood: n === 4 ? 'happy' : 'scared' }, 90) +
          h.bubble(h.T(B('The room is full of shadows. What are they really?', 'Puno ng anino ang kuwarto. Ano ba talaga ang mga ito?')), '', B('Tap a shadow to shine the light.', 'Pindutin ang anino para ilawan.')) + h.dots(n, 4) + '<div class="v-opts">';
        for (i = 0; i < 4; i++) {
          s += '<button class="btn v-tile' + (on[i] ? '' : ' v-dark') + '" data-act="sh" data-i="' + i + '"><span class="v-oi">' + (on[i] ? S[i].icon : '&#10067;') + '</span><span class="v-ot">' + (on[i] ? h.E(h.T(S[i].w)) : '&nbsp;') + '</span></button>';
        }
        el.innerHTML = s + '</div>' + h.foot();
        if (n === 4) { h.win(h.T(B('Just everyday things! Light helps us see what is real.', 'Karaniwang bagay lang pala! Sa liwanag, nakikita natin ang totoo.'))); }
      }
      api.on('sh', function (b) {
        var i = +b.getAttribute('data-i');
        if (!on[i]) { on[i] = true; n++; V.tone(500 + n * 60, 0.2); }
        Island.say(h.T(S[i].w)); draw();
      });
      draw();
    });
  }

  V.add({
    id: 'gabi',
    title: B('Mira and the Stormy Night', 'Si Mira at ang Maulang Gabi'),
    scenes: [
      V.say('lola', 'happy', B('A storm is coming tonight. Mira does not want to go to bed.', 'May bagyo mamayang gabi. Ayaw matulog ni Mira.'), { art: h.em('&#9889;') }),
      V.say('mira', 'scared', B('The thunder is so loud! And my room is so dark.', 'Ang lakas ng kulog! At ang dilim ng kuwarto ko.')),
      V.body({ who: 'mira', mood: 'scared',
        prompt: B('What is Mira\'s body telling her?', 'Ano ang sinasabi ng katawan ni Mira?'),
        spots: [
          { at: 'chest', icon: '&#128147;', text: B('Her heart thumps.', 'Kumakabog ang puso niya.') },
          { at: 'head', icon: '&#128173;', text: B('Her mind makes scary pictures.', 'Nakakatakot ang naiisip niya.') },
          { at: 'hands', icon: '&#9994;', text: B('She grips her blanket tight.', 'Mahigpit ang hawak niya sa kumot.') }],
        end: B('Fear is the body\'s alarm. Sometimes it rings when we are safe.', 'Alarma ng katawan ang takot. Minsan tumutunog ito kahit ligtas tayo.') }),
      V.sort({
        prompt: B('Is it only scary, or is it really not safe?', 'Nakakatakot lang ba ito, o talagang hindi ligtas?'),
        bins: [{ icon: '&#128155;', label: B('I am safe. It only feels scary.', 'Ligtas ako. Nakakatakot lang.') }, { icon: '&#9995;', label: B('not safe: get a grown-up', 'hindi ligtas: tumawag ng matanda') }],
        items: [
          { icon: '&#9889;', label: B('Thunder far away, and I am inside.', 'Kulog sa malayo, at nasa loob ako.'), bin: 0, why: B('Thunder is loud, but it cannot come inside.', 'Malakas ang kulog, pero hindi ito makakapasok.') },
          { icon: '&#128100;', label: B('A shadow on the wall.', 'Anino sa dingding.'), bin: 0, why: B('A shadow cannot touch you.', 'Hindi ka mahahawakan ng anino.') },
          { icon: '&#127811;', label: B('The wind whistles at the window.', 'Sumisipol ang hangin sa bintana.'), bin: 0, why: B('That is only the wind.', 'Hangin lang iyon.') },
          { icon: '&#128293;', label: B('I smell smoke.', 'May naaamoy akong usok.'), bin: 1, why: B('Tell a grown-up right away.', 'Magsabi agad sa matanda.') },
          { icon: '&#128167;', label: B('Water is coming into the house.', 'Pumapasok ang tubig sa bahay.'), bin: 1, why: B('Tell a grown-up right away.', 'Magsabi agad sa matanda.') }] }),
      V.say('tala', 'happy', B('It is okay to be scared. We can show our body that it is safe.', 'Ayos lang matakot. Kaya nating ipakita sa katawan na ligtas ito.')),
      shadows(),
      V.count({ who: 'mira', mood: 'uneasy', n: 5,
        prompt: B('Lightning! Count slowly until the thunder comes.', 'Kidlat! Magbilang nang dahan-dahan hanggang kumulog.'),
        end: B('Five! The storm is far away, and counting keeps us calm.', 'Lima! Malayo ang bagyo, at nakakakalma ang pagbibilang.') }),
      V.breathe({ who: 'mira', mood: 'uneasy', rounds: 2,
        prompt: B('Breathe with Mira. Smell the flower... then blow the candle.', 'Huminga kasama si Mira. Amuyin ang bulaklak... tapos hipan ang kandila.'),
        end: B('Her heart is slowing down.', 'Bumabagal na ang tibok ng puso niya.') }),
      V.imagine({ who: 'mira', mood: 'uneasy',
        prompt: B('Mira still feels a little scared.', 'Medyo takot pa rin si Mira.'),
        ask: B('What should Mira do?', 'Ano ang dapat gawin ni Mira?'),
        paths: [
          { icon: '&#128716;', label: B('Hide under the blanket all night.', 'Magtago sa ilalim ng kumot buong gabi.'), faces: [['mira', 'scared']],
            text: B('Alone in the dark, the fear grows bigger.', 'Mag-isa sa dilim, lalong lumalaki ang takot.') },
          { icon: '&#128172;', label: B('Call Mama and tell her.', 'Tawagin si Mama at magsabi.'), good: true, faces: [['mira', 'calm'], ['mama', 'happy']],
            text: B('Mama sits with her. The fear gets small.', 'Tinabihan siya ni Mama. Lumiit ang takot.') }],
        win: B('Telling someone about a fear makes it smaller.', 'Lumiliit ang takot kapag sinabi mo ito sa iba.') }),
      V.phrase({ who: 'mira', mood: 'uneasy', w: ['mama', 'happy'],
        prompt: B('Help Mira ask for comfort.', 'Tulungan si Mira na humingi ng kasama.'),
        parts: [B('I feel scared.', 'Natatakot po ako.'), B('Can you stay with me', 'Puwede po ba ninyo akong'), B('for a while?', 'samahan sandali?')],
        extra: [{ w: B('I am fine.', 'Ayos lang po ako.'), reply: B('It is okay to say you are scared. Try again.', 'Ayos lang sabihing natatakot ka. Subukan ulit.') }],
        end: B('Asking for comfort is brave.', 'Matapang ang humihingi ng kasama.') }),
      V.pick({ key: 'bed', need: 2,
        prompt: B('What helps YOU feel safe at bedtime?', 'Ano ang nakakatulong sa IYO para panatag kang matulog?'),
        options: [
          { id: 'light', icon: '&#128161;', w: B('a small light', 'maliit na ilaw') },
          { id: 'hug', icon: '&#128149;', w: B('a hug', 'yakap') },
          { id: 'story', icon: '&#128214;', w: B('a story', 'kuwento') },
          { id: 'music', icon: '&#127925;', w: B('soft music', 'mahinang musika') },
          { id: 'toy', icon: '&#128059;', w: B('a favorite toy', 'paboritong laruan') },
          { id: 'pray', icon: '&#128591;', w: B('a prayer', 'dasal') },
          { id: 'call', icon: '&#128172;', w: B('calling Mama or Papa', 'pagtawag kay Mama o Papa') },
          { id: 'breath', icon: '&#127800;', w: B('slow breaths', 'mabagal na paghinga') }],
        end: B('Now you have a bedtime kit!', 'May pampatulog ka nang panatag!') }),
      V.ask({ who: 'mira', mood: 'calm', open: true, fixed: true,
        prompt: B('The storm has passed. If you were Mira, how would you feel?', 'Tapos na ang bagyo. Kung ikaw si Mira, ano ang mararamdaman mo?'),
        options: [
          { w: B('safe', 'ligtas'), mood: 'happy', reply: B('Safe! Mama is near, and the storm is gone.', 'Ligtas! Malapit si Mama, at wala na ang bagyo.') },
          { w: B('peaceful', 'panatag'), mood: 'calm', reply: B('Peaceful is a quiet, soft feeling inside.', 'Tahimik at magaan sa loob kapag panatag ka.') },
          { w: B('sleepy', 'inaantok'), mood: 'sleepy', reply: B('Sleepy! Time for sweet dreams.', 'Inaantok! Oras na para matulog nang mahimbing.') }] }),
      V.glow({ who: 'mira',
        prompt: B('Tap the lantern to make it shine brighter!', 'Pindutin ang parol para lalo itong lumiwanag!'),
        words: [B('scared', 'natatakot'), B('comforted', 'naaliw'), B('peaceful', 'panatag'), B('brave', 'matapang')],
        text: B('Fears are okay. Check if it is real, breathe, and tell someone.', 'Ayos lang matakot. Alamin kung totoo, huminga, at magsabi.') })
    ]
  });
}());
