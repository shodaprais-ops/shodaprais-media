useDay();
const TAG = "THE STOVE";
// 0 on the road 40 km | 1 mom goes quiet | 2 (mom) stove? | 3 U-turn | 4 stove off iron off lights off | 5 back on road 40 km | 6 (mom) lock the door? | 7 wcyd
const END = LE(7) + .05;
const CAP_OPTS = { capY: 1330, darkHeader: true };
function sceneInit() { letterboxB(); }
const SCENE_SVG = `<g id="sA"></g><rect id="flash" width="1080" height="1920" fill="#FFF6D8" opacity="0"/>`;
function road(t, km) {
  const off = (t * 500) % 600;
  let s = `<rect width="1080" height="1920" fill="#8FD3F4"/><circle cx="820" cy="560" r="90" fill="#FFF1A8"/>`;
  for (let i = -1; i < 3; i++) s += `<path d="M${i * 600 - off * .4} 1060q150-260 300-60q150-200 300 60z" fill="#6BC48A"/>`;
  s += `<rect y="1050" width="1080" height="880" fill="#5A5A66"/>`;
  for (let i = -1; i < 6; i++) s += `<rect x="${i * 220 - off % 220}" y="1240" width="120" height="16" fill="#fff"/>`;
  for (let i = -1; i < 4; i++) { const x = i * 400 - off * .9 % 400 + 200; s += `<rect x="${x - 10}" y="880" width="20" height="170" fill="#6B4430"/><circle cx="${x}" cy="860" r="70" fill="#2FA36B"/>`; }
  s += `<g transform="translate(540 ${1200 + 4 * Math.sin(t * 20)})">${carB(0, 0, 1.3, PB.red)}<circle cx="-110" cy="-230" r="30" fill="${PB.skin}"/><circle cx="60" cy="-230" r="30" fill="${PB.skin}"/><path d="M45 -256q15-14 30 0" fill="#3A2418"/></g>`;
  s += `<g transform="translate(90 420)"><rect width="330" height="96" rx="12" fill="#121212" opacity=".85"/><text x="165" y="66" text-anchor="middle" class="u8" font-size="44" fill="${PB.gold}">${km} KM</text></g>`;
  return s;
}
function momEyes(t, alarm) {
  let s = `<rect width="1080" height="1920" fill="${alarm ? '#7A1A10' : '#3F3A78'}"/>` + eyesB(0, 980, t, { stache: false, look: 0 }) + `<path d="M0 0h1080v140q-540-90-1080 0z" fill="#3A2418"/>`;
  s += `<rect y="980" width="1080" height="940" fill="${alarm ? PB.red : '#2B275A'}"/>`;
  if (alarm && Math.floor(t * 4) % 2) s += `<rect width="1080" height="1920" fill="${PB.red}" opacity=".25"/>`;
  return s;
}
function uturn(t) {
  const u = eio(cl((t - L(3)) / .9)); const a = Math.PI * u;
  let s = `<rect width="1080" height="1920" fill="#6BC48A"/><path d="M300 330v1600M780 330v1600" stroke="#5A5A66" stroke-width="160"/><path d="M300 1100q0-260 240-260t240 260" stroke="#5A5A66" stroke-width="160" fill="none"/>`;
  const x = 540 - 240 * Math.cos(a), y = 1100 - 260 * Math.sin(a);
  s += `<g transform="translate(${u < .01 ? 300 : x} ${u < .01 ? 1300 : y}) rotate(${-90 + 180 * u})"><rect x="-50" y="-90" width="100" height="180" rx="20" fill="${PB.red}"/><rect x="-40" y="-60" width="80" height="50" fill="#BFE3F0"/></g>`;
  s += bigTitle('U-TURN', 560, pop(t, L(3) - .05), '#fff', 140, -4);
  return s;
}
function check(t) {
  let s = kitchenB('#FF9F68') + stoveB(300, 1290, 1.0);
  [['STOVE', W(4, 2)], ['IRON', W(4, 5)], ['LIGHTS', W(4, 8)]].forEach(([lb, tt], i) => { const p = pop(t, tt - .05); s += `<g transform="translate(560 ${700 + i * 130}) scale(${p})"><rect width="420" height="100" rx="16" fill="#fff"/><text x="30" y="66" class="u8" font-size="42" fill="${PB.hair}">${lb}</text><text x="390" y="70" text-anchor="end" class="u8" font-size="56" fill="#2FA36B">✓</text></g>`; });
  s += pill('ALL OFF', 330, 455, pop(t, W(4, 8)), -3, '#7AD08F');
  return s;
}
function sceneRender(t) {
  DARK = true;
  const c = [L(1), L(3), L(4), L(5), L(6), L(7)].map(x => x - .05);
  const h = t < c[0] ? road(t, 40) : t < c[1] ? momEyes(t, false) + (t >= L(2) - .05 ? pill('THE STOVE?!', 540, 1200, pop(t, W(2, 5)), -3, PB.red, PB.white) : '') : t < c[2] ? uturn(t) : t < c[3] ? check(t) : t < c[4] ? road(t, 40) : t < c[5] ? momEyes(t, true) + pill('THE DOOR?!', 540, 1200, pop(t, W(6, 4)), -3, PB.gold) : road(t - L(7) + .2, 40);
  setHTML('sA', h); setHTML('ovl', '');
  $('flash').setAttribute('opacity', t < .15 ? (1 - t / .15) * .85 : 0);
  const [ax, ay] = shake(t, W(2, 5), .4, 16), [bx, by] = shake(t, L(6) - .05, .5, 20);
  camera({ s: 1 + .06 * (1 - eo(cl(t / .5))), dx: ax + bx, dy: ay + by });
}
function sfxEvents() {
  return { end: END, trombone: LE(7) + .12, style: 'B', bed: 'tense', bpm: 96, events: [['hit', 0.02], ['whoosh', .3], ['hit', L(1) - .05], ['riser', L(2) - .9], ['hit', W(2, 5)], ['brass', W(2, 5)], ['hit', L(3) - .05], ['whoosh', L(3)], ['hit', L(4) - .05], ['ding', W(4, 2)], ['ding', W(4, 5)], ['ding', W(4, 8)], ['hit', L(5) - .05], ['hit', L(6) - .05], ['brass', W(6, 4)], ['hit', L(7) - .05], ['wipe', END]], mute: [[L(1) - .05, L(2) - .3]] };
}
