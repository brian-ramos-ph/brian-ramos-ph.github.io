/* The Village, chapter 13: Nene's Rainy Day.
   Sad and disappointed feelings, missing someone, comforting a friend, what helps me, being thankful. */
(function () {
  var V = Island.village, B = V.B, h = V.h;

  // Make a card for Papa: tap three or more stickers.
  function card() {
    var S = ['&#10084;', '&#127752;', '&#9973;', '&#127775;', '&#128031;', '&#127800;', '&#127925;', '&#127774;'];
    return V.game(function (el, api) {
      var on = [], n = 0;
      function draw() {
        var i, s = h.bubble(h.T(B('Help Nene make a card for Papa. Tap three or more stickers.', 'Tulungan si Nene na gumawa ng kard para kay Papa. Pumindot ng tatlo o higit pang sticker.'))) + '<div class="v-split"><div class="v-card2">' + h.who('nene', n >= 3 ? 'happy' : 'sad', 80) + '<div class="v-stk">';
        for (i = 0; i < S.length; i++) { if (on[i]) { s += '<span>' + S[i] + '</span>'; } }
        s += '</div></div><div class="v-mk">';
        for (i = 0; i < S.length; i++) { s += '<button class="dot v-tr' + (on[i] ? ' on' : '') + '" data-act="stk" data-i="' + i + '">' + S[i] + '</button>'; }
        el.innerHTML = s + h.foot() + '</div></div>';
        if (n >= 3) { h.win(h.T(B('Making something for a person you miss helps your heart.', 'Gumagaan ang loob kapag may ginawa ka para sa taong nami-miss mo.'))); }
      }
      api.on('stk', function (b) {
        var i = +b.getAttribute('data-i');
        on[i] = !on[i]; n += on[i] ? 1 : -1; V.tone(440 + i * 30, 0.15); draw();
      });
      draw();
    });
  }

  V.add({
    id: 'ulan',
    title: B('Nene\'s Rainy Day', 'Ang Maulang Araw ni Nene'),
    scenes: [
      V.say('lola', 'sad', B('Rain, rain, rain. The beach picnic is canceled. And look, Nene is sitting all alone by the window.', 'Ulan nang ulan. Hindi na tuloy ang piknik sa dalampasigan. At tingnan mo, mag-isang nakaupo si Nene sa may bintana.'), { art: h.em('&#9748;') }),
      V.ask({ who: 'nene', mood: 'sad',
        prompt: B('Nene waited all week for the picnic. Now it cannot happen. What is this feeling called?', 'Buong linggong hinintay ni Nene ang piknik. Ngayon, hindi na ito matutuloy. Ano ang tawag sa damdaming ito?'),
        options: [
          { w: B('disappointed', 'nadismaya'), mood: 'sad', ok: true, reply: B('Yes. Disappointed is when something you hoped for does not happen.', 'Tama. Nadidismaya ka kapag hindi nangyari ang inaasahan mo.') },
          { w: B('scared', 'natatakot'), mood: 'scared', reply: B('Scared is when something feels unsafe. Look at Nene again.', 'Natatakot ka kapag parang hindi ka ligtas. Tingnan ulit si Nene.') },
          { w: B('proud', 'ipinagmamalaki ang sarili'), mood: 'proud', reply: B('Proud is feeling good about what you did. Look at Nene again.', 'Masaya ka sa nagawa mo kapag ganoon. Tingnan ulit si Nene.') }] }),
      V.say('nene', 'cry', B('And Papa was going to call today from his ship. But the storm cut the signal. I miss him.', 'At tatawag sana si Papa ngayon mula sa barko niya. Pero nawalan ng signal dahil sa bagyo. Nami-miss ko siya.')),
      V.body({ who: 'nene', mood: 'cry',
        prompt: B('Tap the glowing spots. What is Nene\'s body telling her?', 'Pindutin ang mga umiilaw. Ano ang sinasabi ng katawan ni Nene?'),
        spots: [
          { at: 'chest', icon: '&#128153;', text: B('Her chest aches.', 'Parang kumikirot ang dibdib niya.') },
          { at: 'head', icon: '&#128167;', text: B('Tears want to come out.', 'Gusto nang tumulo ng luha niya.') },
          { at: 'legs', icon: '&#128012;', text: B('Her body feels slow and heavy.', 'Mabagal at mabigat ang katawan niya.') }],
        end: B('Sad feels slow and heavy. Missing someone means you love them.', 'Mabagal at mabigat ang lungkot. Nami-miss mo ang isang tao dahil mahal mo siya.') }),
      V.say('tala', 'happy', B('It is okay to cry. Tears help the sadness come out. Girls, boys and grown-ups all cry sometimes.', 'Ayos lang umiyak. Tinutulungan ng luha na lumabas ang lungkot. Umiiyak din minsan ang mga babae, lalaki, at matatanda.')),
      V.imagine({ who: 'nene', mood: 'cry',
        prompt: B('Nene is crying. You want to help.', 'Umiiyak si Nene. Gusto mong tumulong.'),
        ask: B('What will you do?', 'Ano ang gagawin mo?'),
        paths: [
          { icon: '&#128683;', label: B('I say, "Stop crying. It is nothing."', 'Sasabihin kong, "Tahan na. Wala lang \'yan."'), faces: [['nene', 'sad']],
            text: B('Nene hides her tears. She feels more alone.', 'Itinago ni Nene ang luha niya. Lalo siyang nakaramdam ng pag-iisa.') },
          { icon: '&#128107;', label: B('I sit with her and ask, "Do you want a hug, or just company?"', 'Tatabi ako at itatanong, "Gusto mo ba ng yakap, o samahan lang kita?"'), good: true, faces: [['nene', 'calm'], ['me', 'happy']],
            text: B('Nene leans on you. She still feels sad, but not alone.', 'Sumandal si Nene sa iyo. Malungkot pa rin siya, pero hindi na nag-iisa.') }],
        win: B('We do not have to fix a sad feeling. We can just stay close.', 'Hindi natin kailangang alisin ang lungkot. Puwedeng samahan lang natin.') }),
      V.find({ who: 'nene', mood: 'sad',
        prompt: B('What helps a sad friend? Tap the kind things.', 'Ano ang nakakatulong sa malungkot na kaibigan? Pindutin ang mga mabait na gawain.'),
        tiles: [
          { icon: '&#128107;', label: B('sit with them', 'samahan sila'), ok: true, reply: B('Yes. Just being there helps.', 'Tama. Nakakatulong na ang pagsama mo.') },
          { icon: '&#128066;', label: B('listen', 'makinig'), ok: true, reply: B('Yes. Listening is a gift.', 'Tama. Regalo ang pakikinig.') },
          { icon: '&#128172;', label: B('ask what they need', 'itanong kung ano ang kailangan nila'), ok: true, reply: B('Yes. Everyone needs something different.', 'Tama. Iba-iba ang kailangan ng bawat isa.') },
          { icon: '&#128149;', label: B('offer a hug, and ask first', 'mag-alok ng yakap, at magtanong muna'), ok: true, reply: B('Yes. Ask first, then hug.', 'Tama. Magtanong muna, saka yumakap.') },
          { icon: '&#128683;', label: B('say "big kids do not cry"', 'sabihing "hindi umiiyak ang malaki na"'), reply: B('Everyone cries. Those words make sad feelings hide.', 'Lahat ay umiiyak. Itinatago lang ang lungkot kapag ganyan ang sinabi.') },
          { icon: '&#128227;', label: B('tell everyone about it', 'ikuwento sa lahat'), reply: B('Her feelings are hers to share.', 'Siya ang magpapasya kung kanino niya sasabihin ang nararamdaman niya.') }],
        end: B('You know how to comfort a friend.', 'Marunong kang umaliw ng kaibigan.') }),
      card(),
      V.pick({ key: 'sad', need: 2,
        prompt: B('What helps YOU when you feel sad? Pick 2 or more.', 'Ano ang nakakatulong sa IYO kapag malungkot ka? Pumili ng 2 o higit pa.'),
        options: [
          { id: 'cry', icon: '&#128167;', w: B('a good cry', 'umiyak') },
          { id: 'hug', icon: '&#128149;', w: B('a hug', 'yakap') },
          { id: 'talk', icon: '&#128172;', w: B('talking to someone', 'makipag-usap') },
          { id: 'draw', icon: '&#127912;', w: B('drawing', 'gumuhit') },
          { id: 'music', icon: '&#127925;', w: B('music', 'musika') },
          { id: 'quiet', icon: '&#127769;', w: B('quiet time', 'tahimik na sandali') },
          { id: 'pet', icon: '&#128054;', w: B('time with a pet', 'makasama ang alaga') },
          { id: 'out', icon: '&#127795;', w: B('going outside', 'lumabas') }],
        end: B('Now you know what your heart needs.', 'Alam mo na ang kailangan ng puso mo.') }),
      V.imagine({ who: 'nene', mood: 'sad', art: h.em('&#9748;'),
        prompt: B('The picnic is rained out.', 'Hindi natuloy ang piknik dahil sa ulan.'),
        ask: B('What should the friends do?', 'Ano ang dapat gawin ng magkakaibigan?'),
        paths: [
          { icon: '&#128545;', label: B('Sulk all day.', 'Magmukmok buong araw.'), faces: [['nene', 'sad'], ['dado', 'flat']],
            text: B('The whole day feels gray and long.', 'Parang kulay-abo at mahaba ang buong araw.') },
          { icon: '&#127834;', label: B('Make an indoor picnic.', 'Magpiknik sa loob ng bahay.'), good: true, faces: [['nene', 'happy'], ['dado', 'happy'], ['mira', 'happy']],
            text: B('A blanket on the floor, rice and laughter. A different kind of fun!', 'Banig sa sahig, kanin, at tawanan. Ibang klaseng saya!') }],
        win: B('When a plan changes, we can feel sad AND make a new plan.', 'Kapag nagbago ang plano, puwede tayong malungkot AT gumawa ng bagong plano.') }),
      V.pick({ key: 'thanks', need: 3,
        prompt: B('At the indoor picnic, everyone shares good things. What are you thankful for? Pick 3 or more.', 'Sa piknik sa loob, nagbahagi ang lahat ng mabubuting bagay. Ano ang ipinagpapasalamat mo? Pumili ng 3 o higit pa.'),
        options: [
          { id: 'family', icon: '&#128106;', w: B('my family', 'pamilya ko') },
          { id: 'friends', icon: '&#128107;', w: B('my friends', 'mga kaibigan ko') },
          { id: 'food', icon: '&#127834;', w: B('good food', 'masarap na pagkain') },
          { id: 'home', icon: '&#127968;', w: B('my home', 'tahanan ko') },
          { id: 'play', icon: '&#9917;', w: B('time to play', 'oras ng laro') },
          { id: 'music', icon: '&#127925;', w: B('music and art', 'musika at sining') },
          { id: 'body', icon: '&#128170;', w: B('my strong body', 'malakas kong katawan') },
          { id: 'learn', icon: '&#128218;', w: B('learning new things', 'pagkatuto ng bago') }],
        end: B('Noticing good things lights small lanterns inside you.', 'Nagsisindi ng maliliit na parol sa loob mo ang pagpansin sa mabubuting bagay.') }),
      V.say('nene', 'proud', B('The phone is ringing! The signal is back. It is Papa! I will tell him about my card.', 'Tumutunog ang telepono! May signal na ulit. Si Papa! Ikukuwento ko sa kanya ang kard ko.'), { art: h.em('&#128222;') }),
      V.glow({ who: 'nene',
        prompt: B('Tap the lantern to make it shine brighter!', 'Pindutin ang parol para lalo itong lumiwanag!'),
        words: [B('disappointed', 'nadismaya'), B('missing someone', 'nangungulila'), B('comforted', 'naaliw'), B('thankful', 'nagpapasalamat')],
        text: B('Nene\'s lantern shines brighter! Sad feelings are okay. Stay close, make a new plan, and notice the good.', 'Lalong lumiwanag ang parol ni Nene! Ayos lang malungkot. Samahan ang isa\'t isa, gumawa ng bagong plano, at pansinin ang mabuti.') })
    ]
  });
}());
