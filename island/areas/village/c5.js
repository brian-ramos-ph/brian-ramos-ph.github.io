/* The Village, chapter 5: Benjie's Big Hugs.
   My body belongs to me: asking first, saying and hearing "no", private parts, safe touch, No-Go-Tell. */
(function () {
  var V = Island.village, B = V.B, h = V.h;

  // Benjie asks each friend first, then the player picks the greeting that friend chose.
  function greet() {
    var F = [
      { id: 'mira', ans: 0, say: B('Yes! I love hugs.', 'Oo! Gusto ko ng yakap.') },
      { id: 'dado', ans: 1, say: B('No hug, please. High five?', 'Huwag yakap, please. Apir na lang?') },
      { id: 'luz', ans: 2, say: B('Not today. I will wave.', 'Huwag muna ngayon. Kakaway na lang ako.') },
      { id: 'lola', ans: 0, say: B('Yes, a gentle hug, please.', 'Sige, marahang yakap lang.') }];
    var G = [{ icon: '&#128149;', w: B('hug', 'yakap') }, { icon: '&#9995;', w: B('high five', 'apir') }, { icon: '&#128075;', w: B('wave', 'kaway') }];
    return V.game(function (el, api) {
      var k = 0, st = 0, msg = '';
      function fill(o) { return h.T(o).split('{n}').join(h.nm(F[k].id)); }
      function draw() {
        var f = F[k], i, s = '<div class="v-stage">' + h.who('benjie', 'happy', 120, 2) + h.who(f.id, st === 2 ? 'happy' : 'flat', 120) + '</div>' + h.dots(k + (st === 2 ? 1 : 0), F.length, '&#10084;');
        if (st === 0) {
          s += h.bubble(h.T(B('Help Benjie ask first.', 'Tulungan si Benjie na magtanong muna.'))) +
            '<div class="row"><button class="btn big v-brbtn" data-act="ask">&#128172; ' + h.E(h.T(B('May I hug you?', 'Puwede ba kitang yakapin?'))) + '</button></div>';
        } else {
          s += h.bubble(h.T(f.say), h.E(h.nm(f.id))) + '<div class="v-opts">';
          for (i = 0; i < G.length; i++) { s += '<button class="btn v-opt' + (st === 2 && f.ans === i ? ' good' : '') + '" data-act="g" data-i="' + i + '"' + (st === 2 ? ' disabled' : '') + '><span class="v-oi">' + G[i].icon + '</span><span class="v-ot">' + h.E(h.T(G[i].w)) + '</span></button>'; }
          s += '</div>';
        }
        s += '<div id="vfb" class="v-fb">' + (msg ? h.line(msg, st === 2 ? 'good' : 'warn') : '') + '</div>';
        if (st === 2 && k < F.length - 1) { s += '<div class="row"><button class="btn big go" data-act="more">' + h.E(h.T(h.TX.ok)) + ' &#9654;</button></div>'; }
        el.innerHTML = s + h.nextBtn(st === 2 && k === F.length - 1);
      }
      api.on('ask', function () { st = 1; msg = ''; Island.say(h.T(F[k].say)); draw(); });
      api.on('g', function (b) {
        var i = +b.getAttribute('data-i'), f = F[k];
        if (st !== 1) { return; }
        if (i === f.ans) {
          st = 2; V.tone(660, 0.2);
          msg = k === F.length - 1 ? h.T(B('Benjie asked every time, and listened to every answer!', 'Nagtanong si Benjie sa bawat isa, at pinakinggan ang bawat sagot!')) : fill(B('Benjie listened to {n}. Now {n} feels safe with him.', 'Nakinig si Benjie kay {n}. Panatag na si {n} sa kanya.'));
        } else {
          api.mistake();
          msg = (i === 0) ? fill(B('{n} said no hug. No means no. What did {n} choose?', 'Ayaw ni {n} ng yakap. Kapag ayaw, ayaw. Ano ang pinili ni {n}?')) : fill(B('Listen again. What did {n} choose?', 'Pakinggan ulit. Ano ang pinili ni {n}?'));
        }
        draw();
      });
      api.on('more', function () { k++; st = 0; msg = ''; draw(); });
      draw();
    });
  }

  // Getting dressed for the beach, then three shells open the body rules.
  function swim() {
    var COL = ['#e05a7a', '#2f9bd6', '#3fa66b', '#7b5cc4'];
    var R = [
      B('The parts of your body that your swimsuit covers are your private parts.', 'Ang mga bahagi ng katawan na natatakpan ng swimsuit mo ay ang mga pribadong bahagi mo.'),
      B('No one should touch them or look at them, or ask you to touch theirs.', 'Walang dapat humawak o tumingin sa mga iyon, o mag-utos na hawakan mo ang sa kanila.'),
      B('A parent or a doctor may help keep you clean and healthy. They tell you why, and it is never a secret.', 'Maaaring tumulong ang magulang o doktor para manatili kang malinis at malusog. Sinasabi nila kung bakit, at hindi ito kailanman lihim.')];
    return V.game(function (el, api) {
      var col = -1, kind = 'suit', open = [false, false, false], n = 0, dressed = false;
      function draw() {
        var wear = { top: '#ffffff', bottom: '#dfe6ea' }, i, s;
        if (col >= 0) { wear = {}; wear[kind] = COL[col]; }
        s = h.bubble(h.T(!dressed ? B('Time to swim! Pick your swimwear.', 'Oras nang lumangoy! Pumili ng panligo mo.') : B('Tap the shells to learn the body rules.', 'Pindutin ang mga kabibe para malaman ang mga tuntunin sa katawan.'))) +
          '<div class="v-split"><div class="v-fig">' + h.body(h.cOf('me'), 'happy', wear, 190) + '</div><div class="v-side v-rules">';
        if (!dressed) {
          s += '<div class="v-mk">';
          for (i = 0; i < COL.length; i++) { s += '<button class="dot' + (col === i ? ' on' : '') + '" style="background:' + COL[i] + '" data-act="col" data-i="' + i + '"></button>'; }
          s += '<br><button class="btn' + (kind === 'suit' ? ' v-sel' : '') + '" data-act="kind" data-k="suit">' + h.E(h.T(B('swimsuit', 'swimsuit'))) + '</button><button class="btn' + (kind === 'trunks' ? ' v-sel' : '') + '" data-act="kind" data-k="trunks">' + h.E(h.T(B('swim shorts', 'shorts panligo'))) + '</button></div>';
          if (col >= 0) { s += '<div class="row"><button class="btn big go" data-act="dressed">' + h.E(h.T(B('I am dressed!', 'Nakabihis na ako!'))) + ' &#9654;</button></div>'; }
        } else {
          s += '<div>';
          for (i = 0; i < 3; i++) { s += '<button class="v-shell' + (open[i] ? ' on' : '') + '" data-act="shell" data-i="' + i + '">&#128026;</button>'; }
          s += '</div>';
          for (i = 0; i < 3; i++) { if (open[i]) { s += h.line(h.T(R[i])); } }
        }
        el.innerHTML = s + h.foot() + '</div></div>';
        if (n === 3) { h.win(h.T(B('Your body belongs to you.', 'Sa iyo ang katawan mo.'))); }
      }
      api.on('col', function (b) { col = +b.getAttribute('data-i'); draw(); });
      api.on('kind', function (b) { kind = b.getAttribute('data-k'); if (col < 0) { col = 0; } draw(); });
      api.on('dressed', function () { dressed = true; draw(); });
      api.on('shell', function (b) {
        var i = +b.getAttribute('data-i');
        Island.say(h.T(R[i]));
        if (!open[i]) { open[i] = true; n++; draw(); }
      });
      draw();
    });
  }

  V.add({
    id: 'benjie',
    title: B('Benjie\'s Big Hugs', 'Ang Mahihigpit na Yakap ni Benjie'),
    scenes: [
      V.say('lola', 'happy', B('Four lanterns! Now meet Benjie. He loves his friends. But they keep running away from him.', 'Apat na parol na! Kilalanin mo si Benjie. Mahal niya ang mga kaibigan niya. Pero lagi silang lumalayo sa kanya.'), { g: 1 }),
      V.say('benjie', 'sad', B('I give everybody big, tight hugs! Why do they run away?', 'Niyayakap ko nang mahigpit ang lahat! Bakit sila lumalayo?'), { g: 3 }),
      V.ask({ who: 'luz', mood: 'uneasy', w: ['benjie', 'happy', 3],
        prompt: B('Benjie hugs Luz without asking. Look at her face. How does Luz feel?', 'Niyakap ni Benjie si Luz nang hindi nagtatanong. Tingnan ang mukha niya. Ano ang nararamdaman ni Luz?'),
        options: [
          { w: B('uncomfortable', 'hindi komportable'), mood: 'uneasy', ok: true, reply: B('Yes. Uncomfortable is a "no" feeling in your body. It says: I do not like this.', 'Tama. Ito ang pakiramdam ng "ayaw" sa katawan mo. Sinasabi nito: hindi ko ito gusto.') },
          { w: B('excited', 'sabik'), mood: 'proud', reply: B('Excited is a happy, bouncy feeling. Look at Luz again.', 'Masaya at masigla ang sabik. Tingnan ulit si Luz.') },
          { w: B('sleepy', 'inaantok'), mood: 'sleepy', reply: B('Sleepy feels slow and heavy. Look at Luz again.', 'Mabagal at mabigat ang antok. Tingnan ulit si Luz.') }] }),
      V.say('tala', 'happy', B('Your body belongs to you. Luz\'s body belongs to Luz. So we ASK before we hug.', 'Sa iyo ang katawan mo. Kay Luz ang katawan ni Luz. Kaya NAGTATANONG muna tayo bago yumakap.')),
      greet(),
      V.imagine({ who: 'me', mood: 'flat', w: ['luz', 'flat'],
        prompt: B('You want a hug. Your friend says, "No hug today."', 'Gusto mo ng yakap. Sabi ng kaibigan mo, "Huwag munang yakap ngayon."'),
        ask: B('What will you do?', 'Ano ang gagawin mo?'),
        paths: [
          { icon: '&#128149;', label: B('I hug her anyway.', 'Yayakapin ko pa rin siya.'), faces: [['luz', 'uneasy']],
            text: B('She pulls away. She does not feel safe with me.', 'Lumayo siya. Hindi siya panatag sa akin.') },
          { icon: '&#128075;', label: B('I say "Okay!" and wave.', 'Sasabihin kong "Sige!" at kakaway.'), good: true, faces: [['luz', 'happy'], ['me', 'happy']],
            text: B('She smiles and waves back. She knows I listen.', 'Ngumiti siya at kumaway rin. Alam niyang nakikinig ako.') }],
        win: B('A "no" is not unkind, and it does not mean you are bad. It means: not now.', 'Hindi masama ang "ayaw," at hindi ibig sabihin na masama ka. Ang ibig sabihin lang: huwag muna ngayon.') }),
      V.say('rosa', 'happy', B('Here comes Tita Rosa! "Come here, {name}! Let me pinch those cute cheeks!"', 'Narito si Tita Rosa! "Halika, {name}! Pakurot nga ng pisngi mong \'yan!"')),
      V.ask({ who: 'me', mood: 'uneasy', w: ['rosa', 'happy'], open: true, fixed: true,
        prompt: B('You do not want your cheeks pinched. You can say no, even to people you know and love. What will you offer instead?', 'Ayaw mong kurutin ang pisngi mo. Puwede kang tumanggi, kahit sa mga kilala at mahal mo. Ano ang iaalok mo?'),
        options: [
          { icon: '&#128591;', w: B('mano po', 'mano po'), reply: B('Tita Rosa smiles. "Okay, {name}! Your body, your choice."', 'Ngumiti si Tita Rosa. "Sige, {name}! Katawan mo, ikaw ang pipili."') },
          { icon: '&#9995;', w: B('a high five', 'apir'), reply: B('Tita Rosa smiles. "Okay, {name}! Your body, your choice."', 'Ngumiti si Tita Rosa. "Sige, {name}! Katawan mo, ikaw ang pipili."') },
          { icon: '&#128075;', w: B('a wave', 'kaway'), reply: B('Tita Rosa smiles. "Okay, {name}! Your body, your choice."', 'Ngumiti si Tita Rosa. "Sige, {name}! Katawan mo, ikaw ang pipili."') },
          { icon: '&#128522;', w: B('a smile and hello', 'ngiti at pagbati'), reply: B('Tita Rosa smiles. "Okay, {name}! Your body, your choice."', 'Ngumiti si Tita Rosa. "Sige, {name}! Katawan mo, ikaw ang pipili."') }] }),
      V.phrase({ who: 'me', mood: 'uneasy',
        prompt: B('Someone keeps tickling you and you want it to stop. Build your strong words.', 'May kumikiliti sa iyo at gusto mo nang tumigil. Buuin ang matatag mong salita.'),
        parts: [B('Please stop.', 'Tama na po.'), B('I do not like that.', 'Ayaw ko po niyan.')],
        extra: [{ w: B('...okay.', '...sige na nga.'), reply: B('You do not have to say okay. Use your strong words.', 'Hindi mo kailangang pumayag. Gamitin ang matatag mong salita.') },
          { w: B('You are bad!', 'Ang sama mo!'), reply: B('You can be strong without hurting. Try other words.', 'Puwede kang maging matatag nang hindi nananakit. Sumubok ng ibang salita.') }],
        end: B('Say it in a strong voice. When you say stop, the touch should stop.', 'Sabihin ito nang malakas at malinaw. Kapag sinabi mong tama na, dapat tumigil ang hawak.') }),
      swim(),
      V.sort({
        prompt: B('Is this a safe touch, or a touch that is not okay?', 'Ligtas ba ang hawak na ito, o hindi tama?'),
        bins: [{ icon: '&#128077;', label: B('safe touch', 'ligtas na hawak') }, { icon: '&#9995;', label: B('not okay: say no and tell', 'hindi tama: tumanggi at magsabi') }],
        hint: B('Think: does it keep you safe and feel okay? Or does it hurt, feel wrong, or have to be a secret?', 'Isipin: ligtas ba ito at maayos sa pakiramdam? O masakit, mali sa pakiramdam, o kailangang ilihim?'),
        items: [
          { icon: '&#128149;', label: B('A hug that you said yes to', 'Yakap na pinayagan mo'), bin: 0, why: B('You wanted it. It feels warm and kind.', 'Gusto mo ito. Masarap at mabait sa pakiramdam.') },
          { icon: '&#128696;', label: B('Holding a grown-up\'s hand to cross the road', 'Paghawak sa kamay ng nakatatanda sa pagtawid'), bin: 0, why: B('It keeps you safe.', 'Pinananatili ka nitong ligtas.') },
          { icon: '&#127973;', label: B('A doctor checks you while your parent is with you', 'Sinusuri ka ng doktor habang kasama mo ang magulang mo'), bin: 0, why: B('It keeps you healthy, and it is not a secret.', 'Para ito sa kalusugan mo, at hindi ito lihim.') },
          { icon: '&#128162;', label: B('Someone hits, kicks or pinches you', 'May nanakit, nanipa o nangurot sa iyo'), bin: 1, why: B('Touch that hurts is not okay.', 'Hindi tama ang hawak na nakakasakit.') },
          { icon: '&#128089;', label: B('Someone touches your private parts', 'May humawak sa pribadong bahagi mo'), bin: 1, why: B('Your private parts are yours. Say no and tell a trusted adult.', 'Sa iyo ang pribadong bahagi mo. Tumanggi at magsabi sa pinagkakatiwalaang nakatatanda.') },
          { icon: '&#128586;', label: B('A touch that someone says to keep secret', 'Hawak na sinabihan kang ilihim'), bin: 1, why: B('Touches are never secrets. Always tell.', 'Hindi kailanman inililihim ang hawak. Laging magsabi.') },
          { icon: '&#128075;', label: B('Tickling that goes on after you say stop', 'Kiliti na tuloy pa rin kahit sinabi mong tama na'), bin: 1, why: B('When you say stop, it should stop.', 'Kapag sinabi mong tama na, dapat itong tumigil.') }] }),
      V.order({
        prompt: B('If a touch is not okay, remember three steps. Put them in order.', 'Kapag hindi tama ang hawak, tandaan ang tatlong hakbang. Ayusin ang pagkakasunod.'),
        steps: [
          { icon: '&#9995;', label: B('Say NO in a strong voice.', 'Sabihin ang HINDI nang malakas.') },
          { icon: '&#127939;', label: B('GO to a safe place.', 'UMALIS papunta sa ligtas na lugar.') },
          { icon: '&#128172;', label: B('TELL a trusted adult.', 'MAGSABI sa pinagkakatiwalaang nakatatanda.') }],
        end: B('No. Go. Tell. And keep telling until someone helps you.', 'Hindi. Alis. Sabi. At magsabi nang magsabi hanggang may tumulong sa iyo.') }),
      V.say('tala', 'happy', B('If someone breaks these rules, it is never your fault. You can always tell, even if it is hard.', 'Kapag may lumabag sa mga tuntuning ito, hindi mo iyon kasalanan kailanman. Puwede kang magsabi, kahit mahirap.')),
      V.glow({ who: 'benjie',
        prompt: B('Tap the lantern to bring back Benjie\'s colors!', 'Pindutin ang parol para ibalik ang mga kulay ni Benjie!'),
        words: [B('uncomfortable', 'hindi komportable'), B('respected', 'iginagalang'), B('safe', 'ligtas'), B('my body is mine', 'akin ang katawan ko')],
        text: B('Benjie\'s lantern is glowing! He asks first now. And today, Luz said yes!', 'Umiilaw na ang parol ni Benjie! Nagtatanong na muna siya ngayon. At ngayong araw, pumayag si Luz!') })
    ]
  });
}());
