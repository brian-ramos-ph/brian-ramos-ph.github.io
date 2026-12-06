/* The Village, chapter 2: Dado and the Skateboard.
   Frustrated and angry feelings, calm-down tools, "not yet", and that all feelings are okay. */
(function () {
  var V = Island.village, B = V.B, h = V.h;

  // Push three times, then jump. o.falls tries end in a fall (that is the story); o.land makes the last try work.
  function skate(o) {
    return V.game(function (el, api) {
      var tries = 0, push = 0, st = 0, total = o.falls + (o.land ? 1 : 0), msg = '';
      function draw() {
        var s = h.bubble(h.T(o.prompt)) + '<div class="v-ramp"><div class="v-hill"></div><div class="v-sk' + (st === 1 ? ' fall' : (st === 2 ? ' land' : '')) + '" style="left:' + (3 + push * 21) + '%">' +
          h.who('dado', st === 1 ? o.sad : (st === 2 ? 'proud' : 'flat'), 84, o.g) + '<br>' + V.ic.board + '</div></div>' + h.dots(tries + (st === 2 ? 1 : 0), total, '&#9679;') + '<div class="row">';
        if (st === 0 && push < 3) { s += '<button class="btn big v-brbtn" data-act="push">' + h.E(h.T(B('Push', 'Tulak'))) + ' &#9654;</button>'; }
        if (st === 0 && push === 3) { s += '<button class="btn big go" data-act="jump">' + h.E(h.T(B('Jump!', 'Talon!'))) + ' &#9650;</button>'; }
        if (st === 1 && tries < total) { s += '<button class="btn big v-brbtn" data-act="again">' + h.E(h.T(B('Try again', 'Subukan ulit'))) + ' &#8635;</button>'; }
        el.innerHTML = s + '</div>' + h.foot();
        if (st === 2 || (st === 1 && tries >= total)) { h.win(h.T(o.end), msg); } else if (msg) { h.note(msg, st === 2); }
      }
      api.on('push', function () { if (push < 3) { push++; V.tone(200 + push * 40, 0.12); msg = ''; draw(); } });
      api.on('jump', function () {
        if (tries < o.falls) { st = 1; tries++; V.tone(140, 0.4); msg = h.T(o.msgs[tries - 1]); }
        else { st = 2; V.tone(523, 0.2); V.tone(784, 0.6); msg = ''; }
        draw();
      });
      api.on('again', function () { st = 0; push = 0; msg = ''; draw(); });
      draw();
    });
  }

  V.add({
    id: 'dado',
    title: B('Dado and the Skateboard', 'Si Dado at ang Skateboard'),
    scenes: [
      V.say('lola', 'happy', B('Mira\'s lantern is pink again! Listen... someone is shouting at the skate ramp.', 'Kulay rosas na ulit ang parol ni Mira! Makinig ka... may sumisigaw sa may rampa.'), { g: 2, w: ['mira', 'happy'] }),
      skate({ falls: 2, sad: 'angry', g: 3,
        prompt: B('Dado is learning a new trick. Help him! Push three times, then jump.', 'May bagong trick na inaaral si Dado. Tulungan mo siya! Tumulak nang tatlong beses, tapos tumalon.'),
        msgs: [B('Oops! Dado fell.', 'Naku! Nahulog si Dado.'), B('Oh no. He fell again.', 'Naku. Nahulog na naman siya.')],
        end: B('Dado tried two times. He fell two times.', 'Dalawang beses sumubok si Dado. Dalawang beses siyang nahulog.') }),
      V.say('dado', 'angry', B('I fell AGAIN! I want to throw my board away!', 'Nahulog NA NAMAN ako! Gusto ko nang itapon ang board ko!'), { g: 3 }),
      V.body({ who: 'dado', mood: 'angry', g: 2,
        prompt: B('Tap the glowing spots. What is Dado\'s body telling him?', 'Pindutin ang mga umiilaw. Ano ang sinasabi ng katawan ni Dado?'),
        spots: [
          { at: 'head', icon: '&#128293;', text: B('His face feels hot.', 'Mainit ang mukha niya.') },
          { at: 'hands', icon: '&#9994;', text: B('His hands make tight fists.', 'Nakakuyom ang mga kamay niya.') },
          { at: 'chest', icon: '&#128162;', text: B('His chest feels tight.', 'Parang masikip ang dibdib niya.') },
          { at: 'legs', icon: '&#128099;', text: B('His feet want to stomp.', 'Gustong pumadyak ng mga paa niya.') }],
        end: B('His body is saying: this feeling is BIG.', 'Sinasabi ng katawan niya: MALAKI ang damdaming ito.') }),
      V.ask({ who: 'dado', mood: 'angry', g: 2,
        prompt: B('He tried and tried, and it still did not work. What is this feeling called?', 'Sinubukan niya nang sinubukan, pero hindi pa rin niya magawa. Ano ang tawag sa damdaming ito?'),
        options: [
          { w: B('frustrated', 'naiinis'), mood: 'angry', ok: true, reply: B('Yes. Frustrated is when you try hard and it still does not work.', 'Tama. Naiinis ka kapag pinagsikapan mo pero hindi mo pa rin magawa.') },
          { w: B('bored', 'naiinip'), mood: 'flat', reply: B('Bored is when there is nothing fun to do. Look at Dado again.', 'Naiinip ka kapag wala kang magawa. Tingnan ulit si Dado.') },
          { w: B('shy', 'nahihiya'), mood: 'uneasy', reply: B('Shy is when you want to hide. Look at Dado again.', 'Nahihiya ka kapag gusto mong magtago. Tingnan ulit si Dado.') }] }),
      V.say('tala', 'happy', B('It is okay to feel frustrated or angry. All feelings are okay. What we DO with them matters.', 'Ayos lang mainis o magalit. Lahat ng damdamin ay ayos lang. Ang mahalaga ay kung ano ang GAGAWIN natin.')),
      V.imagine({ who: 'dado', mood: 'angry', g: 2,
        prompt: B('Dado is very frustrated.', 'Inis na inis si Dado.'),
        ask: B('What should Dado do?', 'Ano ang dapat gawin ni Dado?'),
        paths: [
          { icon: '&#128165;', label: B('Dado throws his board.', 'Ihahagis ni Dado ang board niya.'), faces: [['dado', 'sad'], '&#127802;', ['lola', 'wow']],
            text: B('The board breaks Lola\'s flowerpot. Now Dado feels angry AND sorry.', 'Nabasag ng board ang paso ni Lola. Ngayon, galit na si Dado, nagsisisi pa.') },
          { icon: '&#9995;', label: B('Dado stops and calms down first.', 'Titigil muna si Dado at magpapakalma.'), good: true, faces: [['dado', 'calm']],
            text: B('His body cools down. Now he can think again.', 'Lumamig ang katawan niya. Nakakapag-isip na ulit siya.') }],
        win: B('Stop first. Calm down. Then decide.', 'Tumigil muna. Kumalma. Saka magpasya.') }),
      V.count({ who: 'dado', mood: 'flat', g: 2, n: 10,
        prompt: B('Count to ten with Dado. Tap the drum slowly.', 'Magbilang hanggang sampu kasama si Dado. Dahan-dahang pindutin ang tambol.'),
        end: B('Counting gives a big feeling time to get smaller.', 'Ang pagbibilang ay nagbibigay ng panahon para lumiit ang malaking damdamin.') }),
      V.cool({ who: 'dado', g: 2, start: 4,
        prompt: B('Dado still feels hot inside. Tap the tools that help him cool down.', 'Mainit pa rin ang pakiramdam ni Dado. Pindutin ang mga makakatulong para kumalma siya.'),
        tools: [
          { icon: '&#127800;', w: B('slow breaths', 'mabagal na paghinga'), cool: true, reply: B('In... and out. Cooler!', 'Langhap... at buga. Mas malamig na!') },
          { icon: '&#128149;', w: B('ask for a hug', 'humingi ng yakap'), cool: true, reply: B('A hug from someone you trust helps.', 'Nakakatulong ang yakap ng taong pinagkakatiwalaan mo.') },
          { icon: '&#127795;', w: B('take space', 'lumayo muna sandali'), cool: true, reply: B('A quiet spot gives you room to calm down.', 'Sa tahimik na lugar, mas madali kang kakalma.') },
          { icon: '&#128167;', w: B('drink water', 'uminom ng tubig'), cool: true, reply: B('Cool water, cool body.', 'Malamig na tubig, malamig na katawan.') },
          { icon: '&#128165;', w: B('kick the board', 'sipain ang board'), reply: B('Ouch! That makes it hotter. Try another tool.', 'Aray! Lalo lang iinit iyan. Sumubok ng iba.') },
          { icon: '&#128483;', w: B('shout at a friend', 'sigawan ang kaibigan'), reply: B('That would hurt a friend. Try another tool.', 'Masasaktan ang kaibigan mo. Sumubok ng iba.') }],
        end: B('Dado is calm now. The tools worked!', 'Kalmado na si Dado. Gumana ang mga paraan!') }),
      V.pick({ key: 'kit', need: 3,
        prompt: B('Now make YOUR calm-down kit. Pick 3 tools you want to try.', 'Ngayon, gawin ang SARILI mong mga pampakalma. Pumili ng 3 na gusto mong subukan.'),
        options: [
          { id: 'breath', icon: '&#127800;', w: B('slow breaths', 'mabagal na paghinga') },
          { id: 'count', icon: '&#128290;', w: B('count to ten', 'magbilang hanggang sampu') },
          { id: 'hug', icon: '&#128149;', w: B('ask for a hug', 'humingi ng yakap') },
          { id: 'space', icon: '&#127795;', w: B('take space', 'lumayo muna sandali') },
          { id: 'water', icon: '&#128167;', w: B('drink water', 'uminom ng tubig') },
          { id: 'draw', icon: '&#127912;', w: B('draw', 'gumuhit') },
          { id: 'music', icon: '&#127925;', w: B('listen to music', 'makinig ng musika') },
          { id: 'pillow', icon: '&#128716;', w: B('squeeze a pillow', 'pisilin ang unan') }],
        end: B('Your calm-down kit is ready. You can use it any time.', 'Handa na ang mga pampakalma mo. Magagamit mo ito kahit kailan.') }),
      V.say('dado', 'calm', B('I feel calmer. I cannot do the trick... YET. I will try again.', 'Mas kalmado na ako. Hindi ko PA kaya ang trick. Susubukan ko ulit.'), { g: 1 }),
      skate({ falls: 1, land: true, sad: 'flat', g: 1,
        prompt: B('Help Dado try again. Push three times, then jump.', 'Tulungan si Dado na sumubok ulit. Tumulak nang tatlong beses, tapos tumalon.'),
        msgs: [B('Almost! He takes a slow breath.', 'Muntik na! Huminga siya nang mabagal.')],
        end: B('He landed it! Calm bodies learn better.', 'Nagawa niya! Mas madaling matuto kapag kalmado.') }),
      V.glow({ who: 'dado',
        prompt: B('Tap the lantern to bring back Dado\'s colors!', 'Pindutin ang parol para ibalik ang mga kulay ni Dado!'),
        words: [B('frustrated', 'naiinis'), B('angry', 'galit'), B('calm', 'kalmado'), B('not yet', 'hindi pa')],
        text: B('Dado\'s lantern is glowing! All feelings are okay. Calm first, then try again.', 'Umiilaw na ang parol ni Dado! Lahat ng damdamin ay ayos lang. Kumalma muna, saka sumubok ulit.') })
    ]
  });
}());
