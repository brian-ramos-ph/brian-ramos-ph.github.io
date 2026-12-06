/* The Village, chapter 14: Ready Day.
   Being prepared: earthquake (duck, cover, hold), typhoon, emergency calls, the uh-oh feeling, check first. */
(function () {
  var V = Island.village, B = V.B, h = V.h;
  V.add({
    id: 'handa',
    title: B('Ready Day', 'Araw ng Paghahanda'),
    scenes: [
      V.say('lola', 'happy', B('Today is Ready Day! The village practices what to do if something big happens.', 'Araw ng Paghahanda ngayon! Nagsasanay ang nayon para sa malalaking pangyayari.')),
      V.say('ambo', 'happy', B('When we practice, our body remembers. Then we feel less scared.', 'Kapag nagsasanay tayo, natatandaan ng katawan. Kaya hindi tayo gaanong natatakot.')),
      V.order({
        prompt: B('Earthquake drill! What do we do when the ground shakes?', 'Pagsasanay sa lindol! Ano ang gagawin kapag yumanig ang lupa?'),
        steps: [
          { icon: '&#128583;', label: B('DUCK down low.', 'DAPA. Yumuko nang mababa.') },
          { icon: '&#128075;', label: B('COVER your head under a strong table.', 'KUBLI. Takpan ang ulo sa ilalim ng matibay na mesa.') },
          { icon: '&#9994;', label: B('HOLD on until the shaking stops.', 'KAPIT hanggang tumigil ang yanig.') }],
        end: B('Duck, cover, and hold. Your body will remember!', 'Dapa, kubli, kapit. Matatandaan ito ng katawan mo!') }),
      V.find({
        prompt: B('The ground is shaking. Where is a safe spot?', 'Yumayanig ang lupa. Saan ang ligtas na puwesto?'),
        tiles: [
          { icon: '&#128218;', label: B('under a strong table', 'sa ilalim ng matibay na mesa'), ok: true, reply: B('A strong table protects you from falling things.', 'Pinoprotektahan ka ng matibay na mesa sa mga nahuhulog.') },
          { icon: '&#127795;', label: B('an open space, if you are outside', 'bukas na lugar, kung nasa labas ka'), ok: true, reply: B('Outside, stay away from buildings, trees and wires.', 'Sa labas, lumayo sa gusali, puno, at kawad.') },
          { icon: '&#11036;', label: B('next to the window', 'sa tabi ng bintana'), reply: B('Glass can break. Move away from windows.', 'Puwedeng mabasag ang salamin. Lumayo sa bintana.') },
          { icon: '&#128682;', label: B('beside a tall cabinet', 'sa tabi ng mataas na aparador'), reply: B('Tall things can fall. Move away.', 'Puwedeng matumba ang matataas na bagay. Lumayo.') },
          { icon: '&#127970;', label: B('on the stairs', 'sa hagdan'), reply: B('Stairs are not safe while the ground shakes.', 'Hindi ligtas sa hagdan habang yumayanig.') }],
        end: B('You know the safe spots!', 'Alam mo na ang mga ligtas na puwesto!') }),
      V.imagine({ who: 'guro', mood: 'happy',
        prompt: B('The shaking has stopped. Time to go outside.', 'Tumigil na ang yanig. Oras nang lumabas.'),
        ask: B('How should everyone go out?', 'Paano dapat lumabas ang lahat?'),
        paths: [
          { icon: '&#127939;', label: B('Run and push to the door.', 'Tumakbo at makipagtulakan sa pinto.'), faces: [['dado', 'scared'], ['luz', 'cry']],
            text: B('Children bump into each other and fall down.', 'Nagkabanggaan ang mga bata at natumba.') },
          { icon: '&#128694;', label: B('Walk out in a line with Teacher.', 'Lumabas nang nakapila kasama si Titser.'), good: true, faces: [['guro', 'happy'], ['dado', 'calm'], ['luz', 'calm']],
            text: B('Everyone gets outside safely, and Teacher counts each child.', 'Ligtas na nakalabas ang lahat, at binilang ni Titser ang bawat bata.') }],
        win: B('Stay calm, stay together, and follow the grown-up.', 'Manatiling kalmado, magkakasama, at sumunod sa matanda.') }),
      V.find({
        prompt: B('A typhoon may come. What goes in the family go-bag?', 'Baka may dumating na bagyo. Ano ang ilalagay sa go-bag ng pamilya?'),
        tiles: [
          { icon: '&#128167;', label: B('drinking water', 'inuming tubig'), ok: true, reply: B('Clean water comes first.', 'Malinis na tubig ang una.') },
          { icon: '&#127838;', label: B('food that keeps', 'pagkaing hindi agad napapanis'), ok: true, reply: B('Canned food and biscuits keep well.', 'Matagal masira ang de-lata at biskwit.') },
          { icon: '&#128294;', label: B('a flashlight', 'flashlight'), ok: true, reply: B('For when the lights go out.', 'Para kapag nawalan ng kuryente.') },
          { icon: '&#128138;', label: B('medicine', 'gamot'), ok: true, reply: B('Grown-ups pack the medicine.', 'Ang matatanda ang maghahanda ng gamot.') },
          { icon: '&#128251;', label: B('a radio', 'radyo'), ok: true, reply: B('The radio tells us the news.', 'Sa radyo natin maririnig ang balita.') },
          { icon: '&#128250;', label: B('the television', 'telebisyon'), reply: B('Too big for a bag! Look for small, useful things.', 'Masyadong malaki para sa bag! Hanapin ang maliliit at mahalagang bagay.') },
          { icon: '&#127918;', label: B('all my toys', 'lahat ng laruan ko'), reply: B('Maybe one small toy for comfort, but not all of them.', 'Puwede ang isang maliit na laruan para sa ginhawa, pero hindi lahat.') }],
        end: B('The go-bag is ready by the door.', 'Handa na ang go-bag sa may pinto.') }),
      V.sort({
        prompt: B('The typhoon is here. Is this safe, or not safe?', 'Narito na ang bagyo. Ligtas ba ito, o hindi?'),
        bins: [{ icon: '&#128077;', label: B('safe', 'ligtas') }, { icon: '&#9995;', label: B('not safe', 'hindi ligtas') }],
        items: [
          { icon: '&#127968;', label: B('Staying inside with your family', 'Pananatili sa loob kasama ang pamilya'), bin: 0, why: B('Inside and together is safest.', 'Pinakaligtas sa loob at magkakasama.') },
          { icon: '&#128251;', label: B('Listening to grown-ups and the radio', 'Pakikinig sa matatanda at sa radyo'), bin: 0, why: B('They know when to stay and when to go.', 'Alam nila kung kailan mananatili at kailan aalis.') },
          { icon: '&#9968;', label: B('Going to higher ground when told to leave', 'Paglikas sa mataas na lugar kapag sinabihang umalis'), bin: 0, why: B('When grown-ups say go, we go together.', 'Kapag sinabi ng matatanda na umalis, sabay-sabay tayong aalis.') },
          { icon: '&#127754;', label: B('Playing in the flood water', 'Paglalaro sa baha'), bin: 1, why: B('Flood water is dirty and can hide deep holes.', 'Marumi ang baha at puwedeng may nakatagong malalim na butas.') },
          { icon: '&#9889;', label: B('Touching a fallen wire', 'Paghawak sa nahulog na kawad'), bin: 1, why: B('Wires can hurt you. Stay far away and tell a grown-up.', 'Makakasakit ang kawad. Lumayo at magsabi sa matanda.') },
          { icon: '&#128064;', label: B('Going out to watch the big waves', 'Paglabas para panoorin ang malalaking alon'), bin: 1, why: B('Big waves and wind are strong. Stay inside.', 'Malakas ang malalaking alon at hangin. Manatili sa loob.') }] }),
      V.sort({
        prompt: B('911 is for real emergencies. Is this a time to call?', 'Para sa totoong emergency ang 911. Dapat bang tumawag dito?'),
        bins: [{ icon: '&#128222;', label: B('call 911', 'tumawag sa 911') }, { icon: '&#128522;', label: B('no: tell a grown-up', 'hindi: magsabi sa matanda') }],
        items: [
          { icon: '&#128293;', label: B('A house is on fire.', 'May nasusunog na bahay.'), bin: 0, why: B('Get out first, then call.', 'Lumabas muna, saka tumawag.') },
          { icon: '&#128657;', label: B('Lola fell and cannot get up. No other grown-up is home.', 'Nadapa si Lola at hindi makatayo. Walang ibang matanda sa bahay.'), bin: 0, why: B('Say what happened and where you are.', 'Sabihin kung ano ang nangyari at kung nasaan ka.') },
          { icon: '&#128564;', label: B('I am bored.', 'Naiinip ako.'), bin: 1, why: B('911 is only for real emergencies.', 'Para lang sa totoong emergency ang 911.') },
          { icon: '&#127880;', label: B('I lost my toy.', 'Nawala ang laruan ko.'), bin: 1, why: B('A grown-up can help you look.', 'Matutulungan ka ng matanda na maghanap.') },
          { icon: '&#128518;', label: B('Calling as a joke.', 'Tumawag para magbiro.'), bin: 1, why: B('A joke call can keep help from someone who needs it.', 'Dahil sa birong tawag, baka hindi matulungan ang nangangailangan.') }] }),
      V.say('tala', 'happy', B('Your body has an alarm: the uh-oh feeling. A tight tummy or a fast heart says, be careful.', 'May alarma ang katawan mo: ang pakiramdam na "naku." Masikip na tiyan o mabilis na puso, ibig sabihin, mag-ingat.')),
      V.sort({
        prompt: B('Before you say yes, do you need to CHECK FIRST with your grown-up?', 'Bago pumayag, kailangan mo bang MAGPAALAM MUNA?'),
        bins: [{ icon: '&#128077;', label: B('okay, go ahead', 'sige, puwede') }, { icon: '&#9995;', label: B('check first', 'magpaalam muna') }],
        hint: B('Going somewhere, getting into a car, taking a gift, or keeping a secret? Check first.', 'Pupunta kung saan, sasakay, tatanggap ng regalo, o maglilihim? Magpaalam muna.'),
        items: [
          { icon: '&#128054;', label: B('A neighbor says, "Come inside and see my puppies."', 'Sabi ng kapitbahay, "Pasok ka, tingnan mo ang mga tuta ko."'), bin: 1, why: B('Going into someone\'s house? Check first.', 'Papasok sa bahay ng iba? Magpaalam muna.') },
          { icon: '&#128663;', label: B('Your friend\'s mom offers to drive you home.', 'Inalok ka ng nanay ng kaibigan mo na ihatid pauwi.'), bin: 1, why: B('Even with people you know, check first.', 'Kahit kilala mo, magpaalam muna.') },
          { icon: '&#127873;', label: B('Someone gives you a gift and says to keep it secret.', 'May nagbigay ng regalo at sinabing ilihim ito.'), bin: 1, why: B('A gift with a secret is a warning sign. Check first.', 'Babala ang regalong may kasamang lihim. Magpaalam muna.') },
          { icon: '&#128241;', label: B('Someone online wants a video call.', 'May gustong makipag-video call sa iyo online.'), bin: 1, why: B('Check first, every time.', 'Magpaalam muna, sa bawat pagkakataon.') },
          { icon: '&#127979;', label: B('Your teacher asks the class to line up.', 'Pinapila ng guro ang klase.'), bin: 0, why: B('That is a normal school rule.', 'Karaniwang tuntunin iyan sa paaralan.') },
          { icon: '&#128167;', label: B('Lola asks you to wash your hands.', 'Pinaghugas ka ni Lola ng kamay.'), bin: 0, why: B('That is everyday care.', 'Pang-araw-araw na pag-aalaga iyan.') }] }),
      V.breathe({ who: 'me', mood: 'uneasy', rounds: 2,
        prompt: B('Drills can make our heart beat fast. Breathe slowly to settle.', 'Bumibilis ang puso kapag may pagsasanay. Huminga nang mabagal para kumalma.'),
        end: B('Calm again. A calm body remembers the plan.', 'Kalmado na ulit. Natatandaan ng kalmadong katawan ang plano.') }),
      V.ask({ who: 'me', mood: 'happy', open: true, fixed: true,
        prompt: B('Ready Day is done, and you know the plans. How do you feel?', 'Tapos na ang Araw ng Paghahanda, at alam mo na ang plano. Ano ang nararamdaman mo?'),
        options: [
          { w: B('prepared', 'handa'), mood: 'happy', reply: B('Prepared! Knowing what to do makes big things less scary.', 'Handa! Hindi na gaanong nakakatakot ang malaking pangyayari kapag alam mo ang gagawin.') },
          { w: B('calm', 'kalmado'), mood: 'calm', reply: B('Calm! Practice helps your body stay steady.', 'Kalmado! Nakakatulong ang pagsasanay para manatiling panatag.') },
          { w: B('brave', 'matapang'), mood: 'proud', reply: B('Brave! You can feel a little scared and still know the plan.', 'Matapang! Puwede kang matakot nang kaunti at alam pa rin ang plano.') }] }),
      V.glow({ who: 'ambo',
        prompt: B('Tap the lantern to make it shine brighter!', 'Pindutin ang parol para lalo itong lumiwanag!'),
        words: [B('startled', 'nagulat'), B('alert', 'alisto'), B('prepared', 'handa'), B('calm', 'kalmado')],
        text: B('Practice the plan, listen to your body, and check first.', 'Sanayin ang plano, pakinggan ang katawan, at magpaalam muna.') })
    ]
  });
}());
