useDay();
const TAG = "SURVIVAL: BARBECUE";
// 0 minus five snowstorm one dad | 1 mission barbecue | 2 neighbors inside smart | 3 balcony slippers | 4 two hours later meat ready | 5 frozen but proud | 6 (dad) no flies | 7 wcyd
const END = LE(7) + .05;
const CAP_OPTS = { capY: 1330, darkHeader: true };
function sceneInit() { letterboxB(); }
const SCENE_SVG = `<g id="sA"></g><rect id="flash" width="1080" height="1920" fill="#FFF6D8" opacity="0"/>`;
function hud(t, temp) { return `<g transform="translate(90 420)"><rect width="250" height="96" rx="12" fill="#121212" opacity=".8"/><text x="125" y="66" text-anchor="middle" class="u8" font-size="52" fill="#8FD3F4">${temp}</text></g>`; }
function building(t, o = {}) {
  let s = `<rect width="1080" height="1920" fill="#9DB4D0"/><rect x="60" y="330" width="960" height="1600" fill="#E8907A"/><rect x="540" y="330" width="480" height="1600" fill="#D27A64"/>`;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const x = 130 + c * 300, y = 400 + r * 300, me = r === 2 && c === 1; s += `<rect x="${x}" y="${y}" width="220" height="170" fill="${me ? '#3A4A6A' : '#FFE9A8'}"/>`; if (!me && o.faces && (r + c) % 2 === 0) s += `<circle cx="${x + 110}" cy="${y + 110}" r="40" fill="${PB.skin}"/><path d="M${x + 92} ${y + 104}h10M${x + 118} ${y + 104}h10" stroke="${PB.hair}" stroke-width="6"/>`; }
  s += `<rect x="380" y="1110" width="320" height="140" fill="none" stroke="#5A5A66" stroke-width="12"/><rect x="380" y="1240" width="320" height="20" fill="#5A5A66"/>`;
  s += `<g transform="translate(520 1240) scale(.5)">${dadB2({ eyes: 'narrow', arms: 'hold' })}</g>` + grillB(640, 1240, .5, t);
  s += snowB(t * 2.5, 140) + `<rect width="1080" height="1920" fill="#fff" opacity=".12"/>`;
  return s;
}
function shotA(t, loop) { let s = building(t) + hud(t, '-5°C'); if (!loop) s += pill('ONE BALKAN DAD', 540, 760, pop(t, W(0, 5)), -3, PB.gold); return `<g transform="translate(540 1180) scale(${1 + .05 * t}) translate(-540 -1180)">${s}</g>`; }
function shotB(t) {
  const z = t >= L(3) - .05 ? 1.9 : 1.0;
  let s = building(t, { faces: t >= L(2) - .05 }) + hud(t, '-5°C');
  s += pill(t >= L(3) - .05 ? 'IN SLIPPERS' : t >= L(2) - .05 ? 'NEIGHBORS: INSIDE' : 'MISSION: BARBECUE', 540, 760, pop(t, t >= L(3) - .05 ? W(3, 5) : t >= L(2) - .05 ? L(2) : L(1)), -3, t >= L(3) - .05 ? PB.red : PB.gold, t >= L(3) - .05 ? PB.white : PB.hair);
  return `<g transform="translate(540 1190) scale(${z}) translate(-540 -1190)">${s}</g>`;
}
function shotC(t) {
  let s = `<rect width="1080" height="1920" fill="#9DB4D0"/><rect y="1290" width="1080" height="640" fill="#fff"/>` + snowB(t * 2, 100);
  s += `<g transform="translate(540 1545) scale(1.5)">${dadB2({ eyes: t >= W(5, 2) ? 'closed' : 'narrow', mouth: t >= W(5, 2) ? 'smile' : undefined, arms: 'hold' })}<path d="M-56 -540q56-40 112 0q10 20-10 20h-92q-20 0-10-20z" fill="#fff"/><path d="M-70 -400h140v20h-140z" fill="#fff"/>${[-30, 0, 30].map(x => `<path d="M${x} -440l6 30l6-30z" fill="#BFEAFF"/>`).join('')}</g>`;
  s += `<g transform="translate(330 1190)">${plateB(0, 0, 1.4, 'schnitzel')}</g>`;
  if (t < L(5) - .05) s += bigTitle('2 HOURS LATER', 560, pop(t, L(4) - .05), '#fff', 80, -3);
  else { s += pill('FROZEN', 330, 640, pop(t, W(5, 1)), -6, '#8FD3F4'); s += pill('PROUD', 760, 600, pop(t, W(5, 3)), 4, PB.gold); }
  return s + hud(t, '-9°C');
}
function sceneRender(t) {
  DARK = true;
  const c = [L(1), L(4), L(7)].map(x => x - .05);
  const h = t < c[0] ? shotA(t) : t < c[1] ? shotB(t) : t < c[2] ? shotC(t) : shotA(t - L(7) + .2, true);
  setHTML('sA', h); setHTML('ovl', '');
  $('flash').setAttribute('opacity', t < .15 ? (1 - t / .15) * .85 : 0);
  const [ax, ay] = shake(t, L(1) - .05, .35, 12), [bx, by] = shake(t, W(3, 5), .3, 10);
  camera({ s: 1 + .06 * (1 - eo(cl(t / .5))), dx: ax + bx, dy: ay + by });
}
function sfxEvents() {
  return { end: END, trombone: LE(7) + .12, style: 'B', bed: 'epic', bpm: 84, events: [['hit', 0.02], ['whoosh', .3], ['pop', W(0, 5)], ['hit', L(1) - .05], ['brass', L(1) - .05], ['pop', L(2)], ['hit', L(3) - .05], ['pop', W(3, 5)], ['hit', L(4) - .05], ['whoosh', L(4)], ['pop', W(5, 1)], ['ding', W(5, 3)], ['hit', L(6) - .05], ['hit', L(7) - .05], ['wipe', END]] };
}
