/* The Village, chapter 3: Luz Wants to Play.
   Feeling left out, noticing others, speaking up kindly, sharing, taking turns, saying sorry. */
(function () {
  var V = Island.village, B = V.B, h = V.h;

  // Taking turns: tap the friend who has waited the longest. Everyone gets two hits.
  function turns() {
    var kids = ['mira', 'dado', 'luz', 'me'];
    return V.game(function (el, api) {
      var cnt = [0, 0, 0, 0], last = -1, msg = '', good = true;
      function fill(o, i) { return h.T(o).split('{n}').join(h.nm(kids[i])); }
      function draw() {
        var i, j, min = Math.min(cnt[0], cnt[1], cnt[2], cnt[3]), s = h.bubble(h.T(B('Take turns! Tap the friend who has waited the longest.', 'Maghalinhinan! Pindutin ang kaibigang pinakamatagal nang naghihintay.'))) + '<div class="v-opts">';
        for (i = 0; i < 4; i++) {
          s += '<button class="btn v-kid' + (last === i ? ' last' : '') + '" data-act="kid" data-i="' + i + '">' + h.who(kids[i], cnt[i] ? 'happy' : 'flat', 92) + '<span class="v-ot">' + h.E(h.nm(kids[i])) + '</span><span class="v-turns">';
          for (j = 0; j < cnt[i]; j++) { s += V.ic.shuttle; }
          s += '</span></button>';
        }
        el.innerHTML = s + '</div>' + h.foot();
        if (min >= 2) { h.win(h.T(B('Everyone had the same number of turns. That is fair!', 'Pare-pareho ang bilang ng tira ng lahat. Patas iyon!'))); } else if (msg) { h.note(msg, good); }
      }
      api.on('kid', function (b) {
        var i = +b.getAttribute('data-i'), min = Math.min(cnt[0], cnt[1], cnt[2], cnt[3]);
        if (min >= 2) { return; }
        if (cnt[i] > min) { api.mistake(); good = false; msg = fill(B('{n} just had a turn. Who is still waiting?', 'Katatapos lang tumira ni {n}. Sino pa ang naghihintay?'), i); }
        else { cnt[i]++; last = i; good = true; V.tone(500 + i * 60, 0.15); msg = fill(B('Pok! {n} hits the shuttlecock.', 'Pok! Tinira ni {n} ang shuttlecock.'), i); }
        draw();
      });
      draw();
    });
  }

  V.add({
    id: 'luz',
    title: B('Luz Wants to Play', 'Gusto ring Maglaro ni Luz'),
    scenes: [
      V.say('lola', 'happy', B('Two lanterns shine! Mira and Dado are playing badminton. But look near the tree.', 'Dalawang parol na ang umiilaw! Nagba-badminton sina Mira at Dado. Pero tingnan mo sa may puno.'), { g: 2, art: V.ic.shuttle }),
      V.find({ soft: true,
        prompt: B('Look at everyone. Who is all alone? Tap that child.', 'Tingnan ang lahat. Sino ang nag-iisa? Pindutin ang batang iyon.'),
        tiles: [
          { who: [['mira', 'happy'], ['dado', 'happy']], label: B('playing badminton', 'nagba-badminton'), reply: B('They are playing together. Look for someone alone.', 'Magkasama silang naglalaro. Hanapin ang nag-iisa.') },
          { who: [['tinay', 'happy', 3], ['benjie', 'happy', 3]], label: B('skating together', 'nag-i-skate'), reply: B('They are together. Look for someone alone.', 'Magkasama sila. Hanapin ang nag-iisa.') },
          { who: [['luz', 'sad', 3]], label: B('by the tree', 'sa may puno'), ok: true, reply: B('You noticed Luz. Noticing others is a kind thing to do.', 'Napansin mo si Luz. Mabuting gawain ang pagpansin sa iba.') },
          { who: [['pepe', 'happy', 3], ['nene', 'happy', 3]], label: B('drawing together', 'gumuguhit'), reply: B('They are together. Look for someone alone.', 'Magkasama sila. Hanapin ang nag-iisa.') }],
        end: B('Luz is watching the game with sad eyes.', 'Malungkot ang mga mata ni Luz habang nanonood ng laro.') }),
      V.say('luz', 'sad', B('They did not ask me to play. Maybe they do not like me.', 'Hindi nila ako niyayang maglaro. Baka ayaw nila sa akin.'), { g: 3 }),
      V.ask({ who: 'luz', mood: 'sad', g: 2,
        prompt: B('Everyone is playing, but no one asked Luz. What is this feeling called?', 'Naglalaro ang lahat, pero walang nagyaya kay Luz. Ano ang tawag sa damdaming ito?'),
        options: [
          { w: B('left out', 'hindi kasali'), mood: 'sad', ok: true, reply: B('Yes. Left out is when others are together and you are not included.', 'Tama. Ganito ang pakiramdam kapag magkakasama ang iba at hindi ka kasali.') },
          { w: B('excited', 'sabik'), mood: 'proud', reply: B('Excited is a happy, bouncy feeling. Look at Luz again.', 'Masaya at masigla ang sabik. Tingnan ulit si Luz.') },
          { w: B('sleepy', 'inaantok'), mood: 'sleepy', reply: B('Sleepy feels slow and heavy. Look at Luz again.', 'Mabagal at mabigat ang antok. Tingnan ulit si Luz.') }] }),
      V.say('tala', 'happy', B('Luz only THINKS her friends do not like her. She can find out by speaking up kindly.', 'INIISIP lang ni Luz na ayaw sa kanya ng mga kaibigan niya. Malalaman niya ang totoo kung magsasalita siya nang mahinahon.')),
      V.imagine({ who: 'luz', mood: 'sad', g: 2,
        prompt: B('Luz wants to play too.', 'Gusto ring maglaro ni Luz.'),
        ask: B('What should Luz do?', 'Ano ang dapat gawin ni Luz?'),
        paths: [
          { icon: '&#128694;', label: B('Luz walks away and says nothing.', 'Aalis si Luz at walang sasabihin.'), faces: [['luz', 'cry']],
            text: B('Mira and Dado never know. Luz stays sad.', 'Hindi nalaman nina Mira at Dado. Malungkot pa rin si Luz.') },
          { icon: '&#128075;', label: B('Luz grabs the racket.', 'Aagawin ni Luz ang raketa.'), faces: [['luz', 'angry'], ['dado', 'angry']],
            text: B('Dado gets upset. Now everyone feels bad.', 'Nagalit si Dado. Masama na ang loob ng lahat.') },
          { icon: '&#128172;', label: B('Luz asks kindly: "Can I play too?"', 'Magtatanong si Luz nang mahinahon: "Puwede ba akong sumali?"'), good: true, faces: [['luz', 'happy'], ['mira', 'happy']],
            text: B('Mira says, "Yes! We did not see you there!"', 'Sabi ni Mira, "Oo naman! Hindi ka namin nakita!"') }],
        win: B('Speaking up kindly lets friends know what you need.', 'Kapag nagsalita ka nang mahinahon, malalaman ng kaibigan ang kailangan mo.') }),
      V.phrase({ who: 'luz', mood: 'uneasy', g: 2,
        prompt: B('Help Luz speak up kindly. Build her words.', 'Tulungan si Luz na magsalita nang mahinahon. Buuin ang sasabihin niya.'),
        parts: [B('Hi!', 'Hi!'), B('Can I play', 'Puwede ba akong'), B('with you?', 'sumali?')],
        extra: [{ w: B('Give me that!', 'Akin na \'yan!'), reply: B('Those words push friends away. Try kind words.', 'Lalayo ang kaibigan sa ganyang salita. Subukan ang mahinahong salita.') },
          { w: B('You are mean!', 'Ang sama ninyo!'), reply: B('Those words would hurt. Try kind words.', 'Makakasakit ang salitang iyan. Subukan ang mahinahong salita.') }],
        end: B('"Hi! Can I play with you?" Kind and clear!', '"Hi! Puwede ba akong sumali?" Mahinahon at malinaw!') }),
      V.say('mira', 'happy', B('Of course! Sorry, Luz. We did not see you there.', 'Oo naman! Pasensiya na, Luz. Hindi ka namin nakita.'), { w: ['luz', 'happy', 1] }),
      V.imagine({ who: 'dado', mood: 'uneasy',
        prompt: B('There are only two rackets for three friends.', 'Dalawa lang ang raketa para sa tatlong magkakaibigan.'),
        ask: B('What should the friends do?', 'Ano ang dapat gawin ng magkakaibigan?'),
        paths: [
          { icon: '&#128274;', label: B('Dado keeps his racket all day.', 'Hindi ipapahiram ni Dado ang raketa niya buong araw.'), faces: [['dado', 'uneasy'], ['luz', 'sad']],
            text: B('Luz only watches. It is no fun for her. Dado feels a little bad too.', 'Nanonood lang si Luz. Hindi siya masaya. Medyo masama rin ang loob ni Dado.') },
          { icon: '&#128260;', label: B('They share and take turns.', 'Maghihiraman at maghahalinhinan sila.'), good: true, faces: [['dado', 'happy'], ['luz', 'happy'], ['mira', 'happy']],
            text: B('Everyone gets to play. Everyone is laughing!', 'Nakapaglaro ang lahat. Nagtatawanan silang lahat!') }],
        win: B('Sharing makes the game fun for everyone.', 'Masaya ang laro para sa lahat kapag naghihiraman.') }),
      V.ask({ who: 'me', mood: 'flat', open: true, fixed: true,
        prompt: B('Imagine a friend who will not share with you. How would you feel?', 'Isipin mong may kaibigang ayaw magpahiram sa iyo. Ano ang mararamdaman mo?'),
        options: [
          { w: B('sad', 'malungkot'), mood: 'sad', reply: B('That makes sense. Now you know how a friend feels when we do not share.', 'Naiintindihan ko. Ngayon alam mo na ang nararamdaman ng kaibigan kapag hindi tayo nagpapahiram.') },
          { w: B('angry', 'galit'), mood: 'angry', reply: B('That makes sense. Now you know how a friend feels when we do not share.', 'Naiintindihan ko. Ngayon alam mo na ang nararamdaman ng kaibigan kapag hindi tayo nagpapahiram.') },
          { w: B('left out', 'hindi kasali'), mood: 'cry', reply: B('That makes sense. Now you know how a friend feels when we do not share.', 'Naiintindihan ko. Ngayon alam mo na ang nararamdaman ng kaibigan kapag hindi tayo nagpapahiram.') }] }),
      turns(),
      V.order({ who: 'dado', mood: 'wow', w: ['luz', 'sad'], art: h.em('&#128167;'),
        prompt: B('Oops! Dado bumped Luz and her water spilled. Help him say a real sorry.', 'Naku! Nabangga ni Dado si Luz at natapon ang tubig niya. Tulungan siyang humingi ng tawad nang totoo.'),
        steps: [
          { icon: '&#128583;', label: B('Say "I am sorry."', 'Sabihin: "Pasensiya na."') },
          { icon: '&#128172;', label: B('Say what you did.', 'Sabihin kung ano ang nagawa mo.') },
          { icon: '&#128170;', label: B('Ask "How can I help?"', 'Itanong: "Paano ako makakatulong?"') }],
        end: B('"I am sorry. I bumped you and spilled your water. How can I help?"', '"Pasensiya na. Nabangga kita at natapon ang tubig mo. Paano ako makakatulong?"') }),
      V.say('luz', 'happy', B('It is okay, Dado. Thank you for saying sorry. Let us play again!', 'Ayos lang, Dado. Salamat sa paghingi mo ng tawad. Laro ulit tayo!'), { g: 1, w: ['dado', 'happy'] }),
      V.glow({ who: 'luz',
        prompt: B('Tap the lantern to bring back Luz\'s colors!', 'Pindutin ang parol para ibalik ang mga kulay ni Luz!'),
        words: [B('left out', 'hindi kasali'), B('included', 'kasali'), B('fair', 'patas'), B('thankful', 'nagpapasalamat')],
        text: B('Luz\'s lantern is glowing! Notice others, speak up kindly, share and take turns.', 'Umiilaw na ang parol ni Luz! Pansinin ang iba, magsalita nang mahinahon, at maghalinhinan.') })
    ]
  });
}());
