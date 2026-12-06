/* The Studio, chapter 3: Lines and Shapes. Kinds of lines, shapes that build pictures, a step-by-step drawing. */
(function () {
  var S = Island.studio, T = Island.t, E = Island.esc, $ = S.$;
  var i, wave = [];
  for (i = 0; i <= 54; i++) { wave.push([40 + i * 10.4, 222 + Math.sin(i * 0.6) * 16]); }
  var sun = [];
  for (i = 0; i <= 24; i++) { sun.push([520 + Math.cos(i * 0.2618) * 40, 62 + Math.sin(i * 0.2618) * 40]); }
  function pick(list, step) { var out = [], k; for (k = 0; k < list.length; k += step) { out.push(list[k]); } return out; }

  var LINES = [
    { c: '#2b6fdb', pts: [[40, 180], [600, 180]], way: [[60, 180], [190, 180], [320, 180], [450, 180], [580, 180]],
      text: { en: 'A STRAIGHT line for the sea. Touch every star with your finger.', fil: 'TUWID na linya para sa dagat. Daanan ng daliri ang bawat bituin.' },
      win: { en: 'Yes! A straight line.', fil: 'Tama! Tuwid na linya.' } },
    { c: '#2b9bd6', pts: wave, way: pick(wave, 6),
      text: { en: 'A WAVY line for the waves. Up and down, up and down.', fil: 'PAALON na linya para sa mga alon. Taas-baba, taas-baba.' },
      win: { en: 'Yes! A wavy line.', fil: 'Tama! Paalon na linya.' } },
    { c: '#3aa655', pts: [[50, 176], [130, 80], [210, 176], [290, 100], [370, 176]], way: [[60, 166], [130, 84], [200, 166], [290, 104], [362, 166]],
      text: { en: 'A ZIGZAG line for the mountains. Sharp and pointy!', fil: 'SIGSAG na linya para sa mga bundok. Matulis!' },
      win: { en: 'Yes! A zigzag line.', fil: 'Tama! Sigsag na linya.' } },
    { c: '#f58a1f', pts: sun, way: pick(sun, 4).slice(0, 6),
      text: { en: 'A CURVED line for the round sun. Go around!', fil: 'PAKURBANG linya para sa bilog na araw. Paikot!' },
      win: { en: 'Yes! A curved line.', fil: 'Tama! Pakurbang linya.' } }
  ];
  function path(ctx, pts, color, w, dash) {
    var k;
    ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (ctx.setLineDash) { ctx.setLineDash(dash ? [10, 12] : []); }
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (k = 1; k < pts.length; k++) { ctx.lineTo(pts[k][0], pts[k][1]); }
    ctx.stroke();
    if (ctx.setLineDash) { ctx.setLineDash([]); }
  }
  function dot(ctx, p, color) {
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(p[0], p[1], 13, 0, 6.3); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(p[0], p[1], 5, 0, 6.3); ctx.fill();
  }
  // Follow a line by touching each star (dragging or tapping both work).
  function trace(n) {
    return S.sc(function (el, api) {
      var ln = LINES[n], hit = [], left = ln.way.length, pad;
      S.ink = 'k';
      S.lay(el, { who: S.who.lola, text: ln.text, body: S.padHtml(['k', 'b', 'r', 'g']) });
      function want() {
        var k;
        for (k = 0; k < ln.way.length; k++) { if (!hit[k]) { S.want = '@' + ln.way[k][0] + ',' + ln.way[k][1]; return; } }
      }
      pad = S.padOn(api, {
        size: 8,
        guide: function (ctx) {
          var k;
          for (k = 0; k < n; k++) { path(ctx, LINES[k].pts, LINES[k].c, 8); }
          path(ctx, ln.pts, '#c9d2d8', 6, 1);
          for (k = 0; k < ln.way.length; k++) { dot(ctx, ln.way[k], hit[k] ? '#58c47a' : '#ffb629'); }
        },
        onDraw: function (x, y, p) {
          var k, w;
          for (k = 0; k < ln.way.length; k++) {
            w = ln.way[k];
            if (!hit[k] && (x - w[0]) * (x - w[0]) + (y - w[1]) * (y - w[1]) < 1300) {
              hit[k] = 1; left--;
              dot(p.ctx, w, '#58c47a');
              S.tone(392 + (ln.way.length - left) * 50, 0, 0.25, 0.3);
            }
          }
          if (left === 0) { left = -1; S.win(ln.win); } else if (left > 0) { want(); }
        },
        onWipe: function () { if (left > 0) { hit = []; left = ln.way.length; pad.reset(); want(); } }
      });
      want();
    });
  }

  var SHAPES = {
    ci: { n: { en: 'circle', fil: 'bilog' }, d: '<circle cx="20" cy="20" r="16"/>' },
    sq: { n: { en: 'square', fil: 'parisukat' }, d: '<rect x="5" y="5" width="30" height="30"/>' },
    tr: { n: { en: 'triangle', fil: 'tatsulok' }, d: '<polygon points="20,4 37,36 3,36"/>' },
    re: { n: { en: 'rectangle', fil: 'parihaba' }, d: '<rect x="10" y="2" width="20" height="36"/>' }
  };
  var PARTS = [
    { s: 'sq', c: '#f4c98a', d: '<rect x="70" y="80" width="100" height="100"' },
    { s: 'tr', c: '#a0522d', d: '<polygon points="120,14 196,80 44,80"' },
    { s: 're', c: '#8a5a2b', d: '<rect x="104" y="116" width="32" height="64"' },
    { s: 'ci', c: '#ffd22e', d: '<circle cx="232" cy="40" r="26"' }
  ];
  var house = S.sc(function (el, api) {
    var at = 0, k, h = '', keys = ['ci', 'sq', 'tr', 're'];
    for (k = 0; k < 4; k++) {
      h += '<button class="btn sopt shp" id="sh' + keys[k] + '" data-act="shape" data-s="' + keys[k] + '"><svg width="44" height="44" viewBox="0 0 40 40" fill="#7b5cc4">' +
        SHAPES[keys[k]].d + '</svg><br>' + E(T(SHAPES[keys[k]].n)) + '</button>';
    }
    function draw() {
      var s = '<svg class="spic" width="280" height="190" viewBox="0 0 280 190">', j;
      for (j = 0; j < PARTS.length; j++) {
        s += PARTS[j].d + (j < at ? ' fill="' + PARTS[j].c + '" stroke="#555" stroke-width="2"/>' :
          (j === at ? ' fill="#fff7c2" stroke="#ffb629" stroke-width="6"/>' : ' fill="none" stroke="#b7c2ca" stroke-width="3" stroke-dasharray="6 6"/>'));
      }
      $('hpic').innerHTML = s + '</svg>';
      S.want = at < PARTS.length ? 'sh' + PARTS[at].s : 'snext';
    }
    S.lay(el, { who: S.who.lola, text: { en: 'Shapes build pictures too. Which shape fits the shining part of the house?', fil: 'Bumubuo rin ng larawan ang mga hugis. Aling hugis ang kasya sa kumikinang na bahagi ng bahay?' },
      body: '<div id="hpic"></div><div class="row">' + h + '</div>' });
    draw();
    api.on('shape', function (b) {
      var s = b.getAttribute('data-s');
      Island.say(T(SHAPES[s].n));
      if (at >= PARTS.length) { return; }
      if (s !== PARTS[at].s) { api.mistake(); S.note({ en: 'Not that one. Look at the corners and sides.', fil: 'Hindi iyan. Tingnan ang mga sulok at gilid.' }); return; }
      at++; S.tone(330 + at * 80, 0, 0.3, 0.35); S.note('');
      draw();
      if (at === PARTS.length) { S.win({ en: 'A square, a triangle, a rectangle and a circle made a house!', fil: 'Nakabuo ng bahay ang parisukat, tatsulok, parihaba at bilog!' }); }
    });
  });

  var STEPS = [
    { t: { en: '1. Draw a big oval for the body.', fil: '1. Gumuhit ng malaking biluhaba para sa katawan.' },
      g: function (c) { c.beginPath(); c.save(); c.translate(280, 135); c.scale(1.9, 1); c.arc(0, 0, 72, 0, 6.3); c.restore(); c.stroke(); } },
    { t: { en: '2. Add a triangle for the tail.', fil: '2. Magdagdag ng tatsulok para sa buntot.' },
      g: function (c) { c.beginPath(); c.moveTo(416, 135); c.lineTo(540, 60); c.lineTo(540, 210); c.closePath(); c.stroke(); } },
    { t: { en: '3. Add a small circle for the eye.', fil: '3. Magdagdag ng maliit na bilog para sa mata.' },
      g: function (c) { c.beginPath(); c.arc(200, 112, 13, 0, 6.3); c.stroke(); } },
    { t: { en: '4. Draw curved lines for the scales and a smile.', fil: '4. Gumuhit ng mga pakurbang linya para sa kaliskis at ngiti.' },
      g: function (c) { var k; for (k = 0; k < 3; k++) { c.beginPath(); c.arc(270 + k * 45, 135, 30, -1, 1); c.stroke(); } c.beginPath(); c.arc(175, 140, 22, 0.5, 2); c.stroke(); } },
    { t: { en: '5. Now color your fish any way you like!', fil: '5. Ngayon, kulayan ang isda mo sa gusto mong paraan!' }, g: function () {} }
  ];
  var fish = S.sc(function (el, api) {
    var at = 0, drawn = false, pad;
    S.ink = 'k';
    function guide(ctx, from) {
      var k;
      ctx.strokeStyle = '#c3ccd3'; ctx.lineWidth = 4;
      if (ctx.setLineDash) { ctx.setLineDash([9, 9]); }
      for (k = from || 0; k <= at; k++) { STEPS[k].g(ctx); }
      if (ctx.setLineDash) { ctx.setLineDash([]); }
    }
    function step() {
      drawn = false;
      $('gtxt').innerHTML = S.line(STEPS[at].t);
      $('gstep').className = 'btn sbtn hidden';
      S.want = 'pad';
    }
    S.lay(el, { who: S.who.lola, text: { en: 'Let us draw a fish for the Fiesta, step by step.', fil: 'Gumuhit tayo ng isda para sa Pista, hakbang-hakbang.' },
      body: '<div id="gtxt" class="gtxt"></div>' + S.padHtml(['k', 'r', 'y', 'b', 'o', 'g', 'v']) +
        '<div class="row"><button class="btn sbtn hidden" id="gstep" data-act="gstep">' + E(T({ en: 'Next step', fil: 'Susunod na hakbang' })) + ' &#9654;</button></div>' });
    pad = S.padOn(api, {
      guide: function (ctx) { guide(ctx, 0); },
      onDraw: function () {
        if (drawn) { return; }
        drawn = true;
        if (at < STEPS.length - 1) { $('gstep').className = 'btn sbtn on'; S.want = 'gstep'; }
        else { S.win({ en: 'You drew a fish from lines and shapes!', fil: 'Nakaguhit ka ng isda mula sa mga linya at hugis!' }); }
      }
    });
    step();
    api.on('gstep', function () { at++; guide(pad.ctx, at); S.tone(440, 0, 0.2, 0.3); step(); });
  });

  S.add({
    id: 'lines',
    title: { en: 'Lines and Shapes', fil: 'Mga Linya at Hugis' },
    scenes: [
      S.talk(S.who.lola, S.em(128211), { en: 'Every picture begins with a line. But my sketchbook lost all its lines!', fil: 'Nagsisimula sa linya ang bawat larawan. Pero nawala ang lahat ng linya sa sketchbook ko!' }),
      trace(0), trace(1), trace(2), trace(3),
      S.talk('Tala', S.em(127748), { en: 'Look! Four kinds of lines made a picture: straight, wavy, zigzag and curved.', fil: 'Tingnan mo! Apat na uri ng linya ang bumuo ng larawan: tuwid, paalon, sigsag at pakurba.' }),
      house,
      fish,
      S.ask({ who: 'Tala', open: 1, art: S.em(128031),
        text: { en: 'Imagine your fish could swim off the page. Where would it go first?', fil: 'Isipin mong kayang lumangoy ng isda mo palabas ng papel. Saan kaya ito unang pupunta?' },
        opts: [
          { l: { en: 'To the sea', fil: 'Sa dagat' }, r: { en: 'Splash! It would look for the real waves.', fil: 'Splash! Hahanapin nito ang totoong mga alon.' } },
          { l: { en: 'To the Fiesta', fil: 'Sa Pista' }, r: { en: 'Of course! It wants to see all the colors.', fil: 'Siyempre! Gusto nitong makita ang lahat ng kulay.' } },
          { l: { en: 'Into my pocket', fil: 'Sa bulsa ko' }, r: { en: 'A pocket fish! Take good care of it.', fil: 'Isdang pambulsa! Alagaan mo itong mabuti.' } }] }),
      S.free({ who: S.who.lola, keys: ['k', 'r', 'y', 'b', 'o', 'g', 'v'], ink: 'b',
        text: { en: 'Now draw a friend for your fish. Use any lines and shapes!', fil: 'Ngayon, iguhit ang kaibigan ng isda mo. Gumamit ng kahit anong linya at hugis!' },
        save: function (pad) { S.D().marks = pad.n; } }),
      S.talk(S.who.lola, S.art.lola, function () {
        return (S.D().marks || 0) > 10 ?
          { en: 'So many lines! Your page is full of life. Wait... boom, boom! Who is drumming outside?', fil: 'Ang daming linya! Buhay na buhay ang pahina mo. Teka... bum, bum! Sino ang nagtatambol sa labas?' } :
          { en: 'A calm, simple picture. I like the quiet space. Wait... boom, boom! Who is drumming outside?', fil: 'Payak at payapang larawan. Gusto ko ang tahimik na espasyo. Teka... bum, bum! Sino ang nagtatambol sa labas?' };
      })
    ]
  });
}());
