/* Isla Liwanag - area: plaza (The Plaza, movement). See ../BUILDING.md
   This file holds the area itself, a small stick-figure animator and the plaza's own
   scene kinds. The chapters live in plaza/ch1.js ... and add themselves with
   Island.plaza.chapter(). Most scenes are real-world movement quests: the player leaves
   the screen, moves, then honestly logs "I did it" or "I need more practice".
   Plain ES5 only. */
(function () {
  'use strict';
  var P = {}, t = Island.t, esc = Island.esc;
  var SKINS = ['#f3c9a0', '#d9a066', '#a8703f'];
  var SHIRTS = ['#e05a7a', '#2f9bd6', '#3fa66b', '#e8853a', '#7b5cc4', '#d6a62f'];
  var RAD = Math.PI / 180, G = 204;

  Island.registerArea({
    id: 'plaza',
    name: { en: 'The Plaza', fil: 'Ang Plasa' },
    icon: '⚽',
    color: '#d6a62f',
    intro: {
      en: 'The plaza is quiet. Be the coach and get everyone moving!',
      fil: 'Tahimik ang plasa. Ikaw ang coach! Pagalawin ang lahat!'
    },
    chapters: []
  });
  P.chapter = function (def) { Island.areas.plaza.chapters.push(def); };

  /* ---------- words used by the plaza screens ---------- */
  var T = {
    quest: { en: 'Coach quest', fil: 'Gawain ng coach' },
    did: { en: 'I did it!', fil: 'Nagawa ko!' },
    more: { en: 'I need more practice', fil: 'Mag-eensayo pa ako' },
    small: { en: 'Small space?', fil: 'Maliit ang lugar?' },
    nowheels: { en: 'No wheels today?', fil: 'Walang gulong ngayon?' },
    count: { en: 'Count with me', fil: 'Bilang tayo' },
    howmany: { en: 'How many?', fil: 'Ilan?' },
    next: { en: 'Next', fil: 'Susunod' },
    newbest: { en: 'New best: {n}!', fil: 'Bagong pinakamataas: {n}!' },
    best: { en: 'You did {n}. Your best is {b}.', fil: 'Nakagawa ka ng {n}. Ang pinakamataas mo ay {b}.' },
    watch: { en: 'Watch', fil: 'Panoorin' },
    watching: { en: 'Watch closely...', fil: 'Panoorin nang mabuti...' },
    turn: { en: 'Your turn! Tap the same ones.', fil: 'Ikaw naman! Pindutin ang pareho.' },
    again: { en: 'Almost! Watch again.', fil: 'Malapit na! Panoorin ulit.' },
    good: { en: 'You got it!', fil: 'Nakuha mo!' },
    gearhint: { en: 'Tap each one when it is on.', fil: 'Pindutin ang bawat isa kapag suot mo na.' },
    check: { en: 'Coach\'s check! Tap each one when it is ready.', fil: 'Tsek ng coach! Pindutin kapag handa na ang bawat isa.' },
    book: { en: 'Coach\'s Notebook', fil: 'Kuwaderno ng Coach' },
    days: { en: 'Days I moved', fil: 'Mga araw na gumalaw ako' },
    done: { en: 'Quests I did', fil: 'Mga gawaing nagawa ko' },
    prac: { en: 'Times I chose more practice', fil: 'Beses na pinili kong mag-ensayo pa' },
    tala0: { en: 'No quests yet today. That is okay. Try one tomorrow!', fil: 'Wala pang nagawa ngayon. Ayos lang. Subukan bukas!' },
    tala1: { en: 'Each day you move, a new flag goes up. Come back soon!', fil: 'Kapag gumalaw ka, may bagong banderitas sa plasa. Balik ka ulit!' },
    talaN: { en: 'You moved on {n} different days! Look at your flags.', fil: 'Gumalaw ka sa {n} magkakaibang araw! Tingnan ang mga banderitas mo.' },
    cheerTap: { en: 'Pick one from each row.', fil: 'Pumili ng isa sa bawat hanay.' }
  };
  var BESTS = {
    shuttle: { en: 'Best shuttle taps', fil: 'Pinakamaraming tapik sa shuttlecock' },
    bump: { en: 'Best bumps', fil: 'Pinakamaraming bump' },
    basket: { en: 'Best basket throws', fil: 'Pinakamaraming shoot sa basket' },
    team: { en: 'Best partner taps', fil: 'Pinakamaraming tapik ng magkapareha' },
    rally: { en: 'Longest rally', fil: 'Pinakamahabang rally' },
    wall: { en: 'Best wall passes', fil: 'Pinakamaraming pasa sa pader' }
  };
  var YES = [
    { en: 'Great moving, Coach!', fil: 'Ang galing mong gumalaw, Coach!' },
    { en: 'You really did it. I am proud of you!', fil: 'Ginawa mo talaga. Proud ako sa iyo!' },
    { en: 'Strong work, Coach!', fil: 'Ang husay mo, Coach!' }
  ];
  var NO = [
    { en: 'That is okay. Coaches practice too.', fil: 'Ayos lang iyan. Nag-eensayo rin ang mga coach.' },
    { en: 'Thank you for telling the truth. We will try again.', fil: 'Salamat sa pagsasabi ng totoo. Susubukan natin ulit.' }
  ];
  var GEAR = [
    { en: 'Helmet', fil: 'Helmet' },
    { en: 'Knee and elbow pads', fil: 'Pad sa tuhod at siko' },
    { en: 'Wrist guards', fil: 'Wrist guard' },
    { en: 'A grown-up is near', fil: 'May kasamang matanda' }
  ];
  var CHECK = [
    { e: '&#128064;', en: 'My space is clear', fil: 'Walang nakaharang sa lugar ko' },
    { e: '&#128167;', en: 'My water is near', fil: 'Malapit ang tubig ko' },
    { e: '&#127795;', en: 'It is cool, or I am in the shade', fil: 'Hindi mainit, o nasa lilim ako' }
  ];
  var NUMF = ['isa', 'dalawa', 'tatlo', 'apat', 'lima', 'anim', 'pito', 'walo', 'siyam', 'sampu'];
  var SAYF = ['ee-sah', 'dah-lah-wah', 'taht-loh', 'ah-paht', 'lee-mah', 'ah-neem', 'pee-toh', 'wah-loh', 'see-yahm', 'sahm-poo'];
  var CHEER = [
    ['Go, go, go!', 'Kaya mo!', 'Galing!'],
    ['Isla Liwanag!', 'Team Plasa!', 'Mga kaibigan!'],
    [{ e: '&#128079;', a: 'clap', en: 'Clap', fil: 'Palakpak' }, { e: '&#128588;', a: 'cheer', en: 'Jump', fil: 'Talon' }, { e: '&#128075;', a: 'wave', en: 'Wave', fil: 'Kaway' }]
  ];

  /* ---------- the honest practice log (saved on this device only) ---------- */
  function data() {
    var d = Island.areaData('plaza');
    if (!d.days) { d.days = {}; }
    if (!d.best) { d.best = {}; }
    if (!d.sk) { d.sk = {}; }
    return d;
  }
  function today() {
    var n = new Date(), m = n.getMonth() + 1, day = n.getDate();
    return '' + n.getFullYear() + (m < 10 ? '0' : '') + m + (day < 10 ? '0' : '') + day;
  }
  function log(id, did) {
    var d = data(), k = today(), i = did ? 0 : 1;
    if (!d.days[k]) { d.days[k] = [0, 0]; }
    d.days[k][i]++;
    if (!d.sk[id]) { d.sk[id] = [0, 0]; }
    d.sk[id][i]++;
    Island.save();
  }
  function totals() {
    var d = data(), k, o = { days: 0, did: 0, prac: 0 };
    for (k in d.days) {
      if (d.days.hasOwnProperty(k)) {
        o.did += d.days[k][0]; o.prac += d.days[k][1];
        if (d.days[k][0] > 0) { o.days++; }
      }
    }
    return o;
  }
  P.totals = totals;
  function cheerText() {
    var c = data().cheer || [0, 0, 0];
    return CHEER[0][c[0]] + ' ' + CHEER[1][c[1]];
  }
  function tt(v) { return t(v).split('{cheer}').join(cheerText()); }
  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }

  /* ---------- stick figure ----------
     A pose is a set of angles in degrees. 0 points down, 90 points to the right, 180 up.
     t torso lean, la/lf left upper arm and forearm, ra/rf right, ll/ls left thigh and shin,
     rl/rs right. x and y move the body (y is a jump). bx/bh place the ball (bh = height).
     The figure always rests on its lowest part, so squats and sits need no extra numbers. */
  var BASE = { x: 0, y: 0, t: 0, la: -10, lf: -5, ra: 10, rf: 5, ll: -4, ls: -4, rl: 4, rs: 4, rk: 90, bx: 100, bh: 90, hs: 0, rp: 0 };
  var KEYS = ['x', 'y', 't', 'la', 'lf', 'ra', 'rf', 'll', 'ls', 'rl', 'rs', 'rk', 'bx', 'bh', 'hs', 'rp'];
  function m() {
    var o = {}, i, k;
    for (i = 0; i < arguments.length; i++) { for (k in arguments[i]) { if (arguments[i].hasOwnProperty(k)) { o[k] = arguments[i][k]; } } }
    return o;
  }
  function full(p) { return m(BASE, p); }
  function mix(a, b, k) {
    var o = {}, i, key;
    for (i = 0; i < KEYS.length; i++) { key = KEYS[i]; o[key] = a[key] + (b[key] - a[key]) * k; }
    return o;
  }
  function r1(n) { return Math.round(n * 10) / 10; }
  function at(a, ang, len) { return [a[0] + Math.sin(ang * RAD) * len, a[1] + Math.cos(ang * RAD) * len]; }
  function ln(a, b, col, w) {
    return '<line x1="' + r1(a[0]) + '" y1="' + r1(a[1]) + '" x2="' + r1(b[0]) + '" y2="' + r1(b[1]) + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"/>';
  }
  function ci(a, rad, col) { return '<circle cx="' + r1(a[0]) + '" cy="' + r1(a[1]) + '" r="' + rad + '" fill="' + col + '"/>'; }

  function body(p, c, ox) {
    var tx = Math.sin(p.t * RAD), ty = -Math.cos(p.t * RAD), px = -ty, py = tx;
    var S = [tx * 42, ty * 42], SL = [S[0] - px * 7, S[1] - py * 7], SR = [S[0] + px * 7, S[1] + py * 7];
    var HL = [-5, 0], HR = [5, 0], H0 = [0, 0];
    var KL = at(HL, p.ll, 30), FL = at(KL, p.ls, 30), KR = at(HR, p.rl, 30), FR = at(KR, p.rs, 30);
    var EL = at(SL, p.la, 22), WL = at(EL, p.lf, 22), ER = at(SR, p.ra, 22), WR = at(ER, p.rf, 22);
    var HD = [S[0] + tx * 17, S[1] + ty * 17];
    var sk = c.skates ? 6 : 0, bl = (c.board === 'l' || c.board === 'b') ? 11 : 0, br = (c.board === 'r' || c.board === 'b') ? 11 : 0;
    var low = Math.max(FL[1] + 4 + sk + bl, FR[1] + 4 + sk + br, KL[1] + 5, KR[1] + 5, 8, S[1] + 8, WL[1] + 4, WR[1] + 4);
    var hx = 100 + p.x + (ox || 0), hy = G - low - p.y, all = [S, SL, SR, HL, HR, H0, KL, FL, KR, FR, EL, WL, ER, WR, HD], i;
    var skin = c.skin || SKINS[1], shirt = c.shirt || SHIRTS[0], leg = c.leg || '#3b4a6b', shoe = c.shoe || '#7a4a2a', hc = c.hc || '#2b1b12';
    var s = '', cx, cy, bxc, byy, pad = '#3d4654', rk, hd;
    for (i = 0; i < all.length; i++) { all[i][0] += hx; all[i][1] += hy; }
    cx = r1(HD[0]); cy = r1(HD[1]);
    if (c.board) {
      bxc = c.board === 'b' ? (FL[0] + FR[0]) / 2 : (c.board === 'l' ? FL[0] : FR[0]);
      byy = (c.board === 'l' ? FL[1] : (c.board === 'r' ? FR[1] : Math.max(FL[1], FR[1]))) + 7;
      s += ln([bxc - 27, byy], [bxc + 27, byy], '#8a5a2b', 5) + ci([bxc - 17, byy + 6], 4, '#444') + ci([bxc + 17, byy + 6], 4, '#444');
    }
    if (c.rope) { s += '<path d="M' + r1(WL[0]) + ' ' + r1(WL[1]) + ' Q' + r1(H0[0]) + ' ' + r1(WL[1] - p.rp * 150) + ' ' + r1(WR[0]) + ' ' + r1(WR[1]) + '" stroke="#7b5cc4" stroke-width="3" fill="none"/>'; }
    s += ln(SL, EL, skin, 7) + ln(EL, WL, skin, 7);
    s += ln(HL, KL, leg, 9) + ln(KL, FL, leg, 9) + foot(FL) + ln(HR, KR, leg, 9) + ln(KR, FR, leg, 9) + foot(FR);
    s += ln(H0, S, shirt, 17);
    if (c.heart) { s += '<text x="' + r1(S[0] - 1) + '" y="' + r1(S[1] + 20) + '" font-size="' + r1(10 + p.hs) + '" text-anchor="middle" fill="#e0304f">&#9829;</text>'; }
    hd = '';
    if (c.hair === 1) { hd += '<ellipse cx="' + (cx - 14) + '" cy="' + (cy + 3) + '" rx="4.5" ry="10" fill="' + hc + '"/>'; }
    if (c.hair === 2) { hd += ci([cx - 14, cy + 4], 5.5, hc) + ci([cx + 14, cy + 4], 5.5, hc); }
    hd += ci([cx, cy], 13, skin);
    hd += '<path d="M' + (cx - 13) + ' ' + (cy + 1) + ' Q' + (cx - 14) + ' ' + (cy - 15) + ' ' + cx + ' ' + (cy - 14) + ' Q' + (cx + 14) + ' ' + (cy - 15) + ' ' + (cx + 13) + ' ' + (cy + 1) + ' Q' + (cx + 6) + ' ' + (cy - 7) + ' ' + cx + ' ' + (cy - 6) + ' Q' + (cx - 6) + ' ' + (cy - 7) + ' ' + (cx - 13) + ' ' + (cy + 1) + ' Z" fill="' + hc + '"/>';
    if (c.band) { hd += '<path d="M' + (cx - 13) + ' ' + (cy - 5) + ' Q' + cx + ' ' + (cy - 10) + ' ' + (cx + 13) + ' ' + (cy - 5) + '" stroke="' + c.band + '" stroke-width="4.5" fill="none"/>'; }
    if (c.helmet) { hd += '<path d="M' + (cx - 15) + ' ' + cy + ' Q' + (cx - 16) + ' ' + (cy - 18) + ' ' + cx + ' ' + (cy - 17) + ' Q' + (cx + 16) + ' ' + (cy - 18) + ' ' + (cx + 15) + ' ' + cy + ' Z" fill="#e8853a"/><path d="M' + (cx - 15) + ' ' + cy + ' L' + (cx + 15) + ' ' + cy + '" stroke="#b55f1f" stroke-width="2.5"/>'; }
    hd += ci([cx - 4.5, cy + 2], 1.7, '#222') + ci([cx + 4.5, cy + 2], 1.7, '#222');
    hd += '<path d="M' + (cx - 4) + ' ' + (cy + 7) + ' Q' + cx + ' ' + (cy + (c.sad ? 4 : 10.5)) + ' ' + (cx + 4) + ' ' + (cy + 7) + '" stroke="#7a3b2e" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
    if (c.sweat) { hd += '<path d="M' + (cx + 17) + ' ' + (cy - 6) + ' q-4 7 0 9 q4 -2 0 -9Z M' + (cx - 19) + ' ' + (cy + 2) + ' q-4 7 0 9 q4 -2 0 -9Z" fill="#4aa8e0"/>'; }
    s += '<g transform="rotate(' + r1(p.t * 0.5) + ' ' + cx + ' ' + cy + ')">' + hd + '</g>';
    s += ln(SR, ER, skin, 7) + ln(ER, WR, skin, 7);
    if (c.pads) { s += ci(KL, 6.5, pad) + ci(KR, 6.5, pad) + ci(EL, 5.5, pad) + ci(ER, 5.5, pad); }
    if (c.wrist) { s += ci(WL, 5, '#7b5cc4') + ci(WR, 5, '#7b5cc4'); }
    if (c.racket) {
      rk = at(WR, p.rk, 14);
      s += ln(WR, rk, '#555', 3);
      rk = at(WR, p.rk, 26);
      s += '<ellipse cx="' + r1(rk[0]) + '" cy="' + r1(rk[1]) + '" rx="8.5" ry="12" fill="rgba(255,255,255,0.6)" stroke="#d33" stroke-width="2.5" transform="rotate(' + r1(-p.rk) + ' ' + r1(rk[0]) + ' ' + r1(rk[1]) + ')"/>';
    }
    if (c.bottle) { s += '<rect x="' + r1(WR[0] - 4) + '" y="' + r1(WR[1] - 15) + '" width="8" height="17" rx="3" fill="#4aa8e0"/><rect x="' + r1(WR[0] - 2) + '" y="' + r1(WR[1] - 19) + '" width="4" height="5" fill="#1f6a8f"/>'; }
    return s;
    function foot(f) {
      var o = '<ellipse cx="' + r1(f[0] + 2) + '" cy="' + r1(f[1] + 1) + '" rx="7" ry="4.5" fill="' + shoe + '"/>';
      if (c.skates) { o += ci([f[0] - 2, f[1] + 7], 3, '#ffb629') + ci([f[0] + 6, f[1] + 7], 3, '#ffb629'); }
      return o;
    }
  }
  function ball(p, kind) {
    var x = r1(p.bx), y = r1(G - p.bh);
    if (kind === 'balloon') { return '<path d="M' + x + ' ' + (y + 13) + ' q4 8 -1 16" stroke="#888" fill="none"/><ellipse cx="' + x + '" cy="' + y + '" rx="11" ry="13" fill="#e05a7a"/>'; }
    if (kind === 'shuttle') { return '<path d="M' + (x - 7) + ' ' + (y - 9) + ' L' + (x + 7) + ' ' + (y - 9) + ' L' + (x + 2) + ' ' + (y + 3) + ' L' + (x - 2) + ' ' + (y + 3) + ' Z" fill="#fff" stroke="#888"/>' + ci([x, y + 4], 3.5, '#d33'); }
    if (kind === 'sock') { return '<circle cx="' + x + '" cy="' + y + '" r="8" fill="#f6efe0" stroke="#b9a58a" stroke-width="2"/><path d="M' + (x - 7) + ' ' + y + ' L' + (x + 7) + ' ' + y + '" stroke="#e05a7a" stroke-width="2"/>'; }
    return '<circle cx="' + x + '" cy="' + y + '" r="10" fill="#fff" stroke="#2f9bd6" stroke-width="2.5"/><path d="M' + (x - 9) + ' ' + y + ' Q' + x + ' ' + (y - 7) + ' ' + (x + 9) + ' ' + y + '" stroke="#ffb629" stroke-width="2.5" fill="none"/>';
  }
  // The whole picture: sky, ground, props, one or two figures.
  function picture(p, c, size, p2) {
    var s = '<svg class="pz-svg" width="' + size + '" height="' + r1(size * 1.1) + '" viewBox="0 0 200 220">';
    s += '<rect width="200" height="220" rx="16" fill="' + (c.sky || '#dff3fb') + '"/>';
    if (c.sun) { s += ci(c.sun, 15, '#ffd84d'); }
    if (c.tree) { s += '<rect x="14" y="110" width="12" height="96" fill="#8a5a2b"/><ellipse cx="34" cy="92" rx="52" ry="40" fill="#4f9d5d"/>'; }
    s += '<path d="M0 ' + G + ' H200 V204 Q200 220 184 220 H16 Q0 220 0 204 Z" fill="' + (c.ground || '#e6dcae') + '"/>';
    if (c.line) { s += '<path d="M24 210 H176" stroke="#2f9bd6" stroke-width="5" stroke-linecap="round"/>'; }
    if (c.mat) { s += '<rect x="30" y="198" width="140" height="10" rx="5" fill="#7b5cc4"/>'; }
    if (c.bench) { s += '<path d="M72 170 H128 M78 170 V204 M122 170 V204" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round" fill="none"/>'; }
    if (c.wall) { s += '<rect x="184" y="40" width="12" height="166" fill="#c9b28a"/>'; }
    if (c.boxes) { s += '<path d="M40 206 H160 V216 H40 Z M80 206 V216 M120 206 V216" stroke="#2f9bd6" stroke-width="3" fill="none"/>'; }
    if (c.basket) { s += '<path d="M156 176 H190 L185 204 H161 Z" fill="#c98b4a" stroke="#8a5a2b" stroke-width="2"/>'; }
    if (c.two) {
      s += body(p, c, -46) + '<g transform="translate(200,0) scale(-1,1)">' + body(p2 || p, m(c, c.two), -46) + '</g>';
    } else { s += body(p, c, 0); }
    if (c.ball) { s += ball(p, c.ball); }
    return s + '</svg>';
  }

  /* ---------- poses and moves ---------- */
  var UP = { la: -160, lf: -170, ra: 160, rf: 170 };
  var OUT = { la: -90, lf: -95, ra: 90, rf: 95 };
  var CUP = { la: -35, lf: 80, ra: 35, rf: -80 };
  var CLAP = { la: -50, lf: 120, ra: 50, rf: -120 };
  var SQ = { ll: -40, ls: 30, rl: 40, rs: -30 };
  var DEEP = { ll: -65, ls: 40, rl: 65, rs: -40 };
  var RDY = { ll: -28, ls: 8, rl: 28, rs: -8, t: 6, ra: 45, rf: 140, rk: 170, la: -40, lf: 60 };
  var SK = { t: 18, ll: 32, ls: -22, rl: 22, rs: -30, la: 50, lf: 80, ra: 40, rf: 70 };
  var SMALL = { t: 30, ll: 70, ls: -50, rl: 62, rs: -55, la: 40, lf: 120, ra: 30, rf: 110 };
  var SIT = { t: -20, ll: 120, ls: 20, rl: 112, rs: 14, la: 40, lf: 120, ra: 30, rf: 110 };
  var ROLL = { t: -72, ll: 140, ls: 60, rl: 132, rs: 52, la: 40, lf: 120, ra: 30, rf: 110 };
  var BUMP = { t: 15, ll: 30, ls: -25, rl: 40, rs: -20, la: 55, lf: 55, ra: 55, rf: 55 };
  var BENCH = { ll: 85, ls: 5, rl: 80, rs: 0, la: -10, lf: 20, ra: 20, rf: 60 };
  var BOARD = { ll: -32, ls: 14, rl: 32, rs: -14, la: -70, lf: -80, ra: 70, rf: 80 };
  var SHAKE = { ra: 55, rf: 80 };
  var A = {
    idle: { ms: 700, f: [{}, { y: 1.5 }] },
    span: { ms: 900, f: [m(OUT, { t: -6 }), m(OUT, { t: 6 })] },
    march: { ms: 420, f: [{ rl: 70, rs: -10, la: 40, lf: 80, ra: -30, rf: -10 }, {}, { ll: 70, ls: -10, ra: 40, rf: 80, la: -30, lf: -10 }, {}] },
    circles: { ms: 330, cut: 1, f: [{ la: 0, lf: 0, ra: 0, rf: 0 }, { la: 90, lf: 90, ra: 90, rf: 90 }, { la: 180, lf: 180, ra: 180, rf: 180 }, { la: 270, lf: 270, ra: 270, rf: 270 }, { la: 360, lf: 360, ra: 360, rf: 360 }] },
    reach: { ms: 1000, f: [UP, UP, { t: 100, la: 10, lf: 5, ra: 20, rf: 10 }, { t: 100, la: 10, lf: 5, ra: 20, rf: 10 }] },
    sidebend: { ms: 1300, f: [{ t: -18, la: -190, lf: -195, ra: 150, rf: 160 }, { t: 18, la: -150, lf: -160, ra: 190, rf: 195 }] },
    jacks: { ms: 380, f: [{}, m(UP, { y: 10, ll: -24, ls: -24, rl: 24, rs: 24 })] },
    sidestep: { ms: 420, f: [m(CLAP, { x: -22 }), m(UP, { x: 0, ll: -14, ls: -14, rl: 14, rs: 14 }), m(CLAP, { x: 22 }), m(UP, { x: 0, ll: -14, ls: -14, rl: 14, rs: 14 })] },
    breathe: { ms: 1800, f: [{}, UP] },
    drink: { ms: 900, c: { bottle: 1 }, f: [{ ra: 30, rf: 120 }, { ra: 30, rf: 200 }, { ra: 30, rf: 200 }] },
    heart: { ms: 450, c: { heart: 1 }, f: [{ ra: 35, rf: 250, hs: 0 }, { ra: 35, rf: 250, hs: 7 }] },
    tree: { ms: 900, f: [m(OUT, { rl: 55, rs: -35, t: -2 }), { rl: 55, rs: -35, la: -85, lf: -78, ra: 85, rf: 78, t: 3 }] },
    linewalk: { ms: 700, cut: 1, c: { line: 1 }, f: [m(OUT, { x: -42, rl: 22, rs: 12, ll: -14, ls: -24 }), m(OUT, { x: -14, ll: 22, ls: 12, rl: -14, rs: -24 }), m(OUT, { x: 14, rl: 22, rs: 12, ll: -14, ls: -24 }), m(OUT, { x: 42, ll: 22, ls: 12, rl: -14, rs: -24 })] },
    jump: { ms: 480, f: [m(SQ, { la: -40, lf: -50, ra: 40, rf: 50 }), m(UP, { y: 38 }), m(SQ, { la: -60, lf: -20, ra: 60, rf: 20 }), m(SQ, { la: -60, lf: -20, ra: 60, rf: 20 })] },
    squat: { ms: 800, f: [{ la: 60, lf: 80, ra: 70, rf: 85 }, m(DEEP, { la: 60, lf: 80, ra: 70, rf: 85 })] },
    thud: { ms: 260, f: [m(UP, { y: 38 }), m(UP, { y: 38 }), { x: 0 }, { x: 3, t: 3 }, { x: -3, t: -3 }, { x: 3, t: 3 }, {}, {}] },
    skyfall: { ms: 480, f: [m(UP, { y: 38, t: -12 }), { t: -24, rl: 30, rs: 22, la: -120, lf: -100, ra: 60, rf: 100 }, { t: 16, ll: -30, ls: -20, la: -60, lf: -100, ra: 120, rf: 100 }] },
    frog: { ms: 420, cut: 1, f: [m(DEEP, { x: -40 }), m(UP, { x: -20, y: 30 }), m(DEEP, { x: 0 }), m(UP, { x: 20, y: 30 }), m(DEEP, { x: 40 })] },
    frogspot: { ms: 420, f: [DEEP, m(UP, { y: 30 })] },
    hop: { ms: 340, f: [{ rl: 15, rs: -70, la: -30, lf: -10, ra: 30, rf: 10 }, { rl: 15, rs: -70, y: 14, la: -50, lf: -30, ra: 50, rf: 30 }] },
    toss: { ms: 520, c: { ball: 'sock' }, f: [m(CUP, { bh: 90 }), { la: -45, lf: 100, ra: 45, rf: -100, bh: 165 }] },
    tossclap: { ms: 480, c: { ball: 'sock' }, f: [m(CUP, { bh: 90 }), m(CLAP, { bh: 150 }), m(CLAP, { bh: 172 }), m(CUP, { bh: 130 })] },
    'throw': { ms: 520, cut: 1, c: { ball: 'sock', basket: 1 }, f: [{ x: -30, ra: -45, rf: -35, t: 5, bx: 49, bh: 68 }, { x: -30, ra: 60, rf: 75, t: 10, bx: 116, bh: 86 }, { x: -30, ra: 70, rf: 85, t: 10, bx: 150, bh: 110 }, { x: -30, ra: 60, rf: 70, bx: 173, bh: 24 }, { x: -30, bx: 173, bh: 24 }] },
    clap: { ms: 330, f: [CLAP, { la: -60, lf: 70, ra: 60, rf: -70 }] },
    stomp: { ms: 330, f: [{ rl: 55, rs: 0, la: -25, ra: 25 }, {}] },
    pat: { ms: 330, f: [{ ll: -30, ls: 20, rl: 30, rs: -20, t: 0, la: -22, lf: -14, ra: 22, rf: 14 }, { la: -40, lf: -60, ra: 40, rf: 60 }] },
    cross: { ms: 650, f: [{ ll: 62, ls: -8, ra: 20, rf: 12, t: 12, la: -60, lf: -80 }, {}, { rl: -62, rs: 8, la: -20, lf: -12, t: -12, ra: 60, rf: 80 }, {}] },
    partner: { ms: 650, c: { ball: 'sock', two: { skin: SKINS[2], shirt: SHIRTS[1], hair: 0 } }, f: [{ ra: 50, rf: 80, la: 40, lf: 70, bx: 100, bh: 135 }, { ra: 50, rf: 80, la: 40, lf: 70, bx: 134, bh: 86 }, { ra: 50, rf: 80, la: 40, lf: 70, bx: 100, bh: 135 }, { ra: 50, rf: 80, la: 40, lf: 70, bx: 66, bh: 86 }] },
    grip: { ms: 500, c: { racket: 1 }, f: [{ ra: 50, rf: 85, rk: 75 }, { ra: 50, rf: 95, rk: 95 }] },
    ready: { ms: 300, c: { racket: 1 }, f: [RDY, m(RDY, { y: 5 })] },
    chasse: { ms: 400, c: { racket: 1 }, f: [m(RDY, { x: -30 }), m(RDY, { x: 0, y: 5, ll: -8, ls: 0, rl: 8, rs: 0 }), m(RDY, { x: 30 }), m(RDY, { x: 0, y: 5, ll: -8, ls: 0, rl: 8, rs: 0 })] },
    lunge: { ms: 700, c: { racket: 1 }, f: [m(RDY, { x: -15 }), { x: 5, rl: 55, rs: -5, ll: -45, ls: -40, t: 20, ra: 75, rf: 90, rk: 95, la: -60, lf: -70 }] },
    back: { ms: 700, c: { racket: 1 }, f: [m(RDY, { x: 15 }), { x: -10, ll: -40, ls: -10, rl: 20, rs: 30, t: -10, ra: 150, rf: 190, rk: 215, la: 120, lf: 150 }] },
    tapup: { ms: 420, c: { racket: 1, ball: 'shuttle' }, f: [{ x: -35, ra: 40, rf: 85, rk: 95, bx: 134, bh: 96 }, { x: -35, ra: 40, rf: 75, rk: 82, bx: 134, bh: 158 }] },
    handtap: { ms: 480, c: { ball: 'balloon' }, f: [{ ra: 60, rf: 150, bx: 128, bh: 120 }, { ra: 60, rf: 165, bx: 128, bh: 178 }] },
    swing: { ms: 450, c: { racket: 1 }, f: [{ ra: 150, rf: 200, rk: 230, t: -8, la: 120, lf: 150 }, { ra: 160, rf: 170, rk: 160, t: 5, la: 60, lf: 80 }, { ra: 60, rf: 40, rk: 20, t: 15, la: -30, lf: -20 }, RDY] },
    vtoss: { ms: 560, c: { ball: 'ball' }, f: [{ la: -150, lf: 170, ra: 150, rf: -170, bh: 150 }, { la: -150, lf: 170, ra: 150, rf: -170, bh: 190 }] },
    bumpform: { ms: 700, f: [m(BUMP), { t: 8, ll: 12, ls: -10, rl: 20, rs: -8, la: 70, lf: 70, ra: 70, rf: 70 }] },
    bump: { ms: 480, c: { ball: 'balloon' }, f: [m(BUMP, { x: -30, bx: 110, bh: 88 }), { x: -30, t: 8, ll: 12, ls: -10, rl: 20, rs: -8, la: 70, lf: 70, ra: 70, rf: 70, bx: 112, bh: 176 }] },
    serve: { ms: 480, cut: 1, c: { ball: 'ball' }, f: [{ x: -40, t: 8, ll: 20, ls: 10, rl: -15, rs: -25, ra: -60, rf: -50, la: 50, lf: 75, bx: 91, bh: 86 }, { x: -40, t: 8, ll: 20, ls: 10, rl: -15, rs: -25, ra: 50, rf: 60, la: 50, lf: 75, bx: 91, bh: 86 }, { x: -40, t: 10, ll: 20, ls: 10, rl: -15, rs: -25, ra: 80, rf: 95, la: 20, lf: 30, bx: 150, bh: 150 }, { x: -40, t: 10, ll: 20, ls: 10, rl: -15, rs: -25, ra: 80, rf: 95, la: 20, lf: 30, bx: 215, bh: 150 }] },
    mine: { ms: 320, f: [UP, { la: -160, lf: -140, ra: 160, rf: 140, y: 5 }] },
    cheer: { ms: 340, f: [m(UP, { y: 12 }), CLAP] },
    wave: { ms: 340, f: [{ ra: 150, rf: 170 }, { ra: 150, rf: 200 }] },
    parade: { ms: 420, f: [{ rl: 70, rs: -10, la: 40, lf: 80, ra: 150, rf: 170 }, { ra: 150, rf: 200 }, { ll: 70, ls: -10, la: -30, lf: -10, ra: 150, rf: 170 }, { ra: 150, rf: 200 }] },
    mirror: { ms: 1100, c: { two: { skin: SKINS[1], shirt: SHIRTS[2], hair: 2 } }, f: [m(OUT), { la: -160, lf: -170, ra: 60, rf: 90 }, m(SQ, UP), { ra: 160, rf: 170, la: -60, lf: -90 }] },
    shake: { ms: 400, c: { two: { skin: SKINS[2], shirt: SHIRTS[1], hair: 0 } }, f: [SHAKE, { ra: 55, rf: 92 }] },
    highfive: { ms: 450, c: { two: { skin: SKINS[2], shirt: SHIRTS[1], hair: 0 } }, f: [{ ra: 60, rf: 100 }, { ra: 120, rf: 130 }, { ra: 120, rf: 130 }] },
    stompoff: { ms: 420, cut: 1, c: { sad: 1, two: { skin: SKINS[2], shirt: SHIRTS[1], hair: 0, sad: 1 } }, f: [{ t: -6 }, { x: -8, t: -10, ll: -50, ls: 0 }, { x: -16, t: -10 }, { x: -24, t: -10, ll: -50, ls: 0 }, { x: -32, t: -10 }], g: [{}, {}, { t: 8 }, { t: 8 }, { t: 8 }] },
    cheer2: { ms: 340, c: { two: { skin: SKINS[2], shirt: SHIRTS[1], hair: 0 } }, f: [m(UP, { y: 12 }), CLAP], g: [{}, m(UP, { y: 6 })] },
    bonk: { ms: 500, cut: 1, c: { ball: 'ball', sad: 1, two: { skin: SKINS[1], shirt: SHIRTS[2], hair: 2, sad: 1 } }, f: [m(UP, { bh: 195 }), m(UP, { x: 30, t: 8, bh: 130 }), { x: 18, t: -14, la: -120, lf: -150, ra: 120, rf: 150, bh: 12 }, { x: 18, t: -14, la: -120, lf: -150, ra: 120, rf: 150, bh: 12 }] },
    nobody: { ms: 600, cut: 1, c: { ball: 'ball', sad: 1, two: { skin: SKINS[1], shirt: SHIRTS[2], hair: 2, sad: 1 } }, f: [{ bh: 195 }, { bh: 12 }, { bh: 12, la: -60, lf: -120, ra: 60, rf: 120 }, { bh: 12, la: -60, lf: -120, ra: 60, rf: 120 }] },
    call: { ms: 550, cut: 1, c: { ball: 'ball', two: { skin: SKINS[1], shirt: SHIRTS[2], hair: 2 } }, f: [m(UP, { bx: 90, bh: 198 }), m(UP, { x: 22, bx: 80, bh: 160 }), { x: 30, la: -150, lf: 170, ra: 150, rf: -170, bx: 84, bh: 150 }, { x: 30, la: -150, lf: 170, ra: 150, rf: -170, bx: 84, bh: 150 }], g: [{}, { x: -12 }, m(CLAP, { x: -16 }), m(CLAP, { x: -16 })] },
    stance: { ms: 600, f: [SK, m(SK, { ll: 42, ls: -30, rl: 32, rs: -38 })] },
    onefoot: { ms: 800, f: [m(SK, { rl: -5, rs: -70, t: 14 }), m(SK, { rl: -5, rs: -62, t: 20 })] },
    duck: { ms: 520, cut: 1, f: [m(SK, { x: -30 }), m(SK, { x: -10, rl: -30, rs: -50 }), m(SK, { x: 10 }), m(SK, { x: 30, ll: -30, ls: -50, rl: 30, rs: -20 })] },
    fall: { ms: 800, c: { mat: 1 }, f: [SK, SMALL, SIT, ROLL, SIT] },
    fallback: { ms: 500, cut: 1, c: { sad: 1 }, f: [SK, m(SK, { t: -10 }), { t: -28, ll: 120, ls: 20, rl: 110, rs: 15, ra: -70, rf: -50, la: -80, lf: -60 }, { t: -28, ll: 120, ls: 20, rl: 110, rs: 15, ra: -70, rf: -50, la: -80, lf: -60 }] },
    grab: { ms: 500, cut: 1, c: { sad: 1, two: { skin: SKINS[2], shirt: SHIRTS[1], hair: 0, sad: 1 } }, f: [m(SK, { x: 8 }), m(SK, { x: 16, t: 40 }), m(SIT, { x: 6 }), m(SIT, { x: 6 })] },
    sbstance: { ms: 700, c: { board: 'b' }, f: [m(BOARD, { t: -4 }), m(BOARD, { t: 4 })] },
    sbpush: { ms: 600, cut: 1, c: { board: 'r' }, f: [{ x: -30, t: 10, rl: 40, rs: -30, ll: 8, ls: 8, la: -30, lf: 20, ra: 50, rf: 80 }, { x: -5, t: 12, rl: 40, rs: -30, ll: -30, ls: -50, la: 30, lf: 60, ra: 20, rf: 50 }, { x: 22, t: 10, rl: 40, rs: -30, ll: -30, ls: -50, la: 30, lf: 60, ra: 20, rf: 50 }, { x: 38, t: 8, rl: 40, rs: -30, ll: 8, ls: 8, la: -30, lf: 20, ra: 50, rf: 80 }] },
    rope: { ms: 300, c: { rope: 1 }, f: [{ la: -40, lf: -75, ra: 40, rf: 75, rp: 0.9 }, { la: -40, lf: -75, ra: 40, rf: 75, rp: -0.45, y: 14 }] },
    airrope: { ms: 300, f: [{ la: -40, lf: -75, ra: 40, rf: 75 }, { la: -40, lf: -65, ra: 40, rf: 65, y: 12 }] },
    piko: { ms: 420, cut: 1, c: { boxes: 1 }, f: [{ x: -40, rl: 15, rs: -70 }, { x: -40, rl: 15, rs: -70, y: 12 }, { x: 0, ll: -22, ls: -22, rl: 22, rs: 22 }, { x: 0, ll: -22, ls: -22, rl: 22, rs: 22, y: 12 }, { x: 40, rl: 15, rs: -70 }, { x: 40, rl: 15, rs: -70 }] },
    zigzag: { ms: 380, f: [m(SQ, { x: -30, t: -8 }), { x: 0, y: 8 }, m(SQ, { x: 30, t: 8 }), { x: 0, y: 8 }] },
    plank: { ms: 1200, f: [{ t: 82, la: 0, lf: 90, ra: 0, rf: 90, ll: -84, ls: -84, rl: -84, rs: -84 }, { t: 80, la: 0, lf: 90, ra: 0, rf: 90, ll: -84, ls: -84, rl: -84, rs: -84 }] },
    bear: { ms: 450, cut: 1, f: [{ x: -55, t: 100, la: 12, lf: 0, ra: -12, rf: 0, ll: 35, ls: 5, rl: 12, rs: -12 }, { x: -42, t: 100, la: -12, lf: 0, ra: 12, rf: 0, ll: 12, ls: -12, rl: 35, rs: 5 }, { x: -29, t: 100, la: 12, lf: 0, ra: -12, rf: 0, ll: 35, ls: 5, rl: 12, rs: -12 }, { x: -16, t: 100, la: -12, lf: 0, ra: 12, rf: 0, ll: 12, ls: -12, rl: 35, rs: 5 }] },
    crab: { ms: 500, f: [{ x: -12, t: -62, la: -5, lf: 0, ra: 5, rf: 0, ll: 100, ls: 0, rl: 95, rs: 5 }, { x: 12, t: -62, la: 5, lf: 0, ra: -5, rf: 0, ll: 95, ls: 5, rl: 100, rs: 0 }] },
    twist: { ms: 380, f: [{ t: -10, la: -60, lf: 60, ra: 60, rf: 120, ll: -10, ls: 8, rl: 14, rs: -8 }, { t: 10, la: -60, lf: -120, ra: 60, rf: -60, ll: -14, ls: 8, rl: 10, rs: -8 }] },
    set: { ms: 520, c: { ball: 'ball' }, f: [m(SQ, { la: -150, lf: 170, ra: 150, rf: -170, bh: 140 }), m(UP, { bh: 192 })] },
    wallpass: { ms: 520, c: { ball: 'ball', wall: 1 }, f: [{ x: -30, ra: 70, rf: 100, la: 60, lf: 90, bx: 112, bh: 112 }, { x: -30, ra: 80, rf: 110, la: 70, lf: 100, bx: 176, bh: 140 }] },
    passtwo: { ms: 650, c: { ball: 'ball', two: { skin: SKINS[1], shirt: SHIRTS[2], hair: 2 } }, f: [m(BUMP, { bx: 100, bh: 150 }), m(BUMP, { bx: 132, bh: 80 }), m(BUMP, { bx: 100, bh: 150 }), m(BUMP, { bx: 68, bh: 80 })] },
    bserve: { ms: 520, cut: 1, c: { racket: 1, ball: 'shuttle' }, f: [{ x: -40, ra: -30, rf: -10, rk: -20, la: 50, lf: 80, bx: 92, bh: 84 }, { x: -40, ra: 30, rf: 60, rk: 70, la: 50, lf: 80, bx: 92, bh: 84 }, { x: -40, ra: 50, rf: 90, rk: 110, la: 20, lf: 30, bx: 150, bh: 150 }, { x: -40, ra: 50, rf: 90, rk: 110, la: 20, lf: 30, bx: 212, bh: 120 }] },
    backhand: { ms: 520, c: { racket: 1 }, f: [m(RDY, { ra: -30, rf: -80, rk: -90, t: -6 }), m(RDY, { ra: 50, rf: 80, rk: 90, t: 6 })] },
    rally: { ms: 600, c: { racket: 1, ball: 'shuttle', two: { skin: SKINS[2], shirt: SHIRTS[1], hair: 0 } }, f: [m(RDY, { bx: 100, bh: 170 }), m(RDY, { rf: 110, rk: 130, bx: 128, bh: 120 }), m(RDY, { bx: 100, bh: 170 }), m(RDY, { bx: 72, bh: 120 })], g: [m(RDY), m(RDY), m(RDY), m(RDY, { rf: 110, rk: 130 })] },
    linecall: { ms: 500, c: { racket: 1 }, f: [m(RDY, { la: -150, lf: -170 }), m(RDY, { la: -150, lf: -190 })] },
    glide: { ms: 1300, cut: 1, f: [m(SK, { x: -30 }), m(SK, { x: 22 })] },
    plow: { ms: 900, f: [m(SK, { x: -10 }), { x: 10, ll: 2, ls: -36, rl: -2, rs: 36, la: -60, lf: -85, ra: 60, rf: 85 }, { x: 10, ll: 2, ls: -36, rl: -2, rs: 36, la: -60, lf: -85, ra: 60, rf: 85 }] },
    sbturn: { ms: 900, c: { board: 'b' }, f: [m(BOARD, { t: -12, x: -14 }), m(BOARD, { t: 12, x: 14 })] },
    stepoff: { ms: 700, c: { board: 'r' }, f: [{ x: 0, rl: 40, rs: -30, ll: -30, ls: -50, la: 30, lf: 60, ra: 20, rf: 50, t: 10 }, { x: 0, t: 4, rl: 40, rs: -30, ll: 6, ls: 6, la: -40, lf: -60, ra: 40, rf: 60 }, { x: 0, t: 4, rl: 40, rs: -30, ll: 6, ls: 6, la: -40, lf: -60, ra: 40, rf: 60 }] },
    teach: { ms: 800, c: { two: { skin: SKINS[0], shirt: SHIRTS[4], hair: 1 } }, f: [m(OUT, { rl: 55, rs: -35 }), m(OUT, { rl: 55, rs: -35, t: 3 })], g: [{}, m(OUT, { rl: 40, rs: -20, t: -5 })] },
    rest: { ms: 1500, c: { bench: 1, tree: 1 }, f: [BENCH, m(BENCH, { t: 3 })] },
    restdrink: { ms: 1000, c: { bench: 1, tree: 1, bottle: 1 }, f: [m(BENCH, { ra: 30, rf: 120 }), m(BENCH, { ra: 30, rf: 200 }), m(BENCH, { ra: 30, rf: 200 })] },
    hot: { ms: 900, c: { sweat: 1, sad: 1 }, f: [{ t: 18, la: 5, lf: 10, ra: 25, rf: 20, ll: -8, ls: 6, rl: 10, rs: -4 }, { t: 22, la: 8, lf: 14, ra: 28, rf: 24, ll: -8, ls: 6, rl: 10, rs: -4 }] },
    sleep: { ms: 1600, f: [{ t: -84, ll: 96, ls: 94, rl: 92, rs: 90, la: -40, lf: 100, ra: 60, rf: 100 }, { t: -86, ll: 96, ls: 94, rl: 92, rs: 90, la: -40, lf: 100, ra: 60, rf: 100 }] }
  };
  (function () {
    var k, i;
    for (k in A) {
      if (A.hasOwnProperty(k)) {
        for (i = 0; i < A[k].f.length; i++) { A[k].f[i] = full(A[k].f[i]); }
        if (A[k].g) { for (i = 0; i < A[k].g.length; i++) { A[k].g[i] = full(A[k].g[i]); } }
      }
    }
  }());
  P.moves = A;

  var WHO = {
    miko: { skin: SKINS[2], shirt: SHIRTS[1], hair: 0 },
    amihan: { skin: SKINS[1], shirt: SHIRTS[2], hair: 2 },
    lolo: { skin: SKINS[1], shirt: '#f4f1e6', hair: 0, hc: '#c9c9c9', leg: '#7a5a3a' }
  };
  function look(as) {
    var h = (Island.state && Island.state.hero) || { skin: 1, shirt: 0, hair: 1 };
    if (as && WHO[as]) { return WHO[as]; }
    return { skin: SKINS[h.skin] || SKINS[1], shirt: SHIRTS[h.shirt] || SHIRTS[0], hair: h.hair, band: (Island.state && data().band) || 0 };
  }
  function frameAt(spec, tt2) {
    var n = spec.f.length, seg = spec.cut ? n - 1 : n, i = Math.floor(tt2) % seg, k = tt2 - Math.floor(tt2), j = (i + 1) % n;
    k = k * k * (3 - 2 * k);
    return [mix(spec.f[i], spec.f[j], k), spec.g ? mix(spec.g[i], spec.g[j], k) : null];
  }
  // A still picture of one moment of a move.
  P.still = function (name, cfg, size, when) {
    var spec = A[name] || A.idle, fr = frameAt(spec, when || 0);
    return picture(fr[0], m(look(cfg && cfg.as), spec.c || {}, cfg || {}), size || 150, fr[1]);
  };
  var timer = null, t0 = 0, counter = null, ticker = null;
  function stop() {
    if (timer) { window.clearInterval(timer); timer = null; }
    if (counter) { window.clearInterval(counter); counter = null; }
    if (ticker) { window.clearInterval(ticker); ticker = null; }
  }
  // Plays a move inside the element with this id until the screen changes.
  function play(boxId, name, cfg, size) {
    var spec = A[name] || A.idle, c = m(look(cfg && cfg.as), spec.c || {}, cfg || {}), ms = (cfg && cfg.ms) || spec.ms;
    if (timer) { window.clearInterval(timer); }
    t0 = new Date().getTime();
    function draw() {
      var box = document.getElementById(boxId), fr;
      if (!box) { window.clearInterval(timer); timer = null; return; }
      fr = frameAt(spec, (new Date().getTime() - t0) / ms);
      box.innerHTML = picture(fr[0], c, size || 230, fr[1]);
    }
    draw();
    timer = window.setInterval(draw, 80);
  }
  P.play = play;
  // Plays several moves one after another, round and round (a dance).
  function playSeq(boxId, list, cfg, size) {
    var k = 0;
    if (counter) { window.clearInterval(counter); }
    play(boxId, list[0], cfg, size);
    counter = window.setInterval(function () {
      if (!document.getElementById(boxId)) { window.clearInterval(counter); counter = null; return; }
      k = (k + 1) % list.length;
      play(boxId, list[k], cfg, size);
    }, 1500);
  }
  var DANCE = [
    { e: '&#128079;', a: 'clap', en: 'Clap', fil: 'Palakpak' }, { e: '&#128588;', a: 'cheer', en: 'Jump', fil: 'Talon' },
    { e: '&#128075;', a: 'wave', en: 'Wave', fil: 'Kaway' }, { e: '&#127744;', a: 'twist', en: 'Twist', fil: 'Kembot' },
    { e: '&#128099;', a: 'sidestep', en: 'Side step', fil: 'Hakbang' }, { e: '&#11088;', a: 'jacks', en: 'Star', fil: 'Bituin' }
  ];
  function danceList() {
    var d = data().dance || [0, 3, 4, 1], out = [], i;
    for (i = 0; i < d.length; i++) { out.push(DANCE[d[i]].a); }
    return out;
  }

  /* ---------- scene helpers ---------- */
  // Every plaza scene: lines of text are buttons that speak when tapped.
  function scene(fn) {
    return { type: 'custom', render: function (el, api) {
      var tx = [];
      stop();
      function L(text, cls) {
        tx.push(text);
        return '<button class="pz-line' + (cls ? ' ' + cls : '') + '" data-act="say" data-i="' + (tx.length - 1) + '">' + esc(text) + ' <span class="pz-ear">&#128266;</span></button>';
      }
      api.on('say', function (b) { Island.say(tx[+b.getAttribute('data-i')]); });
      api.on('next', function () { stop(); api.done(); });
      fn(el, api, L);
    } };
  }
  function nextBtn(hidden) {
    return '<div class="row"><button class="btn big go pz-btn' + (hidden ? ' hidden' : '') + '" id="pznext" data-act="next">' + esc(t(T.next)) + ' &#9654;</button></div>';
  }
  function byId(id) { return document.getElementById(id); }
  function showNext() { var b = byId('pznext'); if (b) { b.className = 'btn big go pz-btn'; } }
  function pair(a) { return { en: a[0], fil: a[1] }; }

  /* story: uses the base story scene. art is optional HTML. */
  P.s = function (who, art, en, fil) { return { type: 'story', who: who, art: art, text: { en: en, fil: fil } }; };
  /* imagine: every answer is welcome. opts: [[en, fil, replyEn, replyFil], ...] */
  P.im = function (art, en, fil, opts) { return choose(art, en, fil, opts, true); };
  /* decide: a coach decision. The first option is the right one. */
  P.pk = function (art, en, fil, opts) { return choose(art, en, fil, opts, false); };
  function choose(art, en, fil, opts, open) {
    var list = [], i;
    for (i = 0; i < opts.length; i++) {
      list.push({ label: { en: opts[i][0], fil: opts[i][1] }, reply: { en: opts[i][2], fil: opts[i][3] }, ok: (!open && i === 0) });
    }
    return { type: 'choose', open: open, fixed: open, art: art, prompt: { en: en, fil: fil }, options: list };
  }

  /* story with a moving figure: P.sa('Miko', 'tree', { as: 'miko' }, en, fil) */
  P.sa = function (who, move, cfg, en, fil) {
    return scene(function (el, api, L) {
      el.innerHTML = '<div class="pz-fig" id="pzfig"></div><div class="bubble pz-b">' + (who ? '<b class="who">' + esc(who) + '</b>' : '') +
        L(tt({ en: en, fil: fil })) + '</div>' + nextBtn();
      play('pzfig', move, cfg, 210);
    });
  };

  /* quest: one real-world movement.
     { id, en, fil, ien, ifil (small-space way), a: move, cfg, icfg, ia (move for the small-space way),
       sec: count aloud to n, reps: n, best: key (asks how many, keeps the best), max,
       gear: true (wheels: gear check first), adult: true (a grown-up must be near, even in the small-space way), yes: [en, fil], who } */
  P.q = function (o) {
    return scene(function (el, api, L) {
      var inside = false, st = 0, n = 0, gear = [0, 0, 0, 0], said = '';
      var chips = o.gear ? [0, 1, 2, 3] : (o.adult ? [3] : []);
      function ready() {
        var k;
        if (inside && !o.adult) { return true; }
        for (k = 0; k < chips.length; k++) { if (!gear[chips[k]]) { return false; } }
        return true;
      }
      function draw() {
        var i, k, h = '<div class="bubble pz-b"><b class="who">' + esc(o.who || t(T.quest)) + '</b>' + L(tt(o));
        if (inside) { h += '<div class="pz-in">' + L('🏠 ' + t({ en: o.ien, fil: o.ifil })) + '</div>'; }
        h += '</div><div class="pz-mid"><div class="pz-fig" id="pzfig"></div><div class="pz-side">';
        if (o.reps) { h += '<div class="pz-badge">' + o.reps + '&times;</div>'; }
        if (o.sec) { h += '<div class="pz-n" id="pzn">' + o.sec + '</div><button class="btn hear pz-btn" data-act="count">&#128266; ' + esc(t(T.count)) + '</button>'; }
        if (!inside && o.ien && st === 0) { h += '<button class="btn pz-btn pz-inb" data-act="inside">&#127968; ' + esc(t(o.gear ? T.nowheels : T.small)) + '</button>'; }
        h += '</div></div>';
        if (chips.length && (!inside || o.adult) && st === 0) {
          h += (o.gear ? '<p class="pz-hint">' + esc(t(T.gearhint)) + '</p>' : '') + '<div class="pz-chips">';
          for (i = 0; i < chips.length; i++) { k = chips[i]; h += '<button class="btn pz-chip' + (gear[k] ? ' on' : '') + '" data-act="gear" data-i="' + k + '">' + (gear[k] ? '&#10004; ' : '') + esc(t(GEAR[k])) + '</button>'; }
          h += '</div>';
        }
        if (st === 0) {
          h += '<div class="row"><button class="btn big go pz-btn" data-act="did"' + (ready() ? '' : ' disabled') + '>&#10004; ' + esc(t(T.did)) + '</button>' +
            '<button class="btn pz-btn pz-more" data-act="more">' + esc(t(T.more)) + '</button></div>';
        } else if (st === 1) {
          h += '<div class="pz-step"><b>' + esc(t(T.howmany)) + '</b> <button class="btn pz-btn" data-act="minus">&minus;</button>' +
            '<span class="pz-n" id="pzk">' + n + '</span><button class="btn pz-btn" data-act="plus">+1</button>' +
            '<button class="btn pz-btn" data-act="plus5">+5</button> <button class="btn go pz-btn" data-act="okn">OK</button></div>';
        } else {
          h += '<div class="feedback good">' + L(said) + '</div>' + nextBtn();
        }
        el.innerHTML = h;
        if (o.a === 'dance') { playSeq('pzfig', danceList(), o.cfg, inside ? 200 : 230); }
        else { play('pzfig', (inside && o.ia) || o.a || 'idle', m(o.cfg || {}, (inside && o.icfg) || {}), inside ? 200 : 230); }
      }
      function redraw() { draw(); }
      function finish(did) {
        var d = data(), b;
        if (ticker) { window.clearInterval(ticker); ticker = null; }
        log(o.id, did);
        if (did && o.best) {
          b = d.best[o.best] || 0;
          if (n > b) { d.best[o.best] = n; Island.save(); said = t(T.newbest).split('{n}').join(n); }
          else { said = t(T.best).split('{n}').join(n).split('{b}').join(b); }
        } else if (did) { said = o.yes ? t(pair(o.yes)) : t(pick(YES)); }
        else { said = t(pick(NO)); }
        st = 2; redraw();
        Island.say(said);
      }
      api.on('inside', function () { inside = true; redraw(); Island.say(t({ en: o.ien, fil: o.ifil })); });
      api.on('gear', function (b) { var i = +b.getAttribute('data-i'); gear[i] = gear[i] ? 0 : 1; Island.say(t(GEAR[i])); redraw(); });
      api.on('did', function () { if (o.best) { st = 1; redraw(); } else { finish(true); } });
      api.on('more', function () { finish(false); });
      function bump(k) { n = Math.max(0, Math.min(o.max || 99, n + k)); byId('pzk').innerHTML = n; }
      api.on('minus', function () { bump(-1); });
      api.on('plus', function () { bump(1); });
      api.on('plus5', function () { bump(5); });
      api.on('okn', function () { finish(true); });
      api.on('count', function () {
        var k = 0, fil = Island.state.lang === 'fil';
        if (ticker) { window.clearInterval(ticker); }
        function tick() {
          var box = byId('pzn');
          if (!box) { window.clearInterval(ticker); ticker = null; return; }
          k++;
          if (k > o.sec) { window.clearInterval(ticker); ticker = null; box.innerHTML = '&#10004;'; return; }
          box.innerHTML = k;
          if (fil && k <= 10) { Island.say(NUMF[k - 1], 'fil', { say: SAYF[k - 1] }); } else { Island.say(String(k), 'en'); }
        }
        tick();
        ticker = window.setInterval(tick, 1300);
      });
      draw();
    });
  };

  /* check: the coach's safety ritual at the start of a chapter. */
  P.check = function () {
    return scene(function (el, api, L) {
      var on = [0, 0, 0], i, h = '<div class="bubble pz-b"><b class="who">Tala</b>' + L(t(T.check)) + '</div><div class="pz-chips tall">';
      for (i = 0; i < 3; i++) { h += '<button class="btn pz-chip big" id="pzc' + i + '" data-act="chk" data-i="' + i + '"><span class="pz-e">' + CHECK[i].e + '</span>' + esc(t(CHECK[i])) + '</button>'; }
      el.innerHTML = h + '</div>' + nextBtn(true);
      api.on('chk', function (b) {
        var k = +b.getAttribute('data-i');
        on[k] = 1; b.className = 'btn pz-chip big on';
        Island.say(t(CHECK[k]));
        if (on[0] && on[1] && on[2]) { showNext(); }
      });
    });
  };

  /* collect: tap the right things in the story world.
     { who, en, fil, items: [{ e, en, fil, ok, r: [en, fil], g: gear flag }], wear: true (dress a skater) } */
  P.collect = function (o) {
    return scene(function (el, api, L) {
      var items = Island.shuffle(o.items), found = 0, need = 0, i, flags = {}, got = '', hit = [];
      var h = '<div class="bubble pz-b"><b class="who">' + esc(o.who || 'Tala') + '</b>' + L(tt(o)) + '</div>';
      h += o.wear ? '<div class="pz-fig" id="pzfig"></div>' : '<div class="pz-shelf" id="pzshelf">&nbsp;</div>';
      h += '<div class="pz-items">';
      for (i = 0; i < items.length; i++) {
        if (items[i].ok) { need++; }
        h += '<button class="btn pz-item" data-act="item" data-i="' + i + '"><span class="pz-e">' + items[i].e + '</span>' + esc(t(items[i])) + '</button>';
      }
      el.innerHTML = h + '</div><div class="feedback" id="pzfb"></div>' + nextBtn(true);
      if (o.wear) { play('pzfig', 'stance', m({ as: o.as, skates: 1 }, flags), 190); }
      api.on('item', function (b) {
        var k = +b.getAttribute('data-i'), it = items[k], fb = byId('pzfb'), say = it.r ? t(pair(it.r)) : t(T.good);
        if (hit[k]) { return; }
        if (it.ok) {
          hit[k] = 1; found++;
          b.className = 'btn pz-item good';
          fb.className = 'feedback good';
          if (o.wear) { if (it.g) { flags[it.g] = 1; } play('pzfig', 'stance', m({ as: o.as, skates: 1 }, flags), 190); }
          else { got += '<span class="pz-e">' + it.e + '</span>'; byId('pzshelf').innerHTML = got; }
          if (found >= need) { showNext(); }
        } else {
          api.mistake();
          b.className = 'btn pz-item bad';
          fb.className = 'feedback';
        }
        fb.innerHTML = esc(say);
        Island.say(say);
      });
    });
  };

  /* lab: "imagine what would happen if..." - tap each idea and watch it happen.
     { who, en, fil, a: starting move, cfg, opts: [{ en, fil, a, cfg, r: [en, fil], ok }] }
     Trying an idea that does not work is a discovery, not a mistake. */
  P.lab = function (o) {
    return scene(function (el, api, L) {
      var seen = 0, need = 0, i, h = '<div class="bubble pz-b"><b class="who">' + esc(o.who || 'Tala') + '</b>' + L(tt(o)) + '</div>' +
        '<div class="pz-fig" id="pzfig"></div><div class="pz-items">';
      for (i = 0; i < o.opts.length; i++) {
        if (o.opts[i].ok) { need++; }
        h += '<button class="btn pz-item wide" data-act="try" data-i="' + i + '">' + (o.opts[i].e ? '<span class="pz-e">' + o.opts[i].e + '</span>' : '') + esc(t(o.opts[i])) + '</button>';
      }
      el.innerHTML = h + '</div><div class="feedback" id="pzfb"></div>' + nextBtn(true);
      play('pzfig', o.a || 'idle', o.cfg, 190);
      var hit = [];
      api.on('try', function (b) {
        var k = +b.getAttribute('data-i'), op = o.opts[k], fb = byId('pzfb'), say = t(pair(op.r));
        play('pzfig', op.a, m(o.cfg || {}, op.cfg || {}), 190);
        b.className = 'btn pz-item wide ' + (op.ok ? 'good' : 'seen');
        fb.className = 'feedback' + (op.ok ? ' good' : '');
        fb.innerHTML = esc(say);
        Island.say(say);
        if (op.ok && !hit[k]) { hit[k] = 1; seen++; if (seen >= need) { showNext(); } }
      });
    });
  };

  /* simon: watch a pattern of moves, then tap it back.
     { who, en, fil, pads: [{ e, en, fil, a: move }], rounds: [[0, 0, 1], ...], cfg } */
  P.simon = function (o) {
    var sc = scene(function (el, api, L) {
      var round = 0, phase = 0, pos = 0, tok = 0, i;
      var h = '<div class="bubble pz-b"><b class="who">' + esc(o.who || 'Tala') + '</b>' + L(tt(o)) + '</div>' +
        '<div class="pz-fig" id="pzfig"></div><div class="pz-pads">';
      for (i = 0; i < o.pads.length; i++) { h += '<button class="btn pz-pad" id="pzp' + i + '" data-act="pad" data-i="' + i + '"><span class="pz-e">' + o.pads[i].e + '</span>' + esc(t(o.pads[i])) + '</button>'; }
      el.innerHTML = h + '</div><div class="feedback" id="pzfb"></div>' +
        '<div class="row"><button class="btn big go pz-btn" id="pzw" data-act="watch">&#9654; ' + esc(t(T.watch)) + '</button></div>' + nextBtn(true);
      play('pzfig', 'idle', o.cfg, 180);
      function msg(v, good) { var fb = byId('pzfb'); if (fb) { fb.className = 'feedback' + (good ? ' good' : ''); fb.innerHTML = esc(t(v)) + (v === T.turn || v === T.watching ? ' (' + (round + 1) + '/' + o.rounds.length + ')' : ''); } }
      function flash(k) {
        var b = byId('pzp' + k);
        if (!b) { return; }
        b.className = 'btn pz-pad on';
        play('pzfig', o.pads[k].a, o.cfg, 180);
        window.setTimeout(function () { var x = byId('pzp' + k); if (x) { x.className = 'btn pz-pad'; } }, 420);
      }
      api.on('watch', function () {
        var seq = o.rounds[round], k = 0, mine = ++tok;
        if (phase === 1) { return; }
        phase = 1; pos = 0; msg(T.watching);
        byId('pzw').disabled = true;
        function step() {
          if (mine !== tok || !byId('pzfb')) { return; }
          if (k >= seq.length) { phase = 2; msg(T.turn, true); byId('pzw').disabled = false; return; }
          flash(seq[k]); k++;
          window.setTimeout(step, 850);
        }
        window.setTimeout(step, 400);
      });
      api.on('pad', function (b) {
        var k = +b.getAttribute('data-i'), seq = o.rounds[round];
        if (phase === 1 || phase === 3) { return; }
        flash(k);
        Island.say(t(o.pads[k]));
        if (phase !== 2) { return; }
        if (k === seq[pos]) {
          pos++;
          if (pos >= seq.length) {
            round++; pos = 0;
            if (round >= o.rounds.length) { phase = 3; msg(T.good, true); byId('pzw').className = 'hidden'; showNext(); }
            else { phase = 0; msg(T.good, true); }
          }
        } else { api.mistake(); phase = 0; pos = 0; msg(T.again); }
      });
    });
    sc.rounds = o.rounds;
    return sc;
  };

  /* heart: feel your own heartbeat. { en, fil, after: true (asked after moving) } */
  P.heart = function (o) {
    var R1 = o.after ? [
      ['Still slow? Next time, move a little more and feel again.', 'Mabagal pa rin? Sa susunod, gumalaw pa nang kaunti at damhin ulit.'],
      ['Yes! Your heart beats faster to bring air to your muscles.', 'Oo! Bumibilis ang puso para bigyan ng hangin ang katawan mo.']
    ] : [
      ['A calm, slow heart. Let us see what moving does!', 'Kalmado ang puso mo. Tingnan natin kapag gumalaw ka!'],
      ['Fast already? Maybe you are excited!', 'Mabilis na agad? Baka excited ka!']
    ];
    return scene(function (el, api, L) {
      el.innerHTML = '<div class="bubble pz-b"><b class="who">Tala</b>' + L(tt(o)) + '</div><div class="pz-fig" id="pzfig"></div>' +
        '<div class="pz-items"><button class="btn pz-item wide" data-act="beat" data-i="0"><span class="pz-e">&#128034;</span>' + esc(t({ en: 'Slow', fil: 'Mabagal' })) + '</button>' +
        '<button class="btn pz-item wide" data-act="beat" data-i="1"><span class="pz-e">&#128007;</span>' + esc(t({ en: 'Fast', fil: 'Mabilis' })) + '</button></div>' +
        '<div class="feedback good" id="pzfb"></div>' + nextBtn(true);
      play('pzfig', 'heart', { ms: 600 }, 200);
      api.on('beat', function (b) {
        var k = +b.getAttribute('data-i'), say = t(pair(R1[k]));
        play('pzfig', 'heart', { ms: k ? 240 : 800 }, 200);
        byId('pzfb').innerHTML = esc(say);
        Island.say(say);
        showNext();
      });
    });
  };

  /* turns: share the ball fairly. Tap who should get it next. */
  P.turns = function (o) {
    return scene(function (el, api, L) {
      var kids = [{ n: 'Miko', as: 'miko' }, { n: 'Amihan', as: 'amihan' }, { n: t('{name}') }], cnt = [0, 1, 0], has = 1, note = '', good = true, goal = 2;
      function draw() {
        var i, k, dots, fin = cnt[0] >= goal && cnt[1] >= goal && cnt[2] >= goal;
        var h = '<div class="bubble pz-b"><b class="who">Tala</b>' + L(tt(o)) + '</div><div class="pz-kids">';
        for (i = 0; i < 3; i++) {
          dots = '';
          for (k = 0; k < goal; k++) { dots += '<span class="pz-dot' + (k < cnt[i] ? ' on' : '') + '"></span>'; }
          h += '<button class="btn pz-kid' + (has === i ? ' on' : '') + '" data-act="kid" data-i="' + i + '"' + (fin ? ' disabled' : '') + '>' +
            P.still(has === i ? 'toss' : 'idle', { as: kids[i].as, ball: has === i ? 'ball' : 0, sky: 'none' }, 120) + '<b>' + esc(kids[i].n) + '</b><span>' + dots + '</span></button>';
        }
        el.innerHTML = h + '</div><div class="feedback' + (good ? ' good' : '') + '">' + esc(note) + '</div>' + nextBtn(!fin);
      }
      api.on('kid', function (b) {
        var i = +b.getAttribute('data-i'), mn = Math.min(cnt[0], cnt[1], cnt[2]), w;
        if (cnt[i] === mn) {
          cnt[i]++; has = i; good = true;
          note = (cnt[0] >= goal && cnt[1] >= goal && cnt[2] >= goal) ?
            t({ en: 'Everyone had 2 turns. That is fair!', fil: 'Lahat ay nakadalawang beses. Patas iyan!' }) :
            t({ en: 'Good pass to ', fil: 'Magandang pasa kay ' }) + kids[i].n + '!';
        } else {
          api.mistake(); good = false;
          w = cnt[0] === mn ? 0 : (cnt[1] === mn ? 1 : 2);
          note = kids[w].n + t({ en: ' is still waiting for a turn.', fil: ' ay naghihintay pa ng pagkakataon.' });
        }
        draw();
        Island.say(note);
      });
      draw();
    });
  };

  /* cheer: build your own cheer. It is saved and used later as {cheer}. */
  P.cheer = function (o) {
    return scene(function (el, api, L) {
      var d = data(), c = [-1, -1, -1];
      function draw() {
        var r, i, v, fin = c[0] >= 0 && c[1] >= 0 && c[2] >= 0;
        var h = '<div class="bubble pz-b"><b class="who">Amihan</b>' + L(tt(o)) + '</div><div class="pz-mid"><div class="pz-fig" id="pzfig"></div><div class="pz-rows">';
        for (r = 0; r < 3; r++) {
          h += '<div class="pz-crow">';
          for (i = 0; i < 3; i++) {
            v = CHEER[r][i];
            h += '<button class="btn pz-cbtn' + (c[r] === i ? ' on' : '') + '" data-act="ch" data-r="' + r + '" data-i="' + i + '">' + (r === 2 ? v.e + ' ' + esc(t(v)) : esc(v)) + '</button>';
          }
          h += '</div>';
        }
        h += '</div></div>';
        if (fin) { h += '<div class="feedback good">' + L(CHEER[0][c[0]] + ' ' + CHEER[1][c[1]]) + '</div>'; }
        else { h += '<p class="pz-hint">' + esc(t(T.cheerTap)) + '</p>'; }
        el.innerHTML = h + nextBtn(!fin);
        play('pzfig', c[2] >= 0 ? CHEER[2][c[2]].a : 'idle', null, 190);
      }
      api.on('ch', function (b) {
        var r = +b.getAttribute('data-r'), i = +b.getAttribute('data-i');
        c[r] = i;
        if (c[0] >= 0 && c[1] >= 0 && c[2] >= 0) { d.cheer = c.slice(0); Island.save(); Island.say(CHEER[0][c[0]] + ' ' + CHEER[1][c[1]], 'en'); }
        else if (r < 2) { Island.say(CHEER[r][i], 'en'); }
        draw();
      });
      draw();
    });
  };

  /* band: choose the team colour. Everyone's figure wears it as a headband from then on. */
  P.band = function (o) {
    return scene(function (el, api, L) {
      var d = data(), i, cols = ['#e05a7a', '#2f9bd6', '#3fa66b', '#e8853a', '#7b5cc4', '#ffb629'];
      var h = '<div class="bubble pz-b"><b class="who">' + esc(o.who || 'Tala') + '</b>' + L(tt(o)) + '</div><div class="pz-fig" id="pzfig"></div><div class="pz-items">';
      for (i = 0; i < cols.length; i++) { h += '<button class="dot pz-col" style="background:' + cols[i] + '" data-act="col" data-i="' + i + '"></button>'; }
      el.innerHTML = h + '</div>' + nextBtn(!d.band);
      play('pzfig', 'cheer', null, 210);
      api.on('col', function (b) { d.band = cols[+b.getAttribute('data-i')]; Island.save(); play('pzfig', 'cheer', null, 210); showNext(); });
    });
  };

  /* dance: put four moves in a row to make a dance. It is saved; a quest with a: 'dance' plays it. */
  P.dance = function (o) {
    return scene(function (el, api, L) {
      var d = data(), seq = [];
      function draw() {
        var i, h = '<div class="bubble pz-b"><b class="who">' + esc(o.who || 'Amihan') + '</b>' + L(tt(o)) + '</div><div class="pz-fig" id="pzfig"></div><div class="slots">';
        for (i = 0; i < 4; i++) { h += '<button class="slot pz-slot' + (seq[i] !== undefined ? ' full' : '') + '" data-act="undo">' + (seq[i] !== undefined ? DANCE[seq[i]].e : '&nbsp;') + '</button>'; }
        h += '</div><div class="pz-pads">';
        for (i = 0; i < DANCE.length; i++) { h += '<button class="btn pz-pad small" data-act="mv" data-i="' + i + '"><span class="pz-e">' + DANCE[i].e + '</span>' + esc(t(DANCE[i])) + '</button>'; }
        el.innerHTML = h + '</div>' + nextBtn(seq.length < 4);
        if (seq.length === 4) { playSeq('pzfig', danceList(), null, 180); } else { play('pzfig', seq.length ? DANCE[seq[seq.length - 1]].a : 'idle', null, 180); }
      }
      api.on('mv', function (b) {
        var i = +b.getAttribute('data-i');
        if (seq.length >= 4) { return; }
        seq.push(i); Island.say(t(DANCE[i]));
        if (seq.length === 4) { d.dance = seq.slice(0); Island.save(); }
        draw();
      });
      api.on('undo', function () { if (seq.length) { seq.pop(); draw(); } });
      draw();
    });
  };

  /* ---------- the plaza itself: lanterns for chapters, flags for real practice days ---------- */
  function pano(lit, days) {
    var on = lit > 0, i, x, y, u, s, cols = ['#e05a7a', '#2f9bd6', '#3fa66b', '#e8853a', '#7b5cc4', '#ffb629'];
    var spots = [[70, 132], [322, 134], [112, 142], [286, 144], [48, 148], [352, 146], [140, 130], [262, 130], [92, 154], [308, 156], [168, 150], [236, 152], [20, 136], [380, 134], [128, 158], [272, 158]];
    var me = look();
    function palm(px) {
      return '<path d="M' + px + ' 122 Q' + (px + 4) + ' 90 ' + px + ' 62" stroke="' + (on ? '#8a5a2b' : '#999') + '" stroke-width="5" fill="none"/>' +
        '<path d="M' + px + ' 62 q-22 -8 -30 8 M' + px + ' 62 q22 -8 30 8 M' + px + ' 62 q-12 -22 -26 -12 M' + px + ' 62 q12 -22 26 -12" stroke="' + (on ? '#3fa66b' : '#aaa') + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
    }
    function person(px, py, col, skin, k) {
      return '<g transform="translate(' + px + ' ' + py + ') scale(' + k + ')"><path d="M-6 17 Q-6 5 0 5 Q6 5 6 17 Z" fill="' + col + '"/><circle cx="0" cy="0" r="5.5" fill="' + skin + '"/></g>';
    }
    s = '<svg class="pz-pano" viewBox="0 0 400 176"><rect width="400" height="176" rx="14" fill="' + (on ? '#bfe8f7' : '#d5d9dc') + '"/>' +
      ci([356, 44], 15, on ? '#ffd84d' : '#e9e9e9') + palm(34) + palm(370) +
      '<rect x="156" y="78" width="88" height="46" fill="' + (on ? '#f7ecc9' : '#c9c9c9') + '"/><path d="M144 80 L200 50 L256 80 Z" fill="' + (on ? '#e05a7a' : '#a9a9a9') + '"/>' +
      '<path d="M0 120 H400 V162 Q400 176 386 176 H14 Q0 176 0 162 Z" fill="' + (on ? '#ecd9a0' : '#c4c4c0') + '"/>' +
      '<path d="M10 12 Q200 44 390 12" stroke="#777" stroke-width="1.5" fill="none"/>';
    for (i = 0; i < Math.min(days, 15); i++) {
      x = 22 + i * 25.4; u = (x - 10) / 380; y = 12 + 64 * u * (1 - u);
      s += '<path d="M' + r1(x - 7) + ' ' + r1(y) + ' L' + r1(x + 7) + ' ' + r1(y) + ' L' + r1(x) + ' ' + r1(y + 14) + ' Z" fill="' + cols[i % 6] + '"/>';
    }
    for (i = 0; i < 8; i++) {
      x = 28 + i * 49;
      s += '<path d="M' + x + ' 126 V104" stroke="#6b6b6b" stroke-width="3"/>' + (i < lit ? ci([x, 99], 12, 'rgba(255,200,60,0.4)') : '') + ci([x, 99], 7, i < lit ? '#ffb629' : '#8f979c');
    }
    for (i = 0; i < Math.min(lit * 2, spots.length); i++) { s += person(spots[i][0], spots[i][1], cols[(i * 5 + 1) % 6], SKINS[i % 3], 1); }
    for (i = 8; i < Math.min(lit, 14); i++) { x = 96 + (i - 8) * 42; s += '<path d="M' + x + ' 30 l5 -11 l5 11 l12 1 l-9 8 l3 12 l-11 -7 l-11 7 l3 -12 l-9 -8 Z" fill="#ffd84d" stroke="#e0a100" stroke-width="1" transform="scale(0.6) translate(' + r1(x * 0.667) + ' 30)"/>'; }
    return s + person(200, 138, me.shirt, me.skin, 1.5) + '</svg>';
  }
  function litNow(n) { return Math.max(Island.chaptersDone('plaza'), n || 0); }

  /* view: look at the plaza. { who, lit: lanterns to show at least, en, fil } */
  P.view = function (o) {
    return scene(function (el, api, L) {
      el.innerHTML = pano(litNow(o.lit), totals().days) + '<div class="bubble pz-b">' + (o.who ? '<b class="who">' + esc(o.who) + '</b>' : '') + L(tt(o)) + '</div>' + nextBtn();
    });
  };

  /* book: the coach's notebook closes each chapter with the real practice log.
     { lit, en, fil (optional closing line), medal: true } */
  P.book = function (o) {
    return scene(function (el, api, L) {
      var d = data(), tot = totals(), k, tala, h;
      function row(icon, label, val) { return '<div class="pz-rowb"><span class="pz-e">' + icon + '</span>' + L(label + ': ' + val, 'left') + '</div>'; }
      h = pano(litNow(o.lit), tot.days).replace('pz-pano', 'pz-pano small') + '<div class="pz-book"><b class="who">' + (o.medal ? '&#127942; ' : '&#128211; ') + esc(t(T.book)) + '</b>' +
        row('&#128197;', t(T.days), tot.days) + row('&#10004;', t(T.done), tot.did) + row('&#127793;', t(T.prac), tot.prac);
      for (k in BESTS) { if (BESTS.hasOwnProperty(k) && d.best[k]) { h += row('&#11088;', t(BESTS[k]), d.best[k]); } }
      tala = (o.en && tot.did > 0) ? tt(o) : (tot.did === 0 ? t(T.tala0) : (tot.days < 2 ? t(T.tala1) : t(T.talaN).split('{n}').join(tot.days)));
      el.innerHTML = h + '</div><div class="bubble pz-b"><b class="who">Tala</b>' + L(tala) + '</div>' + nextBtn();
    });
  };

  /* faces for story scenes */
  var lolo = Island.heroSvg({ skin: 1, shirt: 5, hair: 0 }, 150).split('#2b1b12').join('#c9c9c9').replace('</svg>', '<path d="M40 55 Q50 49 60 55 Q50 60 40 55 Z" fill="#eee"/></svg>');
  P.art = {
    lolo: lolo,
    miko: Island.heroSvg({ skin: 2, shirt: 1, hair: 0 }, 150),
    amihan: Island.heroSvg({ skin: 1, shirt: 2, hair: 2 }, 150),
    e: Island.art.emoji
  };

  Island.plaza = P;
}());
