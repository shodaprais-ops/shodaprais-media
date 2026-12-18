useDay();
const TAG = "AS SEEN ON TV";
// 0 cold? headache? broken heart? | 1 Introducing Grandpa's rakija | 2 drink for cold | 3 rub on back | 4 clean windows | 5 side effects singing | 6 order now forty in basement | 7 wcyd
const END = LE(7) + .05;
const CAP_OPTS = { capY: 1330, darkHeader: true };
function sceneInit() { letterboxB(); }
const SCENE_SVG = `<g id="sA"></g><rect id="flash" width="1080" height="1920" fill="#FFF6D8" opacity="0"/>`;
function burst(x, y, r, n, c, rot) { let p = ''; for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2 + rot, rr = i % 2 ? r * .78 : r; p += `${i ? 'L' : 'M'}${x + rr * Math.cos(a)} ${y + rr * Math.sin(a)}`; } return `<path d="${p}z" fill="${c}"/>`; }
function rays(t, c1 = '#FF4FA0', c2 = '#FFD23D') { let s = `<rect width="1080" height="1920" fill="${c1}"/>`; for (let i = 0; i < 16; i++) { const a = i / 16 * 360 + t * 20; s += `<path d="M540 900L${540 + 1600 * Math.cos((a - 5.6) * Math.PI / 180)} ${900 + 1600 * Math.sin((a - 5.6) * Math.PI / 180)}L${540 + 1600 * Math.cos((a + 5.6) * Math.PI / 180)} ${900 + 1600 * Math.sin((a + 5.6) * Math.PI / 180)}z" fill="${c2}"/>`; } return s; }
function problems(t) {
  let s = `<rect width="1080" height="1920" fill="#8E93A0"/>`;
  const items = [[W(0, 4), 'COLD?', 250, 640, `<rect x="-14" y="-120" width="28" height="160" rx="14" fill="#fff"/><circle cy="60" r="34" fill="${PB.red}"/><rect x="-6" y="-60" width="12" height="110" fill="${PB.red}"/>`], [W(0, 6), 'HEADACHE?', 780, 640, `<circle r="80" fill="${PB.skin}"/><path d="M-30 -110l30 50l-20 10l30 50" stroke="${PB.gold}" stroke-width="12" fill="none"/>`], [W(0, 9), 'BROKEN HEART?', 520, 1000, `<path d="M0 60q-120-80-80-140q40-40 80 10q40-50 80-10q40 60-80 140z" fill="${PB.red}"/><path d="M0 -70l-20 40l30 20l-20 60" stroke="#8E93A0" stroke-width="12" fill="none"/>`]];
  items.forEach(([tt, lb, x, y, ic]) => { const p = pop(t, tt - .1); if (p > 0) s += `<g transform="translate(${x} ${y}) scale(${p})">${ic}</g>` + pill(lb, x, y + 160, p, -3, PB.white); });
  return s;
}
function intro(t) {
  let s = rays(t) + burst(540, 900, 380, 14, '#fff', t * .6);
  s += `<g transform="translate(540 1545) scale(1.4)">${grandpaB({ eyes: 'closed', mouth: 'smile' })}</g>` + bottleB(740, 1300, 1.4, 'RAKIJA', -8, 1);
  s += bigTitle("GRANDPA'S", 520, pop(t, W(1, 1) - .05), PB.red, 84, -4) + bigTitle('RAKIJA!', 640, pop(t, W(1, 2) - .05), '#fff', 120, -4);
  s += `<g transform="translate(860 440) rotate(10)">${burst(0, 0, 110, 12, PB.red, 0)}<text y="-6" text-anchor="middle" class="u8" font-size="24" fill="#fff">AS SEEN</text><text y="26" text-anchor="middle" class="u8" font-size="24" fill="#fff">ON TV</text></g>`;
  return s;
}
function use(t, k) {
  const C = { 2: ['#4FC1B8', 'FOR COLDS'], 3: ['#FF9F68', 'FOR BACK PAIN'], 4: ['#B9A2FF', 'FOR WINDOWS'] }[k];
  let s = `<rect width="1080" height="1920" fill="${C[0]}"/>`;
  if (k === 2) s += `<g transform="translate(540 1545) scale(1.4)">${dadB2({ eyes: 'closed', mouth: 'open' })}</g>` + bottleB(640, 880, .8, 'RAKIJA', -120);
  if (k === 3) s += `<g transform="translate(460 1545) scale(-1.35 1.35)">${dadB2({ eyes: 'closed', mouth: 'smile' })}</g>` + `<g transform="translate(700 1545) scale(-1.3 1.3)">${grandmaB({ eyes: 'narrow' })}</g>` + bottleB(560, 1120, .6, 'RAKIJA', 40 + 20 * Math.sin(t * 10));
  if (k === 4) { s += `<rect x="200" y="420" width="680" height="760" fill="#BFEAFF"/><path d="M540 420v760M200 800h680" stroke="#fff" stroke-width="24"/><rect x="200" y="420" width="680" height="760" fill="none" stroke="#fff" stroke-width="30"/>`; for (let i = 0; i < 6; i++) { const p = cl((t - W(4, 0) - i * .1) / .3); s += `<path d="M${300 + i * 90} ${520 + (i % 3) * 160}l14 30l30 14l-30 14l-14 30l-14-30l-30-14l30-14z" fill="#fff" opacity="${p}"/>`; } s += bottleB(820, 1240, 1.0, 'RAKIJA', -30); }
  s += pill('✓ ' + C[1], 540, 455, pop(t, L(k)), -3, PB.gold);
  return `<g transform="translate(540 1000) scale(${1 + .05 * (t - L(k))}) translate(-540 -1000)">${s}</g>`;
}
function sing(t) {
  let s = rays(t, '#7A4FB3', '#9A72D6');
  s += `<g transform="translate(540 1545) scale(1.5) rotate(${4 * Math.sin(t * 6)})">${grandpaB({ eyes: 'closed', mouth: 'open', arms: 'up' })}</g>`;
  for (let i = 0; i < 6; i++) { const p = (t * .6 + i / 6) % 1; s += `<text x="${300 + i * 90 + 40 * Math.sin(t * 3 + i)}" y="${900 - p * 400}" class="u8" font-size="80" fill="#fff" opacity="${1 - p}">♪</text>`; }
  s += `<rect x="70" y="420" width="940" height="70" fill="#121212" opacity=".8"/><text x="540" y="468" text-anchor="middle" class="in" font-size="30" fill="#fff">* SIDE EFFECTS MAY INCLUDE: SINGING</text>`;
  return s;
}
function order(t) {
  let s = `<rect width="1080" height="1920" fill="#3A2A22"/>`;
  for (let r = 0; r < 3; r++) { s += `<rect x="80" y="${560 + r * 230}" width="920" height="20" fill="#8A5A3A"/>`; for (let i = 0; i < 9; i++) s += bottleB(140 + i * 100, 560 + r * 230, .5, '', 0, t >= W(6, 9) ? .6 : 0); }
  s += `<g transform="translate(540 1230) rotate(-6) scale(${pop(t, W(6, 0))})">${burst(0, 0, 150, 14, PB.red, t)}<text y="-4" text-anchor="middle" class="u8" font-size="40" fill="#fff">CALL</text><text y="40" text-anchor="middle" class="u8" font-size="40" fill="#fff">NOW!</text></g>`;
  s += pill('x40 IN THE BASEMENT', 540, 455, pop(t, W(6, 4)), -3, PB.gold);
  return s;
}
function sceneRender(t) {
  DARK = true;
  const c = [L(1), L(2), L(3), L(4), L(5), L(6), L(7)].map(x => x - .05);
  const h = t < c[0] ? problems(t) : t < c[1] ? intro(t) : t < c[2] ? use(t, 2) : t < c[3] ? use(t, 3) : t < c[4] ? use(t, 4) : t < c[5] ? sing(t) : t < c[6] ? order(t) : problems(t - L(7) + .2);
  setHTML('sA', h); setHTML('ovl', '');
  $('flash').setAttribute('opacity', Math.max(t < .15 ? 1 - t / .15 : 0, t >= L(1) - .05 ? .7 * (1 - cl((t - L(1) + .05) / .3)) : 0));
  const [ax, ay] = shake(t, W(1, 2) - .05, .4, 14), [bx, by] = shake(t, W(6, 0), .35, 12);
  camera({ s: 1 + .06 * (1 - eo(cl(t / .5))), dx: ax + bx, dy: ay + by });
}
function sfxEvents() {
  return { end: END, trombone: LE(7) + .12, style: 'B', bed: 'show', bpm: 124, events: [['hit', 0.02], ['pop', W(0, 4)], ['pop', W(0, 6)], ['pop', W(0, 9)], ['hit', L(1) - .05], ['brass', W(1, 2) - .05], ['pop', L(2)], ['ding', L(2) + .1], ['pop', L(3)], ['ding', L(3) + .1], ['pop', L(4)], ['ding', W(4, 0) + .3], ['whoosh', L(5) - .2], ['hit', L(6) - .05], ['hit', W(6, 0)], ['pop', W(6, 4)], ['hit', L(7) - .05], ['wipe', END]], mute: [[L(0) - .1, L(1) - .2]] };
}
