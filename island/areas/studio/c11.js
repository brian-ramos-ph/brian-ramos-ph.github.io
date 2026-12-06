/* The Studio, chapter 11: The Empty Stage. Near and far (size and place), overlap, light and shadow, building a backdrop, stage lights. */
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
    if (act) { for (b = 0; b < 3; b++) { s += '<rect id="rg' + b + '" data-act="' + act + '" data-b="' + b + '" x="0" y="' + [0, 112, 152][b] + '" width="320" height="' + [112, 40, 48][b] + '" fill="#fff" fill-opacity="0.01" stroke="#fff" stroke-width="2" stroke-dasharray="7 6"/>'; } }
    return s + '</svg>';
  };
  function place(ev) { // which of the 10 places across the picture was touched
    var box = $('rg0') && $('rg0').getBoundingClientRect(), x = ev && ev.clientX;
    if (!box || !box.width || !x) { return Math.floor(Math.random() * 10); }
    return Math.max(0, Math.min(9, Math.round(((x - box.left) / box.width * 320 - 20) / 31)));
  }

  // A toy: sail the boat farther or nearer and watch its size change.
  var sail = S.sc(function (el, api) {
    var lv = 2, goal = 0, busy = false;
    var jobs = [
      { t: { en: 'Sail the boat FAR away, to the little island.', fil: 'Palayuin ang bangka, papunta sa munting isla.' }, w: { en: 'So small! It is far away now.', fil: 'Ang liit na! Malayo na ito.' } },
      { t: { en: 'Now bring the boat back NEAR, to the beach.', fil: 'Ibalik naman ang bangka sa MALAPIT, sa dalampasigan.' }, w: { en: 'Big again!', fil: 'Malaki na ulit!' } }
    ];
    S.lay(el, { who: 'Tala', text: { en: 'Far things look SMALL. Near things look BIG.', fil: 'Mukhang MALIIT ang nasa malayo. Mukhang MALAKI ang nasa malapit.' },
      body: '<div id="job" class="gtxt"></div><div class="side"><span id="pic"></span><span class="sidepal">' +
        '<button class="btn sopt" id="far" data-act="sail" data-d="-1">&#11014; ' + E(T({ en: 'Farther', fil: 'Palayo' })) + '</button><br>' +
        '<button class="btn sopt" id="near" data-act="sail" data-d="1">&#11015; ' + E(T({ en: 'Nearer', fil: 'Palapit' })) + '</button></span></div>' });
    function draw() {
      $('pic').innerHTML = '<svg class="spic view" width="400" height="250" viewBox="0 0 320 200"><rect width="320" height="200" fill="#9fd8f5"/><rect y="80" width="320" height="120" fill="#4aa3d8"/>' +
        '<ellipse cx="250" cy="82" rx="26" ry="7" fill="#7fc474"/><path d="M0 186 Q160 168 320 186 V200 H0 Z" fill="#e6dcae"/>' + stamp('b', 70 + (4 - lv) * 38, 100 + lv * 22, 0.3 + lv * 0.32) + '</svg>';
      if (goal < 2) { $('job').innerHTML = S.line(jobs[goal].t); S.want = goal === 0 ? 'far' : 'near'; }
    }
    draw();
    api.on('sail', function (b) {
      if (busy || goal > 1) { return; }
      lv = Math.max(0, Math.min(4, lv + (+b.getAttribute('data-d'))));
      S.tone(520 - lv * 60, 0, 0.25, 0.3);
      draw();
      if ((goal === 0 && lv === 0) || (goal === 1 && lv === 4)) {
        busy = true; S.want = null; S.note(jobs[goal].w);
        S.later(function () {
          goal++; busy = false;
          if (goal > 1) { S.win({ en: 'Small means far. Big means near!', fil: 'Malayo ang maliit. Malapit ang malaki!' }); return; }
          S.note(''); draw();
        }, 1400);
      }
    });
  });

  var SIZES = [{ k: 'm', b: 0 }, { k: 't', b: 2 }, { k: 'h', b: 1 }, { k: 'b', b: 0 }, { k: 't', b: 1 }];
  var sizeUp = S.sc(function (el, api) {
    var at = 0, code = 'd';
    S.lay(el, { who: S.who.lola, text: { en: 'Small things go far, big things go near. Tap the place for each one.', fil: 'Sa malayo ang maliit, sa malapit ang malaki. Pindutin ang lugar ng bawat isa.' },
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

  // Paint a picture from the back to the front: the nearer things cover the farther ones.
  var LAYER = [{ k: 'm', x: 190, y: 176, sc: 2.7 }, { k: 'h', x: 140, y: 186, sc: 1.7 }, { k: 't', x: 86, y: 198, sc: 1.9 }];
  var layers = S.sc(function (el, api) {
    var at = 0, show = [2, 0, 1], i, h = '';
    for (i = 0; i < 3; i++) { h += '<button class="stp pickst" id="ly' + show[i] + '" data-act="layer" data-i="' + show[i] + '"><svg width="46" height="46" viewBox="0 0 60 60">' + ART[LAYER[show[i]].k] + '</svg></button>'; }
    S.lay(el, { who: S.who.lola, text: { en: 'Paint from back to front. Tap the FARTHEST thing first!', fil: 'Magpinta mula likod papunta sa harap. Unahin ang PINAKAMALAYO!' },
      body: '<div class="side"><span id="pic"></span><span class="sidepal">' + h + '</span></div>' });
    function draw() {
      var k, g = '';
      for (k = 0; k < at; k++) { g += stamp(LAYER[k].k, LAYER[k].x, LAYER[k].y, LAYER[k].sc); }
      $('pic').innerHTML = '<svg class="spic view" width="400" height="250" viewBox="0 0 320 200"><rect width="320" height="200" fill="#9fd8f5"/><rect y="150" width="320" height="50" fill="#7fc474"/>' + g + '</svg>';
      S.want = at < 3 ? 'ly' + at : 'snext';
    }
    draw();
    api.on('layer', function (b) {
      var k = +b.getAttribute('data-i');
      if (at > 2 || k < at) { return; }
      if (k !== at) { api.mistake(); S.note({ en: 'Not yet. Which one is farthest away?', fil: 'Hindi pa. Alin ang pinakamalayo?' }); return; }
      b.disabled = true; at++;
      S.tone(300 + at * 90, 0, 0.3, 0.35); S.note('');
      draw();
      if (at > 2) { S.win({ en: 'Near things cover far things!', fil: 'Tinatakpan ng malapit ang malayo!' }); }
    });
  });

  // Move the sun so the tree's shadow falls on the hot carabao.
  var shade = S.sc(function (el, api) {
    var spots = [1, 0, 1], r = 0, sun = 1, busy = false;
    S.lay(el, { who: 'Tala', text: { en: 'The carabao is hot! Move the sun so the tree\'s shadow covers it.', fil: 'Naiinitan ang kalabaw! Ilipat ang araw para matakpan ito ng anino ng puno.' },
      body: '<div class="side"><span id="pic"></span><span class="sidepal">' +
        '<button class="btn sopt" id="sun0" data-act="sun" data-s="0">&#9664; &#127774;</button><button class="btn sopt" id="sun1" data-act="sun" data-s="1">&#127774; &#9654;</button></span></div>' });
    function draw() {
      var sh = sun ? 0 : 1; // the shadow falls on the side away from the sun
      $('pic').innerHTML = '<svg class="spic view" width="400" height="250" viewBox="0 0 320 200"><rect width="320" height="200" fill="#9fd8f5"/><rect y="130" width="320" height="70" fill="#9ccf95"/>' +
        stamp('s', sun ? 280 : 40, 70, 1) + '<ellipse cx="' + (sh ? 232 : 88) + '" cy="170" rx="62" ry="15" fill="#3d5a3a" opacity="0.7"/>' + stamp('t', 160, 172, 1.8) +
        (r < spots.length ? '<text x="' + (spots[r] ? 232 : 88) + '" y="178" font-size="34" text-anchor="middle">&#128003;</text>' : '') + '</svg>';
      if (r < spots.length) { S.want = 'sun' + (1 - spots[r]); }
    }
    draw();
    api.on('sun', function (b) {
      if (busy || r >= spots.length) { return; }
      sun = +b.getAttribute('data-s');
      S.tone(sun ? 440 : 330, 0, 0.25, 0.3);
      draw();
      if (sun !== spots[r]) {
        busy = true; S.want = null;
        S.note({ en: 'Ahh, cool shade!', fil: 'Hay, ang presko sa lilim!' });
        S.later(function () {
          r++; busy = false;
          if (r >= spots.length) { draw(); S.win({ en: 'A shadow always falls away from the light.', fil: 'Laging palayo sa liwanag ang anino.' }); return; }
          S.note({ en: 'The carabao moved! Shade it again.', fil: 'Lumipat ang kalabaw! Liliman ulit.' }); draw();
        }, 1500);
      }
    });
  });

  var build = S.sc(function (el, api) {
    var sky = 'd', items = [], cur = 'm', kinds = ['m', 't', 'h', 'b', 's', 'c'], i, h = '', demo = [0, 1, 2];
    for (i = 0; i < kinds.length; i++) {
      h += '<button class="stp pickst" id="pk' + kinds[i] + '" data-act="kind" data-k="' + kinds[i] + '"><svg width="46" height="46" viewBox="0 0 60 60">' + ART[kinds[i]] + '</svg></button>';
    }
    S.lay(el, { who: S.who.lola, text: { en: 'Build the backdrop! Pick a thing, then tap where it goes.', fil: 'Buuin ang backdrop! Pumili ng bagay, tapos pindutin kung saan ito ilalagay.' },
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
    { ok: 1, t: { en: 'Scene: a calm, sleepy night.', fil: 'Eksena: payapang gabi.' } }
  ];
  var FEELS = [
    { en: 'Yellow light feels warm and happy.', fil: 'Mainit at masaya ang dilaw na ilaw.' },
    { en: 'Blue light feels cool and calm.', fil: 'Malamig at payapa ang asul na ilaw.' },
    { en: 'Dark light feels spooky!', fil: 'Nakakatakot ang madilim na ilaw!' }
  ];
  S.LIGHTS = LIGHTS;
  // Try the lights on her own backdrop. Every choice is welcome: the director decides.
  var lights = S.sc(function (el, api) {
    var r = 0, cur = -1, busy = false, i, h = '';
    for (i = 0; i < 3; i++) { h += '<button class="sdot" id="lt' + i + '" data-act="light" data-i="' + i + '" style="background:' + LIGHTS[i].c + '"></button>'; }
    S.lay(el, { who: S.who.ami, text: { en: 'Lights change the mood. Pick a light for each scene!', fil: 'Binabago ng ilaw ang damdamin. Pumili ng ilaw sa bawat eksena!' },
      body: '<div id="job" class="gtxt"></div><div class="side"><span id="pic"></span><span class="sidepal">' + h +
        '<br><button class="btn sopt" id="use" data-act="use" disabled>&#10004; ' + E(T({ en: 'This light!', fil: 'Itong ilaw!' })) + '</button></span></div>' });
    function draw() {
      $('pic').innerHTML = S.drop(S.dropCode(), 290, null, cur < 0 ? null : LIGHTS[cur].c);
      for (i = 0; i < 3; i++) { $('lt' + i).className = 'sdot' + (i === cur ? ' on' : ''); }
      $('use').disabled = cur < 0;
      if (r < MOODS.length) { $('job').innerHTML = S.line(MOODS[r].t); S.want = cur < 0 ? 'lt' + MOODS[r].ok : 'use'; }
    }
    draw();
    api.on('light', function (b) {
      if (busy || r >= MOODS.length) { return; }
      cur = +b.getAttribute('data-i');
      S.tone(262 + cur * 100, 0, 0.4, 0.3);
      S.note(FEELS[cur]);
      draw();
    });
    api.on('use', function () {
      if (busy || cur < 0 || r >= MOODS.length) { return; }
      busy = true; S.want = null;
      S.note(cur === MOODS[r].ok ? { en: 'Just right for this scene!', fil: 'Tamang-tama sa eksenang ito!' } : { en: 'A surprising choice! The director decides.', fil: 'Nakakagulat na pili! Ang direktor ang bahala.' });
      S.later(function () {
        r++; busy = false; cur = -1;
        if (r >= MOODS.length) { S.win({ en: 'Light sets the mood of every scene.', fil: 'Ilaw ang nagtatakda ng damdamin ng bawat eksena.' }); return; }
        S.note(''); draw();
      }, 1600);
    });
  });

  S.add({
    id: 'stage',
    title: { en: 'The Empty Stage', fil: 'Ang Blangkong Entablado' },
    scenes: [
      S.talk(S.who.lola, S.em(127917), { en: 'This is our stage. It needs a big painting behind it, called a BACKDROP.', fil: 'Ito ang entablado natin. Kailangan nito ng malaking larawan sa likod, ang BACKDROP.' }),
      sail,
      sizeUp,
      S.ask({ who: 'Tala', open: 1, art: S.em(128003),
        text: { en: 'Imagine a carabao far away looked BIGGER than your house. What would you think?', fil: 'Isipin mong mas MALAKI pa sa bahay mo ang kalabaw sa malayo. Ano ang iisipin mo?' },
        opts: [
          { l: { en: 'It is a giant!', fil: 'Higante iyon!' }, r: { en: 'Run! Size tells us how far away things are.', fil: 'Takbo! Sinasabi ng laki kung gaano kalayo ang bagay.' } },
          { l: { en: 'It is a dream', fil: 'Panaginip iyon' }, r: { en: 'In dreams and in art, anything can happen.', fil: 'Sa panaginip at sa sining, puwede ang kahit ano.' } },
          { l: { en: 'The house is tiny', fil: 'Maliit ang bahay' }, r: { en: 'Maybe it is a house for ants!', fil: 'Baka bahay iyon ng mga langgam!' } }] }),
      layers,
      shade,
      build,
      S.talk(S.who.lola, function () { return S.drop(S.dropCode(), 260); }, function () {
        return S.dropCode().length > 16 ?
          { en: 'What a busy place! There is so much to look at.', fil: 'Ang daming makikita! Buhay na buhay ang lugar.' } :
          { en: 'A calm, open place. The actors will stand out.', fil: 'Payapa at maluwag na lugar. Lilitaw nang husto ang mga aktor.' };
      }),
      lights,
      S.free({ who: S.who.lola, keys: ['k', 'r', 'o', 'y', 'g', 'b', 'v'], ink: 'r',
        text: { en: 'Every artist signs their work. Draw your own special mark!', fil: 'Pumipirma ang bawat pintor sa gawa niya. Iguhit ang sarili mong tatak!' } }),
      S.talk(S.who.ami, S.art.ami, { en: 'The stage looks real! Now the actors need costumes.', fil: 'Parang totoo na ang entablado! Kasuotan naman ang kailangan ng mga aktor.' })
    ]
  });
}());
