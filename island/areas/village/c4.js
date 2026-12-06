/* The Village, chapter 4: Tinay's Blank Banner.
   Knowing yourself: what I like, what I am good at, what is hard for me (for now). Jealous, proud. */
(function () {
  var V = Island.village, B = V.B, h = V.h;
  var LIKES = [
    { id: 'draw', icon: '&#127912;', w: B('drawing', 'pagguhit') },
    { id: 'music', icon: '&#127925;', w: B('music and singing', 'musika at pag-awit') },
    { id: 'dress', icon: '&#128087;', w: B('dressing up', 'pagpili ng damit') },
    { id: 'badm', icon: V.ic.shuttle, w: B('badminton', 'badminton') },
    { id: 'vball', icon: V.ic.vball, w: B('volleyball', 'volleyball') },
    { id: 'skate', icon: V.ic.skate, w: B('roller skating', 'roller skating') },
    { id: 'board', icon: V.ic.board, w: B('skateboarding', 'skateboarding') },
    { id: 'story', icon: '&#128214;', w: B('stories', 'mga kuwento') },
    { id: 'pets', icon: '&#128054;', w: B('animals', 'mga hayop') },
    { id: 'dance', icon: '&#128131;', w: B('dancing', 'pagsayaw') }];
  var COL = ['#e05a7a', '#e8853a', '#d6a62f', '#3fa66b', '#2f9bd6', '#7b5cc4'], TRIM = ['&#11088;', '&#10084;', '&#127800;', '&#127925;', '&#10024;'];
  V.likes = LIKES;
  // Draws the player's own banner from what was saved. Used again at the festival.
  V.banner = function () {
    var d = h.data(), b = d.banner || { c: 0, t: 0 }, likes = d.likes || [], i, j, s, trim = '';
    for (i = 0; i < 5; i++) { trim += '<span>' + TRIM[b.t] + '</span>'; }
    s = '<div class="v-banner" style="background:' + COL[b.c] + '"><div class="v-trim">' + trim + '</div>' + h.who('me', 'proud', 96) + '<div class="v-blikes">';
    for (i = 0; i < likes.length; i++) { for (j = 0; j < LIKES.length; j++) { if (LIKES[j].id === likes[i]) { s += '<span>' + LIKES[j].icon + '</span>'; } } }
    return s + '</div></div>';
  };
  function maker() {
    return V.game(function (el, api) {
      var d = h.data(), touched = false;
      if (!d.banner) { d.banner = { c: 0, t: 0 }; }
      function draw() {
        var i, s = h.bubble(h.T(B('This is your banner! Pick a color and a pattern you like.', 'Ito ang bandila mo! Pumili ng kulay at disenyong gusto mo.'))) + '<div class="v-split">' + V.banner() + '<div class="v-mk"><div>';
        for (i = 0; i < COL.length; i++) { s += '<button class="dot' + (d.banner.c === i ? ' on' : '') + '" style="background:' + COL[i] + '" data-act="col" data-i="' + i + '"></button>'; }
        s += '</div><div>';
        for (i = 0; i < TRIM.length; i++) { s += '<button class="dot v-tr' + (d.banner.t === i ? ' on' : '') + '" data-act="trim" data-i="' + i + '">' + TRIM[i] + '</button>'; }
        el.innerHTML = s + '</div>' + h.foot() + '</div></div>';
        if (touched) { h.win(h.T(B('There is no other banner like yours.', 'Walang ibang bandilang katulad ng sa iyo.'))); }
      }
      function set(k) { return function (b) { d.banner[k] = +b.getAttribute('data-i'); touched = true; Island.save(); V.tone(440 + d.banner[k] * 40, 0.15); draw(); }; }
      api.on('col', set('c')); api.on('trim', set('t'));
      draw();
    });
  }

  V.add({
    id: 'tinay',
    title: B('Tinay\'s Blank Banner', 'Ang Blangkong Bandila ni Tinay'),
    scenes: [
      V.say('lola', 'happy', B('Three lanterns! For the festival, each child makes a banner that shows who they are. But Tinay\'s banner is blank.', 'Tatlong parol na! Para sa pista, gumagawa ang bawat bata ng bandilang nagpapakita kung sino sila. Pero blangko ang kay Tinay.'), { g: 2 }),
      V.say('tinay', 'sad', B('Mira sings. Dado skates. Luz plays badminton. I am not good at anything.', 'Umaawit si Mira. Nag-i-skate si Dado. Nagba-badminton si Luz. Wala akong galing sa kahit ano.'), { g: 3 }),
      V.ask({ who: 'tinay', mood: 'sad', g: 2,
        prompt: B('Tinay looks at her friends and wishes she could be like them. What is this feeling called?', 'Tinitingnan ni Tinay ang mga kaibigan niya at gusto niyang maging katulad nila. Ano ang tawag sa damdaming ito?'),
        options: [
          { w: B('jealous', 'naiinggit'), mood: 'sad', ok: true, reply: B('Yes. Jealous is when you wish you had what someone else has. It is okay to feel it.', 'Tama. Naiinggit ka kapag gusto mo ang mayroon ang iba. Ayos lang maramdaman iyon.') },
          { w: B('proud', 'ipinagmamalaki ang sarili'), mood: 'proud', reply: B('Proud is feeling good about yourself. Look at Tinay again.', 'Masaya ka sa sarili mo kapag ganoon. Tingnan ulit si Tinay.') },
          { w: B('relieved', 'nakahinga nang maluwag'), mood: 'calm', reply: B('Relieved is when a worry is over. Look at Tinay again.', 'Ganoon kapag tapos na ang kaba. Tingnan ulit si Tinay.') }] }),
      V.say('tala', 'happy', B('Everyone is good at some things and finds other things hard. Let us show Tinay. You go first, {name}!', 'Lahat ay may galing, at lahat ay may nahihirapang gawin. Ipakita natin kay Tinay. Ikaw muna, {name}!')),
      V.pick({ key: 'likes', need: 3, options: LIKES,
        prompt: B('What do you like? Pick 3 or more.', 'Ano ang mga gusto mo? Pumili ng 3 o higit pa.'),
        end: B('Those are the things that make you smile!', 'Iyan ang mga nagpapangiti sa iyo!') }),
      V.pick({ key: 'good', need: 2,
        prompt: B('What are you good at? Pick 2 or more.', 'Saan ka magaling? Pumili ng 2 o higit pa.'),
        options: [
          { id: 'friend', icon: '&#128149;', w: B('being a kind friend', 'pagiging mabait na kaibigan') },
          { id: 'draw', icon: '&#127912;', w: B('drawing', 'pagguhit') },
          { id: 'help', icon: '&#127968;', w: B('helping at home', 'pagtulong sa bahay') },
          { id: 'listen', icon: '&#128066;', w: B('listening', 'pakikinig') },
          { id: 'laugh', icon: '&#128516;', w: B('making people laugh', 'pagpapatawa') },
          { id: 'move', icon: '&#127939;', w: B('sports and moving', 'isports at paggalaw') },
          { id: 'story', icon: '&#128214;', w: B('understanding stories', 'pag-unawa sa kuwento') },
          { id: 'retry', icon: '&#128170;', w: B('trying again', 'pagsubok ulit') },
          { id: 'music', icon: '&#127925;', w: B('music', 'musika') }],
        end: B('Yes! Those are your strengths.', 'Tama! Iyan ang mga galing mo.') }),
      V.pick({ key: 'hard', need: 1,
        prompt: B('What is hard for you right now? Everyone has some! Pick 1 or more.', 'Ano ang mahirap para sa iyo ngayon? Lahat ay mayroon niyan! Pumili ng 1 o higit pa.'),
        options: [
          { id: 'words', icon: '&#128218;', w: B('reading long words', 'pagbasa ng mahahabang salita') },
          { id: 'wait', icon: '&#9203;', w: B('waiting for my turn', 'paghihintay ng aking pagkakataon') },
          { id: 'food', icon: '&#127813;', w: B('trying new food', 'pagtikim ng bagong pagkain') },
          { id: 'lose', icon: '&#127922;', w: B('losing a game', 'pagkatalo sa laro') },
          { id: 'sorry', icon: '&#128583;', w: B('saying sorry', 'paghingi ng tawad') },
          { id: 'still', icon: '&#128186;', w: B('sitting still', 'pag-upo nang tahimik') },
          { id: 'speak', icon: '&#128172;', w: B('speaking up', 'pagsasabi ng nasa isip') },
          { id: 'wake', icon: '&#9200;', w: B('waking up early', 'paggising nang maaga') }],
        end: B('That is hard for you... for now. Hard things get easier with practice.', 'Mahirap iyan para sa iyo... sa ngayon. Dumadali ang mahirap kapag sinasanay.') }),
      maker(),
      V.say('tinay', 'wow', B('Your banner is all about YOU! But what would I put on mine?', 'Tungkol sa IYO ang bandila mo! Pero ano kaya ang ilalagay ko sa akin?'), { g: 2 }),
      V.find({ soft: true, who: 'tinay', mood: 'uneasy', g: 2,
        prompt: B('What is Tinay good at? Look closely and tap the clues.', 'Saan magaling si Tinay? Tingnang mabuti at pindutin ang mga palatandaan.'),
        tiles: [
          { icon: '&#127912;', label: B('her sketchbook', 'ang sketchbook niya'), ok: true, reply: B('She draws beautiful dresses!', 'Magaganda ang iginuguhit niyang mga bestida!') },
          { icon: '&#128095;', label: B('Nene\'s shoes', 'sapatos ni Nene'), ok: true, reply: B('She helped little Nene tie her shoes.', 'Tinulungan niya si Nene na magsintas ng sapatos.') },
          { icon: '&#9986;', label: B('Mira\'s costume', 'kasuotan ni Mira'), ok: true, reply: B('She fixed Mira\'s costume for the show.', 'Inayos niya ang kasuotan ni Mira para sa palabas.') },
          { icon: '&#9729;', label: B('a cloud', 'ulap'), reply: B('Just a cloud. Look for something Tinay did.', 'Ulap lang iyan. Hanapin ang ginawa ni Tinay.') },
          { icon: '&#127795;', label: B('a tree', 'puno'), reply: B('Just a tree. Look for something Tinay did.', 'Puno lang iyan. Hanapin ang ginawa ni Tinay.') }],
        end: B('Tinay is good at drawing and at helping others!', 'Magaling si Tinay sa pagguhit at sa pagtulong sa iba!') }),
      V.sort({
        prompt: B('Some words help us grow. Some words keep us stuck. Where does this one go?', 'May mga salitang nagpapalago sa atin. May mga salitang pumipigil sa atin. Saan ito ilalagay?'),
        bins: [{ icon: '&#127793;', label: B('growing words', 'salitang nagpapalago') }, { icon: '&#128274;', label: B('stuck words', 'salitang pumipigil') }],
        hint: B('Say it to yourself. Does it help you try, or make you stop?', 'Sabihin ito sa sarili. Tinutulungan ka ba nitong sumubok, o pinahihinto ka?'),
        items: [
          { label: B('"I cannot do it."', '"Hindi ko kaya."'), bin: 1, why: B('That word stops us before we start.', 'Pinahihinto tayo niyan bago pa magsimula.') },
          { label: B('"I cannot do it YET."', '"Hindi ko PA kaya."'), bin: 0, why: B('"Yet" means you are still learning.', 'Ang "pa" ay nangangahulugang natututo ka pa.') },
          { label: B('"I will try again."', '"Susubukan ko ulit."'), bin: 0, why: B('Trying again is how we grow.', 'Lumalago tayo kapag sumusubok ulit.') },
          { label: B('"I am bad at everything."', '"Wala akong galing sa kahit ano."'), bin: 1, why: B('That is not true for anyone. Everyone has strengths.', 'Hindi iyan totoo kahit kanino. Lahat ay may galing.') },
          { label: B('"I can ask for help."', '"Puwede akong humingi ng tulong."'), bin: 0, why: B('Asking for help is smart and brave.', 'Matalino at matapang ang humihingi ng tulong.') }] }),
      V.imagine({ who: 'tinay', mood: 'uneasy', g: 2,
        prompt: B('Tinay must fill her banner.', 'Kailangang punuin ni Tinay ang bandila niya.'),
        ask: B('What should Tinay do?', 'Ano ang dapat gawin ni Tinay?'),
        paths: [
          { icon: '&#128100;', label: B('Tinay copies Mira and hides her drawings.', 'Gagayahin ni Tinay si Mira at itatago ang mga guhit niya.'), faces: [['tinay', 'sad']],
            text: B('It does not feel like her. Her banner still looks empty to her.', 'Parang hindi siya iyon. Para sa kanya, blangko pa rin ang bandila niya.') },
          { icon: '&#127912;', label: B('Tinay shows what SHE loves.', 'Ipapakita ni Tinay ang mga gusto NIYA.'), good: true, faces: [['tinay', 'proud'], ['mira', 'wow'], ['dado', 'wow']],
            text: B('Her banner fills with her own designs. Her friends say, "Wow!"', 'Napuno ng sarili niyang disenyo ang bandila. Sabi ng mga kaibigan niya, "Wow!"') }],
        win: B('You do not have to be like anyone else. Be you.', 'Hindi mo kailangang maging katulad ng iba. Maging ikaw.') }),
      V.say('tinay', 'proud', B('I am good at drawing and helping. Singing is hard for me, for now. And that is okay!', 'Magaling ako sa pagguhit at pagtulong. Mahirap pa sa akin ang pag-awit, sa ngayon. At ayos lang iyon!'), { g: 1 }),
      V.glow({ who: 'tinay',
        prompt: B('Tap the lantern to bring back Tinay\'s colors!', 'Pindutin ang parol para ibalik ang mga kulay ni Tinay!'),
        words: [B('jealous', 'naiinggit'), B('one of a kind', 'natatangi'), B('confident', 'may tiwala sa sarili'), B('proud', 'ipinagmamalaki ang sarili')],
        text: B('Tinay\'s lantern is glowing! There is only one you, and that is your power.', 'Umiilaw na ang parol ni Tinay! Nag-iisa ka lang sa mundo, at iyan ang lakas mo.') })
    ]
  });
}());
