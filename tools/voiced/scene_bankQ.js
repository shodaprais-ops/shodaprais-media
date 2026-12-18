useDay(); PB.night2 = '#4FC1B8';
const TAG = "THE BANK OF MOM";
// 0 hook | 1 A new PlayStation | 2 Grandma twenty | 3 Uncle fifty | 4 Aunt one hundred | 5 Then Mom says | 6 (mom) Give it to me... | 7 That was 2009. It's still safe | 8 What can you do (loop)
const END = LE(8) + .05;
const CAP_OPTS = { capY: 1330, darkHeader: true };
function sceneInit() { letterboxB(); }
const SCENE_SVG = `<g id="sA"></g><rect id="flash" width="1080" height="1920" fill="#FFF6D8" opacity="0"/>`;
function consoleB(x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-110" y="-60" width="220" height="120" rx="14" fill="#1B1B22"/><rect x="-110" y="-60" width="110" height="120" rx="14" fill="#2A2A36"/><rect x="-90" y="-8" width="180" height="8" fill="${PB.blue}"/><path d="M-70 90q-30 0-36 40q6 20 30 4l20-14h112l20 14q24 16 30-4q-6-40-36-40z" fill="#E9E6EE"/><circle cx="-44" cy="108" r="8" fill="#333"/><circle cx="44" cy="108" r="8" fill="#333"/></g>`; }
function money(t) { if (t >= W(6, 3)) return 0; return t >= W(4, 1) ? 170 : t >= W(3, 1) ? 70 : t >= W(2, 1) ? 20 : 0; }
function shotA(t) {
  let s = roomB({ tree: true, win: true }) + garlandB(380, 40, true, 13);
  s += shadowB(540, 220) + `<g transform="translate(540 1545) scale(1.55)">${kidB({ arms: 'shrug', eyes: t >= L(1) ? 'shock' : 'tired', tilt: -6 })}</g>`;
  if (t >= L(1) - .05) { const p = pop(t, L(1) - .05); s += `<g transform="translate(790 720) scale(${p})"><circle cx="-150" cy="200" r="16" fill="${PB.white}"/><circle cx="-115" cy="150" r="24" fill="${PB.white}"/><ellipse cx="0" cy="0" rx="190" ry="150" fill="${PB.white}"/>${consoleB(0, -10, 1)}</g>`; }
  s += pill("NEW YEAR'S MONEY", 420, 560, pop(t, W(0, 2)), -4, PB.white);
  s += pill('ONE GOAL', 420, 660, pop(t, W(0, 5)), 3, PB.gold);
  return `<g transform="translate(540 1200) scale(${1 + .03 * t}) translate(-540 -1200)">${s}</g>`;
}
const GIVERS = { 2: [grandmaB, 'GRANDMA', '20', 1], 3: [dadB2, 'UNCLE', '50', 2], 4: [auntB, 'AUNT', '100', 5] };
function shotGive(t, k) {
  const [fn, nm, v, n] = GIVERS[k]; const big = k === 4 && t >= W(4, 1);
  let s = roomB({ tree: true, wall: k === 3 ? '#FF9F68' : PB.night2 }) + garlandB(380, 40, true, 13);
  s += shadowB(280) + `<g transform="translate(280 1545) scale(1.25)">${fn({ eyes: 'narrow', mouth: 'smile' })}</g>`;
  s += shadowB(800, 200) + `<g transform="translate(800 1545) scale(-1.45 1.45)">${kidB({ arms: big ? 'shrug' : 'down', eyes: t >= W(k, 1) ? 'shock' : 'tired' })}</g>`;
  for (let i = 0; i < n; i++) { const u = eio(cl((t - W(k, 1) - i * .08) / .45)); if (t < W(k, 1)) continue; s += billB(lerp(360, 770, u), lerp(1130, 1300, u) - 160 * Math.sin(Math.PI * u) - i * 14, 1, lerp(-20, 12 - i * 5, u), v); }
  if (big) s += `<circle cx="790" cy="1100" r="260" fill="${PB.gold}" opacity="${.3 * (1 - cl((t - W(4, 1)) / 1.2))}" filter="url(#glow)"/>`;
  s += pill(nm, 400, 455, pop(t, L(k)), -3, PB.gold);
  s += pill(`+€${v}`, 640, 860, pop(t, W(k, 1)), 4, k === 4 ? PB.gold : PB.white);
  return `<g transform="translate(540 1100) scale(${1 + .03 * (t - L(k))}) translate(-540 -1100)">${s}</g>`;
}
function shotMomEyes(t) {
  let s = `<rect y="300" width="1080" height="1330" fill="#000"/>` + eyesB(330, 600, t, { stache: false, look: -16 });
  s += `<path d="M0 330h1080v70q-540-40-1080 0z" fill="#3A2418"/>`;
  s += `<rect y="960" width="1080" height="640" fill="${PB.night2}"/>`;
  for (let i = 0; i < 5; i++) s += billB(380 + i * 70, 1260 - i * 10, 1.6, -10 + i * 5, i < 1 ? '20' : i < 2 ? '50' : '100');
  s += `<path d="M0 945h1080M0 975h1080" stroke="${PB.gold}" stroke-width="6"/>`;
  return s;
}
function shotTake(t) {
  let s = roomB({ tree: true }) + garlandB(380, 40, true, 13);
  s += shadowB(300) + `<g transform="translate(300 1545) scale(1.4)">${momB({ arms: 'point', eyes: 'narrow' })}</g>`;
  s += shadowB(800, 200) + `<g transform="translate(800 1545) scale(-1.45 1.45)">${kidB({ arms: 'down', eyes: t >= W(6, 3) ? 'closed' : 'shock' })}</g>`;
  for (let i = 0; i < 5; i++) { const u = eio(cl((t - W(6, 2) - i * .1) / .5)); s += billB(lerp(790, 120, u), lerp(1300, 1150, u) - 120 * Math.sin(Math.PI * u) - i * 12, 1, lerp(12, -20, u), i < 1 ? '20' : i < 2 ? '50' : '100'); }
  s += pill('BANK OF MOM', 330, 720, pop(t, W(6, 5)), -4, PB.gold);
  s += pill('INTEREST: 0%', 360, 820, pop(t, W(6, 7)), 3, PB.white);
  return s;
}
function shotYears(t) {
  const yr = Math.round(lerp(2009, 2026, eio(cl((t - W(7, 2)) / Math.max(.5, W(7, 5) - W(7, 2))))));
  const grown = t >= W(7, 5) - .05;
  let s = roomB({ tree: true }) + garlandB(380, 40, true, 13);
  s += `<g transform="translate(300 1545) scale(1.2)">${momB({ eyes: 'closed', mouth: 'smile' })}</g>`;
  s += `<g transform="translate(140 1545)"><rect x="-80" y="-170" width="160" height="170" fill="#3E3E4A"/><rect y="-170" width="80" height="170" fill="#2C2C36"/><circle cx="0" cy="-90" r="34" fill="none" stroke="${PB.gold}" stroke-width="10"/><text y="-138" text-anchor="middle" class="u8" font-size="18" fill="${PB.gold}">MOM</text></g>`;
  s += shadowB(800, 200) + `<g transform="translate(800 1545) scale(${grown ? -1.35 : -1.45} ${grown ? 1.35 : 1.45})">${grown ? dadB2({ eyes: 'narrow' }) : kidB({ arms: 'down', eyes: 'tired' })}</g>`;
  s += pill(String(yr), 540, 620, pop(t, L(7)) * 1.3, -3, yr >= 2026 ? PB.red : PB.white, yr >= 2026 ? PB.white : PB.hair);
  if (t >= W(7, 6)) s += pill('STILL SAFE', 700, 800, pop(t, W(7, 6)), 4, PB.gold);
  return s;
}
function overlay(t) {
  if (t >= L(8) - .05) return '';
  let s = progB(t, [[L(2), 'G'], [L(3), 'U'], [L(4), 'A'], [L(5), '?']], L(8) - .05);
  if (t >= L(1) - .05) { const m = money(t), lost = t >= W(6, 3); s += pill(`€${m} / €200`, 840, 430, pop(t, L(1) - .05), 3, lost ? PB.red : m >= 170 ? PB.gold : PB.white, lost ? PB.white : PB.hair); }
  return s;
}
function sceneRender(t) {
  DARK = true;
  const c = [L(2), L(3), L(4), L(5), L(6), L(7), L(8)].map(x => x - .05);
  let h;
  if (t < c[0]) h = shotA(t);
  else if (t < c[1]) h = shotGive(t, 2);
  else if (t < c[2]) h = shotGive(t, 3);
  else if (t < c[3]) h = shotGive(t, 4);
  else if (t < c[4]) h = shotMomEyes(t);
  else if (t < c[5]) h = shotTake(t);
  else if (t < c[6]) h = shotYears(t);
  else h = shotA(t - L(8) + .2);
  setHTML('sA', h); setHTML('ovl', overlay(t));
  $('flash').setAttribute('opacity', Math.max(t < .15 ? 1 - t / .15 : 0, t >= W(4, 1) ? .7 * (1 - cl((t - W(4, 1)) / .3)) : 0));
  const [ax, ay] = shake(t, W(4, 1), .45, 16), [bx, by] = shake(t, L(5) - .05, .4, 18), [cx, cy] = shake(t, W(7, 5), .35, 10);
  camera({ s: 1 + .06 * (1 - eo(cl(t / .5))), dx: ax + bx + cx, dy: ay + by + cy });
}
function sfxEvents() {
  return { end: END, trombone: LE(8) + .12, style: 'B', bpm: 84, events: [['hit', 0.02], ['pop', W(0, 2)], ['hit', W(0, 5)], ['pop', L(1)], ['hit', L(2) - .05], ['whoosh', W(2, 1)], ['ding', W(2, 1) + .4], ['hit', L(3) - .05], ['whoosh', W(3, 1)], ['ding', W(3, 1) + .4], ['riser', L(4) - 1.1], ['hit', L(4) - .05], ['brass', W(4, 1)], ['hit', L(5) - .05], ['taiko', W(5, 1)], ['hit', L(6) - .05], ['whoosh', W(6, 2)], ['pop', W(6, 5)], ['thud', W(6, 7)], ['hit', L(7) - .05], ['ticks', W(7, 2), W(7, 5)], ['thud', W(7, 5)], ['pop', W(7, 6)], ['hit', L(8) - .05], ['wipe', END]],
    mute: [[L(6) - .1, L(7) + .2]] };
}
