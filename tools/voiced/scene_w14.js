useDay();
const TAG = "DAD FASHION WEEK";
// 0 fashion week dad collection | 1 look one jacket 1994 | 2 look two scarf | 3 look three wet | 4 mom buys new jacket | 5 closet with tags | 6 (dad) special occasions | 7 wcyd
const END = LE(7) + .05;
const CAP_OPTS = { capY: 1330, darkHeader: true };
function sceneInit() { letterboxB(); }
const SCENE_SVG = `<g id="sA"></g><rect id="flash" width="1080" height="1920" fill="#FFF6D8" opacity="0"/>`;
function dadJ(o = {}) { return `${dadB2(Object.assign({ eyes: 'narrow' }, o))}<g transform="translate(0 -205)">${jacketB(0, 0, .62, o.wet ? '#3E3D33' : '#5B5A4A')}</g>${o.scarf ? `<path d="M-40 -420h80v40h-80zM10 -390h30v120h-30z" fill="${PB.red}"/>` : ''}${o.wet ? [-40, 0, 40, -20, 30].map((x, i) => `<path d="M${x} ${-380 + i * 40}q-8 16 0 22q8-6 0-22z" fill="#4DA8FF"/>`).join('') : ''}`; }
function runway(t, k, loop) {
  const t0 = k ? L(k) : 0, u = cl((t - t0) / 2.2);
  let s = `<rect width="1080" height="1920" fill="#2A1A3A"/><path d="M440 330h200l420 1600h-1040z" fill="#4A3560"/><path d="M500 330h80l200 1600h-480z" fill="#FFD23D" opacity=".12"/>`;
  for (let i = 0; i < 12; i++) { const x = i < 6 ? 60 + i * 50 : 760 + (i - 6) * 50, y = 900 + (i % 6) * 110; s += `<circle cx="${x}" cy="${y}" r="34" fill="#1A1028"/>`; if (Math.floor(t * 7 + i * 3) % 9 === 0) s += `<circle cx="${x}" cy="${y - 20}" r="40" fill="#fff" opacity=".9"/>`; }
  const sc = .8 + .6 * u; s += `<g transform="translate(540 ${1120 + 420 * u}) scale(${sc})">${dadJ({ scarf: k === 2, wet: k === 3 })}</g>`;
  if (k === 3) for (let i = 0; i < 40; i++) s += `<path d="M${(i * 97 + t * 300) % 1080} ${(i * 173 + t * 900) % 1920}l-8 30" stroke="#8FD3F4" stroke-width="4"/>`;
  if (!loop && !k) s += bigTitle('DAD FASHION WEEK', 560, pop(t, W(0, 1)), PB.gold, 72, -3);
  if (k) s += pill(['', 'LOOK 1: SINCE 1994', 'LOOK 2: + SCARF', 'LOOK 3: WET'][k], 540, 520, pop(t, W(k, 1)), -3, '#fff');
  return s;
}
function gift(t) {
  let s = roomB({ wall: '#FF9F68', win: true });
  s += `<g transform="translate(330 1545) scale(1.35)">${momB({ eyes: 'normal', mouth: 'smile', arms: 'point' })}</g>` + `<g transform="translate(520 1250)">${jacketB(0, 0, .7, PB.blue, true)}</g>`;
  s += `<g transform="translate(820 1545) scale(-1.35 1.35)">${dadJ({ eyes: 'shock' })}</g>` + pill('NEW JACKET', 520, 760, pop(t, W(4, 5)), -3, PB.gold);
  return s;
}
function closet(t) {
  let s = `<rect width="1080" height="1920" fill="#FFD35C"/><rect x="200" y="420" width="680" height="1100" fill="#8A5A3A"/><rect x="240" y="460" width="600" height="1020" fill="#5A3A26"/><path d="M260 560h560" stroke="#C9CCD6" stroke-width="10"/>`;
  s += `<g transform="translate(540 960)">${jacketB(0, 0, 1.0, PB.blue, true)}</g><path d="M540 610v-50" stroke="#C9CCD6" stroke-width="8"/>`;
  for (let i = 0; i < 12; i++) s += `<circle cx="${280 + (i * 53) % 560}" cy="${520 + (i * 97) % 900}" r="4" fill="#fff" opacity=".4"/>`;
  s += pill('TAGS: STILL ON', 540, 1230, pop(t, W(5, 9)), -3, PB.red, PB.white);
  return s;
}
function sceneRender(t) {
  DARK = true;
  const c = [L(1), L(2), L(3), L(4), L(5), L(6), L(7)].map(x => x - .05);
  let h;
  if (t < c[0]) h = runway(t, 0); else if (t < c[1]) h = runway(t, 1); else if (t < c[2]) h = runway(t, 2); else if (t < c[3]) h = runway(t, 3);
  else if (t < c[4]) h = gift(t); else if (t < c[5]) h = closet(t);
  else if (t < c[6]) h = runway(L(6) + 2.2 - (t - L(6)) * 0, 1, true) + pill('FOR SPECIAL OCCASIONS', 540, 520, pop(t, W(6, 3)), -3, PB.gold);
  else h = runway(t - L(7) + .2, 0, true);
  setHTML('sA', h); setHTML('ovl', '');
  $('flash').setAttribute('opacity', t < .15 ? (1 - t / .15) * .85 : 0);
  const [ax, ay] = shake(t, W(5, 9), .35, 12);
  camera({ s: 1 + .06 * (1 - eo(cl(t / .5))), dx: ax, dy: ay });
}
function sfxEvents() {
  return { end: END, trombone: LE(7) + .12, style: 'B', bed: 'show', bpm: 120, events: [['hit', 0.02], ['pop', W(0, 1)], ['hit', L(1) - .05], ['click', L(1) + .3], ['hit', L(2) - .05], ['click', L(2) + .3], ['hit', L(3) - .05], ['whoosh', L(3)], ['hit', L(4) - .05], ['ding', W(4, 5)], ['hit', L(5) - .05], ['thud', W(5, 9)], ['hit', L(6) - .05], ['hit', L(7) - .05], ['wipe', END]] };
}
