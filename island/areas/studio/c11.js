/* The Studio, chapter 11: The Empty Stage. Near and far (size and place), overlap, light and shadow, building a backdrop. */
(function () {
  var S = Island.studio, T = Island.t, E = Island.esc, $ = S.$;
  var ART = {
    m: '<polygon points="0,60 30,6 60,60" fill="#7c8f9c" stroke="#556"/><polygon points="22,20 30,6 38,20 30,26" fill="#fff"/>',
    t: '<rect x="26" y="34" width="8" height="26" fill="#8a5a2b"/><circle cx="30" cy="24" r="20" fill="#3aa655" stroke="#2c7d40"/>',
    h: '<rect x="12" y="30" width="36" height="30" fill="#f4c98a" stroke="#555"/><polygon points="6,32 30,8 54,32" fill="#a0522d" stroke="#555"/><rect x="26" y="42" width="10" height="18" fill="#8a5a2b"/>',
    b: '<path d="M6 46 H54 L46 60 H14 Z" fill="#a0522d" stroke="#555"/><polygon points="30,6 30,42 52,42" fill="#fff" stroke="#555"/>',
    s: '<circle cx="30" cy="30" r="20" fill="#ffd22e" stroke="#e0a800"/>',
    c: '<g fill="#fff" stroke="#9ab"><ellipse cx="22" cy="38" rx="18" ry="12"/><ellipse cx="40" cy="32" rx="18" ry="14"/></g><ellipse cx="26" cy="38" rx="13" ry="9" fill="#fff"/>'
  };
  var BASE = [100, 146, 198], SCALE = [0.4, 0.75, 1.25], SKYY = [42, 58, 80], SKY = { d: '#9fd8f5', s: '#f7a65a', n: '#1d2b53' };
  function stamp(k, x, y, sc, extra) {
    return '<g transform="translate(' + (x - 30 * sc) + ' ' + (y - 60 * sc) + ') scale(' + sc + ')"' + (extra || '') + '>' + ART[k] + '</g>';
  }
  S.stamp = stamp;

  // A backdrop is a sky letter (d, s, n) then up to 12 things: kind letter, band (0 far, 1 middle, 2 near), place 0-9.
  S.dropCode = function () { var d = S.D().drop; return (d && d.length >= 1) ? d : 'dm02t15h28'; };
  S.drop = function (code, w, act, tint) {
    var b, i, k, band, x, s = '<svg class="spic view" width="' + w + '" height="' + Math.round(w * 0.625) + '" viewBox="0 0 320 200">' +
      '<rect width="320" height="200" fill="' + (SKY[code.charAt(0)] || SKY.d) + '"/>';
    for (b = 0; b < 3; b++) {
      if (b === 0) { for (i = 1; i + 2 < code.length + 1; i += 3) { k = code.charAt(i); if (k === 's' || k === 'c') { band = +code.charAt(i + 1); s += stamp(k, 20 + (+code.charAt(i + 2)) * 31, SKYY[band], SCALE[band]); } } }
      s += '<rect x="0" y="' + [86, 112, 152][b] + '" width="320" height="' + [26, 40, 48][b] + '" fill="' + ['#9ccf95', '#7fc474', '#63b257'][b] + '"/>';
      for (i = 1; i + 2 < code.length + 1; i += 3) {
        k = code.charAt(i); band = +code.charAt(i + 1);
        if (band === b && k !== 's' && k !== 'c') { s += stamp(k, 20 + (+code.charAt(i + 2)) * 31, BASE[b], SCALE[b]); }
      }
    }
    if (tint) { s += '<rect width="320" height="200" fill="' + tint + '" opacity="0.4"/>'; }
    if (act) { for (b = 0; b < 3; b++) { s += '<rect id="rg' + b + '" data-act="' + act + '" data-b="' + b + '" x="0" y="' + [0, 112, 152][b] + '" width="320" height="' + [112, 40, 48][b] + '" fill="#fff" opacity="0.01"/>'; } }
    return s + '</svg>';
  };
  function place(ev) { // which of the 10 places across the picture was touched
    var box = $('rg0') && $('rg0').getBoundingClientRect(), x = ev && ev.clientX;
    if (!box || !box.width || !x) { return Math.floor(Math.random() * 10); }
    return Math.max(0, Math.min(9, Math.round(((x - box.left) / box.width * 320 - 20) / 31)));
  }

  // Two of the same thing, one small and high, one big and low. Tap the far one or the near one.
  var PICK = [
    { k: 'b', far: 1, t: { en: 'Tap the boat that is FAR away.', fil: 'Pindutin ang bangkang nasa MALAYO.' } },
    { k: 't', far: 0, t: { en: 'Tap the tree that is NEAR.', fil: 'Pindutin ang punong nasa MALAPIT.' } },
    { k: 'h', far: 1, t: { en: 'Tap the house that is FAR away.', fil: 'Pindutin ang bahay na nasa MALAYO.' } }
  ];
  var nearFar = S.sc(function (el, api) {
    var r = 0, busy = false;
    S.lay(el, { who: 'Tala', text: { en: 'Things far away look SMALL. Things near look BIG.', fil: 'Mukhang MALIIT ang mga bagay sa malayo. Mukhang MALAKI ang nasa malapit.' }, body: '<div id="job" class="gtxt"></div><div id="pic"></div>' });
    function draw() {
      var p = PICK[r], flip = r % 2;
      $('job').innerHTML = S.line(p.t);
      $('pic').innerHTML = '<svg class="spic view" width="400" height="250" viewBox="0 0 320 200"><rect width="320" height="200" fill="#9fd8f5"/><rect y="90" width="320" height="110" fill="' + (p.k === 'b' ? '#4aa3d8' : '#7fc474') + '"/>' +
        stamp(p.k, flip ? 230 : 90, 112, 0.45, ' id="rg1" data-act="obj" data-far="1"') + stamp(p.k, flip ? 90 : 230, 192, 1.5, ' id="rg0" data-act="obj" data-far="0"') + '</svg>';
      S.want = 'rg' + p.far;
    }
    draw();
    api.on('obj', function (g) {
      var far = +g.getAttribute('data-far');
      if (busy || r >= PICK.length) { return; }
      if (far !== PICK[r].far) { api.mistake(); S.note({ en: 'Look again. Far things look small and sit higher.', fil: 'Tingnan ulit. Maliit at mas mataas ang nasa malayo.' }); return; }
      busy = true; S.want = null; S.tone(523, 0, 0.3, 0.35);
      S.note(far ? { en: 'Yes! Small and high means far.', fil: 'Tama! Malayo ang maliit at mataas.' } : { en: 'Yes! Big and low means near.', fil: 'Tama! Malapit ang malaki at mababa.' });
      S.later(function () {
        r++; busy = false;
        if (r >= PICK.length) { S.win({ en: 'You can see near and far in a flat picture!', fil: 'Nakikita mo ang malapit at malayo sa patag na larawan!' }); return; }
        S.note(''); draw();
      }, 1300);
    });
  });

  var SIZES = [{ k: 'm', b: 0 }, { k: 't', b: 2 }, { k: 'h', b: 1 }, { k: 'b', b: 0 }, { k: 't', b: 1 }];
  var sizeUp = S.sc(function (el, api) {
    var at = 0, code = 'd';
    S.lay(el, { who: S.who.lola, text: { en: 'Look at the size of each thing. Is it far, in the middle, or near? Tap its place.', fil: 'Tingnan ang laki ng bawat bagay. Malayo ba, gitna, o malapit? Pindutin ang lugar nito.' },
      body: '<div class="side"><span class="figbox" id="nextup"></span><span id="pic"></span></div>' });
    function draw() {
      var it = SIZES[at];
      $('pic').innerHTML = S.drop(code, 400, 'band');
      $('nextup').innerHTML = it ? '<svg class="spic" width="120" height="120" viewBox="0 0 80 80">' + stamp(it.k, 40, 76, SCALE[it.b]) + '</svg>' : '';
      $('nextup').style.display = it ? '' : 'none';
      if (it) { S.want = 'rg' + it.b; }
    }
    draw();
    api.on('band', function (r, ev) {
      var b = +r.getAttribute('data-b'), it = SIZES[at];
      if (!it) { return; }
      if (b !== it.b) {
        api.mistake();
        S.note(it.b === 0 ? { en: 'It is small, so it is far away. Tap higher up.', fil: 'Maliit ito, kaya malayo. Pindutin sa mas mataas.' } :
          (it.b === 2 ? { en: 'It is big, so it is near. Tap lower down.', fil: 'Malaki ito, kaya malapit. Pindutin sa mas mababa.' } : { en: 'It is medium, so it goes in the middle.', fil: 'Katamtaman ito, kaya sa gitna ito.' }));
        return;
      }
      code += it.k + b + place(ev);
      S.tone(330 + at * 50, 0, 0.3, 0.35); S.note('');
      at++; draw();
      if (at >= SIZES.length) { S.win({ en: 'Small far away, big up close. The picture looks deep!', fil: 'Maliit sa malayo, malaki sa malapit. Mukhang malalim ang larawan!' }); }
    });
  });

  var FRONT = [
    ['<rect id="rg1" data-act="obj" data-f="0" x="90" y="50" width="110" height="110" fill="#2b6fdb" stroke="#234"/>', '<circle id="rg0" data-act="obj" data-f="1" cx="205" cy="120" r="58" fill="#e23b3b" stroke="#522"/>'],
    ['<circle id="rg1" data-act="obj" data-f="0" cx="200" cy="100" r="60" fill="#ffd22e" stroke="#a80"/>', '<polygon id="rg0" data-act="obj" data-f="1" points="60,170 130,40 200,170" fill="#3aa655" stroke="#252"/>'],
    [stamp('m', 190, 180, 2.6, ' id="rg1" data-act="obj" data-f="0"'), stamp('h', 130, 190, 1.7, ' id="rg0" data-act="obj" data-f="1"')]
  ];
  var overlap = S.sc(function (el, api) {
    var r = 0, busy = false;
    S.lay(el, { who: S.who.lola, text: { en: 'Near things can cover far things. Tap the one in FRONT.', fil: 'Natatakpan ng malapit ang malayo. Pindutin ang nasa HARAP.' }, body: '<div id="pic"></div>' });
    function draw() { $('pic').innerHTML = '<svg class="spic view" width="400" height="250" viewBox="0 0 320 200"><rect width="320" height="200" fill="#fdf6e3"/>' + FRONT[r][0] + FRONT[r][1] + '</svg>'; S.want = 'rg0'; }
    draw();
    api.on('obj', function (g) {
      if (busy || r >= FRONT.length) { return; }
      if (g.getAttribute('data-f') !== '1') { api.mistake(); S.note({ en: 'That one is behind. Part of it is hidden.', fil: 'Nasa likod iyan. Natatakpan ang bahagi nito.' }); return; }
      busy = true; S.want = null; S.tone(523, 0, 0.3, 0.35);
      S.note({ en: 'Yes! We can see all of it, so it is in front.', fil: 'Tama! Kita natin ito nang buo, kaya nasa harap ito.' });
      S.later(function () {
        r++; busy = false;
        if (r >= FRONT.length) { S.win({ en: 'The one in front hides part of the one behind.', fil: 'Tinatakpan ng nasa harap ang bahagi ng nasa likod.' }); return; }
        S.note(''); draw();
      }, 1300);
    });
  });

  var shadow = S.sc(function (el, api) {
    var suns = [0, 1, 0], r = 0, busy = false;
    S.lay(el, { who: 'Tala', text: { en: 'Light makes shadows. Look at the sun. Tap where the tree\'s shadow falls.', fil: 'Lumilikha ng anino ang liwanag. Tingnan ang araw. Pindutin kung saan babagsak ang anino ng puno.' }, body: '<div id="pic"></div>' });
    function draw(done) {
      var right = suns[r], i, s = '<svg class="spic view" width="400" height="250" viewBox="0 0 320 200"><rect width="320" height="200" fill="#9fd8f5"/><rect y="130" width="320" height="70" fill="#9ccf95"/>' + stamp('s', right ? 280 : 40, 70, 1);
      for (i = 0; i < 2; i++) { // i = 0 is the left side of the tree, 1 the right side
        s += '<ellipse id="rg' + i + '" data-act="side" data-i="' + i + '" cx="' + (i ? 222 : 98) + '" cy="168" rx="52" ry="14" fill="' + ((done && i !== right) ? '#3d5a3a' : '#fff') + '" ' +
          ((done && i !== right) ? 'opacity="0.75"' : 'opacity="0.5" stroke="#667" stroke-dasharray="6 5"') + '/>';
      }
      $('pic').innerHTML = s + stamp('t', 160, 172, 1.8) + '</svg>';
      S.want = 'rg' + (right ? 0 : 1);
    }
    draw();
    api.on('side', function (g) {
      var i = +g.getAttribute('data-i');
      if (busy || r >= suns.length) { return; }
      if (i === suns[r]) { api.mistake(); S.note({ en: 'That side is bright. The shadow hides on the other side.', fil: 'Maliwanag sa panig na iyan. Nasa kabilang panig ang anino.' }); return; }
      busy = true; draw(true); S.want = null; S.tone(262, 0, 0.4, 0.35);
      S.note({ en: 'Yes! The tree blocks the light.', fil: 'Tama! Hinaharangan ng puno ang liwanag.' });
      S.later(function () {
        r++; busy = false;
        if (r >= suns.length) { S.win({ en: 'A shadow always falls away from the light.', fil: 'Laging palayo sa liwanag ang bagsak ng anino.' }); return; }
        S.note(''); draw();
      }, 1400);
    });
  });

  var build = S.sc(function (el, api) {
    var sky = 'd', items = [], cur = 'm', kinds = ['m', 't', 'h', 'b', 's', 'c'], i, h = '', demo = [0, 1, 2];
    for (i = 0; i < kinds.length; i++) {
      h += '<button class="stp pickst" id="pk' + kinds[i] + '" data-act="kind" data-k="' + kinds[i] + '"><svg width="46" height="46" viewBox="0 0 60 60">' + ART[kinds[i]] + '</svg></button>';
    }
    S.lay(el, { who: S.who.lola, text: { en: 'Build the backdrop! Pick a thing. Then tap far, middle or near.', fil: 'Buuin ang backdrop! Pumili ng bagay. Tapos pindutin ang malayo, gitna o malapit.' },
      body: '<div class="side"><span id="pic"></span><span class="sidepal">' + h + '<br><button class="btn sbtn" data-act="sky">&#127749; ' + E(T({ en: 'Sky', fil: 'Langit' })) + '</button>' +
        '<button class="btn sbtn" data-act="undo">&#9100;</button></span></div>' });
    function code() { return sky + items.join(''); }
    function draw() {
      var k;
      $('pic').innerHTML = S.drop(code(), 400, 'band');
      for (k = 0; k < kinds.length; k++) { $('pk' + kinds[k]).className = 'stp pickst' + (kinds[k] === cur ? ' lit' : ''); }
      if (items.length >= 3) { S.win(S.L.done); } else { $('snext').className = 'btn big go hidden'; S.note(''); }
      S.want = items.length < 3 ? 'rg' + demo[items.length] : 'snext';
    }
    draw();
    api.on('kind', function (b) { cur = b.getAttribute('data-k'); draw(); });
    api.on('sky', function () { sky = sky === 'd' ? 's' : (sky === 's' ? 'n' : 'd'); S.tone(440, 0, 0.2, 0.3); draw(); });
    api.on('undo', function () { items.pop(); draw(); });
    api.on('band', function (r, ev) {
      if (items.length >= 12) { S.note({ en: 'The backdrop is full! Tap undo to change it.', fil: 'Puno na ang backdrop! Pindutin ang bawi para baguhin.' }); return; }
      items.push(cur + r.getAttribute('data-b') + place(ev));
      S.tone(300 + items.length * 30, 0, 0.2, 0.3);
      draw();
    });
    api.on('next', function () { S.D().drop = code(); Island.save(); api.done(); });
  });

  var LIGHTS = [{ c: '#ffd22e', n: { en: 'Yellow light', fil: 'Dilaw na ilaw' } }, { c: '#2b6fdb', n: { en: 'Blue light', fil: 'Asul na ilaw' } }, { c: '#3a1d5c', n: { en: 'Dark light', fil: 'Madilim na ilaw' } }];
  var MOODS = [
    { ok: 0, t: { en: 'Scene: a happy morning.', fil: 'Eksena: masayang umaga.' } },
    { ok: 2, t: { en: 'Scene: a scary storm.', fil: 'Eksena: nakakatakot na bagyo.' } },
    { ok: 1, t: { en: 'Scene: a calm, sleepy night.', fil: 'Eksena: payapa at nakakaantok na gabi.' } }
  ];
  S.LIGHTS = LIGHTS;
  var lights = S.sc(function (el, api) {
    var r = 0, busy = false, i, h = '';
    for (i = 0; i < 3; i++) { h += '<button class="btn sopt" id="lt' + i + '" data-act="light" data-i="' + i + '"><i class="mini big" style="background:' + LIGHTS[i].c + '"></i> ' + E(T(LIGHTS[i].n)) + '</button>'; }
    S.lay(el, { who: S.who.ami, text: { en: 'Stage lights change the mood. Which light fits each scene?', fil: 'Binabago ng ilaw ang damdamin sa entablado. Aling ilaw ang bagay sa bawat eksena?' },
      body: '<div id="job" class="gtxt"></div><div class="side"><span id="pic"></span><span class="sidepal">' + h + '</span></div>' });
    function draw(tint) { $('pic').innerHTML = S.drop(S.dropCode(), 290, null, tint); if (r < MOODS.length) { $('job').innerHTML = S.line(MOODS[r].t); S.want = 'lt' + MOODS[r].ok; } }
    draw();
    api.on('light', function (b) {
      var k = +b.getAttribute('data-i');
      if (busy || r >= MOODS.length) { return; }
      draw(LIGHTS[k].c);
      S.tone(262 + k * 100, 0, 0.4, 0.3);
      if (k !== MOODS[r].ok) { S.note({ en: 'Hmm. Does it feel right? Try another light.', fil: 'Hmm. Bagay ba ito? Subukan ang ibang ilaw.' }); return; }
      busy = true; S.want = null;
      S.note({ en: 'Yes! The light sets the mood.', fil: 'Tama! Ilaw ang nagtatakda ng damdamin.' });
      S.later(function () {
        r++; busy = false;
        if (r >= MOODS.length) { S.win({ en: 'Warm light feels happy. Cool light feels calm. Dark light feels scary.', fil: 'Masaya ang mainit na ilaw. Payapa ang malamig. Nakakatakot ang madilim.' }); return; }
        S.note(''); draw();
      }, 1600);
    });
  });

  S.add({
    id: 'stage',
    title: { en: 'The Empty Stage', fil: 'Ang Blangkong Entablado' },
    scenes: [
      S.talk(S.who.lola, S.em(127917), { en: 'This is our stage. Behind the actors hangs a big painting called a BACKDROP. It shows where the story happens.', fil: 'Ito ang entablado natin. Sa likod ng mga aktor, may malaking larawan na tinatawag na BACKDROP. Ipinapakita nito kung saan nangyayari ang kuwento.' }),
      nearFar,
      sizeUp,
      S.ask({ who: 'Tala', open: 1, art: S.em(128003),
        text: { en: 'Imagine a carabao far away looked BIGGER than the house beside you. What would you think?', fil: 'Isipin mong mas MALAKI ang kalabaw sa malayo kaysa sa bahay sa tabi mo. Ano ang iisipin mo?' },
        opts: [
          { l: { en: 'It is a giant!', fil: 'Higante iyon!' }, r: { en: 'Run! Size tells us how far away things are.', fil: 'Takbo! Sinasabi ng laki kung gaano kalayo ang bagay.' } },
          { l: { en: 'It is a dream', fil: 'Panaginip iyon' }, r: { en: 'In dreams and in art, anything can happen.', fil: 'Sa panaginip at sa sining, puwede ang kahit ano.' } },
          { l: { en: 'The house is tiny', fil: 'Maliit ang bahay' }, r: { en: 'Maybe it is a house for ants!', fil: 'Baka bahay iyon ng mga langgam!' } }] }),
      overlap,
      shadow,
      build,
      S.talk(S.who.lola, function () { return S.drop(S.dropCode(), 260); }, function () {
        return S.dropCode().length > 16 ?
          { en: 'What a busy place! There is so much to look at.', fil: 'Ang daming makikita! Buhay na buhay ang lugar.' } :
          { en: 'A calm, open place. The actors will stand out.', fil: 'Payapa at maluwag na lugar. Lilitaw nang husto ang mga aktor.' };
      }),
      lights,
      S.free({ who: S.who.lola, keys: ['k', 'r', 'o', 'y', 'g', 'b', 'v'], ink: 'r',
        text: { en: 'Every artist signs their work. Draw your own special mark!', fil: 'Pumipirma ang bawat pintor sa gawa niya. Iguhit ang sarili mong tatak!' } }),
      S.talk(S.who.ami, S.art.ami, { en: 'The stage looks real! But the actors still wear plain clothes. To the costume trunk!', fil: 'Parang totoo na ang entablado! Pero payak pa ang suot ng mga aktor. Tara sa baul ng kasuotan!' })
    ]
  });
}());
