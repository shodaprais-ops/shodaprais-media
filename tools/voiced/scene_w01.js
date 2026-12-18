useDay();
const TAG = "OPERATION COOKIE";
// 0 Mission | 1 Location | 2 Step one chair | 3 Step two silence | 4 Lid opens | 5 Needles.. sewing kit | 6 (mom) cookies in sewing box | 7 wcyd (loop)
const END = LE(7) + .05;
const CAP_OPTS = { capY: 1330, darkHeader: true };
function sceneInit() { letterboxB(); }
const SCENE_SVG = `<g id="sA"></g><rect id="flash" width="1080" height="1920" fill="#FFF6D8" opacity="0"/>`;
const BP = '#1E5AA8';
function grid() { let s = `<rect width="1080" height="1920" fill="${BP}"/>`; for (let i = 0; i < 1080; i += 60) s += `<path d="M${i} 0v1920" stroke="#fff" stroke-width="${i % 240 ? 1 : 3}" opacity=".18"/>`; for (let j = 0; j < 1920; j += 60) s += `<path d="M0 ${j}h1080" stroke="#fff" stroke-width="${j % 240 ? 1 : 3}" opacity=".18"/>`; return s; }
function stamp(txt, x, y, p, c = PB.red, rot = -10, sz = 64) { if (p <= .001) return ''; const w = txt.length * sz * .72 + 50; return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${p})"><rect x="${-w / 2}" y="${-sz * .9}" width="${w}" height="${sz * 1.5}" fill="none" stroke="${c}" stroke-width="10"/><text y="${sz * .3}" text-anchor="middle" class="u8" font-size="${sz}" fill="${c}">${txt}</text></g>`; }
function shotPlan(t, loop) {
  let s = grid();
  s += `<g transform="translate(540 900)"><g opacity=".95" fill="none" stroke="#fff" stroke-width="6"><ellipse cy="0" rx="230" ry="60"/><path d="M-230 0v-170M230 0v-170"/><ellipse cy="-170" rx="230" ry="60"/></g><text y="-150" text-anchor="middle" class="u8" font-size="34" fill="#fff">BUTTER COOKIES</text></g>`;
  s += `<circle cx="540" cy="820" r="${300 + 10 * Math.sin(t * 4)}" fill="none" stroke="${PB.red}" stroke-width="10" stroke-dasharray="40 20"/>`;
  s += `<g transform="translate(860 560) rotate(6)"><rect x="-110" y="-150" width="220" height="280" fill="#fff"/><rect x="-96" y="-136" width="192" height="200" fill="#CDEBFF"/><g transform="translate(0 60) scale(.42)">${kidB({ eyes: 'narrow' })}</g><text y="105" text-anchor="middle" class="u8" font-size="24" fill="${PB.hair}">AGENT</text></g>`;
  s += stamp('TOP SECRET', 330, 520, pop(t, .1, .4), PB.red, -12, 54);
  if (!loop) s += pill('TARGET', 540, 1180, pop(t, W(0, 7)), -3, PB.gold);
  return `<g transform="translate(540 900) scale(${1 + .03 * t}) translate(-540 -900)">${s}</g>`;
}
function shotMap(t) {
  let s = grid() + `<g fill="none" stroke="#fff" stroke-width="6"><rect x="120" y="420" width="840" height="300"/><path d="M120 570h840M400 420v300M680 420v300"/><rect x="120" y="1000" width="840" height="260"/><path d="M120 1000h840"/></g>`;
  s += `<g stroke="#fff" stroke-width="5" fill="none"><path d="M720 410q20-80 70-80q50 0 70 80z"/><text x="790" y="390" text-anchor="middle" class="u8" font-size="22" fill="#fff" stroke="none">FLOUR</text></g>`;
  s += `<g fill="none" stroke="#fff" stroke-width="5" opacity="${t >= W(1, 5) ? 1 : .4}"><ellipse cx="880" cy="400" rx="60" ry="16"/><path d="M820 400v-50M940 400v-50"/><ellipse cx="880" cy="350" rx="60" ry="16"/></g>`;
  const u = eio(cl((t - W(1, 0)) / 1.2)); s += `<path d="M220 1180Q300 700 ${lerp(300, 860, u)} ${lerp(800, 330, u)}" stroke="${PB.red}" stroke-width="10" fill="none" stroke-dasharray="26 18"/><circle cx="220" cy="1180" r="26" fill="${PB.gold}"/>`;
  s += pill('TOP SHELF', 380, 300 + 60, pop(t, W(1, 1)), -3, PB.gold);
  s += pill('BEHIND THE FLOUR', 640, 860, pop(t, W(1, 3)), 3, PB.white);
  return s;
}
function shotKitchen(t) {
  const sil = t >= L(3) - .05;
  let s = kitchenB('#FFB36B') + `<rect x="430" y="290" width="160" height="90" rx="20" fill="#F4EBD8"/><text x="510" y="345" text-anchor="middle" class="u8" font-size="24" fill="#8A6A3A">FLOUR</text>` + tinB(680, 382, .5);
  s += chairB(640, 1545, 1.3) + `<g transform="translate(640 ${1545 - 150 * 1.3 + (sil ? 0 : 6 * Math.abs(Math.sin(t * 6)))}) scale(1.35)">${kidB({ arms: 'shrug', eyes: sil ? 'closed' : 'narrow' })}</g>`;
  s += pill(t >= L(3) - .05 ? 'STEP 2: SILENCE' : 'STEP 1: THE CHAIR', 400, 455, pop(t, t >= L(3) - .05 ? L(3) - .05 : L(2) - .05), -3, PB.gold);
  if (sil) s += bigTitle('SHHH...', 700, pop(t, W(3, 3)), '#fff', 90, 4);
  return `<g transform="translate(640 900) scale(${1 + .04 * (t - L(2))}) translate(-640 -900)">${s}</g>`;
}
function shotTin(t) {
  const op = t >= W(4, 2) - .05 ? eo(cl((t - W(4, 2) + .05) / .5)) : 0, disap = t >= W(5, 0) - .05;
  let s = `<rect width="1080" height="1920" fill="${disap ? '#7A8DA8' : '#2B2238'}"/>`;
  if (op > 0 && !disap) s += `<circle cx="540" cy="900" r="${300 + 200 * op}" fill="${PB.gold}" opacity="${.5 * op}" filter="url(#glow)"/>`;
  if (op > .3) s += sewingB(540, 1030, 2.2);
  s += tinB(540, 1150, 2.0, op);
  if (disap) { s += pill('NEEDLES', 260, 560, pop(t, W(5, 0)), -6, PB.white); s += pill('THREAD', 560, 470, pop(t, W(5, 1)), 3, PB.white); s += pill('BUTTONS', 820, 580, pop(t, W(5, 2)), -3, PB.white); s += stamp('SEWING KIT', 540, 760, pop(t, W(5, 5) - .05, .35)); }
  return `<g transform="translate(540 1000) scale(${1 + .05 * (t - L(4))}) translate(-540 -1000)">${s}</g>`;
}
function shotMom(t) {
  let s = kitchenB('#FFB36B');
  s += shadowB(300) + `<g transform="translate(300 1545) scale(1.4)">${momB({ eyes: 'narrow', arms: 'point' })}</g>`;
  s += `<g transform="translate(470 1180) scale(${pop(t, W(6, 5) - .1)})"><rect x="-90" y="-60" width="180" height="90" rx="10" fill="#C9935A"/><rect x="-90" y="-60" width="180" height="22" fill="#A8743A"/><circle cx="-40" cy="-10" r="18" fill="#E2B878"/><circle cx="10" cy="-10" r="18" fill="#D99A50"/><circle cx="55" cy="-10" r="16" fill="#E8C690"/></g>`;
  s += shadowB(820, 200) + `<g transform="translate(820 1545) scale(-1.45 1.45)">${kidB({ eyes: 'shock' })}</g>`;
  s += stamp('MISSION FAILED', 540, 650, pop(t, LE(6) + .05, .35), PB.red, -8, 56);
  return s;
}
function sceneRender(t) {
  DARK = true;
  const c = [L(1), L(2), L(4), L(6), L(7)].map(x => x - .05);
  const h = t < c[0] ? shotPlan(t) : t < c[1] ? shotMap(t) : t < c[2] ? shotKitchen(t) : t < c[3] ? shotTin(t) : t < c[4] ? shotMom(t) : shotPlan(t - L(7) + .2, true);
  setHTML('sA', h); setHTML('ovl', '');
  $('flash').setAttribute('opacity', Math.max(t < .15 ? 1 - t / .15 : 0, t >= W(4, 2) ? .6 * (1 - cl((t - W(4, 2)) / .3)) : 0));
  const [ax, ay] = shake(t, W(5, 5), .4, 14), [bx, by] = shake(t, LE(6) + .05, .35, 12);
  camera({ s: 1 + .06 * (1 - eo(cl(t / .5))), dx: ax + bx, dy: ay + by });
}
function sfxEvents() {
  return { end: END, trombone: LE(7) + .12, style: 'B', bed: 'tense', bpm: 100, events: [['hit', 0.02], ['pop', W(0, 7)], ['whoosh', L(1) - .2], ['pop', W(1, 1)], ['pop', W(1, 4)], ['hit', L(2) - .05], ['thud', W(2, 3)], ['click', W(3, 2)], ['riser', L(4) - 1.0], ['ding', W(4, 2)], ['thud', W(5, 0)], ['pop', W(5, 1)], ['pop', W(5, 2)], ['hit', W(5, 5)], ['hit', L(6) - .05], ['thud', LE(6) + .05], ['hit', L(7) - .05], ['wipe', END]],
    mute: [[L(3) - .05, L(4) - .3]] };
}
