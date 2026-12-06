/* The Village, chapter 1: Mira's Quiet Song.
   Naming a feeling (nervous), finding it in the body, slow breathing, imagining what would happen. */
(function () {
  var V = Island.village, B = V.B, h = V.h;

  // Help Mira sing: tap the note that glows. Any note makes a sound; nothing is ever wrong here.
  function sing() {
    var tune = [0, 1, 2, 0, 2, 3, 4, 4], F = [262, 294, 330, 392, 440], col = ['#e05a7a', '#e8853a', '#d6a62f', '#3fa66b', '#2f9bd6'];
    return V.game(function (el, api) {
      var k = 0;
      function draw() {
        var i, s = h.top({ who: 'mira', mood: k >= tune.length ? 'proud' : (k > 3 ? 'happy' : 'uneasy'), g: k >= tune.length ? 1 : 2 }, 110) +
          h.bubble(h.T(B('Help Mira sing! Tap the note that glows.', 'Tulungan si Mira na umawit! Pindutin ang notang umiilaw.'))) + h.dots(k, tune.length, '&#9834;') + '<div class="v-notes">';
        for (i = 0; i < 5; i++) {
          s += '<button class="v-note' + (k < tune.length && tune[k] === i ? ' glow' : '') + '" style="background:' + col[i] + '" data-act="note" data-i="' + i + '">&#9834;</button>';
        }
        el.innerHTML = s + '</div>' + h.foot();
        if (k >= tune.length) { h.win(h.T(B('Mira sang her whole song!', 'Naawit ni Mira ang buong kanta niya!'))); }
      }
      api.on('note', function (b) {
        var i = +b.getAttribute('data-i');
        V.tone(F[i], 0.45);
        if (k < tune.length && i === tune[k]) { k++; draw(); }
      });
      draw();
    });
  }

  V.add({
    id: 'mira',
    title: B('Mira\'s Quiet Song', 'Ang Tahimik na Awit ni Mira'),
    scenes: [
      V.say('lola', 'happy', B('Welcome to our village, {name}. I am Lola Sinag. Look, our lanterns have lost their colors.', 'Maligayang pagdating sa aming nayon, {name}. Ako si Lola Sinag. Tingnan mo, nawalan ng kulay ang aming mga parol.'), { g: 3 }),
      V.say('lola', 'sad', B('We forgot how to understand our feelings. Will you help us, one friend at a time?', 'Nakalimutan namin kung paano unawain ang aming damdamin. Tutulungan mo ba kami, isa-isa?'), { g: 3, w: ['tala', 'happy'] }),
      V.say('mira', 'nervous', B('I am Mira. I will sing at the festival tonight. But my body feels strange.', 'Ako si Mira. Aawit ako sa pista mamayang gabi. Pero kakaiba ang pakiramdam ng katawan ko.'), { g: 3 }),
      V.body({ who: 'mira', mood: 'nervous', g: 2,
        prompt: B('Tap the glowing spots. What is Mira\'s body telling her?', 'Pindutin ang mga umiilaw. Ano ang sinasabi ng katawan ni Mira?'),
        spots: [
          { at: 'tummy', icon: V.ic.butterfly, text: B('Her tummy flutters, like butterflies.', 'Parang may mga paruparo sa tiyan niya.') },
          { at: 'chest', icon: '&#128147;', text: B('Her heart beats fast.', 'Mabilis ang tibok ng puso niya.') },
          { at: 'hands', icon: '&#128166;', text: B('Her hands are sweaty.', 'Pawis ang mga kamay niya.') },
          { at: 'legs', icon: '&#12336;', text: B('Her knees feel wobbly.', 'Nanginginig ang mga tuhod niya.') }],
        end: B('Our body tells us how we feel.', 'Sinasabi ng ating katawan ang ating nararamdaman.') }),
      V.ask({ who: 'mira', mood: 'nervous', g: 2,
        prompt: B('Butterflies, a fast heart, wobbly knees. What is this feeling called?', 'Paruparo sa tiyan, mabilis na puso, nanginginig na tuhod. Ano ang tawag sa damdaming ito?'),
        options: [
          { w: B('nervous', 'kinakabahan'), mood: 'nervous', ok: true, reply: B('Yes. Nervous is when you worry before something big.', 'Tama. Kinakabahan ka kapag nag-aalala ka bago ang isang malaking bagay.') },
          { w: B('sleepy', 'inaantok'), mood: 'sleepy', reply: B('Sleepy feels slow and heavy. Look at Mira again.', 'Mabagal at mabigat ang antok. Tingnan ulit si Mira.') },
          { w: B('angry', 'galit'), mood: 'angry', reply: B('Angry feels hot. Look at Mira again.', 'Mainit sa pakiramdam ang galit. Tingnan ulit si Mira.') }] }),
      V.say('tala', 'happy', B('Everybody feels nervous sometimes. It is okay! We can help our body calm down.', 'Lahat tayo ay kinakabahan minsan. Ayos lang iyon! Kaya nating pakalmahin ang ating katawan.')),
      V.breathe({ who: 'mira', mood: 'uneasy', g: 2, rounds: 3,
        prompt: B('Breathe with Mira. Smell the flower... then blow the candle.', 'Huminga kasama si Mira. Amuyin ang bulaklak... tapos hipan ang kandila.'),
        end: B('Slow breaths tell your body: I am safe.', 'Sinasabi ng mabagal na paghinga sa katawan mo: ligtas ako.') }),
      V.imagine({
        prompt: B('It is almost time to sing.', 'Malapit nang umawit si Mira.'),
        ask: B('What should Mira do?', 'Ano ang dapat gawin ni Mira?'),
        paths: [
          { icon: '&#127968;', label: B('Mira hides at home.', 'Magtatago si Mira sa bahay.'), faces: [['mira', 'sad']],
            text: B('No one hears her song. She feels sad and thinks, "What if I had tried?"', 'Walang nakarinig ng awit niya. Malungkot siya at naisip, "Paano kaya kung sinubukan ko?"') },
          { icon: '&#127908;', label: B('Mira breathes slowly and tries.', 'Hihinga nang mabagal si Mira at susubok.'), good: true, faces: [['mira', 'happy'], '&#127926;'],
            text: B('Her voice shakes a little. Then it grows strong. She feels brave!', 'Medyo nanginig ang boses niya. Tapos lumakas ito. Matapang ang pakiramdam niya!') }],
        win: B('Being brave means you feel nervous and still try.', 'Ang pagiging matapang ay ang pagsubok kahit kinakabahan ka.') }),
      sing(),
      V.ask({ who: 'mira', mood: 'proud', g: 1, open: true, fixed: true,
        prompt: B('Mira did it! Imagine you are Mira. How do you feel now?', 'Nagawa ni Mira! Isipin mong ikaw si Mira. Ano ang nararamdaman mo ngayon?'),
        options: [
          { w: B('proud', 'ipinagmamalaki ang sarili'), mood: 'proud', reply: B('Proud is feeling good about something you worked hard to do.', 'Ipinagmamalaki mo ang sarili mo kapag may nagawa kang pinaghirapan mo.') },
          { w: B('relieved', 'nakahinga nang maluwag'), mood: 'calm', reply: B('Relieved is when a worry is over, like a big breath out.', 'Nakahinga ka nang maluwag kapag tapos na ang kaba mo.') },
          { w: B('happy', 'masaya'), mood: 'happy', reply: B('Happy! Singing with friends feels good.', 'Masaya! Ang sarap umawit kasama ang mga kaibigan.') }] }),
      V.glow({ who: 'mira',
        prompt: B('Tap the lantern to bring back Mira\'s colors!', 'Pindutin ang parol para ibalik ang mga kulay ni Mira!'),
        words: [B('nervous', 'kinakabahan'), B('brave', 'matapang'), B('proud', 'ipinagmamalaki ang sarili'), B('relieved', 'nakahinga nang maluwag')],
        text: B('Mira\'s lantern is glowing! You learned four feeling words.', 'Umiilaw na ang parol ni Mira! Natuto ka ng apat na salita ng damdamin.') })
    ]
  });
}());
