/* Garden and Sky, chapter 5: The Pond Lab. Materials: float or sink, hard or soft, melting and freezing. */
(function () {
  var S = Island.sci, B = S.B, A = S.art, sp = S.sp, tf = S.tf, T = Island.t, E = Island.esc, W = S.W;
  var late = '-webkit-transition-delay:1s;transition-delay:1s;';
  var low = '-webkit-transform-origin:50% 100%;transform-origin:50% 100%;';
  var slipper = S.svg('24 40', 0.6, 1, '<ellipse cx="12" cy="20" rx="10" ry="18" fill="#2f9bd6"/><path d="M12 9 L5 23 M12 9 L19 23" stroke="#f2c81d" stroke-width="3" fill="none" stroke-linecap="round"/>');
  var coin = S.svg('30 30', 1, 1, '<circle cx="15" cy="15" r="13" fill="#d9dde0" stroke="#9aa3aa" stroke-width="2"/><text x="15" y="21" font-size="16" font-weight="bold" text-anchor="middle" fill="#7d8a94">1</text>');
  var bamboo = S.svg('60 14', 1.6, 0.37, '<rect x="1" y="2" width="58" height="10" rx="5" fill="#b9c46a"/><path d="M20 2 V12 M40 2 V12" stroke="#7d8a3a" stroke-width="2"/>');
  var raft = S.svg('90 16', 3, 0.53, '<rect x="1" y="3" width="88" height="11" rx="5" fill="#b9c46a" stroke="#7d8a3a" stroke-width="1.5"/><path d="M16 3 V14 M31 3 V14 M46 3 V14 M61 3 V14 M76 3 V14" stroke="#7d8a3a" stroke-width="1.5"/>');
  var sack = S.svg('24 28', 0.86, 1, '<path d="M8 6 Q12 9 16 6 L15 2 Q12 4 9 2 Z" fill="#b08d57"/><path d="M8 6 Q0 16 4 25 Q12 29 20 25 Q24 16 16 6 Q12 9 8 6 Z" fill="#d2b17a" stroke="#b08d57"/>');
  var paper = S.svg('30 30', 1, 1, '<path d="M4 3 H22 L27 8 V27 H4 Z" fill="#fff" stroke="#b9c1c7" stroke-width="1.5"/><path d="M8 11 H22 M8 16 H22 M8 21 H18" stroke="#cfd5da" stroke-width="1.5"/>');
  var cloth = S.svg('30 34', 0.9, 1, '<path d="M6 2 V32" stroke="#7a5230" stroke-width="2.5"/><path d="M7 3 L27 26 H7 Z" fill="#fff" stroke="#e8853a" stroke-width="1.5"/>');
  var net = S.svg('30 30', 1, 1, '<path d="M3 3 H27 V27 H3 Z M3 11 H27 M3 19 H27 M11 3 V27 M19 3 V27" fill="none" stroke="#7d8a94" stroke-width="1.5"/>');
  var cotton = S.svg('40 28', 1, 0.7, '<g fill="#fff" stroke="#c9ced2"><circle cx="12" cy="17" r="9"/><circle cx="22" cy="11" r="10"/><circle cx="30" cy="18" r="8"/></g>');
  var pillow = S.svg('40 28', 1, 0.7, '<rect x="3" y="4" width="34" height="20" rx="9" fill="#c9b6ee" stroke="#9a5cc4" stroke-width="1.5"/>');
  var sponge = S.svg('40 26', 1, 0.65, '<rect x="3" y="4" width="34" height="18" rx="4" fill="#f6d743"/><g fill="#d6b21d"><circle cx="10" cy="10" r="2"/><circle cx="20" cy="15" r="2.4"/><circle cx="30" cy="9" r="2"/><circle cx="27" cy="17" r="1.5"/></g>');
  var wood = S.svg('40 26', 1, 0.65, '<rect x="3" y="4" width="34" height="18" rx="2" fill="#a8703f"/><path d="M6 10 H34 M6 16 H34" stroke="#7a4f28" stroke-width="1.5"/>');
  var icecandy = S.svg('16 40', 0.4, 1, '<rect x="3" y="4" width="10" height="34" rx="5" fill="#ff8fb3"/><path d="M5 4 L8 0 L11 4" fill="#fff" stroke="#c9ced2"/>');
  var butter = S.svg('36 22', 1, 0.6, '<rect x="3" y="4" width="30" height="15" rx="2" fill="#f6d743" stroke="#d6b21d"/>');
  function blob(w, h, css) { return '<i style="display:block;width:' + w + 'px;height:' + h + 'px;border-radius:50%;' + css + '"></i>'; }

  /* Float or sink? Guess, then drop each thing into the pond. */
  var things = [
    { ch: A.rock, name: B('stone', 'bato'), f: false }, { ch: slipper, name: B('slipper', 'tsinelas'), f: true },
    { ch: coin, name: B('coin', 'barya'), f: false }, { ch: bamboo, name: B('bamboo', 'kawayan'), f: true },
    { ch: '&#128273;', name: B('key', 'susi'), f: false }, { ch: A.coconut, name: B('coconut', 'niyog'), f: true }
  ];
  function q(k) { return B('Will the ' + things[k].name.en + ' float or sink?', 'Lulutang ba o lulubog ang ' + things[k].name.fil + '?'); }
  var tank = S.scene(function (el, api) {
    var k = 0, busy = false, i, h = '';
    for (i = 0; i < things.length; i++) { h += sp(things[i].ch, 10 + i * 16, 16, { s: 46, id: 'sciT' + i, cls: i ? '' : 'sci-sel', st: 'padding:4px;' }); }
    S.shell(el, q(0), h, S.BG.pond,
      '<p class="sci-q">' + E(T(W.guess)) + '</p><button class="btn opt sci-o" data-act="fs" data-i="1">' + E(T(B('Float', 'Lulutang'))) + '</button>' +
      '<button class="btn opt sci-o" data-act="fs" data-i="0">' + E(T(B('Sink', 'Lulubog'))) + '</button>', 270);
    api.on('fs', function (b) {
      var g = b.getAttribute('data-i') === '1', th = things[k], o;
      if (busy || !th) { return; }
      busy = true;
      o = S.$('sciT' + k);
      o.className = o.className.replace(' sci-sel', '');
      o.style.top = th.f ? '37%' : '88%';
      S.later(el, 1700, function () {
        S.fb(B((g === th.f ? 'Good guess! ' : 'Surprise! ') + 'The ' + th.name.en + (th.f ? ' floats.' : ' sinks.'),
          (g === th.f ? 'Tama ang hula! ' : 'Nakakagulat! ') + (th.f ? 'Lumulutang' : 'Lumulubog') + ' ang ' + th.name.fil + '.'), g === th.f);
        k++; busy = false;
        if (k < things.length) { S.$('sciT' + k).className += ' sci-sel'; S.ask(q(k)); }
        else { S.ctl(''); S.ask(B('Look at the pond. What floats? What sinks?', 'Tingnan ang sapa. Alin ang lumulutang? Alin ang lumulubog?')); S.fin(tank.note, true); }
      });
    });
  }, ['float', B('Wood, rubber and plastic often float. Stone and metal sink.', 'Madalas lumutang ang kahoy, goma at plastik. Lumulubog ang bato at bakal.')]);

  /* Build the raft: try each material and see what it does. Trying is never a mistake. */
  var builds = [
    { ask: B('Build the raft floor. Which material will you try?', 'Gawin ang sahig ng balsa. Aling materyales ang susubukan mo?'), opts: [
      { ch: A.rock, name: B('stones', 'mga bato'), end: 'top:88%', say: B('Splash! Stone is too heavy. It sinks.', 'Naku! Masyadong mabigat ang bato. Lumulubog ito.') },
      { ch: paper, name: B('paper', 'papel'), end: 'top:60%;opacity:0.15', say: B('Paper floats, then it gets wet and falls apart.', 'Lumulutang ang papel, tapos nababasa at nasisira.') },
      { ch: raft, name: B('bamboo', 'kawayan'), ok: true, end: 'top:38%', say: B('Bamboo is light and strong. It floats!', 'Magaan at matibay ang kawayan. Lumulutang ito!') }] },
    { ask: B('Now the sail. It must catch the wind.', 'Ngayon, ang layag. Dapat nitong saluhin ang hangin.'), opts: [
      { ch: net, name: B('fish net', 'lambat'), end: 'top:22%;opacity:0.2', say: B('The wind blows right through the holes.', 'Lumulusot lang ang hangin sa mga butas.') },
      { ch: cloth, name: B('cloth', 'tela'), ok: true, end: 'top:21%', say: B('Cloth catches the wind. The raft can sail!', 'Sinasalo ng tela ang hangin. Makalalayag na ang balsa!') },
      { ch: wood, name: B('thick wood', 'makapal na kahoy'), end: 'top:28%;opacity:0.2', say: B('Too stiff and heavy for a sail.', 'Masyadong matigas at mabigat para maging layag.') }] }
  ];
  var build = S.scene(function (el, api) {
    var r = 0, busy = false;
    function draw() {
      var c = '', i, o = builds[r].opts;
      for (i = 0; i < o.length; i++) { c += '<button class="btn sci-card" data-act="mat" data-i="' + i + '"><span class="sci-cardic">' + o[i].ch + '</span>' + E(T(o[i].name)) + '</button>'; }
      S.shell(el, builds[r].ask, (r ? sp(raft, 50, 38, { s: 60 }) : '') + sp('', 50, -12, { s: r ? 80 : 60, id: 'sciTry', st: '-webkit-transition-duration:1.1s;transition-duration:1.1s;' }), S.BG.pond, c);
    }
    api.on('mat', function (b) {
      var o = builds[r].opts[+b.getAttribute('data-i')], t = S.$('sciTry');
      if (busy) { return; }
      busy = true;
      t.style.cssText += ';-webkit-transition-duration:0s;transition-duration:0s;top:-12%;opacity:1';
      t.firstChild.innerHTML = o.ch;
      window.setTimeout(function () { t.style.cssText += ';-webkit-transition-duration:1.1s;transition-duration:1.1s;' + o.end; }, 40);
      S.fb(o.say, !!o.ok);
      S.later(el, o.ok ? 2600 : 1400, function () {
        busy = false;
        if (!o.ok) { return; }
        r++;
        if (r < builds.length) { draw(); }
        else { r = builds.length - 1; busy = true; S.ctl(''); S.ask(B('The raft is ready to carry the seeds!', 'Handa na ang balsa para dalhin ang mga buto!')); S.fin(build.note, true); }
      });
    });
    draw();
  }, ['use', B('We pick a material for what it can do.', 'Pumipili tayo ng materyales ayon sa kaya nitong gawin.')]);

  /* How many sacks can the raft carry? Guess, then load it one sack at a time. */
  var load = S.scene(function (el, api) {
    var n = 0, guess = 0, sunk = false, opts = [3, 5, 8], i, h = '<p class="sci-q">' + E(T(W.guess)) + '</p>';
    for (i = 0; i < 3; i++) { h += '<button class="btn opt sci-o" data-act="g" data-i="' + opts[i] + '">' + opts[i] + '</button>'; }
    S.shell(el, B('How many sacks of seeds can the raft carry before it sinks?', 'Ilang sako ng buto ang kaya ng balsa bago ito lumubog?'),
      sp(raft, 50, 38, { s: 66, id: 'sciRaft', st: '-webkit-transition-duration:.6s;transition-duration:.6s;' }), S.BG.pond, h);
    function paint() {
      var s = '', j;
      for (j = 0; j < n; j++) { s += '<span style="font-size:34px">' + sack + '</span>'; }
      S.$('sciRaft').firstChild.innerHTML = s + '<br>' + raft;
      S.$('sciRaft').style.top = (sunk ? 80 : 38 - 5 + n * 2.6 - (n ? 3 : -5)) + '%';
    }
    api.on('g', function (b) {
      guess = +b.getAttribute('data-i');
      S.ctl('<p class="sci-q">' + E(T(W.yours)) + ': <b>' + guess + '</b></p><button class="btn big go" data-act="add">' + E(T(B('Add a sack', 'Magdagdag ng sako'))) + ' +</button>');
    });
    api.on('add', function () {
      if (sunk) { return; }
      n++;
      if (n === 6) {
        sunk = true; paint(); S.ctl('');
        S.fb(B('Splash! Six sacks are too heavy.', 'Naku! Masyadong mabigat ang anim na sako.'), false);
        S.later(el, 2400, function () {
          S.ask(B('The raft can carry 5 sacks. The 6th one sank it!', 'Kaya ng balsa ang 5 sako. Lumubog ito sa ika-6!'));
          S.fb(guess === 5 ? W.right : W.wow, guess === 5, true);
          S.fin(load.note, true);
        });
      } else {
        paint();
        S.fb(B(n + (n === 1 ? ' sack' : ' sacks') + '. Still floating' + (n > 3 ? ', but very low!' : '.'), n + ' sako. Lumulutang pa' + (n > 3 ? ', pero lubog na halos!' : '.')), true);
      }
    });
  }, ['load', B('A boat can carry only so much. Too heavy, and it sinks.', 'May hangganan ang kaya ng bangka. Kapag sobrang bigat, lulubog ito.')]);

  /* What melts in the sun? Tap your guesses, then wait and see. */
  var snacks = [
    { ch: icecandy, s: 90, name: B('ice candy', 'ice candy'), m: true }, { ch: A.rock, s: 60, name: B('stone', 'bato') },
    { ch: '&#127851;', s: 60, name: B('chocolate', 'tsokolate'), m: true }, { ch: '&#128273;', s: 54, name: B('key', 'susi') },
    { ch: butter, s: 64, name: B('butter', 'mantikilya'), m: true }
  ];
  var melt = S.scene(function (el, api) {
    var i, h = sp('&#9728;&#65039;', 88, 18, { s: 76 }), pick = [0, 0, 0, 0, 0], done = false;
    for (i = 0; i < snacks.length; i++) {
      h += sp(snacks[i].ch, 12 + i * 16, 60, { s: snacks[i].s, act: 'tog', i: i, cls: 'sci-tap', tag: snacks[i].name, ist: low,
        into: snacks[i].m ? tf('scale(1.5,0.16)') + 'opacity:0.75;' : '' });
    }
    S.shell(el, B('Buboy left these in the hot sun. Tap the ones you think will MELT.', 'Naiwan ni Buboy ang mga ito sa mainit na araw. Pindutin ang sa tingin mo ay MATUTUNAW.'), h, S.BG.table,
      '<button class="btn big go" data-act="sun">' + E(T(B('Wait in the sun', 'Maghintay sa araw'))) + '</button>');
    api.on('tog', function (b) {
      var n = +b.getAttribute('data-i');
      if (done) { return; }
      pick[n] = pick[n] ? 0 : 1;
      b.className = b.className.replace(' sci-sel', '') + (pick[n] ? ' sci-sel' : '');
      S.speak(T(snacks[n].name));
    });
    api.on('sun', function () {
      var ok = true, j;
      if (done) { return; }
      done = true; S.ctl('');
      for (j = 0; j < snacks.length; j++) { el.querySelectorAll('.sci-tap')[j].className = 'sci-sp sci-tap'; }
      for (j = 0; j < snacks.length; j++) { if (!!snacks[j].m !== !!pick[j]) { ok = false; } }
      S.go(el);
      S.later(el, 2400, function () {
        S.ask(B('The ice candy, chocolate and butter melted. The stone and key did not.', 'Natunaw ang ice candy, tsokolate at mantikilya. Hindi natunaw ang bato at susi.'));
        S.fb(ok ? W.right : W.wow, ok, true);
        S.fin(melt.note, true);
      });
    });
  }, ['melt', B('Heat melts some solids into liquids, like ice and chocolate.', 'Tinutunaw ng init ang ilang solid para maging likido, gaya ng yelo at tsokolate.')]);

  S.chapter({
    id: 'materials',
    title: B('The Pond Lab', 'Laboratoryo sa Sapa'),
    scenes: [
      S.story('Lola Ising', A.lola, 'The last garden bed is across the pond, and the bridge is broken! How can we send the seeds?', 'Nasa kabila ng sapa ang huling taniman, at sira ang tulay! Paano natin maihahatid ang mga buto?'),
      S.story('Tala', null, 'Let us test things in the water. Guess first: float or sink?', 'Subukan natin ang mga bagay sa tubig. Hulaan muna: lulutang o lulubog?'),
      tank,

      S.lab({
        ask: B('A ball of clay sinks. Lola presses the same clay into a boat shape. What will it do?', 'Lumulubog ang bolang luwad. Hinubog ni Lola ang parehong luwad na parang bangka. Ano ang mangyayari?'),
        opts: [B('Float', 'Lulutang'), B('Sink', 'Lulubog')], right: 0, bg: S.BG.pond,
        tryLabel: B('Drop them in', 'Ihulog sa tubig'),
        view: function () {
          return sp(blob(46, 46, 'background:#b5651d'), 30, 14, { s: 20, to: 'top:88%' }) +
            sp(S.svg('60 24', 2.6, 1.04, '<path d="M2 3 H58 Q54 22 30 22 Q6 22 2 3 Z" fill="#b5651d"/><path d="M8 5 H52 Q48 16 30 16 Q12 16 8 5 Z" fill="#8f4d12"/>'), 70, 14, { s: 36, to: 'top:38%' });
        },
        see: B('The clay boat floats! Same clay, new shape.', 'Lumulutang ang bangkang luwad! Parehong luwad, bagong hugis.'),
        note: ['shape', B('Shape matters. A wide, hollow shape helps things float.', 'Mahalaga ang hugis. Nakatutulong sa paglutang ang malapad at may-ukang hugis.')]
      }),

      build,
      load,

      S.story('Tala', null, 'Five sacks it is! Now pack the baby plants. They need a SOFT bed.', 'Limang sako nga! Ngayon, ibalot ang mga punla. Kailangan nila ng MALAMBOT na higaan.'),

      S.find({
        ask: B('Squeeze each thing. Tap all the SOFT ones for the baby plants.', 'Pisilin ang bawat bagay. Pindutin ang lahat ng MALAMBOT para sa mga punla.'),
        end: B('A soft, safe bed for the baby plants!', 'Malambot at ligtas na higaan para sa mga punla!'),
        bg: S.BG.table, h: 200,
        items: [
          { ch: cotton, x: 12, y: 40, s: 80, ok: true, cls: 'sci-soft', say: B('Squish! Cotton is soft.', 'Lambot! Malambot ang bulak.') },
          { ch: A.rock, x: 28, y: 68, s: 70, cls: 'sci-hard', say: B('Tok tok! Stone is hard. It keeps its shape.', 'Tok tok! Matigas ang bato. Hindi nagbabago ang hugis nito.') },
          { ch: pillow, x: 44, y: 38, s: 86, ok: true, cls: 'sci-soft', say: B('Squish! A pillow is soft.', 'Lambot! Malambot ang unan.') },
          { ch: wood, x: 60, y: 68, s: 76, cls: 'sci-hard', say: B('Tok tok! Wood is hard.', 'Tok tok! Matigas ang kahoy.') },
          { ch: sponge, x: 76, y: 38, s: 80, ok: true, cls: 'sci-soft', say: B('Squish! A sponge is soft. It springs back.', 'Lambot! Malambot ang espongha. Bumabalik ito sa hugis.') },
          { ch: '&#128273;', x: 90, y: 68, s: 56, cls: 'sci-hard', say: B('Tok tok! A metal key is hard.', 'Tok tok! Matigas ang susing bakal.') }
        ],
        note: ['hard', B('Some materials are hard. Some are soft and can be squeezed.', 'May mga bagay na matigas. May malambot na napipisil.')]
      }),

      S.story('Buboy', A.buboy, 'Phew, it is hot! I brought snacks for everyone. Oh no, I left them in the sun!', 'Ang init! May dala akong meryenda para sa lahat. Naku, naiwan ko sa arawan!'),
      melt,

      S.lab({
        ask: B('Buboy pours the melted ice candy into a bag. He puts it in the freezer all night. What will it be?', 'Ibinuhos ni Buboy sa supot ang natunaw na ice candy. Inilagay niya ito sa freezer buong gabi. Ano ang mangyayari?'),
        opts: [B('Hard ice candy', 'Matigas na ice candy'), B('Still juice', 'Juice pa rin'), B('Hot soup', 'Mainit na sabaw')], right: 0, bg: S.BG.table,
        tryLabel: B('Wait all night', 'Maghintay buong gabi'),
        view: function () {
          return sp('<i style="display:block;width:190px;height:200px;border-radius:14px;background:#dff1ff;border:6px solid #9cc7df"></i>', 50, 52, { s: 20 }) +
            sp('&#10052;&#65039;', 60, 26, { s: 40 }) +
            sp(blob(80, 22, 'background:#ff8fb3'), 50, 76, { s: 20, to: 'opacity:0', st: late }) +
            sp(icecandy, 50, 58, { s: 110, st: 'opacity:0;' + late, to: 'opacity:1' });
        },
        wait: 3000,
        see: B('It froze hard again! Cold turned the juice back into ice candy.', 'Tumigas ulit ito! Ginawa ulit ng lamig na ice candy ang juice.'),
        note: ['freeze', B('Cold freezes liquids into solids. Heat melts them again.', 'Pinatitigas ng lamig ang likido. Tinutunaw ulit ito ng init.')]
      }),

      S.imagine(A.e('&#128095;'), 'Imagine your slippers were made of stone. What would happen?', 'Isipin mong gawa sa bato ang tsinelas mo. Ano ang mangyayari?', [
        ['Too heavy to walk', 'Mabigat ilakad', 'Yes! Stone is heavy. Rubber is light.', 'Oo! Mabigat ang bato. Magaan ang goma.'],
        ['My feet would hurt', 'Sasakit ang paa ko', 'Yes! Stone is hard. Rubber is soft and bends.', 'Oo! Matigas ang bato. Malambot at nababaluktot ang goma.'],
        ['They would sink', 'Lulubog ang mga ito', 'Yes! Stone sinks. Rubber slippers float.', 'Oo! Lumulubog ang bato. Lumulutang ang tsinelas na goma.']
      ]),

      S.story('Ulap', A.ulap(2, true), 'The warm sun lifts tiny bits of pond water up to me. I am getting bigger!', 'Inaangat ng mainit na araw ang maliliit na patak ng tubig papunta sa akin. Lumalaki na ako!')
    ]
  });
}());
