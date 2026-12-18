useDay(); PB.night2 = '#FF9F68';
const TAG = "THE TRAVELLING GIFT";
// 0 hook | 1 Jan aunt->mom | 2 Mar mom->neighbor | 3 Jun neighbor->grandma | 4 Sep grandma->wedding | 5 Dec aunt opens | 6 (aunt) Oh! Just my taste! | 7 What can you do (loop)
const END = LE(7) + .05;
const CAP_OPTS = { capY: 1330, darkHeader: true };
function sceneInit() { letterboxB(); }
const SCENE_SVG = `<g id="sA"></g><rect id="flash" width="1080" height="1920" fill="#FFF6D8" opacity="0"/>`;
function shotA(t, tag) {
  const z = 1 + .04 * t, b = Math.abs(Math.sin(t * 3)) * 10;
  let s = `<rect y="300" width="1080" height="1330" fill="${PB.night}"/>
  <path d="M380 300h200l220 940h-640z" fill="${PB.gold}" opacity=".10"/><ellipse cx="480" cy="1240" rx="300" ry="46" fill="${PB.gold}" opacity=".18"/>`;
  s += `<g transform="translate(540 1240) scale(${z}) translate(-540 -1240)">${giftB(450, 1240 - b, 1.7, 0, tag)}</g>`;
  s += pill('12 MONTHS', 300, 560, pop(t, W(0, 3)), -5, PB.white);
  s += pill('5 HOMES', 790, 680, pop(t, W(0, 5)), 4, PB.gold);
  return s;
}
const PEOPLE = { AUNT: auntB, MOM: momB, NEIGHBOR: neighborB, GRANDMA: grandmaB };
function handoff(t, k, from, to, month, wall) {
  const u = eio(cl((t - W(k, 1)) / Math.max(.4, LE(k) - W(k, 1)))), bx = lerp(330, 760, u), by = 1200 - 150 * Math.sin(Math.PI * u);
  let s = roomB({ wall, win: k % 2 === 1, tree: false });
  if (k === 4) { // wedding: gift table instead of a receiver
    s += garlandB(380, 40, true, 13) + `<rect x="600" y="1260" width="420" height="40" fill="${PB.white}"/><rect x="610" y="1300" width="400" height="240" fill="${PB.whiteS}"/>`;
    [[700, 1260, .7], [840, 1260, .8], [960, 1260, .6], [770, 1155, .6], [900, 1150, .55]].forEach(([x, y, sc]) => s += giftB(x, y, sc));
    s += pill('WEDDING', 820, 900, pop(t, L(k) + .1), 3, PB.white);
  } else s += shadowB(800) + `<g transform="translate(800 1545) scale(-1.25 1.25)">${PEOPLE[to]({ eyes: u > .9 ? 'normal' : 'narrow', mouth: u > .9 ? 'smile' : undefined })}</g>`;
  s += shadowB(280) + `<g transform="translate(280 1545) scale(1.25)">${PEOPLE[from]({ eyes: 'narrow' })}</g>`;
  s += giftB(bx, k === 4 ? lerp(by, 1080, u) : by, k === 4 ? lerp(.9, .6, u) : .9, 0, to === 'WEDDING' ? '' : '');
  s += pill(month, 400, 455, pop(t, L(k)), -3, PB.gold);
  s += pill(`${from} TO ${to}`, 540, 760, pop(t, W(k, 1)), -2, PB.white);
  return `<g transform="translate(540 1100) scale(${1 + .03 * (t - L(k))}) translate(-540 -1100)">${s}</g>`;
}
function shotE(t) {
  const op = t >= W(5, 2) - .05 ? eo(cl((t - W(5, 2) + .05) / .35)) : 0;
  const rewrap = t >= LE(6) + .1, close = rewrap ? eo(cl((t - LE(6) - .1) / .3)) : 0;
  let s = roomB({ tree: true }) + garlandB(380, 40, true, 13);
  s += shadowB(360) + `<g transform="translate(360 1545) scale(1.35)">${auntB({ eyes: t >= L(6) ? 'shock' : 'normal', mouth: t >= L(6) ? 'open' : undefined })}</g>`;
  s += `<rect x="520" y="1330" width="420" height="36" fill="#6B4A36"/><rect x="540" y="1366" width="24" height="180" fill="#4E3526"/><rect x="896" y="1366" width="24" height="180" fill="#4E3526"/>`;
  const o = op * (1 - close);
  if (o > .05) [[PB.red, 0], ['#F2A7B8', 26], ['#4DA8FF', 52]].forEach(([c, dy]) => s += `<g transform="translate(730 ${1330 - 150 * 1.0 - 4 - dy * o})"><rect x="-92" y="-26" width="184" height="26" rx="8" fill="${c}"/><rect x="-92" y="-14" width="184" height="5" fill="#fff" opacity=".5"/></g>`);
  s += giftB(700, 1330, 1.0, o, rewrap ? 'TO: MOM' : '');
  if (t >= W(6, 0)) s += pill('SHE BOUGHT THEM.', 560, 720, pop(t, W(6, 2)), -3, PB.red, PB.white);
  if (rewrap) s += pill('JANUARY AGAIN', 700, 860, pop(t, LE(6) + .35), 3, PB.gold);
  s += pill('DECEMBER', 400, 455, pop(t, L(5)), -3, PB.gold);
  return `<g transform="translate(540 1200) scale(${1 + .03 * (t - L(5))}) translate(-540 -1200)">${s}</g>`;
}
function overlay(t) {
  if (t >= L(7) - .05) return '';
  let s = progB(t, [[L(1), 'J'], [L(2), 'M'], [L(3), 'J'], [L(4), 'S'], [L(5), '?']], L(7) - .05);
  if (t >= L(1) - .05) { const n = t >= L(5) - .05 ? 5 : t >= L(4) - .05 ? 4 : t >= L(3) - .05 ? 3 : t >= L(2) - .05 ? 2 : 1;
    s += pill(t >= L(5) - .05 ? 'BACK TO AUNT' : `HOME ${n}/5`, 830, 430, pop(t, L(1) - .05), 3, t >= L(5) - .05 ? PB.red : PB.white, t >= L(5) - .05 ? PB.white : PB.hair); }
  return s;
}
function sceneRender(t) {
  DARK = true;
  const c = [L(1), L(2), L(3), L(4), L(5), L(7)].map(x => x - .05);
  let h;
  if (t < c[0]) h = shotA(t, '?');
  else if (t < c[1]) h = handoff(t, 1, 'AUNT', 'MOM', 'JANUARY', PB.night2);
  else if (t < c[2]) h = handoff(t, 2, 'MOM', 'NEIGHBOR', 'MARCH', '#B9A2FF');
  else if (t < c[3]) h = handoff(t, 3, 'NEIGHBOR', 'GRANDMA', 'JUNE', '#4FC1B8');
  else if (t < c[4]) h = handoff(t, 4, 'GRANDMA', 'WEDDING', 'SEPTEMBER', '#FF7FA8');
  else if (t < c[5]) h = shotE(t);
  else h = shotA(t - L(7) + .2, 'TO: MOM');
  setHTML('sA', h); setHTML('ovl', overlay(t));
  $('flash').setAttribute('opacity', (t < .15 ? 1 - t / .15 : 0) * .85);
  const [ax, ay] = shake(t, W(0, 5), .35, 14), [bx, by] = shake(t, W(5, 2), .4, 14), [cx, cy] = shake(t, W(6, 0), .3, 10);
  camera({ s: 1 + .06 * (1 - eo(cl(t / .5))), dx: ax + bx + cx, dy: ay + by + cy });
}
function sfxEvents() {
  const ev = [['hit', 0.02], ['pop', W(0, 3)], ['hit', W(0, 5)]];
  for (let k = 1; k <= 4; k++) ev.push(['hit', L(k) - .05], ['whoosh', W(k, 1)], ['thud', LE(k) - .05]);
  ev.push(['riser', L(5) - 1.2], ['hit', L(5) - .05], ['brass', W(5, 2)], ['thud', W(6, 0)], ['pop', W(6, 2)], ['whoosh', LE(6) + .05], ['pop', LE(6) + .35], ['hit', L(7) - .05], ['wipe', END]);
  return { end: END, trombone: LE(7) + .12, style: 'B', bpm: 84, events: ev, mute: [[L(6) - .1, L(7) - .1]] };
}
