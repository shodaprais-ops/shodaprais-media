useDay(); PB.night2 = '#B9A2FF';
const TAG = "THE MAYO CRISIS";
// 0 hook (Dec 30, no mayo) | 1 deadline tomorrow | 2 shop one sold out | 3 shop two sold out | 4 shop five, last jar | 5 two dads one jar | 6 he wins | 7 (grandma) Why? I made three kilos | 8 loop
const END = LE(8) + .05;
const CAP_OPTS = { capY: 1330, darkHeader: true };
function sceneInit() { letterboxB(); }
const SCENE_SVG = `<g id="sA"></g><rect id="flash" width="1080" height="1920" fill="#FFF6D8" opacity="0"/>`;
function fridge(t) {
  const z = t >= W(0, 6) - .1 ? 1 + .25 * eio(cl((t - W(0, 6) + .1) / .6)) : 1 + .03 * t;
  let s = `<rect y="300" width="1080" height="1330" fill="#FFD35C"/><rect x="140" y="380" width="800" height="1160" fill="#EEF4F6"/><rect x="540" y="380" width="400" height="1160" fill="#D5E0E6"/>
  <circle cx="540" cy="700" r="420" fill="#fff" opacity=".35" filter="url(#glow)"/>`;
  [640, 900, 1160].forEach(y => s += `<rect x="160" y="${y}" width="760" height="14" fill="#B9C8D0"/>`);
  s += `<rect x="200" y="520" width="140" height="120" fill="${PB.red}"/><rect x="380" y="560" width="90" height="80" fill="#F2E6C4"/><rect x="700" y="500" width="110" height="140" fill="#7AD08F"/>
  <rect x="200" y="790" width="120" height="110" fill="${PB.mustard}"/><ellipse cx="420" cy="880" rx="30" ry="20" fill="#F7F1E4"/><ellipse cx="480" cy="880" rx="30" ry="20" fill="#F7F1E4"/><rect x="740" y="760" width="130" height="140" fill="${PB.blue}"/>
  <rect x="220" y="1040" width="200" height="120" fill="#C98A5A"/><rect x="700" y="1020" width="160" height="140" fill="${PB.plum}"/>`;
  s += `<rect x="500" y="770" width="140" height="130" rx="14" fill="none" stroke="${t >= W(0, 7) ? PB.red : '#9AAAB2'}" stroke-width="8" stroke-dasharray="20 14"/><text x="570" y="860" text-anchor="middle" class="u8" font-size="64" fill="${t >= W(0, 7) ? PB.red : '#9AAAB2'}">?</text>`;
  s += pill('DEC 30', 400, 500, pop(t, W(0, 0)), -3, PB.gold);
  s += pill('MAYO: 0', 570, 1000, pop(t, W(0, 7)), 4, PB.red, PB.white);
  return `<g transform="translate(570 840) scale(${z}) translate(-570 -840)">${s}</g>`;
}
function kitchen(t, k) {
  let s = roomB({ wall: '#B9A2FF', win: true, tree: k === 7 });
  s += `<rect x="300" y="1300" width="480" height="36" fill="#6B4A36"/><rect x="320" y="1336" width="24" height="210" fill="#4E3526"/><rect x="736" y="1336" width="24" height="210" fill="#4E3526"/>`;
  s += `<path d="M380 1300q160 -10 320 0q-20 90-160 92q-140-2-160-92z" fill="${PB.white}"/><path d="M540 1300q80 -5 160 0q-20 90-160 92z" fill="${PB.whiteS}"/>`;
  for (let i = 0; i < 18; i++) s += `<rect x="${400 + (i * 53) % 270}" y="${1270 + (i * 17) % 30}" width="22" height="22" fill="${[PB.green, '#F2B33D', '#E6C9A0', PB.red][i % 4]}"/>`;
  if (k === 1) {
    s += shadowB(200) + `<g transform="translate(200 1545) scale(1.25)">${momB({ arms: 'point', eyes: 'narrow' })}</g>`;
    s += shadowB(880) + `<g transform="translate(880 1545) scale(-1.3 1.3)">${dadB2({ eyes: 'shock' })}</g>`;
    s += pill('RUSSIAN SALAD', 540, 760, pop(t, W(1, 0)), -3, PB.white);
  } else {
    s += shadowB(200) + `<g transform="translate(200 1545) scale(1.15)">${grandmaB({ arms: 'hold' })}</g>`;
    const bp = pop(t, W(7, 2) - .05);
    s += `<g transform="translate(430 1545) scale(${bp})"><path d="M-110 -170h220l-20 200h-180z" fill="#DADDE3"/><path d="M0 -170h110l-20 200h-90z" fill="#B7BBC6"/><path d="M-110 -170q110 -90 220 0" fill="none" stroke="#7C8090" stroke-width="8"/><rect x="-80" y="-120" width="160" height="90" fill="${PB.white}"/><text y="-84" text-anchor="middle" class="u8" font-size="22" fill="${PB.hair}">HOMEMADE</text><text y="-48" text-anchor="middle" class="u8" font-size="22" fill="${PB.red}">MAYO 3 KG</text></g>`;
    s += shadowB(880) + `<g transform="translate(880 1545) scale(-1.3 1.3)">${dadB2({ eyes: 'shock', mouth: 'open' })}</g>` + jarB(720, 1260, .55);
    if (t >= W(7, 3)) s += pill('3 KILOS.', 560, 760, pop(t, W(7, 3)), -4, PB.red, PB.white);
  }
  return s;
}
function shop(t, k, n) {
  let s = `<rect y="300" width="1080" height="1330" fill="#3B4A9A"/>`;
  for (let i = 0; i < 40; i++) s += `<circle cx="${(i * 137 + t * 40 * (1 + i % 3)) % 1080}" cy="${330 + ((i * 211) + t * 120 * (1 + i % 2)) % 1260}" r="${3 + i % 3}" fill="#fff" opacity=".6"/>`;
  s += `<rect x="120" y="560" width="840" height="760" fill="#3A2E4A"/><rect x="540" y="560" width="420" height="760" fill="#2C2238"/><rect x="200" y="680" width="680" height="520" fill="#F4E9C8" opacity=".9"/>
  <rect x="160" y="470" width="760" height="110" fill="${PB.red}"/><text x="540" y="545" text-anchor="middle" class="u8" font-size="54" fill="${PB.white}">SHOP ${n}</text>`;
  [820, 980, 1140].forEach(y => { s += `<rect x="220" y="${y}" width="640" height="10" fill="#B59D6E"/>`; for (let i = 0; i < 6; i++) s += i % 2 ? `<rect x="${240 + i * 105}" y="${y - 70}" width="60" height="70" fill="none" stroke="#C9B48A" stroke-width="4" stroke-dasharray="10 8"/>` : `<rect x="${240 + i * 105}" y="${y - 70}" width="60" height="70" fill="${[PB.green, PB.blue, PB.mustard][i % 3]}"/>`; });
  s += `<rect y="1320" width="1080" height="300" fill="#2C356F"/>` + shadowB(820, 200) + `<g transform="translate(820 1545) scale(-1.2 1.2)">${dadB2({ eyes: t >= W(k, 2) ? 'shock' : 'narrow' })}</g>`;
  s += `<g transform="translate(470 960) rotate(-12) scale(${pop(t, W(k, 2) - .05, .35)})"><rect x="-230" y="-60" width="460" height="120" fill="none" stroke="${PB.red}" stroke-width="12"/><text y="26" text-anchor="middle" class="u8" font-size="72" fill="${PB.red}">SOLD OUT</text></g>`;
  return s;
}
function lastJar(t) {
  let s = `<rect y="300" width="1080" height="1330" fill="#07080F"/><path d="M460 300h160l260 1000h-680z" fill="${PB.gold}" opacity=".14"/>`;
  s += `<rect x="200" y="1200" width="680" height="16" fill="#5A4A30"/>` + jarB(540, 1200, 1.5, eo(cl((t - W(4, 2)) / .5)));
  s += pill('SHOP 5', 400, 455, pop(t, L(4)), -3, PB.gold);
  if (t >= W(4, 3)) s += pill('LAST JAR', 540, 620, pop(t, W(4, 3)), 3, PB.white);
  return s;
}
function duel(t) {
  let s = `<rect y="300" width="1080" height="1330" fill="#000"/>` + eyesB(330, 560, t, { look: 18 }) + `<g transform="translate(0 1930) scale(1 -1)"><g transform="translate(1080 0) scale(-1 1)">${eyesB(330, 560, t, { skin: '#C9875E', skinS: '#9C6140', look: 18 })}</g></g>`;
  s += `<rect y="890" width="1080" height="150" fill="#000"/>` + jarB(540, 1035, .72 * pop(t, W(5, 2) - .05), 1);
  s += `<g transform="translate(540 965) scale(${Math.max(0, pop(t, W(5, 0) - .05, .4) - pop(t, W(5, 2) - .15, .3))}) rotate(-6)"><rect x="-90" y="-56" width="180" height="112" fill="${PB.red}"/><text y="34" text-anchor="middle" class="u8" font-size="88" fill="${PB.white}">VS</text></g>`;
  return s;
}
function hero(t) {
  let s = `<rect y="300" width="1080" height="1330" fill="${PB.night}"/>`; let r = '';
  for (let i = 0; i < 14; i++) { const a = i / 14 * 360 + t * 12; r += `<path d="M540 800L${540 + 1400 * Math.cos((a - 4) * Math.PI / 180)} ${800 + 1400 * Math.sin((a - 4) * Math.PI / 180)}L${540 + 1400 * Math.cos((a + 4) * Math.PI / 180)} ${800 + 1400 * Math.sin((a + 4) * Math.PI / 180)}z" fill="${PB.gold}"/>`; }
  s += `<g opacity=".16">${r}</g><rect y="1480" width="1080" height="150" fill="${PB.floor}"/>`;
  s += `<g transform="translate(540 1560) scale(1.6)">${dadB2({ arms: 'up', eyes: 'closed', mouth: 'open' })}</g>` + jarB(540, 560, .9, 1);
  s += pill('VICTORY', 280, 600, pop(t, W(6, 1)), -3, PB.gold);
  return s;
}
function timerTxt(t) {
  if (t < W(1, 2) - .05 || t >= L(7) - .05) return null;
  if (t >= L(6) - .05) return ['✓ MAYO', '#7AD08F', PB.hair];
  const h = Math.max(2, Math.round(lerp(24, 2, cl((t - W(1, 2)) / (L(6) - W(1, 2))))));
  return [`SALAD IN ${h}H`, h <= 4 && Math.floor(t * 4) % 2 === 0 ? PB.red : PB.white, h <= 4 && Math.floor(t * 4) % 2 === 0 ? PB.white : PB.hair];
}
function overlay(t) {
  if (t >= L(8) - .05) return '';
  let s = progB(t, [[L(2), '1'], [L(3), '2'], [L(4), '5'], [L(7), '?']], L(8) - .05);
  const tm = timerTxt(t); if (tm) s += pill(tm[0], 830, 430, pop(t, W(1, 2) - .05), 3, tm[1], tm[2]);
  return s;
}
function sceneRender(t) {
  DARK = true;
  const c = [L(1), L(2), L(3), L(4), L(5), L(6), L(7), L(8)].map(x => x - .05);
  let h;
  if (t < c[0]) h = fridge(t);
  else if (t < c[1]) h = kitchen(t, 1);
  else if (t < c[2]) h = shop(t, 2, 1);
  else if (t < c[3]) h = shop(t, 3, 2);
  else if (t < c[4]) h = lastJar(t);
  else if (t < c[5]) h = duel(t);
  else if (t < c[6]) h = hero(t);
  else if (t < c[7]) h = kitchen(t, 7);
  else h = fridge(t - L(8) + .2);
  setHTML('sA', h); setHTML('ovl', overlay(t));
  $('flash').setAttribute('opacity', Math.max(t < .15 ? 1 - t / .15 : 0, t >= L(6) - .05 ? .7 * (1 - cl((t - L(6) + .05) / .35)) : 0));
  const [ax, ay] = shake(t, W(0, 7), .35, 12), [bx, by] = shake(t, W(5, 0) - .05, .45, 20), [cx, cy] = shake(t, L(6) - .05, .45, 16);
  camera({ s: 1 + .06 * (1 - eo(cl(t / .5))), dx: ax + bx + cx, dy: ay + by + cy });
}
function sfxEvents() {
  return { end: END, trombone: LE(8) + .12, style: 'B', bpm: 84, events: [['hit', 0.02], ['pop', W(0, 0)], ['click', W(0, 3)], ['hit', W(0, 7)], ['hit', L(1) - .05], ['pop', W(1, 0)], ['pop', W(1, 2)], ['hit', L(2) - .05], ['thud', W(2, 2)], ['hit', L(3) - .05], ['thud', W(3, 2)], ['riser', L(4) - 1.1], ['hit', L(4) - .05], ['ding', W(4, 3)], ['hit', W(5, 0) - .05], ['taiko', W(5, 2)], ['hit', L(6) - .05], ['brass', L(6) - .05], ['hit', L(7) - .05], ['thud', W(7, 2)], ['pop', W(7, 3)], ['hit', L(8) - .05], ['wipe', END]],
    mute: [[L(4) - .3, L(4) + .4], [L(7) - .1, L(8) - .1]] };
}
