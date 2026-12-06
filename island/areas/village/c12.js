/* The Village, chapter 12: Sol and the Teasing.
   Fun joking and hurtful teasing, bullying, standing up for a friend kindly, telling a grown-up. */
(function () {
  var V = Island.village, B = V.B, h = V.h;
  V.cast.rico = { n: 'Rico', skin: '#d9a066', hair: 'short', shirt: '#5a6f8a' };

  V.add({
    id: 'sol',
    title: B('Sol and the Teasing', 'Si Sol at ang Panunukso'),
    scenes: [
      V.say('lola', 'sad', B('One lantern is flickering. Sol does not want to come out and play anymore.', 'May parol na kumukurap. Ayaw nang lumabas at maglaro ni Sol.')),
      V.say('sol', 'sad', B('Rico calls me "Slowpoke" every day. He hides my slippers. The others laugh.', 'Araw-araw akong tinatawag ni Rico na "Pagong." Itinatago niya ang tsinelas ko. Tumatawa ang iba.'), { g: 2 }),
      V.ask({ who: 'sol', mood: 'sad', g: 2,
        prompt: B('Rico\'s words make Sol\'s heart ache. What is this feeling called?', 'Sumasakit ang loob ni Sol dahil sa mga salita ni Rico. Ano ang tawag sa damdaming ito?'),
        options: [
          { w: B('hurt', 'nasasaktan'), mood: 'cry', ok: true, reply: B('Yes. Hurt is when someone\'s words or actions make your heart ache.', 'Tama. Nasasaktan ka kapag sumasakit ang loob mo dahil sa salita o gawa ng iba.') },
          { w: B('excited', 'sabik'), mood: 'proud', reply: B('Excited is a happy, bouncy feeling. Look at Sol again.', 'Masaya at masigla ang sabik. Tingnan ulit si Sol.') },
          { w: B('sleepy', 'inaantok'), mood: 'sleepy', reply: B('Sleepy feels slow and heavy. Look at Sol again.', 'Mabagal at mabigat ang antok. Tingnan ulit si Sol.') }] }),
      V.sort({
        prompt: B('Is it a joke that is fun for both, or teasing that hurts?', 'Biro ba itong masaya para sa dalawa, o panunuksong nakakasakit?'),
        bins: [{ icon: '&#128516;', label: B('fun for both', 'masaya para sa dalawa') }, { icon: '&#128148;', label: B('it hurts: not okay', 'nakakasakit: hindi tama') }],
        hint: B('Is it fun for BOTH? Does it stop when someone says stop?', 'Masaya ba ito para sa DALAWA? Tumitigil ba kapag may nagsabing tama na?'),
        items: [
          { icon: '&#128514;', label: B('Both friends are laughing.', 'Parehong tumatawa ang magkaibigan.'), bin: 0, why: B('A good joke is fun for everyone.', 'Masaya para sa lahat ang mabuting biro.') },
          { icon: '&#9995;', label: B('Someone says stop, and it stops.', 'May nagsabing tama na, at tumigil ito.'), bin: 0, why: B('Friends listen when you say stop.', 'Nakikinig ang kaibigan kapag sinabi mong tama na.') },
          { icon: '&#128546;', label: B('Only one person is laughing.', 'Isa lang ang tumatawa.'), bin: 1, why: B('If it is not fun for both, it is not a joke.', 'Kung hindi masaya para sa dalawa, hindi iyon biro.') },
          { icon: '&#128257;', label: B('It happens again and again.', 'Paulit-ulit itong nangyayari.'), bin: 1, why: B('Hurting someone again and again is bullying.', 'Pambu-bully ang paulit-ulit na pananakit sa iba.') },
          { icon: '&#128483;', label: B('Making fun of how someone looks or talks.', 'Pangungutya sa itsura o pananalita ng iba.'), bin: 1, why: B('Everyone looks and talks in their own way. That is never something to laugh at.', 'May kani-kaniyang itsura at pananalita ang bawat isa. Hindi iyon dapat pagtawanan.') },
          { icon: '&#128097;', label: B('Hiding or breaking someone\'s things.', 'Pagtatago o pagsira sa gamit ng iba.'), bin: 1, why: B('That is unkind, and not a joke.', 'Hindi iyon mabait, at hindi biro.') }] }),
      V.say('tala', 'happy', B('Hurting someone again and again, on purpose, is called bullying. It is never the fault of the one who is hurt.', 'Pambu-bully ang tawag sa sadyang pananakit sa iba nang paulit-ulit. Hindi ito kailanman kasalanan ng sinasaktan.')),
      V.imagine({ who: 'rico', mood: 'happy', w: ['sol', 'sad'],
        prompt: B('Rico is teasing Sol again. You are right there.', 'Tinutukso na naman ni Rico si Sol. Nandoon ka mismo.'),
        ask: B('What will you do?', 'Ano ang gagawin mo?'),
        paths: [
          { icon: '&#128518;', label: B('I laugh along with Rico.', 'Makikitawa ako kay Rico.'), faces: [['sol', 'cry']],
            text: B('Sol feels all alone. Rico thinks it is okay to go on.', 'Pakiramdam ni Sol, nag-iisa siya. Akala ni Rico, ayos lang na ituloy ito.') },
          { icon: '&#128566;', label: B('I watch and say nothing.', 'Manonood lang ako at walang sasabihin.'), faces: [['sol', 'sad']],
            text: B('Nothing changes. Sol still feels alone.', 'Walang nagbago. Nag-iisa pa rin ang pakiramdam ni Sol.') },
          { icon: '&#128107;', label: B('I stand beside Sol and say, "That is not kind. Stop."', 'Tatabi ako kay Sol at sasabihing, "Hindi iyan mabait. Tama na."'), good: true, faces: [['sol', 'happy'], ['me', 'happy'], ['rico', 'uneasy']],
            text: B('Sol is not alone anymore. Rico goes quiet.', 'Hindi na nag-iisa si Sol. Natahimik si Rico.') }],
        win: B('One kind voice can change everything.', 'Kayang baguhin ng isang mabait na boses ang lahat.') }),
      V.phrase({ who: 'me', mood: 'happy', w: ['sol', 'uneasy'],
        prompt: B('Use your strong, kind voice for Sol. Build your words.', 'Gamitin ang matatag at mabait mong boses para kay Sol. Buuin ang sasabihin mo.'),
        parts: [B('Stop.', 'Tama na.'), B('That is not kind.', 'Hindi iyan mabait.'), B('Sol, come play with us.', 'Sol, halika, laro tayo.')],
        extra: [{ w: B('You are stupid, Rico!', 'Ang tanga mo, Rico!'), reply: B('Calling names back makes it bigger. Stay strong AND kind.', 'Lalo lang lalaki ang gulo kapag gumanti ng pang-aasar. Maging matatag AT mabait.') }],
        end: B('Strong and kind at the same time. Well done!', 'Matatag at mabait nang sabay. Ang galing!') }),
      V.find({ who: 'sol', mood: 'uneasy',
        prompt: B('How can we help a friend who is being teased? Tap the helpful ways.', 'Paano natin matutulungan ang kaibigang tinutukso? Pindutin ang mga makakatulong.'),
        tiles: [
          { icon: '&#128107;', label: B('stand next to them', 'tumabi sa kanila'), ok: true, reply: B('Yes. Then they are not alone.', 'Tama. Hindi na sila nag-iisa.') },
          { icon: '&#9995;', label: B('say "Stop"', 'sabihing "Tama na"'), ok: true, reply: B('Yes. A calm, strong "Stop."', 'Tama. Isang kalmado at matatag na "Tama na."') },
          { icon: '&#9917;', label: B('invite them to play', 'yayain silang maglaro'), ok: true, reply: B('Yes. Walk away together and play.', 'Tama. Umalis nang magkasama at maglaro.') },
          { icon: '&#128172;', label: B('tell a trusted adult', 'magsabi sa nakatatanda'), ok: true, reply: B('Yes. Grown-ups can help it stop.', 'Tama. Matutulungan ng nakatatanda na matigil ito.') },
          { icon: '&#128162;', label: B('hit the teaser', 'saktan ang nanunukso'), reply: B('Hitting hurts and makes things worse.', 'Nakakasakit ang pananakit at lalo lang lalala.') },
          { icon: '&#128518;', label: B('laugh too', 'makitawa rin'), reply: B('Laughing tells the teaser to go on.', 'Kapag tumawa ka, itutuloy lang ng nanunukso.') }],
        end: B('You found four ways to stand up for a friend.', 'Nahanap mo ang apat na paraan para ipagtanggol ang kaibigan.') }),
      V.ask({ who: 'rico', mood: 'flat', w: ['sol', 'sad'],
        prompt: B('The next day, Rico teases Sol again. It did not stop. What now?', 'Kinabukasan, tinukso ulit ni Rico si Sol. Hindi ito tumigil. Ano na ang gagawin?'),
        options: [
          { icon: '&#128172;', w: B('Tell a trusted adult.', 'Magsabi sa pinagkakatiwalaang nakatatanda.'), ok: true, reply: B('Yes. Telling to keep someone safe is not tattling. Keep telling until someone helps.', 'Tama. Hindi sumbong ang pagsasabi para maging ligtas ang iba. Magsabi hanggang may tumulong.') },
          { icon: '&#128483;', w: B('Tease Rico back.', 'Tuksuhin din si Rico.'), reply: B('Then two people are teasing. Try again.', 'Dalawa na ang nanunukso kung ganoon. Subukan ulit.') },
          { icon: '&#128694;', w: B('Give up.', 'Sumuko na lang.'), reply: B('Sol still needs help. Try again.', 'Kailangan pa rin ni Sol ng tulong. Subukan ulit.') }] }),
      V.say('guro', 'happy', B('Thank you for telling me. I will talk with Rico, and I will keep Sol safe.', 'Salamat sa pagsasabi mo sa akin. Kakausapin ko si Rico, at babantayan ko si Sol.'), { w: ['sol', 'calm'] }),
      V.say('rico', 'sad', B('I felt left out, so I made others feel small. That was wrong. I am sorry, Sol.', 'Pakiramdam ko, hindi ako kasali, kaya minaliit ko ang iba. Mali iyon. Patawad, Sol.')),
      V.ask({ who: 'sol', mood: 'flat', w: ['rico', 'sad'], open: true, fixed: true,
        prompt: B('Imagine you are Sol. Rico said sorry. What would you say?', 'Isipin mong ikaw si Sol. Humingi ng tawad si Rico. Ano ang sasabihin mo?'),
        options: [
          { icon: '&#128155;', w: B('"I forgive you."', '"Pinapatawad na kita."'), reply: B('That is Sol\'s choice, and a kind one.', 'Pasya iyon ni Sol, at mabait na pasya.') },
          { icon: '&#9203;', w: B('"I need some time."', '"Kailangan ko muna ng panahon."'), reply: B('That is okay. Forgiving can take time.', 'Ayos lang iyon. Nangangailangan ng panahon ang pagpapatawad.') },
          { icon: '&#9995;', w: B('"Okay. Please do not do it again."', '"Sige. Huwag mo nang uulitin."'), reply: B('Clear and fair. Sol says what she needs.', 'Malinaw at patas. Sinabi ni Sol ang kailangan niya.') }] }),
      V.glow({ who: 'sol',
        prompt: B('Tap the lantern to make it shine brighter!', 'Pindutin ang parol para lalo itong lumiwanag!'),
        words: [B('hurt', 'nasasaktan'), B('not alone', 'hindi nag-iisa'), B('brave', 'matapang'), B('forgiving', 'mapagpatawad')],
        text: B('Sol\'s lantern shines brighter! Stand beside a friend, say stop, and tell a grown-up.', 'Lalong lumiwanag ang parol ni Sol! Tumabi sa kaibigan, sabihing tama na, at magsabi sa nakatatanda.') })
    ]
  });
}());
