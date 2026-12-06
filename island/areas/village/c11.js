/* The Village, chapter 11: Luz and the Spilled Paint.
   Mistakes: guilty and embarrassed feelings, telling the truth, making it right, kind words to myself. */
(function () {
  var V = Island.village, B = V.B, h = V.h;

  // Making it right: tap each paint splat to turn it into a flower.
  function fix() {
    return V.game(function (el, api) {
      var on = [false, false, false, false, false, false], n = 0;
      function draw() {
        var i, s = h.top({ who: 'luz', mood: n === 6 ? 'happy' : 'uneasy', w: ['tinay', n === 6 ? 'happy' : 'flat'] }, 100) +
          h.bubble(h.T(B('Help Luz and Tinay fix the banner. Tap each paint splat to turn it into a flower.', 'Tulungan sina Luz at Tinay na ayusin ang bandila. Pindutin ang bawat mantsa ng pintura para gawing bulaklak.'))) + h.dots(n, 6) + '<div class="v-cloth">';
        for (i = 0; i < 6; i++) { s += '<button class="v-splat' + (on[i] ? ' on' : '') + '" data-act="splat" data-i="' + i + '">' + (on[i] ? '&#127800;' : '') + '</button>'; }
        el.innerHTML = s + '</div>' + h.foot();
        if (n === 6) { h.win(h.T(B('The mistake became a garden! Making it right feels good.', 'Naging hardin ang pagkakamali! Masarap sa pakiramdam ang pagtatama ng mali.'))); }
      }
      api.on('splat', function (b) {
        var i = +b.getAttribute('data-i');
        if (!on[i]) { on[i] = true; n++; V.tone(400 + n * 50, 0.15); draw(); }
      });
      draw();
    });
  }

  V.add({
    id: 'oops',
    title: B('Luz and the Spilled Paint', 'Si Luz at ang Natapong Pintura'),
    scenes: [
      V.say('lola', 'happy', B('The festival is over, {name}, but feelings keep coming. Each one we understand makes the lanterns shine brighter. Look, Luz is hiding behind the stage.', 'Tapos na ang pista, {name}, pero tuloy ang pagdating ng mga damdamin. Lalong lumiliwanag ang mga parol sa bawat damdaming nauunawaan natin. Tingnan mo, nagtatago si Luz sa likod ng entablado.')),
      V.say('luz', 'nervous', B('I spilled paint on Tinay\'s banner. Nobody saw me. My face feels so hot.', 'Natapunan ko ng pintura ang bandila ni Tinay. Walang nakakita sa akin. Ang init ng mukha ko.'), { art: h.em('&#127912;') }),
      V.body({ who: 'luz', mood: 'nervous',
        prompt: B('Tap the glowing spots. What is Luz\'s body telling her?', 'Pindutin ang mga umiilaw. Ano ang sinasabi ng katawan ni Luz?'),
        spots: [
          { at: 'head', icon: '&#128293;', text: B('Her cheeks burn.', 'Nag-iinit ang mga pisngi niya.') },
          { at: 'tummy', icon: '&#127744;', text: B('Her tummy feels heavy.', 'Mabigat ang tiyan niya.') },
          { at: 'legs', icon: '&#127939;', text: B('Her legs want to run and hide.', 'Gustong tumakbo at magtago ng mga binti niya.') }],
        end: B('Her body is saying: I did something I wish I had not done.', 'Sinasabi ng katawan niya: may nagawa akong sana ay hindi ko ginawa.') }),
      V.ask({ who: 'luz', mood: 'nervous',
        prompt: B('Luz knows she did something wrong, and she wishes she could undo it. What is this feeling called?', 'Alam ni Luz na may nagawa siyang mali, at gusto niya itong mabawi. Ano ang tawag sa damdaming ito?'),
        options: [
          { w: B('guilty', 'nakokonsensiya'), mood: 'nervous', ok: true, reply: B('Yes. Guilty is the feeling that says: I did something wrong, and I want to make it right.', 'Tama. Nakokonsensiya ka kapag sinasabi ng loob mo: may nagawa akong mali, at gusto ko itong itama.') },
          { w: B('proud', 'ipinagmamalaki ang sarili'), mood: 'proud', reply: B('Proud is feeling good about what you did. Look at Luz again.', 'Masaya ka sa nagawa mo kapag ganoon. Tingnan ulit si Luz.') },
          { w: B('bored', 'naiinip'), mood: 'flat', reply: B('Bored is when there is nothing to do. Look at Luz again.', 'Naiinip ka kapag walang magawa. Tingnan ulit si Luz.') }] }),
      V.say('tala', 'happy', B('Everyone makes mistakes. A mistake does not make you bad. It is a chance to make things right.', 'Lahat ay nagkakamali. Hindi ka nagiging masama dahil sa pagkakamali. Pagkakataon ito para itama ang mali.')),
      V.imagine({ who: 'luz', mood: 'nervous',
        prompt: B('Nobody saw Luz spill the paint.', 'Walang nakakita nang matapon ni Luz ang pintura.'),
        ask: B('What should Luz do?', 'Ano ang dapat gawin ni Luz?'),
        paths: [
          { icon: '&#128586;', label: B('Luz hides it and says nothing.', 'Itatago ito ni Luz at walang sasabihin.'), faces: [['tinay', 'cry'], ['luz', 'nervous']],
            text: B('Tinay finds her banner and cries. Luz\'s tummy feels worse every hour.', 'Nakita ni Tinay ang bandila at umiyak siya. Lalong bumibigat ang tiyan ni Luz bawat oras.') },
          { icon: '&#128073;', label: B('Luz says, "Benjie did it."', 'Sasabihin ni Luz, "Si Benjie ang may gawa."'), faces: [['benjie', 'cry'], ['tinay', 'angry']],
            text: B('Benjie gets blamed for something he did not do. Now two friends are hurt.', 'Nasisi si Benjie sa hindi niya ginawa. Dalawang kaibigan na ang nasaktan.') },
          { icon: '&#128172;', label: B('Luz tells Tinay the truth.', 'Sasabihin ni Luz kay Tinay ang totoo.'), good: true, faces: [['tinay', 'sad'], ['luz', 'calm']],
            text: B('Tinay is sad about the banner. But she says, "Thank you for telling me."', 'Malungkot si Tinay dahil sa bandila. Pero sabi niya, "Salamat sa pagsasabi mo sa akin."') }],
        win: B('Telling the truth is hard for a moment. Hiding it is hard for a long time.', 'Mahirap sandali ang pagsasabi ng totoo. Mas matagal na mahirap ang pagtatago nito.') }),
      V.phrase({ who: 'luz', mood: 'uneasy', w: ['tinay', 'flat'],
        prompt: B('Help Luz tell the truth. Build her words.', 'Tulungan si Luz na sabihin ang totoo. Buuin ang sasabihin niya.'),
        parts: [B('I made a mistake.', 'Nagkamali ako.'), B('I spilled paint on your banner.', 'Natapunan ko ng pintura ang bandila mo.'), B('I want to help fix it.', 'Gusto kong tumulong na ayusin ito.')],
        extra: [{ w: B('Benjie did it!', 'Si Benjie ang may gawa!'), reply: B('That is not true, and it would hurt Benjie. Try again.', 'Hindi iyan totoo, at masasaktan si Benjie. Subukan ulit.') },
          { w: B('It is no big deal.', 'Maliit na bagay lang \'yan.'), reply: B('It is a big deal to Tinay. Try honest words.', 'Mahalaga iyon kay Tinay. Subukan ang tapat na salita.') }],
        end: B('Honest words: what happened, and how you will help.', 'Tapat na salita: kung ano ang nangyari, at paano ka tutulong.') }),
      V.say('tinay', 'sad', B('I feel sad about my banner. But I am glad you told me the truth. Let us fix it together.', 'Nalulungkot ako sa bandila ko. Pero natutuwa akong sinabi mo ang totoo. Ayusin natin ito nang magkasama.'), { w: ['luz', 'uneasy'] }),
      fix(),
      V.sort({
        prompt: B('After a mistake, what do we say to ourselves? Where does this one go?', 'Pagkatapos magkamali, ano ang sinasabi natin sa sarili? Saan ito ilalagay?'),
        bins: [{ icon: '&#128151;', label: B('kind words to myself', 'mabait na salita sa sarili') }, { icon: '&#9889;', label: B('harsh words to myself', 'malupit na salita sa sarili') }],
        hint: B('Would you say this to a friend who made a mistake?', 'Sasabihin mo ba ito sa kaibigang nagkamali?'),
        items: [
          { label: B('"I am so stupid."', '"Ang tanga-tanga ko."'), bin: 1, why: B('You would not say that to a friend. Be just as kind to yourself.', 'Hindi mo iyan sasabihin sa kaibigan. Maging mabait ka rin sa sarili mo.') },
          { label: B('"Everyone makes mistakes."', '"Lahat ay nagkakamali."'), bin: 0, why: B('True, and kind.', 'Totoo, at mabait.') },
          { label: B('"I can make it right."', '"Kaya ko itong itama."'), bin: 0, why: B('That helps you take the next step.', 'Tinutulungan ka niyan sa susunod na hakbang.') },
          { label: B('"I always ruin everything."', '"Lagi ko na lang sinisira ang lahat."'), bin: 1, why: B('"Always" is not true. One mistake is just one mistake.', 'Hindi totoo ang "lagi." Ang isang pagkakamali ay isa lang.') },
          { label: B('"Next time I will be more careful."', '"Sa susunod, mag-iingat na ako."'), bin: 0, why: B('That is how we learn.', 'Ganyan tayo natututo.') }] }),
      V.ask({ who: 'luz', mood: 'wow', art: h.em('&#128064;'),
        prompt: B('Later, Luz trips on the stage steps. Everybody turns to look. What is this feeling called?', 'Maya-maya, natisod si Luz sa hagdan ng entablado. Napatingin ang lahat. Ano ang tawag sa damdaming ito?'),
        options: [
          { w: B('embarrassed', 'napahiya'), mood: 'uneasy', ok: true, reply: B('Yes. Embarrassed is when it feels like everyone is looking at you. It passes quickly.', 'Tama. Napapahiya ka kapag parang nakatingin sa iyo ang lahat. Mabilis din itong lumilipas.') },
          { w: B('jealous', 'naiinggit'), mood: 'sad', reply: B('Jealous is wishing for what others have. Try again.', 'Naiinggit ka kapag gusto mo ang mayroon ang iba. Subukan ulit.') },
          { w: B('relieved', 'nakahinga nang maluwag'), mood: 'calm', reply: B('Relieved is when a worry is over. Try again.', 'Ganoon kapag tapos na ang kaba. Subukan ulit.') }] }),
      V.imagine({ who: 'luz', mood: 'uneasy',
        prompt: B('You saw Luz trip. She looks embarrassed.', 'Nakita mong natisod si Luz. Mukhang napahiya siya.'),
        ask: B('What will you do?', 'Ano ang gagawin mo?'),
        paths: [
          { icon: '&#128518;', label: B('I laugh and point.', 'Tatawa ako at ituturo siya.'), faces: [['luz', 'cry']],
            text: B('Luz wants to disappear. The feeling gets bigger.', 'Gusto nang maglaho ni Luz. Lalong lumaki ang hiya niya.') },
          { icon: '&#128170;', label: B('I help her up and say, "That happens to me too."', 'Tutulungan ko siyang tumayo at sasabihing, "Nangyayari din sa akin iyan."'), good: true, faces: [['luz', 'happy'], ['me', 'happy']],
            text: B('Luz smiles. The feeling gets small and floats away.', 'Ngumiti si Luz. Lumiit ang hiya at naglaho.') }],
        win: B('A kind friend makes embarrassing moments shrink.', 'Pinaliliit ng mabait na kaibigan ang nakakahiyang sandali.') }),
      V.glow({ who: 'luz',
        prompt: B('Tap the lantern to make it shine brighter!', 'Pindutin ang parol para lalo itong lumiwanag!'),
        words: [B('guilty', 'nakokonsensiya'), B('embarrassed', 'napahiya'), B('honest', 'tapat'), B('forgiven', 'pinatawad')],
        text: B('Luz\'s lantern shines brighter! Mistakes happen. Tell the truth, make it right, and be kind to yourself.', 'Lalong lumiwanag ang parol ni Luz! Nangyayari ang pagkakamali. Sabihin ang totoo, itama ito, at maging mabait sa sarili.') })
    ]
  });
}());
