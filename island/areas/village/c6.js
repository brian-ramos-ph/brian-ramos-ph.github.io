/* The Village, chapter 6: Pepe's Heavy Secret.
   Surprises and secrets, choosing trusted adults, telling and keeping on telling, "it is not your fault". */
(function () {
  var V = Island.village, B = V.B, h = V.h;
  V.cast.guro = { n: B('Teacher Liza', 'Titser Liza'), skin: '#f3c9a0', hair: 'bob', shirt: '#2f9bd6' };
  var ROLES = [
    { id: 'mama', icon: '&#128105;', w: B('Mama or Nanay', 'Mama o Nanay') },
    { id: 'papa', icon: '&#128104;', w: B('Papa or Tatay', 'Papa o Tatay') },
    { id: 'lola', icon: '&#128117;', w: B('Lola', 'Lola') },
    { id: 'lolo', icon: '&#128116;', w: B('Lolo', 'Lolo') },
    { id: 'teacher', icon: '&#127979;', w: B('a teacher', 'guro') },
    { id: 'tita', icon: '&#128092;', w: B('an aunt (Tita)', 'Tita') },
    { id: 'tito', icon: '&#128084;', w: B('an uncle (Tito)', 'Tito') },
    { id: 'ate', icon: '&#128107;', w: B('a grown-up Ate or Kuya', 'malaki nang Ate o Kuya') },
    { id: 'nurse', icon: '&#127973;', w: B('school nurse or guard', 'nars o guwardiya ng paaralan') }];
  V.roles = ROLES;
  // Draws the helping hand with the saved roles on the fingers. Only roles are saved, never names.
  V.hand = function (ids) {
    var tips = [[14, 50], [31, 20], [49, 11], [67, 18], [83, 33]], i, j, s = '<div class="v-hand">' +
      h.svg(240, 240, '0 0 200 200', '<path d="M70 140 L28 100 M75 110 L62 40 M98 105 L98 22 M120 108 L134 36 M140 118 L166 66" stroke="#e8b98c" stroke-width="24" stroke-linecap="round"/><rect x="58" y="96" width="94" height="92" rx="34" fill="#e8b98c"/>');
    for (i = 0; i < 5; i++) {
      s += '<span class="v-tip2" style="left:' + tips[i][0] + '%;top:' + tips[i][1] + '%">';
      for (j = 0; j < ROLES.length; j++) { if (ids[i] === ROLES[j].id) { s += ROLES[j].icon; } }
      s += '</span>';
    }
    return s + '</div>';
  };
  function hand() {
    return V.game(function (el, api) {
      var ids = (h.data().hand || []).slice(0);
      function has(id) { var i; for (i = 0; i < ids.length; i++) { if (ids[i] === id) { return i; } } return -1; }
      function draw() {
        var i, s = h.bubble(h.T(B('Who are YOUR trusted adults? Choose up to 5, one for each finger.', 'Sino ang mga nakatatandang pinagkakatiwalaan MO? Pumili ng hanggang 5, isa sa bawat daliri.'))) + '<div class="v-split">' + V.hand(ids) + '<div class="v-side v-roles"><div class="v-grid">';
        for (i = 0; i < ROLES.length; i++) {
          s += '<button class="btn v-role' + (has(ROLES[i].id) >= 0 ? ' good' : '') + '" data-act="role" data-i="' + i + '"><span class="v-ri">' + ROLES[i].icon + '</span> ' + h.E(h.T(ROLES[i].w)) + '</button>';
        }
        el.innerHTML = s + '</div>' + h.foot() + '</div></div>';
        if (ids.length >= 3) { h.win(h.T(B('This is your helping hand. These grown-ups listen, believe you, and help.', 'Ito ang iyong kamay ng tulong. Nakikinig, naniniwala, at tumutulong sa iyo ang mga nakatatandang ito.'))); }
        else { h.$('vfb').innerHTML = '<p class="v-tip">' + h.E(h.T(B('Pick at least 3.', 'Pumili ng kahit 3.'))) + '</p>'; }
      }
      api.on('role', function (b) {
        var r = ROLES[+b.getAttribute('data-i')], at = has(r.id);
        Island.say(h.T(r.w));
        if (at >= 0) { ids.splice(at, 1); } else if (ids.length < 5) { ids.push(r.id); }
        h.data().hand = ids.slice(0); Island.save();
        draw();
      });
      draw();
    });
  }

  // Keep on telling: the first two grown-ups do not help (whoever they are). The third one does.
  function doors() {
    var D = ['rosa', 'ambo', 'guro'];
    var R = [B('"Not now, Pepe. I am busy."', '"Mamaya na, Pepe. Abala ako."'), B('"Oh, that is nothing. Go and play."', '"Naku, wala iyan. Maglaro ka na lang."'), B('"Thank you for telling me. I believe you. I will help."', '"Salamat sa pagsasabi mo. Naniniwala ako sa iyo. Tutulungan kita."')];
    return V.game(function (el, api) {
      var seen = {}, n = 0, cur = -1;
      function draw() {
        var i, s = h.top({ who: 'pepe', mood: n === 3 ? 'happy' : 'nervous', g: 2 }, 100) + h.bubble(h.T(B('Pepe goes to tell a grown-up. Tap a door.', 'Magsasabi si Pepe sa isang nakatatanda. Pindutin ang isang pinto.'))) + h.dots(n, 3, '&#128172;') + '<div class="v-opts">';
        for (i = 0; i < 3; i++) {
          s += '<button class="btn v-kid' + (cur === i ? ' last' : '') + '" data-act="door" data-i="' + i + '"' + ((seen[i] || n === 3) ? ' disabled' : '') + '><span class="v-oi">&#128682;</span>' + h.who(D[i], seen[i] === 3 ? 'happy' : 'flat', 80) + '<span class="v-ot">' + h.E(h.nm(D[i])) + '</span></button>';
        }
        s += '</div>' + (cur >= 0 ? '<div class="v-out">' + h.line(h.T(R[n - 1])) + '</div>' : '');
        el.innerHTML = s + h.foot();
        if (n === 3) { h.win(h.T(B('Pepe kept on telling until someone helped. That is what to do!', 'Nagsabi nang nagsabi si Pepe hanggang may tumulong. Ganyan ang dapat gawin!'))); }
        else if (n > 0) { h.note(h.T(B('Pepe did not get help yet. Keep telling! Try another grown-up.', 'Hindi pa natulungan si Pepe. Magsabi ulit! Subukan ang ibang nakatatanda.'))); }
      }
      api.on('door', function (b) {
        var i = +b.getAttribute('data-i');
        if (seen[i] || n >= 3) { return; }
        n++; seen[i] = n; cur = i; Island.say(h.T(R[n - 1])); draw();
      });
      draw();
    });
  }

  V.add({
    id: 'pepe',
    title: B('Pepe\'s Heavy Secret', 'Ang Mabigat na Lihim ni Pepe'),
    scenes: [
      V.say('lola', 'sad', B('Five lanterns! But look at Pepe. He is holding his tummy. He will not eat or play.', 'Limang parol na! Pero tingnan mo si Pepe. Hawak niya ang tiyan niya. Ayaw niyang kumain o maglaro.'), { g: 1 }),
      V.say('pepe', 'nervous', B('I have a secret. It makes my tummy hurt. But someone told me: do not tell anyone.', 'May lihim ako. Sumasakit ang tiyan ko dahil dito. Pero may nagsabi sa akin: huwag mong sasabihin kahit kanino.'), { g: 3 }),
      V.body({ who: 'pepe', mood: 'nervous', g: 2,
        prompt: B('Tap the glowing spots. What is Pepe\'s body telling him?', 'Pindutin ang mga umiilaw. Ano ang sinasabi ng katawan ni Pepe?'),
        spots: [
          { at: 'tummy', icon: '&#127744;', text: B('His tummy feels like a knot.', 'Parang nakabuhol ang tiyan niya.') },
          { at: 'head', icon: '&#128173;', text: B('He thinks about it again and again.', 'Paulit-ulit niya itong naiisip.') },
          { at: 'chest', icon: '&#127890;', text: B('His chest feels heavy.', 'Mabigat ang dibdib niya.') }],
        end: B('A secret that feels bad sits heavy in the body.', 'Mabigat sa katawan ang lihim na masama sa pakiramdam.') }),
      V.say('tala', 'happy', B('A SURPRISE is fun, and everyone finds out soon. A secret that feels bad is one we TELL.', 'Masaya ang SORPRESA, at malalaman din ito ng lahat. Ang lihim na masama sa pakiramdam ay dapat SABIHIN.')),
      V.sort({
        prompt: B('Is it a fun surprise, or a secret to tell?', 'Masayang sorpresa ba ito, o lihim na dapat sabihin?'),
        bins: [{ icon: '&#127873;', label: B('a surprise: fun, and told soon', 'sorpresa: masaya, at malalaman din') }, { icon: '&#128172;', label: B('tell a trusted adult', 'sabihin sa pinagkakatiwalaang nakatatanda') }],
        hint: B('Think: will everyone be happy when they find out? Or does it feel bad?', 'Isipin: matutuwa ba ang lahat kapag nalaman nila? O masama ba ito sa pakiramdam?'),
        items: [
          { icon: '&#127874;', label: B('A birthday gift for Lola', 'Regalo sa kaarawan ni Lola'), bin: 0, why: B('A happy surprise! Lola will find out soon.', 'Masayang sorpresa! Malalaman din ni Lola.') },
          { icon: '&#127881;', label: B('A surprise party for a friend', 'Sorpresang handaan para sa kaibigan'), bin: 0, why: B('Fun for everyone, and told soon.', 'Masaya para sa lahat, at malalaman din.') },
          { icon: '&#127858;', label: B('The special dinner we will cook for Mama', 'Ang espesyal na hapunang iluluto natin para kay Mama'), bin: 0, why: B('Mama will smile when she finds out!', 'Mapapangiti si Mama kapag nalaman niya!') },
          { icon: '&#128162;', label: B('Someone broke something and says, "Never tell, or else!"', 'May nakasira ng gamit at nagsabing, "Huwag kang magsusumbong, kung hindi...!"'), bin: 1, why: B('A secret with a threat is not a surprise. Tell.', 'Hindi sorpresa ang lihim na may pananakot. Sabihin.') },
          { icon: '&#128586;', label: B('A secret about a touch', 'Lihim tungkol sa isang hawak'), bin: 1, why: B('Touches are never secrets. Always tell.', 'Hindi kailanman inililihim ang hawak. Laging magsabi.') },
          { icon: '&#127744;', label: B('A secret that makes your tummy hurt', 'Lihim na nagpapasakit ng tiyan mo'), bin: 1, why: B('Your body says it feels wrong. Tell.', 'Sinasabi ng katawan mo na may mali. Sabihin.') },
          { icon: '&#127852;', label: B('Someone gives you a gift and says, "Do not tell your parents."', 'May nagbigay sa iyo ng regalo at nagsabing, "Huwag mong sasabihin sa magulang mo."'), bin: 1, why: B('Safe grown-ups do not ask children to keep secrets from their parents.', 'Hindi nag-uutos ang mabuting nakatatanda na maglihim ang bata sa magulang niya.') }] }),
      V.say('pepe', 'cry', B('A big kid broke the festival drum. He said: do not tell, or no one will play with you.', 'May malaking batang nakabasag ng tambol ng pista. Sabi niya: huwag kang magsusumbong, kung hindi, walang makikipaglaro sa iyo.'), { g: 2 }),
      V.ask({ who: 'pepe', mood: 'nervous', g: 2,
        prompt: B('Pepe keeps thinking about what might happen. What is this feeling called?', 'Paulit-ulit na iniisip ni Pepe ang puwedeng mangyari. Ano ang tawag sa damdaming ito?'),
        options: [
          { w: B('worried', 'nag-aalala'), mood: 'nervous', ok: true, reply: B('Yes. Worried is when your mind keeps thinking that something bad might happen.', 'Tama. Nag-aalala ka kapag paulit-ulit mong naiisip na baka may masamang mangyari.') },
          { w: B('bored', 'naiinip'), mood: 'flat', reply: B('Bored is when there is nothing fun to do. Look at Pepe again.', 'Naiinip ka kapag wala kang magawa. Tingnan ulit si Pepe.') },
          { w: B('proud', 'ipinagmamalaki ang sarili'), mood: 'proud', reply: B('Proud is feeling good about yourself. Look at Pepe again.', 'Masaya ka sa sarili mo kapag ganoon. Tingnan ulit si Pepe.') }] }),
      V.imagine({ who: 'pepe', mood: 'nervous', g: 2,
        prompt: B('The secret feels bad.', 'Masama sa pakiramdam ang lihim.'),
        ask: B('What should Pepe do?', 'Ano ang dapat gawin ni Pepe?'),
        paths: [
          { icon: '&#128274;', label: B('Pepe keeps the secret.', 'Ililihim pa rin ito ni Pepe.'), faces: [['pepe', 'cry'], '&#127744;'],
            text: B('The knot in his tummy grows. The problem is still there.', 'Lalong humigpit ang buhol sa tiyan niya. Nandiyan pa rin ang problema.') },
          { icon: '&#128172;', label: B('Pepe tells a trusted adult.', 'Sasabihin ito ni Pepe sa pinagkakatiwalaang nakatatanda.'), good: true, faces: [['pepe', 'calm'], ['lola', 'happy']],
            text: B('The grown-up helps fix the problem. The knot goes away.', 'Tinulungan siya ng nakatatanda sa problema. Nawala ang buhol.') }],
        win: B('Telling is not tattling when someone could be hurt or a secret feels bad.', 'Hindi pagsusumbong ang pagsasabi kapag may masasaktan o masama sa pakiramdam ang lihim.') }),
      hand(),
      doors(),
      V.say('lola', 'happy', B('Thank you for telling, Pepe. You did the right thing. It was not your fault.', 'Salamat sa pagsasabi mo, Pepe. Tama ang ginawa mo. Hindi mo iyon kasalanan.'), { w: ['pepe', 'calm', 1] }),
      V.phrase({ who: 'me', mood: 'happy',
        prompt: B('What can you say when you need to tell? Build the words.', 'Ano ang masasabi mo kapag kailangan mong magsabi? Buuin ang mga salita.'),
        parts: [B('I need to tell you something.', 'May sasabihin po ako.'), B('It makes me feel bad.', 'Masama po ang pakiramdam ko dito.'), B('Please help me.', 'Tulungan po ninyo ako.')],
        extra: [{ w: B('It is nothing.', 'Wala po.'), reply: B('If it feels bad, it is something. Try again.', 'Kung masama sa pakiramdam, mahalaga iyon. Subukan ulit.') },
          { w: B('Never mind.', 'Huwag na lang po.'), reply: B('Your feelings matter. Keep telling. Try again.', 'Mahalaga ang nararamdaman mo. Ituloy ang pagsasabi. Subukan ulit.') }],
        end: B('If the first grown-up does not help, tell another one. Keep telling.', 'Kung hindi tumulong ang una, magsabi sa iba. Magsabi nang magsabi.') }),
      V.ask({ who: 'pepe', mood: 'calm', g: 1, open: true, fixed: true,
        prompt: B('The secret is out and Pepe got help. Imagine you are Pepe. How do you feel?', 'Nasabi na ang lihim at natulungan si Pepe. Isipin mong ikaw si Pepe. Ano ang nararamdaman mo?'),
        options: [
          { w: B('relieved', 'nakahinga nang maluwag'), mood: 'calm', reply: B('Relieved! The heavy feeling is gone.', 'Nakahinga nang maluwag! Wala na ang mabigat na pakiramdam.') },
          { w: B('safe', 'ligtas'), mood: 'happy', reply: B('Safe! A trusted adult is helping.', 'Ligtas! May pinagkakatiwalaang nakatatandang tumutulong.') },
          { w: B('brave', 'matapang'), mood: 'proud', reply: B('Brave! Telling was hard, and he did it.', 'Matapang! Mahirap magsabi, pero nagawa niya.') }] }),
      V.glow({ who: 'pepe',
        prompt: B('Tap the lantern to bring back Pepe\'s colors!', 'Pindutin ang parol para ibalik ang mga kulay ni Pepe!'),
        words: [B('worried', 'nag-aalala'), B('believed', 'pinaniniwalaan'), B('relieved', 'nakahinga nang maluwag'), B('brave', 'matapang')],
        text: B('Pepe\'s lantern is glowing! Surprises are fun. Secrets that feel bad, we tell and keep telling.', 'Umiilaw na ang parol ni Pepe! Masaya ang sorpresa. Ang lihim na masama sa pakiramdam, sinasabi natin nang paulit-ulit.') })
    ]
  });
}());
