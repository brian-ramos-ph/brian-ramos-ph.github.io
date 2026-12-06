/* The Village, chapter 17: Helper's Eyes.
   Noticing people and places: who needs help, asking before helping, quiet and loud places, caring for the plaza. */
(function () {
  var V = Island.village, B = V.B, h = V.h;
  V.add({
    id: 'masid',
    title: B('Helper\'s Eyes', 'Mga Matang Matulungin'),
    scenes: [
      V.say('lola', 'happy', B('Today you get helper\'s eyes, {name}. Helper\'s eyes notice who needs help.', 'Ngayon, magkakaroon ka ng matang matulungin, {name}. Napapansin nito kung sino ang nangangailangan.'), { art: h.em('&#128064;') }),
      V.find({ soft: true, how: B('Tap the ones who need help.', 'Pindutin ang mga nangangailangan ng tulong.'),
        prompt: B('Look around the plaza. Who needs help?', 'Tumingin sa plasa. Sino ang nangangailangan ng tulong?'),
        tiles: [
          { who: [['rosa', 'uneasy']], label: B('carrying heavy bags', 'may mabibigat na dala'), ok: true, reply: B('Good noticing! You can offer to carry one.', 'Ang galing! Puwede kang mag-alok na magbuhat.') },
          { who: [['nene', 'cry']], label: B('cannot find her slipper', 'hindi makita ang tsinelas'), ok: true, reply: B('Good noticing! You can help her look.', 'Ang galing! Puwede mo siyang tulungang maghanap.') },
          { who: [['pepe', 'wow']], label: B('dropped his papers', 'nalaglag ang mga papel'), ok: true, reply: B('Good noticing! You can help pick them up.', 'Ang galing! Puwede kang tumulong pumulot.') },
          { who: [['mira', 'happy'], ['dado', 'happy']], label: B('playing happily', 'masayang naglalaro'), reply: B('They are fine. Look again.', 'Ayos lang sila. Tumingin ulit.') },
          { who: [['ambo', 'calm']], label: B('resting in the shade', 'nagpapahinga sa lilim'), reply: B('He is fine. Look again.', 'Ayos lang siya. Tumingin ulit.') }],
        end: B('You saw three people who need a hand.', 'Nakita mo ang tatlong nangangailangan ng tulong.') }),
      V.imagine({ who: 'rosa', mood: 'uneasy',
        prompt: B('Tita Rosa\'s bags are very heavy.', 'Napakabigat ng mga dala ni Tita Rosa.'),
        ask: B('What will you do?', 'Ano ang gagawin mo?'),
        paths: [
          { icon: '&#127939;', label: B('Run past to my game.', 'Tumakbo papunta sa laro ko.'), faces: [['rosa', 'tired']],
            text: B('Tita Rosa walks slowly. Her arms hurt.', 'Mabagal maglakad si Tita Rosa. Masakit ang mga braso niya.') },
          { icon: '&#128172;', label: B('Ask, "May I help you carry that?"', 'Itanong, "Puwede ko po ba kayong tulungan?"'), good: true, faces: [['rosa', 'happy'], ['me', 'proud']],
            text: B('Tita Rosa smiles. Helping feels warm inside.', 'Ngumiti si Tita Rosa. Masarap sa loob ang tumulong.') }],
        win: B('Ask first, then help.', 'Magtanong muna, saka tumulong.') }),
      V.ask({ who: 'pepe', mood: 'sad',
        prompt: B('Pepe is quiet today. He looks at the floor.', 'Tahimik si Pepe ngayon. Nakatingin siya sa sahig.'),
        options: [
          { w: B('sad', 'malungkot'), mood: 'sad', ok: true, reply: B('Good noticing. You can ask him, "Are you okay?"', 'Ang galing mong pumansin. Puwede mong itanong, "Ayos ka lang ba?"') },
          { w: B('excited', 'sabik'), mood: 'proud', reply: B('Excited is bouncy and bright. Look at Pepe again.', 'Masigla at masaya ang sabik. Tingnan ulit si Pepe.') },
          { w: B('angry', 'galit'), mood: 'angry', reply: B('Angry looks hot and tight. Look at Pepe again.', 'Mainit at mahigpit ang galit. Tingnan ulit si Pepe.') }] }),
      V.phrase({ who: 'me', mood: 'happy', w: ['pepe', 'sad'],
        prompt: B('Help yourself check on Pepe.', 'Kumustahin si Pepe.'),
        parts: [B('Are you okay?', 'Ayos ka lang ba?'), B('Do you want to', 'Gusto mo bang'), B('sit with me?', 'tumabi sa akin?')],
        extra: [{ w: B('Why are you so weird?', 'Bakit ang weird mo?'), reply: B('Those words would hurt. Try kind words.', 'Makakasakit ang salitang iyan. Subukan ang mabait na salita.') }],
        end: B('Kind eyes, kind words.', 'Mabait na mata, mabait na salita.') }),
      V.sort({
        prompt: B('Where are we? Do we use a quiet voice or a loud voice?', 'Nasaan tayo? Mahina ba o malakas ang boses natin?'),
        bins: [{ icon: '&#128263;', label: B('quiet voice', 'mahinang boses') }, { icon: '&#128227;', label: B('loud is okay', 'puwedeng malakas') }],
        hint: B('Look around. What are the people there doing?', 'Tumingin sa paligid. Ano ang ginagawa ng mga tao roon?'),
        items: [
          { icon: '&#128218;', label: B('in the library', 'sa aklatan'), bin: 0, why: B('People are reading.', 'Nagbabasa ang mga tao.') },
          { icon: '&#9962;', label: B('in church', 'sa simbahan'), bin: 0, why: B('People are praying.', 'Nagdarasal ang mga tao.') },
          { icon: '&#128118;', label: B('a baby is sleeping', 'may natutulog na sanggol'), bin: 0, why: B('Shh. Let the baby sleep.', 'Shh. Hayaang matulog ang sanggol.') },
          { icon: '&#127973;', label: B('at the clinic', 'sa klinika'), bin: 0, why: B('Sick people need rest.', 'Kailangan ng pahinga ng maysakit.') },
          { icon: V.ic.vball, label: B('cheering at a volleyball game', 'nagchi-cheer sa laro ng volleyball'), bin: 1, why: B('Cheer as loud as you like!', 'Mag-cheer nang malakas!') },
          { icon: '&#9917;', label: B('at the playground', 'sa palaruan'), bin: 1, why: B('Playgrounds are for happy noise.', 'Para sa masayang ingay ang palaruan.') }] }),
      V.find({ how: B('Tap the trash.', 'Pindutin ang mga basura.'),
        prompt: B('The plaza is messy after the festival. Help clean up!', 'Makalat ang plasa pagkatapos ng pista. Tumulong maglinis!'),
        tiles: [
          { icon: '&#127852;', label: B('candy wrapper', 'balat ng kendi'), ok: true, reply: B('Into the bin!', 'Sa basurahan!') },
          { icon: '&#127820;', label: B('banana peel', 'balat ng saging'), ok: true, reply: B('Into the bin!', 'Sa basurahan!') },
          { icon: '&#128240;', label: B('old newspaper', 'lumang diyaryo'), ok: true, reply: B('Into the bin!', 'Sa basurahan!') },
          { icon: '&#127862;', label: B('empty bottle', 'boteng walang laman'), ok: true, reply: B('Into the bin!', 'Sa basurahan!') },
          { icon: '&#127800;', label: B('flowers', 'mga bulaklak'), reply: B('Leave the flowers for everyone to enjoy.', 'Iwan ang mga bulaklak para sa lahat.') },
          { icon: '&#128038;', label: B('a little bird', 'munting ibon'), reply: B('The bird lives here. Let it be.', 'Dito nakatira ang ibon. Hayaan ito.') }],
        end: B('The plaza is clean! This place belongs to all of us.', 'Malinis na ang plasa! Sa ating lahat ang lugar na ito.') }),
      V.order({
        prompt: B('A child falls at the playground. What does a helper do?', 'May batang nadapa sa palaruan. Ano ang ginagawa ng matulungin?'),
        steps: [
          { icon: '&#128064;', label: B('Stop and look.', 'Huminto at tumingin.') },
          { icon: '&#128172;', label: B('Ask, "Are you okay?"', 'Itanong, "Ayos ka lang ba?"') },
          { icon: '&#127939;', label: B('Get a grown-up.', 'Tumawag ng matanda.') }],
        end: B('Look, ask, and get a grown-up.', 'Tumingin, magtanong, at tumawag ng matanda.') }),
      V.imagine({ who: 'ambo', mood: 'tired', art: h.em('&#128652;'),
        prompt: B('The jeepney is full. Mang Ambo is standing, and you have a seat.', 'Puno ang dyip. Nakatayo si Mang Ambo, at may upuan ka.'),
        ask: B('What will you do?', 'Ano ang gagawin mo?'),
        paths: [
          { icon: '&#128186;', label: B('Keep my seat.', 'Manatili sa upuan ko.'), faces: [['ambo', 'tired']],
            text: B('Mang Ambo holds on tight as the jeepney bumps.', 'Mahigpit ang kapit ni Mang Ambo habang umaalog ang dyip.') },
          { icon: '&#128075;', label: B('Say, "Please take my seat."', 'Sabihing, "Dito na po kayo umupo."'), good: true, faces: [['ambo', 'happy'], ['me', 'proud']],
            text: B('Mang Ambo sits and says thank you. You feel tall inside.', 'Umupo si Mang Ambo at nagpasalamat. Taas-noo ka.') }],
        win: B('Small kind acts make a big difference.', 'Malaki ang nagagawa ng maliliit na kabutihan.') }),
      V.pick({ key: 'kind', need: 2,
        prompt: B('What kind thing will YOU do today?', 'Anong kabutihan ang gagawin MO ngayon?'),
        options: [
          { id: 'carry', icon: '&#128092;', w: B('help carry something', 'tumulong magbuhat') },
          { id: 'thanks', icon: '&#128591;', w: B('say thank you', 'magpasalamat') },
          { id: 'share', icon: '&#128260;', w: B('share', 'magbahagi') },
          { id: 'include', icon: '&#128107;', w: B('ask someone to play', 'magyaya ng kalaro') },
          { id: 'trash', icon: '&#127852;', w: B('pick up trash', 'pumulot ng basura') },
          { id: 'listen', icon: '&#128066;', w: B('listen well', 'makinig nang mabuti') },
          { id: 'nice', icon: '&#128172;', w: B('say something nice', 'magsabi ng maganda') },
          { id: 'home', icon: '&#127968;', w: B('help at home', 'tumulong sa bahay') }],
        end: B('Those are your kind acts for today!', 'Iyan ang mga kabutihan mo ngayong araw!') }),
      V.say('lola', 'proud', B('You see people, and you see what they need. That is a gift, {name}.', 'Nakikita mo ang mga tao at ang kailangan nila. Biyaya iyan, {name}.')),
      V.glow({ who: 'lola',
        prompt: B('Tap the lantern to make it shine brighter!', 'Pindutin ang parol para lalo itong lumiwanag!'),
        words: [B('caring', 'maalalahanin'), B('helpful', 'matulungin'), B('polite', 'magalang'), B('thankful', 'nagpapasalamat')],
        text: B('Look around, notice, ask first, and help.', 'Tumingin sa paligid, pumansin, magtanong muna, at tumulong.') })
    ]
  });
}());
