/* The Studio, chapter 7: Clothes for the Fiesta. Dressing for weather and occasion; designing outfits by shape, color and pattern. */
(function () {
  var S = Island.studio, T = Island.t, E = Island.esc, $ = S.$, uid = 0;
  var SKINS = ['#f3c9a0', '#d9a066', '#a8703f'], HAIRS = ['short', 'pony', 'pig'];
  var DEF = { a: '0p00', b: '3b00', me: '2g00', k: '2o00', s: '1y05', w: '3b07', p: '0r06' };

  // An outfit is 4 characters: shape number, color letter, pattern number, extra number.
  S.outfit = function (who) { var o = S.D()['out' + who]; return (o && o.length === 4) ? o : DEF[who]; };
  function person(who) {
    var h = Island.state.hero || { skin: 1, hair: 1 };
    if (who === 'a' || who === 's') { return { skin: '#d9a066', hair: 'pig' }; }
    if (who === 'b') { return { skin: '#c68b55', hair: 'short' }; }
    if (who === 'k' || who === 'w') { return { skin: '#a8703f', hair: 'short' }; }
    return { skin: SKINS[h.skin] || SKINS[1], hair: HAIRS[h.hair] || 'short' };
  }
  S.fig = function (who, code, size) {
    var p = person(who), sh = +code.charAt(0), col = S.hex(code.charAt(1)), pat = +code.charAt(2), ex = +code.charAt(3);
    var pt = S.pat(pat, col), fill = pt.fill, defs = pt.defs, hair = '#2b1b12', dark = '#3d4a5c', s;
    s = '<svg class="spic" width="' + size + '" height="' + Math.round(size * 1.6) + '" viewBox="0 0 120 196">' + defs;
    return S.figBody(s, p, sh, fill, ex, hair, dark);
  };
  // A fill for clothes and masks: 0 plain, 1 stripes, 2 dots, 3 zigzag, 4 her own woven cloth.
  S.pat = function (pat, col) {
    var id = 'fp' + (uid++), fill = col, defs = '', r, c, k;
    if (pat === 1) { defs = '<rect width="10" height="10" fill="' + col + '"/><rect width="4" height="10" fill="#fff" opacity="0.8"/>'; }
    if (pat === 2) { defs = '<rect width="10" height="10" fill="' + col + '"/><circle cx="5" cy="5" r="2.4" fill="#fff" opacity="0.85"/>'; }
    if (pat === 3) { defs = '<rect width="12" height="10" fill="' + col + '"/><polyline points="0,8 3,2 6,8 9,2 12,8" fill="none" stroke="#fff" stroke-width="2"/>'; }
    if (pat === 4) {
      defs = '<rect width="24" height="24" fill="' + col + '"/>';
      for (r = 0; r < 6; r++) { for (c = 0; c < 6; c++) { k = S.clothAt(S.cloth(), r, c); if (k !== '-') { defs += '<rect x="' + (c * 4) + '" y="' + (r * 4) + '" width="4.2" height="4.2" fill="' + S.hex(k) + '"/>'; } } }
    }
    if (pat) {
      defs = '<defs><pattern id="' + id + '" width="' + (pat === 4 ? 24 : (pat === 3 ? 12 : 10)) + '" height="' + (pat === 4 ? 24 : 10) + '" patternUnits="userSpaceOnUse">' + defs + '</pattern></defs>';
      fill = 'url(#' + id + ')';
    }
    return { defs: defs, fill: fill };
  };
  S.figBody = function (s, p, sh, fill, ex, hair, dark) {
    if (p.hair === 'pony') { s += '<ellipse cx="88" cy="52" rx="9" ry="20" fill="' + hair + '" transform="rotate(-20 88 52)"/>'; }
    if (p.hair === 'pig') { s += '<circle cx="32" cy="58" r="10" fill="' + hair + '"/><circle cx="88" cy="58" r="10" fill="' + hair + '"/>'; }
    s += '<rect x="50" y="150" width="8" height="38" fill="' + p.skin + '"/><rect x="62" y="150" width="8" height="38" fill="' + p.skin + '"/>' +
      '<ellipse cx="52" cy="190" rx="8" ry="4" fill="#555"/><ellipse cx="68" cy="190" rx="8" ry="4" fill="#555"/>' +
      '<line x1="37" y1="100" x2="30" y2="128" stroke="' + p.skin + '" stroke-width="7" stroke-linecap="round"/>' +
      '<line x1="83" y1="100" x2="90" y2="128" stroke="' + p.skin + '" stroke-width="7" stroke-linecap="round"/>';
    s += '<g fill="' + fill + '" stroke="#555" stroke-width="1.5">';
    if (sh < 2) {
      s += '<path d="M46 80 L74 80 L94 158 L26 158 Z"/>';
      s += sh === 1 ? '<ellipse cx="37" cy="85" rx="14" ry="10"/><ellipse cx="83" cy="85" rx="14" ry="10"/>' : '<path d="M46 80 L33 100 L42 105 L50 92 Z"/><path d="M74 80 L87 100 L78 105 L70 92 Z"/>';
    } else if (sh === 2) {
      s += '<path d="M42 122 H78 V152 H63 V136 H57 V152 H42 Z" fill="' + dark + '"/><path d="M42 80 H78 V126 H42 Z"/><path d="M42 80 L33 100 L42 105 L48 92 Z"/><path d="M78 80 L87 100 L78 105 L72 92 Z"/>';
    } else {
      s += '<path d="M43 130 H77 V186 H63 V142 H57 V186 H43 Z" fill="' + dark + '"/><path d="M41 80 H79 V138 H41 Z"/><path d="M41 80 L30 116 L39 120 L47 94 Z"/><path d="M79 80 L90 116 L81 120 L73 94 Z"/>' +
        '<path d="M54 80 L60 94 L66 80" fill="none" stroke="#fff" stroke-width="2.5"/>';
    }
    s += '</g><circle cx="60" cy="52" r="24" fill="' + p.skin + '"/>' +
      '<path d="M36 50 Q38 24 60 26 Q82 24 84 50 Q72 36 60 38 Q48 36 36 50 Z" fill="' + hair + '"/>' +
      '<circle cx="51" cy="54" r="3" fill="#222"/><circle cx="69" cy="54" r="3" fill="#222"/>' +
      '<path d="M51 63 Q60 71 69 63" stroke="#7a3b2e" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
    if (ex === 1) { s += '<g fill="#f48fb1"><circle cx="80" cy="28" r="5"/><circle cx="88" cy="34" r="5"/><circle cx="85" cy="43" r="5"/><circle cx="75" cy="43" r="5"/><circle cx="72" cy="34" r="5"/></g><circle cx="80" cy="36" r="4" fill="#ffd22e"/>'; }
    if (ex === 2) { s += '<polygon points="44,32 44,14 52,23 60,10 68,23 76,14 76,32" fill="#ffc91f" stroke="#a87b00" stroke-width="1.5"/>'; }
    if (ex === 3) { s += '<polygon points="60,27 45,18 45,36" fill="#e23b3b"/><polygon points="60,27 75,18 75,36" fill="#e23b3b"/><circle cx="60" cy="27" r="4" fill="#b71c1c"/>'; }
    if (ex === 4) { s += '<polygon points="26,36 60,8 94,36" fill="#d9b36a" stroke="#8a6a2b" stroke-width="2"/>'; }
    if (ex === 5) { s += '<g stroke="#f58a1f" stroke-width="5" stroke-linecap="round"><path d="M60 22 V8 M42 26 L34 14 M78 26 L86 14 M30 40 L18 34 M90 40 L102 34"/></g>'; }
    if (ex === 6) { s += '<g fill="#fff" stroke="#667" stroke-width="1.5"><path d="M40 86 Q6 66 10 122 Q28 114 42 104 Z"/><path d="M80 86 Q114 66 110 122 Q92 114 78 104 Z"/></g>'; }
    if (ex === 7) { s += '<path d="M40 80 Q50 92 60 82 Q70 92 80 80 L86 92 Q70 106 60 94 Q50 106 34 92 Z" fill="#2b9bd6" stroke="#1f6a8f" stroke-width="1.5"/>'; }
    return s + '</svg>';
  };

  var SHAPE = [{ en: 'dress', fil: 'bestida' }, { en: 'butterfly-sleeve dress', fil: 'terno' }, { en: 'shirt and shorts', fil: 'kamiseta at shorts' }, { en: 'long shirt and pants', fil: 'polo at pantalon' }];
  var PAT = [
    { en: 'So smooth and simple.', fil: 'Payak at malinis.' },
    { en: 'The stripes make me look tall!', fil: 'Mukha akong matangkad dahil sa mga guhit!' },
    { en: 'The dots look like bubbles!', fil: 'Parang mga bula ang mga tuldok!' },
    { en: 'The zigzags look like waves!', fil: 'Parang alon ang mga sigsag!' },
    { en: 'And it is YOUR woven pattern!', fil: 'At ang hinabi mong pattern pa ito!' }
  ];

  // The outfit designer. Each button changes one thing; the figure changes at once.
  function dress(who, speaker, text) {
    return S.sc(function (el, api) {
      var o = S.outfit(who).split(''), n = 0, plan = ['cyS', 'inkv', 'cyP', 'cyX'];
      S.ink = o[1];
      S.lay(el, { who: speaker, text: text,
        body: '<div class="dz"><span id="fig" class="figbox"></span><span class="dzc">' +
          '<button class="btn sopt" id="cyS" data-act="cyc" data-f="0" data-n="4">&#128087; ' + E(T({ en: 'Shape', fil: 'Hugis' })) + ' &#9654;</button><br>' +
          '<button class="btn sopt" id="cyP" data-act="cyc" data-f="2" data-n="5">&#10070; Pattern &#9654;</button><br>' +
          '<button class="btn sopt" id="cyX" data-act="cyc" data-f="3" data-n="8">&#11088; ' + E(T({ en: 'Extra', fil: 'Palamuti' })) + ' &#9654;</button></span></div>' +
          '<div class="row">' + S.pal(['r', 'o', 'y', 'g', 'b', 'v', 'p']) + '</div>' });
      function draw() {
        $('fig').innerHTML = S.fig(who, o.join(''), 132);
        if (n > 0) { S.win(S.L.done); }
        S.want = n < plan.length ? plan[n] : 'snext';
      }
      draw();
      api.on('cyc', function (b) {
        var f = +b.getAttribute('data-f');
        o[f] = '' + ((+o[f] + 1) % (+b.getAttribute('data-n')));
        if (f === 0) { S.speak(T(SHAPE[+o[0]])); }
        S.tone(392 + (+o[f]) * 50, 0, 0.2, 0.3);
        n++; draw();
      });
      S.inks(api, function () { o[1] = S.ink; n++; draw(); });
      api.on('next', function () { S.D()['out' + who] = o.join(''); Island.save(); api.done(); });
    });
  }

  S.dress = dress;

  function ico(code) { return '<span class="ico">&#' + code + ';</span>'; }
  function svgIco(d) { return '<svg class="ico" width="46" height="46" viewBox="0 0 40 40">' + d + '</svg>'; }
  function coat(c) { return svgIco('<path d="M12 6 Q20 0 28 6 L36 14 L31 19 L29 16 V36 H11 V16 L9 19 L4 14 Z" fill="' + c + '" stroke="#555"/>'); }
  // Pick the things that fit the weather or the activity. A wrong pick gets a funny reason.
  function fit(o) {
    return S.sc(function (el, api) {
      var i, left = 0, h = '<div class="options">';
      for (i = 0; i < o.items.length; i++) {
        h += '<button class="btn sopt item" id="it' + i + '" data-act="item" data-i="' + i + '">' + o.items[i].i + '<br>' + E(T(o.items[i].l)) + '</button>';
        if (o.items[i].ok) { left++; }
      }
      S.lay(el, { who: 'Tala', art: o.art, text: o.text, body: h + '</div>' });
      function want() { var j; S.want = null; for (j = 0; j < o.items.length; j++) { if (o.items[j].ok && !o.items[j].got && !S.want) { S.want = 'it' + j; } } }
      for (i = 0; i < o.items.length; i++) { o.items[i].got = 0; }
      want();
      api.on('item', function (b) {
        var it = o.items[+b.getAttribute('data-i')];
        S.speak(T(it.l));
        if (it.got || left <= 0) { return; }
        if (!it.ok) { api.mistake(); b.className += ' bad'; b.disabled = true; S.note(it.r); return; }
        it.got = 1; left--;
        b.className += ' good';
        S.tone(392 + (3 - left) * 80, 0, 0.3, 0.35); S.note('');
        want();
        if (left === 0) { S.win(o.win); }
      });
    });
  }

  S.add({
    id: 'dress',
    title: { en: 'Clothes for the Fiesta', fil: 'Damit para sa Pista' },
    scenes: [
      S.talk(S.who.ami, S.art.ami, { en: 'I am Amihan. I love to skate! But all our clothes turned gray. Can you design new ones?', fil: 'Ako si Amihan. Mahilig akong mag-skate! Pero naging kulay-abo ang lahat ng damit namin. Puwede ka bang magdisenyo ng bago?' }),
      S.talk(S.who.lola, S.art.lola, { en: 'Good clothes fit the day. First ask: What is the weather? Where are you going?', fil: 'Bagay sa araw ang magandang damit. Itanong muna: Ano ang panahon? Saan ka pupunta?' }),
      fit({ art: S.em(9748) + S.em(128102),
        text: { en: 'It is raining! Kuya Bino must carry his drum. What should he wear? Find three things.', fil: 'Umuulan! Bubuhatin ni Kuya Bino ang tambol niya. Ano ang dapat niyang isuot? Humanap ng tatlo.' },
        win: { en: 'Dry from head to toe! Clothes can protect us.', fil: 'Tuyo mula ulo hanggang paa! Pinoprotektahan tayo ng damit.' },
        items: [
          { i: ico(127746), l: { en: 'umbrella', fil: 'payong' }, ok: 1 },
          { i: ico(128097), l: { en: 'sandals', fil: 'sandalyas' }, r: { en: 'Sandals will slip in the mud!', fil: 'Madulas ang sandalyas sa putik!' } },
          { i: coat('#ffd22e'), l: { en: 'raincoat', fil: 'kapote' }, ok: 1 },
          { i: ico(128081), l: { en: 'crown', fil: 'korona' }, r: { en: 'A crown will not keep him dry!', fil: 'Hindi siya matutuyo sa korona!' } },
          { i: ico(128098), l: { en: 'boots', fil: 'bota' }, ok: 1 }] }),
      fit({ art: S.em(127774) + S.em(128117),
        text: { en: 'The sun is very hot. Lola is walking to the market. Find three things for her.', fil: 'Napakainit ng araw. Maglalakad si Lola papunta sa palengke. Humanap ng tatlo para sa kanya.' },
        win: { en: 'Cool and comfy! Thin, light clothes are best on hot days.', fil: 'Presko at komportable! Manipis at magaan na damit ang bagay sa mainit na araw.' },
        items: [
          { i: coat('#8a5a2b'), l: { en: 'thick jacket', fil: 'makapal na dyaket' }, r: { en: 'A thick jacket? Too hot!', fil: 'Makapal na dyaket? Ang init niyan!' } },
          { i: ico(128082), l: { en: 'sun hat', fil: 'sombrero' }, ok: 1 },
          { i: ico(128087), l: { en: 'thin dress', fil: 'manipis na bestida' }, ok: 1 },
          { i: ico(128098), l: { en: 'boots', fil: 'bota' }, r: { en: 'Boots on a hot day? Hot feet!', fil: 'Bota sa mainit na araw? Iinit ang paa!' } },
          { i: ico(128097), l: { en: 'sandals', fil: 'sandalyas' }, ok: 1 }] }),
      fit({ art: S.art.ami,
        text: { en: 'Amihan is going skating. What should she wear? Find three things.', fil: 'Mag-i-skate si Amihan. Ano ang dapat niyang isuot? Humanap ng tatlo.' },
        win: { en: 'Safe and ready to roll! Sports clothes let us move.', fil: 'Ligtas at handa nang gumulong! Nakakagalaw tayo nang malaya sa damit pang-isports.' },
        items: [
          { i: ico(128095), l: { en: 'rubber shoes', fil: 'rubber shoes' }, ok: 1 },
          { i: ico(128096), l: { en: 'high heels', fil: 'sapatos na may takong' }, r: { en: 'High heels on a skateboard? Wobbly!', fil: 'Takong sa skateboard? Gegewang siya!' } },
          { i: svgIco('<path d="M5 26 Q5 6 20 6 Q35 6 35 26 Z" fill="#e23b3b" stroke="#555"/><rect x="3" y="25" width="34" height="5" rx="2" fill="#555"/>'), l: { en: 'helmet', fil: 'helmet' }, ok: 1 },
          { i: ico(128087), l: { en: 'long gown', fil: 'mahabang gown' }, r: { en: 'A long gown will catch in the wheels!', fil: 'Sasabit sa gulong ang mahabang gown!' } },
          { i: ico(128085), l: { en: 'T-shirt', fil: 'kamiseta' }, ok: 1 }] }),
      S.talk(S.who.lola, function () { return S.clothSvg(S.cloth(), 110); }, { en: 'For the Fiesta, clothes can be fancy! You choose the shape, the color and the pattern.', fil: 'Sa Pista, puwedeng magara ang damit! Ikaw ang pipili ng hugis, kulay at pattern.' }),
      dress('a', S.who.ami, { en: 'Design my Fiesta outfit! Tap the buttons to change it.', fil: 'Idisenyo ang damit ko sa Pista! Pindutin ang mga buton para baguhin ito.' }),
      S.talk(S.who.ami, function () { return S.fig('a', S.outfit('a'), 120); }, function () {
        var o = S.outfit('a'), c = o.charAt(1), s = +o.charAt(0), p = +o.charAt(2);
        return { en: 'I love my ' + S.cn(c, 'en') + ' ' + SHAPE[s].en + '! ' + PAT[p].en, fil: 'Gustong-gusto ko ang ' + SHAPE[s].fil + ' kong kulay ' + S.cn(c, 'fil') + '! ' + PAT[p].fil };
      }),
      dress('b', S.who.bino, { en: 'My turn! Something I can drum in, please.', fil: 'Ako naman! Iyong makakapagtambol ako, ha.' }),
      dress('me', 'Tala', { en: 'Now YOU, {name}! What will the island\'s artist wear?', fil: 'Ikaw naman, {name}! Ano ang isusuot ng pintor ng isla?' }),
      S.ask({ who: 'Tala', open: 1,
        text: { en: 'Imagine everyone at the Fiesta wore the SAME outfit. What would it be like?', fil: 'Isipin mong PARE-PAREHO ang suot ng lahat sa Pista. Ano kaya ang mangyayari?' },
        opts: [
          { l: { en: 'Like one big team', fil: 'Parang isang malaking koponan' }, r: { en: 'Yes! Uniforms show that we belong together.', fil: 'Oo! Ipinapakita ng uniporme na magkakasama tayo.' } },
          { l: { en: 'A bit boring', fil: 'Medyo nakakabagot' }, r: { en: 'Maybe! Different clothes show who we are.', fil: 'Siguro! Ipinapakita ng iba-ibang damit kung sino tayo.' } },
          { l: { en: 'I could not find my friends', fil: 'Hindi ko mahanap ang mga kaibigan ko' }, r: { en: 'Ha ha! Everyone would look the same.', fil: 'Ha ha! Magkakamukha ang lahat.' } }] }),
      S.talk('Tala', function () { return S.fig('a', S.outfit('a'), 96) + S.fig('me', S.outfit('me'), 96) + S.fig('b', S.outfit('b'), 96); },
        { en: 'Look at you three! Shape, color and pattern. Tomorrow is the Fiesta of Colors!', fil: 'Tingnan ninyo ang inyong tatlo! Hugis, kulay at pattern. Bukas na ang Pista ng mga Kulay!' })
    ]
  });
}());
