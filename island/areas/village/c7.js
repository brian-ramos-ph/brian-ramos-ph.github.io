/* The Village, chapter 7: Nene at the Market.
   Crossing the road, what to do when lost, safe helpers, people we do not know, safe play. */
(function () {
  var V = Island.village, B = V.B, h = V.h;

  // Crossing the road with Lola, one careful step at a time.
  function road() {
    var A = {
      hold: { icon: '&#128149;', w: B('Hold Lola\'s hand', 'Humawak sa kamay ni Lola') },
      stop: { icon: '&#9995;', w: B('Stop at the edge', 'Huminto sa gilid') },
      look: { icon: '&#128064;', w: B('Look left, right, left', 'Tumingin sa kaliwa, kanan, kaliwa') },
      listen: { icon: '&#128066;', w: B('Listen', 'Makinig') },
      wait: { icon: '&#9203;', w: B('Wait', 'Maghintay') },
      walk: { icon: '&#128694;', w: B('Walk across', 'Tumawid nang naglalakad') }
    };
    var keys = ['hold', 'stop', 'look', 'listen', 'wait', 'walk'], seq = ['hold', 'stop', 'look', 'listen', 'wait', 'look', 'walk'];
    var said = [
      B('Lola\'s hand is warm. You cross together.', 'Mainit ang kamay ni Lola. Sabay kayong tatawid.'),
      B('You stopped at the edge, at the pedestrian lane.', 'Huminto ka sa gilid, sa tapat ng tawiran.'),
      B('Left... right... left again.', 'Kaliwa... kanan... kaliwa ulit.'),
      B('You hear an engine! A jeepney is coming.', 'May naririnig kang makina! May parating na dyip.'),
      B('The jeepney has passed. Look again to be sure.', 'Nakalampas na ang dyip. Tumingin ulit para sigurado.'),
      B('All clear on both sides!', 'Walang sasakyan sa magkabilang panig!'),
      B('You walked straight across, with no running. Safe!', 'Tumawid ka nang diretso, walang takbuhan. Ligtas!')];
    return V.game(function (el, api) {
      var k = 0, msg = '', good = true;
      function draw() {
        var i, a, done = k === seq.length, s = h.bubble(h.T(B('Help everyone cross the road safely. What do we do first?', 'Tulungan ang lahat na tumawid nang ligtas. Ano ang uunahin?'))) +
          '<div class="v-road"><div class="v-lane"></div>' + (k === 4 ? '<span class="v-jeep">&#128652;</span>' : '') +
          '<div class="v-walkers" style="left:' + (done ? 76 : 2) + '%">' + h.who('lola', 'happy', 64) + h.who('me', 'happy', 58) + h.who('nene', 'happy', 50) + '</div></div>' + h.dots(k, seq.length, '&#9679;') + '<div class="v-grid v-tight">';
        for (i = 0; i < keys.length; i++) {
          a = A[keys[i]];
          s += '<button class="btn v-tile" data-act="do" data-k="' + keys[i] + '"' + (done ? ' disabled' : '') + '><span class="v-oi">' + a.icon + '</span><span class="v-ot">' + h.E(h.T(a.w)) + '</span></button>';
        }
        el.innerHTML = s + '</div>' + h.foot();
        if (done) { h.win(msg); } else if (msg) { h.note(msg, good); }
      }
      api.on('do', function (b) {
        var a = b.getAttribute('data-k');
        if (k >= seq.length) { return; }
        Island.say(h.T(A[a].w));
        if (a === seq[k]) { msg = h.T(said[k]); k++; good = true; V.tone(k === seq.length ? 784 : 520, 0.2); }
        else { api.mistake(); good = false; msg = h.T(B('Not yet. First: ', 'Hindi pa. Una: ')) + h.T(A[seq[k]].w) + '.'; }
        draw();
      });
      draw();
    });
  }

  V.add({
    id: 'nene',
    title: B('Nene at the Market', 'Si Nene sa Palengke'),
    scenes: [
      V.say('lola', 'happy', B('Today we buy food for the festival. Stay close to me!', 'Mamimili tayo ng pagkain para sa pista. Huwag kayong lalayo sa akin!'), { w: ['nene', 'happy', 3] }),
      road(),
      V.say('nene', 'wow', B('Balloons! Nene runs to see, and you follow her...', 'Mga lobo! Tumakbo si Nene para tingnan, at sumunod ka...'), { g: 3, art: h.em('&#127880;') }),
      V.say('nene', 'scared', B('Where is Lola? I cannot see her anywhere!', 'Nasaan si Lola? Hindi ko siya makita!'), { g: 3 }),
      V.ask({ who: 'nene', mood: 'scared', g: 2,
        prompt: B('Nene cannot find Lola.', 'Hindi mahanap ni Nene si Lola.'),
        options: [
          { w: B('scared', 'natatakot'), mood: 'scared', ok: true, reply: B('Scared is your body telling you something feels unsafe.', 'Natatakot ka kapag sinasabi ng katawan mo na parang hindi ka ligtas.') },
          { w: B('jealous', 'naiinggit'), mood: 'sad', reply: B('Jealous is wishing for what someone else has. Look at Nene again.', 'Naiinggit ka kapag gusto mo ang mayroon ang iba. Tingnan ulit si Nene.') },
          { w: B('excited', 'sabik'), mood: 'proud', reply: B('Excited is a happy, bouncy feeling. Look at Nene again.', 'Masaya at masigla ang sabik. Tingnan ulit si Nene.') }] }),
      V.breathe({ who: 'nene', mood: 'scared', g: 2, rounds: 2,
        prompt: B('First, calm your body so you can think. Breathe with Nene.', 'Una, pakalmahin ang katawan para makapag-isip. Huminga kasama si Nene.'),
        end: B('A calm body can make a good plan.', 'Nakakagawa ng mabuting plano ang kalmadong katawan.') }),
      V.imagine({ who: 'nene', mood: 'uneasy', g: 2,
        prompt: B('You and Nene are lost in the big market.', 'Naligaw kayo ni Nene sa malaking palengke.'),
        ask: B('What should you do?', 'Ano ang dapat ninyong gawin?'),
        paths: [
          { icon: '&#127939;', label: B('Run around to look for Lola.', 'Tumakbo kung saan-saan para hanapin si Lola.'), faces: [['nene', 'cry'], '&#10067;'],
            text: B('The market is big. You get farther and farther from Lola.', 'Malaki ang palengke. Lalo kayong napalayo kay Lola.') },
          { icon: '&#128205;', label: B('Stay in one place.', 'Manatili sa isang lugar.'), good: true, faces: [['nene', 'happy'], ['lola', 'happy']],
            text: B('Lola walks back the way she came, and finds you fast.', 'Binalikan ni Lola ang dinaanan niya, at nakita kayo agad.') }],
        win: B('When you are lost: stop, and stay where you are.', 'Kapag naligaw ka: huminto, at manatili kung nasaan ka.') }),
      V.order({
        prompt: B('What do we do when we are lost?', 'Ano ang gagawin kapag naligaw tayo?'),
        steps: [
          { icon: '&#9995;', label: B('STOP. Stay where you are.', 'HUMINTO. Manatili kung nasaan ka.') },
          { icon: '&#128064;', label: B('LOOK for a safe helper.', 'HUMANAP ng taong ligtas lapitan.') },
          { icon: '&#128172;', label: B('TELL the helper, "I am lost."', 'SABIHIN: "Nawawala po ako."') }],
        end: B('Stop, look, tell. That is the plan!', 'Huminto, humanap, magsabi. Iyan ang plano!') }),
      V.find({
        prompt: B('Who is a safe helper to ask?', 'Sino ang taong ligtas lapitan?'),
        tiles: [
          { who: [['guard', 'happy']], label: B('a guard or police officer', 'guwardiya o pulis'), ok: true, reply: B('Helping is their job.', 'Trabaho nila ang tumulong.') },
          { icon: '&#127978;', label: B('a store worker at the counter', 'tindera sa may kaha'), ok: true, reply: B('Store workers at the counter can call for help.', 'Makakatawag ng tulong ang tindera sa kaha.') },
          { icon: '&#128106;', label: B('a mother with children', 'nanay na may kasamang mga anak'), ok: true, reply: B('A mother with children is a good person to ask.', 'Mabuting hingan ng tulong ang nanay na may mga anak.') },
          { icon: '&#128663;', label: B('someone who offers a ride', 'taong nag-aalok ng sakay'), reply: B('We never get into a car with someone we do not know.', 'Hindi tayo sumasakay sa sasakyan ng hindi natin kilala.') },
          { icon: '&#127852;', label: B('someone who offers candy to come along', 'taong nag-aalok ng kendi para sumama ka'), reply: B('We do not go with someone because of candy or gifts.', 'Hindi tayo sumasama kahit kanino dahil sa kendi o regalo.') },
          { icon: '&#128021;', label: B('a stray dog', 'asong gala'), reply: B('A dog cannot help us find Lola.', 'Hindi tayo matutulungan ng aso na hanapin si Lola.') }],
        end: B('You found the three safe helpers!', 'Nahanap mo ang tatlong taong ligtas lapitan!') }),
      V.imagine({ who: 'me', mood: 'uneasy', w: ['man', 'happy'],
        prompt: B('A man you do not know says, "Come, I will take you to your Lola."', 'Sabi ng lalaking hindi mo kilala, "Halika, dadalhin kita sa Lola mo."'),
        ask: B('What will you do?', 'Ano ang gagawin mo?'),
        paths: [
          { icon: '&#128694;', label: B('Go with him.', 'Sumama sa kanya.'), faces: [['lola', 'uneasy'], '&#10067;'],
            text: B('You leave the spot where Lola is looking. Now it is harder for her to find you.', 'Umalis ka sa lugar na hinahanapan ni Lola. Mas mahirap ka na niyang makita.') },
          { icon: '&#9995;', label: B('Say "No, thank you" and stay with the guard.', 'Sabihing "Huwag na po, salamat" at manatili sa guwardiya.'), good: true, faces: [['guard', 'happy'], ['me', 'happy'], ['lola', 'happy']],
            text: B('The guard calls Lola, and she comes right away.', 'Tinawag ng guwardiya si Lola, at dumating siya agad.') }],
        win: B('We never go with someone we do not know, even if they seem nice.', 'Hindi tayo sumasama sa hindi natin kilala, kahit mukhang mabait.') }),
      V.phrase({ who: 'guard', mood: 'happy', w: ['nene', 'uneasy', 2],
        prompt: B('Tell the guard what happened.', 'Sabihin sa guwardiya ang nangyari.'),
        parts: [B('I am lost.', 'Nawawala po ako.'), B('I came with my Lola.', 'Kasama ko po ang Lola ko.'), B('Please help me find her.', 'Tulungan po ninyo akong hanapin siya.')],
        extra: [{ w: B('It is nothing.', 'Wala po.'), reply: B('The guard needs to know you are lost. Try again.', 'Kailangang malaman ng guwardiya na nawawala ka. Subukan ulit.') }],
        end: B('It helps to know a grown-up\'s phone number by heart. Practice at home!', 'Mabuti ring kabisado mo ang numero ng isang matanda. Sanayin sa bahay!') }),
      V.say('lola', 'proud', B('There you are! You stayed in one place and asked a safe helper.', 'Nandiyan pala kayo! Hindi kayo umalis at humingi kayo ng tulong sa tamang tao.'), { w: ['nene', 'happy', 1] }),
      V.find({ who: 'dado', mood: 'happy',
        prompt: B('Dado invites you to skate! What keeps you safe?', 'Niyaya ka ni Dado na mag-skate! Ano ang kailangan para ligtas ka?'),
        tiles: [
          { icon: V.ic.helmet, label: B('a helmet', 'helmet'), ok: true, reply: B('A helmet protects your head.', 'Pinoprotektahan ng helmet ang ulo mo.') },
          { icon: V.ic.pads, label: B('knee and elbow pads', 'pad sa tuhod at siko'), ok: true, reply: B('Pads protect you when you fall.', 'Pinoprotektahan ka ng pad kapag natumba ka.') },
          { icon: '&#128095;', label: B('closed shoes', 'sapatos na sarado'), ok: true, reply: B('Closed shoes stay on your feet.', 'Hindi natatanggal sa paa ang saradong sapatos.') },
          { icon: '&#128097;', label: B('slippers', 'tsinelas'), reply: B('Slippers slip off. Choose closed shoes.', 'Madaling matanggal ang tsinelas. Piliin ang saradong sapatos.') },
          { icon: '&#128663;', label: B('skating on the road', 'pag-skate sa kalsada'), reply: B('Roads are for cars. We skate in a safe place.', 'Para sa sasakyan ang kalsada. Sa ligtas na lugar tayo nag-i-skate.') },
          { icon: '&#127769;', label: B('skating in the dark', 'pag-skate sa dilim'), reply: B('In the dark, no one can see you. Skate in daylight.', 'Sa dilim, walang nakakakita sa iyo. Mag-skate habang maliwanag.') }],
        end: B('Geared up and ready to roll!', 'Handa na at ligtas nang mag-skate!') }),
      V.glow({ who: 'nene',
        prompt: B('Tap the lantern to bring back Nene\'s colors!', 'Pindutin ang parol para ibalik ang mga kulay ni Nene!'),
        words: [B('scared', 'natatakot'), B('calm', 'kalmado'), B('careful', 'maingat'), B('safe', 'ligtas')],
        text: B('When lost: stop, look for a safe helper, and tell.', 'Kapag naligaw: huminto, humanap ng tutulong, at magsabi.') })
    ]
  });
}());
