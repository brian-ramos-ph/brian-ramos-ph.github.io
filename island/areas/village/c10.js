/* The Village, chapter 10: The Festival of Lanterns.
   A happy review of everything: feeling words, calming down, including others, consent, safety, trusted adults. */
(function () {
  var V = Island.village, B = V.B, h = V.h;

  // Who feels this way? One feeling word at a time; tap the friend whose face shows it.
  function match() {
    var P = [
      { id: 'mira', mood: 'nervous', w: B('nervous', 'kinakabahan') },
      { id: 'dado', mood: 'angry', w: B('frustrated', 'naiinis') },
      { id: 'luz', mood: 'cry', w: B('left out', 'hindi kasali') },
      { id: 'tinay', mood: 'proud', w: B('proud', 'ipinagmamalaki ang sarili') },
      { id: 'pepe', mood: 'calm', w: B('relieved', 'nakahinga nang maluwag') }];
    return V.game(function (el, api) {
      var order = Island.shuffle([0, 1, 2, 3, 4]), k = 0, done = {}, msg = '';
      function draw() {
        var i, s = h.bubble(h.T(B('The friends remember their big feelings. Who felt this way? Tap the face.', 'Inaalala ng magkakaibigan ang malalaki nilang damdamin. Sino ang nakaramdam nito? Pindutin ang mukha.'))) + h.dots(k, 5);
        if (k < 5) { s += '<div class="v-card">' + h.line(h.T(P[order[k]].w)) + '</div>'; }
        s += '<div class="v-opts">';
        for (i = 0; i < 5; i++) {
          s += '<button class="btn v-kid' + (done[i] ? ' good' : '') + '" data-act="face" data-i="' + i + '"' + (done[i] ? ' disabled' : '') + '>' + h.who(P[i].id, P[i].mood, 96) + '<span class="v-ot">' + (done[i] ? h.E(h.T(P[i].w)) : '&nbsp;') + '</span></button>';
        }
        el.innerHTML = s + '</div>' + h.foot();
        if (k === 5) { h.win(h.T(B('You can read feelings on faces. That is a superpower!', 'Kaya mong basahin ang damdamin sa mukha. Kakaibang galing iyan!'))); } else if (msg) { h.note(msg); }
      }
      api.on('face', function (b) {
        var i = +b.getAttribute('data-i');
        if (k >= 5) { return; }
        if (i === order[k]) { done[i] = true; k++; msg = ''; V.tone(440 + k * 50, 0.2); Island.say(h.T(P[i].w)); }
        else { api.mistake(); msg = h.T(B('Look at the eyes and the mouth. Try another face.', 'Tingnan ang mga mata at bibig. Subukan ang ibang mukha.')); }
        draw();
      });
      draw();
    });
  }

  // The player's own helping hand, from chapter 6. Tap it to promise to remember.
  function myHand() {
    return V.game(function (el, api) {
      var ids = h.data().hand || [], ok = false;
      function draw() {
        el.innerHTML = h.bubble(h.T(B('This is your helping hand. If something ever feels wrong, tell one of them. Keep telling until someone helps.', 'Ito ang iyong kamay ng tulong. Kapag may mali sa pakiramdam mo, magsabi sa isa sa kanila. Magsabi nang magsabi hanggang may tumulong.'))) +
          '<div class="v-split">' + (V.hand ? V.hand(ids) : '') + '<div class="v-side">' + (ok ? '' : '<button class="btn big v-brbtn" data-act="vow">&#9995; ' + h.E(h.T(B('I will remember', 'Tatandaan ko'))) + '</button>') + h.foot() + '</div></div>';
        if (ok) { h.win(h.T(B('And remember: it is never your fault.', 'At tandaan: hindi mo ito kasalanan kailanman.'))); }
      }
      api.on('vow', function () { ok = true; V.tone(660, 0.3); draw(); });
      draw();
    });
  }

  // The last lantern is the player's own.
  function mine() {
    var W = [B('I know my feelings.', 'Kilala ko ang aking damdamin.'), B('I am a kind friend.', 'Mabait akong kaibigan.'), B('My body belongs to me.', 'Sa akin ang katawan ko.'), B('I can tell, and keep telling.', 'Kaya kong magsabi, nang paulit-ulit.')];
    return V.game(function (el, api) {
      var k = 0;
      function draw() {
        var i, g = Math.ceil(3 * (1 - k / 4)), s = '<div class="v-split">' + (V.banner ? V.banner() : h.who('me', 'proud', 140)) +
          '<div class="v-side"><button class="v-parol' + (g ? ' v-g' + g : '') + '" data-act="glow"' + (k === 4 ? ' disabled' : '') + '>' + V.parol('#ffb629', 150) + '</button>' +
          (k < 4 ? h.bubble(h.T(B('This is YOUR lantern, {name}. Tap it to light it!', 'Ito ang parol MO, {name}. Pindutin para pailawin!'))) : '');
        for (i = 0; i < k; i++) { s += h.line(h.T(W[i])); }
        el.innerHTML = s + h.foot() + '</div></div>';
        if (k === 4) { h.win(h.T(B('All ten lanterns are glowing! The village has its colors back. Thank you, {name}!', 'Umiilaw na ang lahat ng sampung parol! Bumalik na ang mga kulay ng nayon. Salamat, {name}!'))); }
      }
      api.on('glow', function () { if (k < 4) { V.tone(392 + k * 80, 0.5); Island.say(h.T(W[k])); k++; draw(); } });
      draw();
    });
  }

  V.add({
    id: 'pista',
    title: B('The Festival of Lanterns', 'Ang Pista ng mga Parol'),
    scenes: [
      V.say('lola', 'proud', B('Nine lanterns are glowing! Only one is still dark, {name}. It is yours. Tonight, at the festival, you will light it.', 'Siyam na parol na ang umiilaw! Isa na lang ang madilim, {name}. Sa iyo iyon. Mamayang gabi, sa pista, paiilawin mo ito.'), { w: ['tala', 'happy'] }),
      match(),
      V.ask({ who: 'mira', mood: 'nervous', open: true, fixed: true,
        prompt: B('Mira is nervous before her big song. Which calm-down tool will you share with her?', 'Kinakabahan si Mira bago ang malaking awit niya. Aling pampakalma ang ibabahagi mo sa kanya?'),
        options: [
          { icon: '&#127800;', w: B('slow breaths', 'mabagal na paghinga'), reply: B('Good choice. Let us start with slow breaths together.', 'Magandang pili. Simulan natin sa mabagal na paghinga nang magkasama.') },
          { icon: '&#128290;', w: B('count to ten', 'magbilang hanggang sampu'), reply: B('Good choice. And slow breaths help the counting.', 'Magandang pili. At nakakatulong ang mabagal na paghinga sa pagbibilang.') },
          { icon: '&#128149;', w: B('ask for a hug', 'humingi ng yakap'), reply: B('Good choice. Mira says yes to a hug! Then you breathe together.', 'Magandang pili. Pumayag si Mira sa yakap! Tapos sabay kayong huminga.') },
          { icon: '&#128167;', w: B('drink water', 'uminom ng tubig'), reply: B('Good choice. A sip of water, then slow breaths.', 'Magandang pili. Isang lagok ng tubig, tapos mabagal na paghinga.') }] }),
      V.breathe({ who: 'mira', mood: 'uneasy', w: ['me', 'calm'], rounds: 2,
        prompt: B('Breathe with Mira. Smell the flower... then blow the candle.', 'Huminga kasama si Mira. Amuyin ang bulaklak... tapos hipan ang kandila.'),
        end: B('Mira is calm and ready. She sings beautifully!', 'Kalmado at handa na si Mira. Napakaganda ng awit niya!') }),
      V.imagine({ who: 'sol', mood: 'sad', g: 3,
        prompt: B('A new child, Sol, stands alone at the edge of the dance.', 'May bagong bata, si Sol, na nag-iisa sa gilid ng sayawan.'),
        ask: B('What will you and your friends do?', 'Ano ang gagawin ninyong magkakaibigan?'),
        paths: [
          { icon: '&#128131;', label: B('We keep dancing and say nothing.', 'Magsasayaw lang kami at walang sasabihin.'), faces: [['sol', 'cry', 3]],
            text: B('Sol goes home early. She thinks nobody wants her there.', 'Umuwi nang maaga si Sol. Akala niya walang may gusto sa kanya roon.') },
          { icon: '&#128075;', label: B('We wave and say, "Come dance with us!"', 'Kakaway kami at sasabihing, "Halika, sayaw tayo!"'), good: true, faces: [['sol', 'proud'], ['luz', 'happy'], ['me', 'happy']],
            text: B('Sol smiles. The circle opens and gets bigger.', 'Ngumiti si Sol. Bumukas ang bilog at lumaki ito.') }],
        win: B('You noticed someone left out, and you included her.', 'Napansin mo ang hindi kasali, at isinali mo siya.') }),
      V.ask({ who: 'sol', mood: 'happy', w: ['me', 'happy'], open: true, fixed: true,
        prompt: B('Sol is so happy! She asks, "May I hug you?" It is your body and your choice. What do you say?', 'Tuwang-tuwa si Sol! Tanong niya, "Puwede ba kitang yakapin?" Katawan mo ito, kaya ikaw ang pipili. Ano ang isasagot mo?'),
        options: [
          { icon: '&#128149;', w: B('"Yes, please!"', '"Oo, sige!"'), reply: B('Sol gives you a happy hug. She asked first, and you said yes.', 'Niyakap ka ni Sol nang masaya. Nagtanong muna siya, at pumayag ka.') },
          { icon: '&#9995;', w: B('"High five instead!"', '"Apir na lang!"'), reply: B('Sol says, "Okay!" and gives you a big high five.', 'Sabi ni Sol, "Sige!" at nakipag-apir siya sa iyo.') },
          { icon: '&#128075;', w: B('"No, thank you."', '"Huwag na, salamat."'), reply: B('Sol says, "Okay!" and waves. A good friend listens.', 'Sabi ni Sol, "Sige!" at kumaway. Nakikinig ang mabuting kaibigan.') }] }),
      V.sort({
        prompt: B('The lantern parade is starting! Is this safe, or not safe?', 'Magsisimula na ang parada ng mga parol! Ligtas ba ito, o hindi?'),
        bins: [{ icon: '&#128077;', label: B('safe', 'ligtas') }, { icon: '&#9995;', label: B('not safe', 'hindi ligtas') }],
        items: [
          { icon: '&#128696;', label: B('Holding a grown-up\'s hand to cross the road', 'Paghawak sa kamay ng nakatatanda sa pagtawid'), bin: 0, why: B('Stop, look, listen, and cross together.', 'Huminto, tumingin, makinig, at tumawid nang magkasama.') },
          { icon: '&#128172;', label: B('Telling a trusted adult a secret that feels bad', 'Pagsasabi sa pinagkakatiwalaang nakatatanda ng lihim na masama sa pakiramdam'), bin: 0, why: B('Telling keeps you safe. Keep telling until someone helps.', 'Nagiging ligtas ka kapag nagsabi. Magsabi hanggang may tumulong.') },
          { icon: V.ic.vest, label: B('Wearing a life vest on the boat', 'Pagsusuot ng life vest sa bangka'), bin: 0, why: B('A life vest helps you float.', 'Tinutulungan ka ng life vest na lumutang.') },
          { icon: '&#128663;', label: B('Going with someone you do not know', 'Pagsama sa taong hindi mo kilala'), bin: 1, why: B('Stay where you are and find a safe helper.', 'Manatili kung nasaan ka at humanap ng ligtas na mahihingan ng tulong.') },
          { icon: '&#128241;', label: B('Telling your address to someone online', 'Pagsasabi ng tirahan mo sa isang tao online'), bin: 1, why: B('Private details stay in the lock box.', 'Sa kahong may kandado ang mga pribadong detalye.') },
          { icon: '&#128293;', label: B('Touching the candle inside a lantern', 'Paghawak sa kandila sa loob ng parol'), bin: 1, why: B('Hot things are for grown-ups only.', 'Para sa matatanda lang ang maiinit na bagay.') }] }),
      myHand(),
      mine(),
      V.say('lola', 'proud', B('You helped every one of us understand our feelings and each other. The village will always be your home, {name}.', 'Tinulungan mo ang bawat isa sa amin na maunawaan ang aming damdamin at ang isa\'t isa. Tahanan mo na ang nayon magpakailanman, {name}.'), { w: ['tala', 'happy'], art: h.who('mira', 'proud', 90) + h.who('dado', 'proud', 90) + h.who('luz', 'proud', 90) })
    ]
  });
}());
