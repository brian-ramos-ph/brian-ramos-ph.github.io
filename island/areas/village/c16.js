/* The Village, chapter 16: Benjie and the Dare.
   Pressure from other children: the uh-oh feeling, saying no and offering another idea, what good friends do. */
(function () {
  var V = Island.village, B = V.B, h = V.h;
  V.add({
    id: 'hamon',
    title: B('Benjie and the Dare', 'Si Benjie at ang Hamon'),
    scenes: [
      V.say('lola', 'happy', B('The big kids are at the old mango tree. Benjie wants them to like him.', 'Nasa lumang puno ng mangga ang malalaking bata. Gusto ni Benjie na magustuhan nila siya.'), { art: h.em('&#127795;') }),
      V.say('rico', 'happy', B('I dare you to climb to the very top, Benjie! Or are you a baby?', 'Sige nga, Benjie, umakyat ka hanggang tuktok! O baka duwag ka?'), { w: ['benjie', 'nervous'] }),
      V.body({ who: 'benjie', mood: 'nervous',
        prompt: B('What is Benjie\'s body telling him?', 'Ano ang sinasabi ng katawan ni Benjie?'),
        spots: [
          { at: 'tummy', icon: '&#127744;', text: B('His tummy says, "Uh-oh."', 'Sabi ng tiyan niya, "Naku."') },
          { at: 'chest', icon: '&#128147;', text: B('His heart beats fast.', 'Mabilis ang tibok ng puso niya.') },
          { at: 'head', icon: '&#128173;', text: B('He thinks, "What if they laugh at me?"', 'Naiisip niya, "Paano kung pagtawanan nila ako?"') }],
        end: B('The uh-oh feeling is his body\'s alarm.', 'Alarma ng katawan niya ang pakiramdam na "naku."') }),
      V.ask({ who: 'benjie', mood: 'nervous',
        prompt: B('The others push Benjie to do something he does not want to do.', 'Pinipilit si Benjie ng iba na gawin ang ayaw niya.'),
        options: [
          { w: B('pressured', 'napipilitan'), mood: 'nervous', ok: true, reply: B('Pressured is when others push you to do something you do not want.', 'Napipilitan ka kapag itinutulak ka ng iba sa ayaw mong gawin.') },
          { w: B('proud', 'taas-noo'), mood: 'proud', reply: B('Proud is feeling good about what you did. Look at Benjie again.', 'Masaya ka sa nagawa mo kapag ganoon. Tingnan ulit si Benjie.') },
          { w: B('sleepy', 'inaantok'), mood: 'sleepy', reply: B('Sleepy feels slow and heavy. Look at Benjie again.', 'Mabagal at mabigat ang antok. Tingnan ulit si Benjie.') }] }),
      V.imagine({ who: 'benjie', mood: 'nervous', w: ['rico', 'happy'],
        prompt: B('The tree is very tall. Everyone is watching Benjie.', 'Napakataas ng puno. Nakatingin ang lahat kay Benjie.'),
        ask: B('What should Benjie do?', 'Ano ang dapat gawin ni Benjie?'),
        paths: [
          { icon: '&#127795;', label: B('Climb, so they will like him.', 'Umakyat, para magustuhan nila siya.'), faces: [['benjie', 'scared'], ['ambo', 'uneasy']],
            text: B('Benjie gets stuck up high. Mang Ambo has to help him down.', 'Hindi makababa si Benjie. Kinailangan siyang tulungan ni Mang Ambo.') },
          { icon: '&#128483;', label: B('Shout, "You are the baby!"', 'Sumigaw ng, "Ikaw ang duwag!"'), faces: [['benjie', 'angry'], ['rico', 'angry']],
            text: B('Now there is a fight. Nobody is having fun.', 'Nag-away na sila. Wala nang masaya.') },
          { icon: '&#9995;', label: B('Say, "No, thanks. Let us play tag!"', 'Sabihing, "Ayoko. Habulan na lang tayo!"'), good: true, faces: [['benjie', 'happy'], ['luz', 'happy'], ['dado', 'happy']],
            text: B('Luz and Dado join the game. Benjie feels strong.', 'Sumali sina Luz at Dado sa laro. Matatag ang pakiramdam ni Benjie.') }],
        win: B('Saying no to a dare takes real courage.', 'Tunay na tapang ang pagtanggi sa hamon.') }),
      V.phrase({ who: 'benjie', mood: 'uneasy',
        prompt: B('Help Benjie say no in a strong, friendly way.', 'Tulungan si Benjie na tumanggi nang matatag at maayos.'),
        parts: [B('No, thanks.', 'Ayoko, salamat.'), B('That is not safe.', 'Hindi iyan ligtas.'), B('Let us play tag instead.', 'Habulan na lang tayo.')],
        extra: [{ w: B('Okay, fine...', 'Sige na nga...'), reply: B('You do not have to say yes to a dare. Try again.', 'Hindi mo kailangang pumayag sa hamon. Subukan ulit.') }],
        end: B('Say no, say why, and share a better idea.', 'Tumanggi, sabihin kung bakit, at magbigay ng mas magandang ideya.') }),
      V.sort({
        prompt: B('Does a good friend say this, or is it pressure?', 'Sinasabi ba ito ng mabuting kaibigan, o pamimilit ito?'),
        bins: [{ icon: '&#128155;', label: B('a good friend', 'mabuting kaibigan') }, { icon: '&#9995;', label: B('pressure', 'pamimilit') }],
        hint: B('Does it let you choose? Or does it push you?', 'Hinahayaan ka bang pumili? O itinutulak ka?'),
        items: [
          { label: B('"Come on, everyone does it!"', '"Sige na, lahat naman gumagawa niyan!"'), bin: 1, why: B('"Everyone" is not a reason. You choose for yourself.', 'Hindi dahilan ang "lahat." Ikaw ang pipili para sa sarili mo.') },
          { label: B('"It is okay if you do not want to."', '"Ayos lang kung ayaw mo."'), bin: 0, why: B('A good friend lets you choose.', 'Hinahayaan kang pumili ng mabuting kaibigan.') },
          { label: B('"Do it, or you cannot play with us."', '"Gawin mo, kundi hindi ka kasali."'), bin: 1, why: B('That is a threat, not friendship.', 'Pananakot iyan, hindi pagkakaibigan.') },
          { label: B('"I will stay with you."', '"Sasamahan kita."'), bin: 0, why: B('Good friends stay by your side.', 'Nasa tabi mo ang mabuting kaibigan.') },
          { label: B('"Do not tell your mom."', '"Huwag mong sabihin sa nanay mo."'), bin: 1, why: B('Hiding it from grown-ups is a warning sign.', 'Babala ang paglilihim sa matatanda.') },
          { label: B('"Let us ask a grown-up first."', '"Magpaalam muna tayo."'), bin: 0, why: B('Checking first keeps everyone safe.', 'Ligtas ang lahat kapag nagpapaalam muna.') }] }),
      V.find({ who: 'benjie', mood: 'happy', how: B('Tap the safe, fun dares.', 'Pindutin ang mga hamong ligtas at masaya.'),
        prompt: B('Some dares are just silly fun! Which ones are safe?', 'May mga hamong katuwaan lang! Alin ang ligtas?'),
        tiles: [
          { icon: '&#127925;', label: B('sing a silly song', 'kumanta ng nakakatawang kanta'), ok: true, reply: B('Silly and safe!', 'Nakakatawa at ligtas!') },
          { icon: '&#128540;', label: B('make a funny face', 'gumawa ng nakakatawang mukha'), ok: true, reply: B('Silly and safe!', 'Nakakatawa at ligtas!') },
          { icon: '&#128099;', label: B('hop on one foot', 'magkandirit'), ok: true, reply: B('Silly and safe!', 'Nakakatawa at ligtas!') },
          { icon: '&#127968;', label: B('jump off the roof', 'tumalon mula sa bubong'), reply: B('That could hurt you. Not a safe dare.', 'Masasaktan ka roon. Hindi ligtas na hamon.') },
          { icon: '&#128663;', label: B('run across the road', 'tumakbo patawid ng kalsada'), reply: B('Roads are never for dares.', 'Hindi kailanman para sa hamon ang kalsada.') },
          { icon: '&#127812;', label: B('eat a wild mushroom', 'kumain ng kabuteng ligaw'), reply: B('We never eat things we do not know.', 'Hindi tayo kumakain ng hindi natin kilala.') }],
        end: B('A good dare makes everyone laugh, and nobody gets hurt.', 'Sa magandang hamon, tumatawa ang lahat at walang nasasaktan.') }),
      V.say('tala', 'happy', B('A real friend never makes you prove yourself. You are enough.', 'Hindi ka pinapatunay ng tunay na kaibigan. Sapat ka na.')),
      V.ask({ who: 'me', mood: 'uneasy', open: true, fixed: true,
        prompt: B('Imagine friends push you to do something you do not want. What could you do?', 'Isipin mong pinipilit ka ng mga kaibigan sa ayaw mo. Ano ang puwede mong gawin?'),
        options: [
          { icon: '&#9995;', w: B('say no and walk away', 'tumanggi at umalis'), reply: B('Strong choice. Your feet can take you somewhere safe.', 'Matatag na pasya. Kaya kang dalhin ng mga paa mo sa ligtas na lugar.') },
          { icon: '&#9917;', w: B('share another idea', 'magbigay ng ibang ideya'), reply: B('Smart choice. A new game changes everything.', 'Matalinong pasya. Nagbabago ang lahat sa bagong laro.') },
          { icon: '&#128172;', w: B('tell a grown-up', 'magsabi sa matanda'), reply: B('Wise choice. Grown-ups can help.', 'Mahusay na pasya. Makakatulong ang matatanda.') }] }),
      V.say('rico', 'uneasy', B('I was scared to climb too. Can I play tag with you?', 'Takot din akong umakyat. Puwede ba akong sumali sa habulan?'), { w: ['benjie', 'happy'] }),
      V.glow({ who: 'benjie',
        prompt: B('Tap the lantern to make it shine brighter!', 'Pindutin ang parol para lalo itong lumiwanag!'),
        words: [B('pressured', 'napipilitan'), B('strong inside', 'matatag'), B('true to myself', 'totoo sa sarili'), B('respected', 'iginagalang')],
        text: B('Listen to your uh-oh feeling. Say no, and share a better idea.', 'Pakinggan ang pakiramdam na "naku." Tumanggi, at magbigay ng mas magandang ideya.') })
    ]
  });
}());
