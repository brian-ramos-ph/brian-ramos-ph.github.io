/* Garden and Sky, chapter 10: The Garden Concert. Sound: vibration, high and low, loud and soft,
   how sound travels. Tones are made in the browser (no sound files); every game also works silently. */
(function () {
  var S = Island.sci, B = S.B, A = S.art, sp = S.sp, tf = S.tf, T = Island.t, E = Island.esc, W = S.W;
  var late = '-webkit-transition-delay:1s;transition-delay:1s;';
  var AC = window.AudioContext || window.webkitAudioContext, ctx = null;
  function tone(f, ms, vol) {
    try {
      if (!AC) { return; }
      if (!ctx) { ctx = new AC(); }
      if (ctx.resume) { ctx.resume(); }
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'triangle'; o.frequency.value = f; g.gain.value = vol || 0.25;
      o.connect(g); g.connect(ctx.destination);
      o.start(0); o.stop(ctx.currentTime + (ms || 450) / 1000);
    } catch (e) {}
  }
  var NOTE = [784, 659, 523, 392];
  function box(w, h, css) { return '<i style="display:block;width:' + w + 'px;height:' + h + 'px;' + css + '"></i>'; }
  var drum = S.svg('60 44', 1.36, 1, '<path d="M4 10 V34 Q30 46 56 34 V10 Z" fill="#c2703d"/><path d="M4 22 L17 38 L30 24 L43 38 L56 22" stroke="#f6d743" stroke-width="2" fill="none"/><ellipse cx="30" cy="10" rx="26" ry="8" fill="#f4ead7" stroke="#a9713d" stroke-width="2"/>');
  var cup = S.svg('30 30', 1, 1, '<path d="M4 4 H26 L22 27 H8 Z" fill="#f08a24" stroke="#c2703d" stroke-width="1.5"/>');
  function glass(level) {
    return box(74, 130, 'border:4px solid #9cc7df;border-top:0;border-radius:0 0 12px 12px;background:linear-gradient(rgba(255,255,255,.45) 0,rgba(255,255,255,.45) ' + (100 - level) + '%,#6cc3e8 ' + (100 - level) + '%)');
  }
  function pipe(h) { return box(54, h, 'border-radius:27px 27px 6px 6px;background:#b9c46a;border:3px solid #7d8a3a'); }

  /* Water glasses: guess which one sounds lowest, then tap them all with a spoon. */
  var LV = [20, 45, 70, 95];
  var glasses = S.scene(function (el, api) {
    var guess = -1, seen = [0, 0, 0, 0], n = 0, done = false, i, h = '', c = '<p class="sci-q">' + E(T(W.guess)) + '</p>';
    var opts = [B('The fullest glass', 'Ang pinakapunong baso'), B('The emptiest glass', 'Ang halos walang laman'), B('All the same', 'Pare-pareho')];
    for (i = 0; i < 4; i++) { h += sp(glass(LV[i]), 17 + i * 22, 58, { s: 20, act: 'tap', i: i, id: 'sciG' + i }); }
    for (i = 0; i < 3; i++) { c += '<button class="btn opt sci-o" data-act="g" data-i="' + i + '">' + E(T(opts[i])) + '</button>'; }
    S.shell(el, B('Four glasses, each with more water. Tap them with a spoon. Which will make the LOWEST sound?', 'Apat na baso, padami nang padami ang tubig. Tapikin ng kutsara. Alin ang may PINAKAMABABANG tunog?'), h, S.BG.table, c);
    api.on('g', function (b) {
      guess = +b.getAttribute('data-i');
      S.ctl('');
      S.ask(B('Now tap every glass and listen. High or low?', 'Tapikin ang bawat baso at makinig. Mataas o mababa?'));
    });
    api.on('tap', function (b) {
      var k = +b.getAttribute('data-i');
      if (guess < 0) { S.fb(B('Make your guess first!', 'Humula ka muna!'), false); return; }
      tone(NOTE[k], 600);
      S.wiggle(b, 'sci-yay');
      S.fb([B('Ting! A high sound.', 'Ting! Mataas na tunog.'), B('Tang! A little lower.', 'Tang! Mas mababa nang kaunti.'), B('Tong! Lower still.', 'Tong! Mas mababa pa.'), B('Tung! The lowest sound.', 'Tung! Ang pinakamababang tunog.')][k], true, true);
      if (!seen[k]) { seen[k] = 1; n++; }
      if (n === 4 && !done) {
        done = true;
        S.ask(B('The fullest glass sounds lowest. More water makes the glass shake more slowly.', 'Pinakamababa ang tunog ng pinakapunong baso. Mas mabagal ang yanig ng basong maraming tubig.'));
        S.fin(glasses.note, true);
        S.$('sciFb').innerHTML = S.line(guess === 0 ? W.right : W.wow, guess === 0 ? 'sci-good' : 'sci-hint') + S.noteCard(glasses.note[1]);
      }
    });
  }, ['pitch', B('Slow vibrations sound low. Fast vibrations sound high.', 'Mababa ang tunog ng mabagal na yanig. Mataas ang tunog ng mabilis na yanig.')]);

  /* Bamboo pipes: listen to Tala's tune, then play it back. Short pipes are high, long pipes are low. */
  var tunes = [[0, 2, 1], [3, 1, 0, 2], [2, 0, 3, 1]];
  var PH = [80, 115, 150, 185];
  var tune = S.scene(function (el, api) {
    var r = 0, pos = 0, busy = false, missed = false, i, h = '';
    for (i = 0; i < 4; i++) { h += sp(pipe(PH[i]), 20 + i * 20, 96 - PH[i] / 5.6, { s: 20, act: 'pipe', i: i, id: 'sciP' + i }); }
    function ask() { return B('Tune ' + (r + 1) + ' of 3. Tap Listen, then play the same tune on the pipes.', 'Himig ' + (r + 1) + ' sa 3. Pindutin ang Pakinggan, tapos tugtugin ang parehong himig.'); }
    S.shell(el, ask(), h, null, '<button class="btn big go" data-act="play">&#127925; ' + E(T(Island.L.listen)) + '</button>', 250);
    function flash(k) {
      var b = S.$('sciP' + k);
      tone(NOTE[k], 380);
      b.className += ' sci-sel';
      S.later(el, 330, function () { b.className = b.className.replace(/ sci-sel/g, ''); });
    }
    function play() {
      var t = tunes[r], j;
      busy = true; pos = 0;
      function at(n) { S.later(el, 250 + n * 620, function () { flash(t[n]); if (n === t.length - 1) { S.later(el, 500, function () { busy = false; }); } }); }
      for (j = 0; j < t.length; j++) { at(j); }
    }
    api.on('play', function () { if (!busy && r < 3) { S.fb('', true); play(); } });
    api.on('pipe', function (b) {
      var k = +b.getAttribute('data-i'), t = tunes[r];
      if (busy || r > 2) { return; }
      flash(k);
      if (k === t[pos]) {
        pos++;
        if (pos === t.length) {
          r++; pos = 0; missed = false; busy = true;
          S.fb(B('You played it! Short pipes sing high. Long pipes sing low.', 'Natugtog mo! Mataas ang tunog ng maikli. Mababa ang tunog ng mahaba.'), true);
          S.later(el, 1800, function () {
            busy = false;
            if (r < 3) { S.ask(ask()); }
            else { S.ctl(''); S.ask(B('What a tune! The pipes are ready for the concert.', 'Ang ganda ng himig! Handa na ang mga tubo para sa konsiyerto.')); S.fin(tune.note, true); }
          });
        }
      } else {
        if (!missed) { missed = true; api.mistake(); }
        pos = 0; busy = true;
        S.fb(B('Not quite. Listen again.', 'Hindi pa. Pakinggan ulit.'), false, true);
        S.later(el, 900, play);
      }
    });
  }, ['length', B('Short things make high sounds. Long things make low sounds.', 'Mataas ang tunog ng maikli. Mababa ang tunog ng mahaba.')]);

  /* How loud? Pick the right voice for each moment. */
  var VOL = [B('Soft', 'Mahina'), B('Medium', 'Katamtaman'), B('Loud', 'Malakas')];
  var calls = [
    { ch: '&#128037;', x: 30, want: 0, ask: B('The baby chick is falling asleep. How will you sing to it?', 'Inaantok na ang sisiw. Paano mo ito aawitan?'),
      yes: B('A soft song. Sleep well, little chick.', 'Mahinang awit. Matulog ka nang mahimbing, sisiw.'), no: B('Too loud! The chick woke up, peeping.', 'Masyadong malakas! Nagising at sumiyap ang sisiw.') },
    { ch: '&#128003;', x: 90, want: 2, ask: B('Kiko is far across the rice field. How will you call him?', 'Malayo si Kiko, nasa kabila ng palayan. Paano mo siya tatawagin?'),
      yes: B('KIKOOO! A big sound travels far.', 'KIKOOO! Malayo ang nararating ng malakas na tunog.'), no: B('Kiko cannot hear you. He is too far away.', 'Hindi ka marinig ni Kiko. Napakalayo niya.') },
    { ch: '&#128117;', x: 30, want: 1, ask: B('Lola Ising sits right beside you. How will you talk to her?', 'Katabi mo si Lola Ising. Paano ka makikipag-usap sa kaniya?'),
      yes: B('Just right. Lola hears you well.', 'Tamang-tama. Naririnig ka nang maayos ni Lola.'), no: B('Hmm. Not too soft, and not too loud for ears so close.', 'Hmm. Huwag masyadong mahina, at huwag masyadong malakas sa taingang malapit.') }
  ];
  var loud = S.scene(function (el, api) {
    var r = 0, busy = false, missed = false;
    function draw() {
      var c = '', i, k = calls[r];
      for (i = 0; i < 3; i++) { c += '<button class="btn opt sci-o" data-act="vol" data-i="' + i + '">' + E(T(VOL[i])) + '</button>'; }
      S.shell(el, k.ask, sp(Island.heroSvg(Island.state.hero, 100), 10, 68, { s: 20 }) + sp(k.ch, k.x, 72, { s: 70 }) +
        sp('<b style="color:#e8853a;letter-spacing:-4px">)))</b>', 20, 62, { s: 30, id: 'sciWave', st: 'opacity:0;-webkit-transition-duration:.5s;transition-duration:.5s;', ist: '-webkit-transition-duration:.5s;transition-duration:.5s;-webkit-transform-origin:0 50%;transform-origin:0 50%;' }), null, c);
    }
    api.on('vol', function (b) {
      var n = +b.getAttribute('data-i'), k = calls[r], w = S.$('sciWave');
      if (busy) { return; }
      tone(440, 500, [0.06, 0.2, 0.55][n]);
      w.style.opacity = '1'; w.firstChild.style.cssText += ';' + tf('scale(' + [0.8, 1.8, 3.6][n] + ')');
      if (n === k.want) {
        busy = true; missed = false;
        S.fb(k.yes, true);
        S.later(el, 2300, function () {
          busy = false; r++;
          if (r < calls.length) { draw(); }
          else { r = calls.length - 1; busy = true; S.ctl(''); S.ask(B('You chose the right voice every time!', 'Tama ang piniling lakas ng boses mo!')); S.fin(loud.note, true); }
        });
      } else {
        if (!missed) { missed = true; api.mistake(); }
        S.wiggle(b, 'sci-no'); S.fb(k.no, false);
      }
    });
    draw();
  }, ['loud', B('Big vibrations are loud. Small ones are soft. Very loud sounds can hurt your ears.', 'Malakas ang tunog ng malaking yanig. Mahina ang maliit. Nakasasakit ng tainga ang sobrang lakas.')]);

  S.chapter({
    id: 'sound',
    title: B('The Garden Concert', 'Konsiyerto sa Hardin'),
    scenes: [
      S.story('Lola Ising', A.lola, 'The rainbow is back! Let us have a concert in the garden. But oh, we have no instruments!', 'Bumalik na ang bahaghari! Magkonsiyerto tayo sa hardin. Pero naku, wala tayong mga instrumento!'),

      S.lab({
        ask: B('Buboy puts rice grains on a drum. Then he hits the drum. What will the rice do?', 'Naglagay si Buboy ng mga butil ng bigas sa tambol. Tapos pinalo niya ito. Ano ang gagawin ng bigas?'),
        opts: [B('Jump up', 'Tatalon'), B('Stay still', 'Hindi gagalaw'), B('Roll off slowly', 'Dahan-dahang gugulong')], right: 0,
        tryLabel: B('Hit the drum!', 'Paluin ang tambol!'), bg: S.BG.table,
        view: function () {
          var h = sp(drum, 50, 66, { s: 130 }), i;
          for (i = 0; i < 9; i++) {
            h += sp(box(9, 5, 'background:#fff;border:1px solid #c9ced2;border-radius:3px'), 36 + i * 3.5, 44 + (i % 3) * 2, { s: 10,
              st: '-webkit-transition:all .45s ease-out .7s;transition:all .45s ease-out .7s;', to: 'top:' + (8 + (i * 7) % 22) + '%;left:' + (28 + i * 5.5) + '%' });
          }
          return h + sp('<i style="display:block;width:10px;height:90px;border-radius:5px;background:#7a5230"></i>', 70, 4, { s: 20, ist: tf('rotate(30deg)'), to: 'top:26%;left:62%', st: '-webkit-transition-duration:.6s;transition-duration:.6s;' });
        },
        wait: 2200,
        see: B('The rice jumped! The drum skin shakes very fast. We say it vibrates.', 'Tumalon ang bigas! Napakabilis yumanig ng balat ng tambol.'),
        note: ['vib', B('Sound is made when something vibrates: it shakes very fast.', 'Nabubuo ang tunog kapag may yumayanig nang napakabilis.')]
      }),

      S.story('Tala', null, 'Different things make different sounds. Some are high, like a bird. Some are low, like Kiko!', 'Iba-iba ang tunog ng mga bagay. May mataas, gaya ng ibon. May mababa, gaya ni Kiko!'),
      glasses,
      tune,
      loud,

      S.lab({
        ask: B('Two cups are joined by a long, tight string. Buboy whispers into one. Can you hear him in the other?', 'Dalawang baso ang pinagdugtong ng mahaba at banat na tali. Bumulong si Buboy sa isa. Maririnig mo ba siya sa kabila?'),
        opts: [B('Yes, clearly', 'Oo, malinaw'), B('No, nothing', 'Hindi, wala')], right: 0,
        tryLabel: B('Whisper!', 'Bumulong!'),
        view: function () {
          return sp(box(480, 3, 'background:#555'), 50, 58, { s: 10 }) + sp('&#128102;', 7, 56, { s: 76 }) + sp(Island.heroSvg(Island.state.hero, 84), 93, 56, { s: 20 }) +
            sp(cup, 16, 58, { s: 46, ist: tf('rotate(-90deg)') }) + sp(cup, 84, 58, { s: 46, ist: tf('rotate(90deg)') }) +
            sp('&#127925;', 18, 46, { s: 34, to: 'left:82%', st: '-webkit-transition-duration:2s;transition-duration:2s;' }) +
            sp('&#128077;', 93, 20, { s: 20, st: 'opacity:0;-webkit-transition-delay:2s;transition-delay:2s;', to: 'opacity:1;font-size:46px' });
        },
        wait: 3200,
        see: B('You heard him! The whisper travelled along the tight string.', 'Narinig mo siya! Dumaan ang bulong sa banat na tali.'),
        note: ['travel', B('Sound travels through air, string, wood and water.', 'Dumadaan ang tunog sa hangin, tali, kahoy at tubig.')]
      }),

      S.lab({
        ask: B('A storm is far away. Lightning flashes and thunder booms. Which one reaches you first?', 'May bagyo sa malayo. Kumidlat at kumulog. Alin ang unang makararating sa iyo?'),
        opts: [B('The flash', 'Ang kidlat'), B('The boom', 'Ang kulog'), B('Both together', 'Sabay')], right: 0, bg: S.BG.night,
        tryLabel: B('Watch and listen', 'Manood at makinig'),
        view: function () {
          return sp(A.ulap(0, true, 150), 78, 22, { s: 20 }) + sp('&#127968;', 14, 72, { s: 70 }) +
            sp('&#9889;', 78, 56, { s: 90, st: 'opacity:0;-webkit-transition:opacity .2s linear .4s;transition:opacity .2s linear .4s;', to: 'opacity:1' }) +
            sp('<b style="color:#ffe066">BOOM!</b>', 46, 40, { s: 44, st: 'opacity:0;-webkit-transition:opacity .3s linear 2.4s;transition:opacity .3s linear 2.4s;', to: 'opacity:1' });
        },
        wait: 3600,
        see: B('First the flash, then the boom. Light is much faster than sound!', 'Una ang kidlat, saka ang kulog. Mas mabilis ang liwanag kaysa tunog!'),
        note: ['fast', B('Light travels faster than sound.', 'Mas mabilis maglakbay ang liwanag kaysa tunog.')]
      }),

      S.imagine(A.e('&#127926;'), 'Imagine a world with no sound at all. What would you miss the most?', 'Isipin mong walang kahit anong tunog sa mundo. Ano ang pinakahahanap-hanapin mo?', [
        ['Music', 'Musika', 'Yes! Music is made of high, low, loud and soft sounds.', 'Oo! Binubuo ang musika ng mataas, mababa, malakas at mahinang tunog.'],
        ['My family\'s voices', 'Boses ng pamilya ko', 'Yes. Voices carry love to our ears.', 'Oo. Dala ng boses ang pagmamahal papunta sa ating tainga.'],
        ['Birds and rain', 'Ibon at ulan', 'Yes! Nature has its own concert every day.', 'Oo! May sariling konsiyerto ang kalikasan araw-araw.']
      ]),

      S.story('Ulap', A.ulap(3, true), 'May I play too? Listen: pitter, patter, pitter, patter. My soft rain is the drum!', 'Puwede ba akong sumali? Makinig: tik, tak, tik, tak. Ang mahinang ulan ko ang tambol!'),
      S.story('Tala', null, 'What a concert, {name}! A scientist can even find science in a song.', 'Ang gandang konsiyerto, {name}! Nakakikita ng agham ang siyentipiko kahit sa isang awit.')
    ]
  });
}());
