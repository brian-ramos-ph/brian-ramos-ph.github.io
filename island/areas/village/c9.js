/* The Village, chapter 9: Gab and the Glowing Tablet.
   Screen balance, messages from people we do not know, keeping details private, kind words online. */
(function () {
  var V = Island.village, B = V.B, h = V.h;

  // Plan a day with many different things in it. Screen time fits once.
  function day() {
    var A = [
      { id: 'out', icon: '&#9917;', w: B('play outside', 'maglaro sa labas') },
      { id: 'eat', icon: '&#127834;', w: B('eat with family', 'kumain kasama ang pamilya') },
      { id: 'art', icon: '&#127912;', w: B('draw or make music', 'gumuhit o tumugtog') },
      { id: 'read', icon: '&#128214;', w: B('read a story', 'magbasa ng kuwento') },
      { id: 'help', icon: '&#127968;', w: B('help at home', 'tumulong sa bahay') },
      { id: 'screen', icon: '&#128241;', w: B('screen time', 'oras sa screen') },
      { id: 'sleep', icon: '&#127769;', w: B('sleep early', 'matulog nang maaga') }];
    return V.game(function (el, api) {
      var picks = [], msg = '', good = true;
      function has(i) { var j; for (j = 0; j < picks.length; j++) { if (picks[j] === i) { return true; } } return false; }
      function draw() {
        var i, full = picks.length === 5, s = h.bubble(h.T(B('Help Gab plan a happy day. Fill the five suns with different things.', 'Tulungan si Gab na magplano ng masayang araw. Punuin ang limang araw ng iba-ibang gawain.'))) + '<div class="v-day">';
        for (i = 0; i < 5; i++) { s += '<span class="v-sun' + (i < picks.length ? ' on' : '') + '">' + (i < picks.length ? A[picks[i]].icon : '&#9728;') + '</span>'; }
        s += '</div><div class="v-grid">';
        for (i = 0; i < A.length; i++) {
          s += '<button class="btn v-tile' + (has(i) && A[i].id !== 'screen' ? ' good' : '') + '" data-act="add" data-i="' + i + '"' + ((full || (has(i) && A[i].id !== 'screen')) ? ' disabled' : '') + '><span class="v-oi">' + A[i].icon + '</span><span class="v-ot">' + h.E(h.T(A[i].w)) + '</span></button>';
        }
        el.innerHTML = s + '</div>' + h.foot();
        if (full) { h.win(h.T(B('A day with many different things feels good!', 'Masarap ang araw na maraming iba-ibang gawain!'))); } else if (msg) { h.note(msg, good); }
      }
      api.on('add', function (b) {
        var i = +b.getAttribute('data-i');
        if (picks.length >= 5) { return; }
        Island.say(h.T(A[i].w));
        if (has(i)) { api.mistake(); good = false; msg = h.T(B('One screen time is enough for today. Pick something else.', 'Sapat na ang isang oras sa screen ngayong araw. Pumili ng iba.')); }
        else { picks.push(i); good = true; msg = ''; V.tone(400 + picks.length * 60, 0.15); }
        draw();
      });
      draw();
    });
  }

  V.add({
    id: 'gab',
    title: B('Gab and the Glowing Tablet', 'Si Gab at ang Umiilaw na Tablet'),
    scenes: [
      V.say('lola', 'sad', B('Only Gab\'s lantern is still gray. He stays inside all week with his tablet.', 'Ang parol na lang ni Gab ang kulay-abo. Buong linggo siyang nasa loob, hawak ang tablet.')),
      V.say('gab', 'tired', B('Just one more video... My eyes hurt. But I cannot stop.', 'Isa na lang na video... Masakit na ang mga mata ko. Pero hindi ako makatigil.'), { g: 3, art: h.em('&#128241;') }),
      V.body({ who: 'gab', mood: 'tired', g: 2,
        prompt: B('What is Gab\'s body telling him?', 'Ano ang sinasabi ng katawan ni Gab?'),
        spots: [
          { at: 'head', icon: '&#128064;', text: B('His eyes are tired and dry.', 'Pagod at tuyo ang mga mata niya.') },
          { at: 'chest', icon: '&#128162;', text: B('His neck and back are sore.', 'Masakit ang leeg at likod niya.') },
          { at: 'tummy', icon: '&#127834;', text: B('He forgot to eat.', 'Nakalimutan niyang kumain.') },
          { at: 'legs', icon: '&#127939;', text: B('His legs want to move!', 'Gusto nang gumalaw ng mga binti niya!') }],
        end: B('Your body tells you when it has had enough screen time.', 'Sinasabi ng katawan mo kapag sobra na ang oras sa screen.') }),
      day(),
      V.say('gab', 'uneasy', B('In my game, someone I do not know keeps sending me messages.', 'Sa laro ko, may hindi ko kilalang padala nang padala ng mensahe.'), { g: 2 }),
      V.sort({
        prompt: B('Help Gab with his messages. What should he do with this one?', 'Tulungan si Gab sa mga mensahe niya. Ano ang dapat niyang gawin dito?'),
        bins: [{ icon: '&#128522;', label: B('okay to answer', 'puwedeng sagutin') }, { icon: '&#9995;', label: B('stop and show a grown-up', 'huminto at ipakita sa matanda') }],
        hint: B('Do you know this person in real life? Do they ask for something private?', 'Kilala mo ba talaga ang taong ito? May hinihingi ba siyang pribado?'),
        items: [
          { icon: '&#127912;', label: B('"Nice drawing!" from your cousin', '"Ang ganda ng drawing mo!" mula sa pinsan mo'), bin: 0, why: B('A kind message from someone you know.', 'Mabait na mensahe mula sa kakilala mo.') },
          { icon: '&#128117;', label: B('Lola says hello on a video call, with Mama beside you', 'Bumati si Lola sa video call, katabi mo si Mama'), bin: 0, why: B('Family you know, and a grown-up is with you.', 'Kapamilyang kilala mo, at may kasama kang matanda.') },
          { icon: '&#127968;', label: B('"Where do you live?" from someone you do not know', '"Saan ka nakatira?" mula sa hindi mo kilala'), bin: 1, why: B('We never tell people online where we live.', 'Hindi natin sinasabi sa online kung saan tayo nakatira.') },
          { icon: '&#128247;', label: B('"Send me your photo. Do not tell your mom."', '"Padalhan mo ako ng litrato mo. Huwag mong sabihin sa nanay mo."'), bin: 1, why: B('A secret from your parents is a warning sign. Stop and tell.', 'Babala ang paglilihim sa magulang. Huminto at magsabi.') },
          { icon: '&#127873;', label: B('"Tap here to win a prize!"', '"Pindutin dito para manalo ng premyo!"'), bin: 1, why: B('It may be a trick. Ask a grown-up before you tap.', 'Baka panloloko iyan. Magtanong muna sa matanda bago pumindot.') },
          { icon: '&#128148;', label: B('A message that is mean or makes you feel bad', 'Mensaheng masakit o masama sa pakiramdam'), bin: 1, why: B('Show a grown-up. It is not your fault.', 'Ipakita sa matanda. Hindi mo ito kasalanan.') }] }),
      V.find({
        prompt: B('What do we keep private online? Tap what goes in the lock box.', 'Ano ang hindi natin ibinabahagi online? Pindutin ang mga dapat ilagay sa kahong may kandado.'),
        tiles: [
          { icon: '&#128219;', label: B('my full name', 'buong pangalan ko'), ok: true, reply: B('Locked! Your full name stays private.', 'Nakakandado! Pribado ang buong pangalan mo.') },
          { icon: '&#127968;', label: B('my address', 'tirahan ko'), ok: true, reply: B('Locked! Never share where you live.', 'Nakakandado! Huwag ibahagi kung saan ka nakatira.') },
          { icon: '&#127979;', label: B('my school', 'paaralan ko'), ok: true, reply: B('Locked! Your school stays private.', 'Nakakandado! Pribado ang paaralan mo.') },
          { icon: '&#128273;', label: B('my password', 'password ko'), ok: true, reply: B('Locked! Only you and your parents know it.', 'Nakakandado! Ikaw at ang magulang mo lang ang may alam.') },
          { icon: '&#128247;', label: B('photos of me', 'mga litrato ko'), ok: true, reply: B('Locked! Ask a parent before sharing any photo.', 'Nakakandado! Magtanong sa magulang bago magbahagi ng litrato.') },
          { icon: '&#127752;', label: B('my favorite color', 'paborito kong kulay'), reply: B('That is fine to share. Look for private things.', 'Ayos lang ibahagi iyan. Hanapin ang mga pribado.') },
          { icon: '&#128049;', label: B('a drawing of a cat', 'drawing ng pusa'), reply: B('That is fine to share. Look for private things.', 'Ayos lang ibahagi iyan. Hanapin ang mga pribado.') }],
        end: B('Your private details are safe in the lock box.', 'Ligtas sa kahon ang mga pribadong detalye mo.') }),
      V.say('tala', 'happy', B('Online, people can pretend. Someone who says "I am a kid" may be a grown-up.', 'Sa online, puwedeng magkunwari ang tao. Ang nagsasabing "bata ako" ay baka matanda pala.')),
      V.imagine({ who: 'gab', mood: 'uneasy', g: 2,
        prompt: B('Someone in the game says, "Let us be secret friends. Where do you live?"', 'Sabi ng isang tao sa laro, "Maging lihim tayong magkaibigan. Saan ka nakatira?"'),
        ask: B('What should Gab do?', 'Ano ang dapat gawin ni Gab?'),
        paths: [
          { icon: '&#127968;', label: B('Gab tells them his address.', 'Sasabihin ni Gab ang tirahan niya.'), faces: [['gab', 'nervous'], '&#10067;'],
            text: B('Now someone he does not know has his address. Gab feels worried.', 'May hindi niya kilalang nakaaalam na ng tirahan niya. Nag-aalala si Gab.') },
          { icon: '&#128105;', label: B('Gab stops and shows his mom.', 'Hihinto si Gab at ipapakita ito sa nanay niya.'), good: true, faces: [['gab', 'calm'], ['mama', 'happy']],
            text: B('Mom blocks the stranger. She says, "Thank you for telling me."', 'Na-block ni Nanay ang hindi kilala. Sabi niya, "Salamat sa pagsasabi mo sa akin."') }],
        win: B('You will not be in trouble for telling. Telling keeps you safe.', 'Hindi ka mapapagalitan kapag nagsabi ka. Nagiging ligtas ka kapag nagsasabi.') }),
      V.order({
        prompt: B('What do we do if something online feels wrong?', 'Ano ang gagawin kapag may mali sa pakiramdam mo online?'),
        steps: [
          { icon: '&#9995;', label: B('STOP. Do not answer.', 'HUMINTO. Huwag sumagot.') },
          { icon: '&#128241;', label: B('SHOW a trusted grown-up.', 'IPAKITA sa matandang tiwala ka.') },
          { icon: '&#128683;', label: B('BLOCK it together.', 'I-BLOCK ito nang magkasama.') }],
        end: B('Stop, show, block. You did nothing wrong.', 'Huminto, ipakita, i-block. Wala kang ginawang mali.') }),
      V.ask({ who: 'luz', mood: 'happy', art: h.em('&#127912;'),
        prompt: B('Luz posts her drawing, and she will read your words. What would a kind friend type?', 'Nag-post si Luz ng drawing, at mababasa niya ang isusulat mo. Ano ang ita-type ng mabait na kaibigan?'),
        options: [
          { icon: '&#128172;', w: B('"I like the colors!"', '"Ang ganda ng mga kulay!"'), ok: true, reply: B('Kind words feel good on a screen too.', 'Masarap din sa pakiramdam ang mabait na salita sa screen.') },
          { icon: '&#128172;', w: B('"That is ugly."', '"Ang pangit niyan."'), reply: B('Those words would hurt Luz. Try again.', 'Masasaktan si Luz sa salitang iyan. Subukan ulit.') },
          { icon: '&#128172;', w: B('"Ha ha, so bad!"', '"Ha ha, ang sagwa!"'), reply: B('Laughing at someone hurts, even online. Try again.', 'Masakit ang pagtawanan, kahit online. Subukan ulit.') }] }),
      V.say('gab', 'happy', B('I told my mom, and she was not angry. She helped me!', 'Sinabi ko kay Nanay, at hindi siya nagalit. Tinulungan niya ako!'), { g: 1, art: V.ic.skate }),
      V.glow({ who: 'gab',
        prompt: B('Tap the lantern to bring back Gab\'s colors!', 'Pindutin ang parol para ibalik ang mga kulay ni Gab!'),
        words: [B('tired', 'pagod'), B('uneasy', 'hindi mapalagay'), B('safe', 'ligtas'), B('free', 'malaya')],
        text: B('Screens are fun in small bites. If something feels wrong: stop, show, block.', 'Masaya ang screen kapag hindi sobra. Kapag may mali sa pakiramdam: huminto, ipakita, i-block.') })
    ]
  });
}());
