useDay();
const TAG = "SUNDAY LUNCH LIVE";
// 0 welcome grandma vs vegan friend | 1 opens with soup with meat | 2 friend blocks | 3 counters a little meat | 4 sarma schnitzel cheese pie | 5 friend is down | 6 (grandma) bring your parents | 7 wcyd
const END = LE(7) + .05;
const CAP_OPTS = { capY: 1330, darkHeader: true };
function sceneInit() { letterboxB(); }
const SCENE_SVG = `<g id="sA"></g><rect id="flash" width="1080" height="1920" fill="#FFF6D8" opacity="0"/>`;
function score(t) { const g = t >= L(5) - .05 ? 5 : t >= L(4) - .05 ? 2 + Math.min(3, Math.floor(cl((t - L(4)) / (L(5) - L(4))) * 4)) : t >= L(3) - .05 ? 2 : t >= L(1) - .05 ? 1 : 0;
  return `<g transform="translate(90 400)"><rect width="900" height="90" rx="14" fill="#121212"/><rect width="120" height="90" rx="14" fill="${PB.red}"/><text x="60" y="60" text-anchor="middle" class="u8" font-size="30" fill="#fff">LIVE</text><text x="160" y="60" class="u8" font-size="36" fill="#fff">GRANDMA</text><text x="540" y="62" text-anchor="middle" class="u8" font-size="48" fill="${PB.gold}">${g} : 0</text><text x="870" y="60" text-anchor="end" class="u8" font-size="36" fill="#fff">FRIEND</text></g>`; }
function arena(t, o = {}) {
  let s = `<rect width="1080" height="1920" fill="#4FC1B8"/>`; for (let i = 0; i < 10; i++) s += `<circle cx="${60 + i * 110}" cy="${560 + (i % 2) * 40}" r="40" fill="#3A9C94"/>`;
  s += `<rect y="1290" width="1080" height="640" fill="${PB.floor}"/><rect x="250" y="1150" width="580" height="40" fill="#fff"/><rect x="270" y="1190" width="540" height="200" fill="#E8E2D6"/>`;
  s += `<g transform="translate(160 1545) scale(1.3)">${grandmaB({ eyes: o.gEyes || 'narrow', mouth: o.gMouth })}</g>`;
  s += `<g transform="translate(930 1545) scale(-1.3 1.3) rotate(${o.down ? -12 : 0})">${neighborB({ eyes: o.fEyes || 'normal', arms: o.block ? 'up' : 'rest' })}</g>`;
  (o.plates || []).forEach(([f, x, y]) => s += plateB(x, y, .9, f));
  return s + score(t);
}
function shotA(t, loop) { let s = arena(t, {}); if (!loop) { s += `<g transform="translate(540 820) rotate(-6) scale(${pop(t, W(0, 5) - .05, .4)})"><rect x="-90" y="-56" width="180" height="112" fill="${PB.red}"/><text y="34" text-anchor="middle" class="u8" font-size="88" fill="#fff">VS</text></g>`; s += pill('VEGAN', 860, 700, pop(t, W(0, 7)), 4, '#7AD08F'); } return s; }
function shotB(t) {
  const plates = [['soup', 540, 1150]];
  let s = arena(t, { plates, block: t >= L(2) - .05 && t < L(3) - .05, fEyes: t >= L(3) - .05 ? 'shock' : 'normal' });
  s += pill(t >= L(3) - .05 ? 'JUST A LITTLE MEAT!' : t >= L(2) - .05 ? 'BLOCK!' : 'SOUP (WITH MEAT)', 540, 820, pop(t, t >= L(3) - .05 ? W(3, 2) : t >= L(2) - .05 ? W(2, 2) : W(1, 3)), -3, t >= L(2) - .05 && t < L(3) - .05 ? PB.white : PB.gold);
  return s;
}
function shotC(t) {
  const items = [['sarma', 380, W(4, 0)], ['schnitzel', 560, W(4, 1)], ['pie', 740, W(4, 2)]];
  const plates = [['soup', 540, 1110]]; let s = arena(t, { plates, fEyes: 'shock' });
  items.forEach(([f, x, tt]) => { const u = eo(cl((t - tt + .1) / .35)); if (u > 0) s += plateB(x, lerp(500, 1160, u), .9, f); });
  const n = items.filter(i => t >= i[2]).length; if (n) s += pill(`x${n} COMBO`, 820, 820, pop(t, items[n - 1][2]), 4, PB.red, PB.white);
  return s;
}
function shotD(t) {
  const plates = [['soup', 540, 1110], ['sarma', 380, 1160], ['schnitzel', 560, 1170], ['pie', 740, 1160]];
  let s = arena(t, { plates, down: true, fEyes: 'closed', gEyes: t >= L(6) - .05 ? 'closed' : 'narrow', gMouth: t >= L(6) - .05 ? 'smile' : undefined });
  if (t < L(6) - .05) s += bigTitle('K.O.', 800, pop(t, W(5, 4) - .05), PB.red, 200, -6);
  else s += pill('REMATCH: NEXT SUNDAY', 540, 820, pop(t, W(6, 1)), -3, PB.gold);
  return s;
}
function sceneRender(t) {
  DARK = true;
  const c = [L(1), L(4), L(5), L(7)].map(x => x - .05);
  const h = t < c[0] ? shotA(t) : t < c[1] ? shotB(t) : t < c[2] ? shotC(t) : t < c[3] ? shotD(t) : shotA(t - L(7) + .2, true);
  setHTML('sA', h); setHTML('ovl', '');
  $('flash').setAttribute('opacity', t < .15 ? (1 - t / .15) * .85 : 0);
  const [ax, ay] = shake(t, W(5, 4) - .05, .45, 20), [bx, by] = shake(t, W(0, 5) - .05, .3, 10);
  camera({ s: 1 + .06 * (1 - eo(cl(t / .5))), dx: ax + bx, dy: ay + by });
}
function sfxEvents() {
  return { end: END, trombone: LE(7) + .12, style: 'B', bed: 'show', bpm: 128, events: [['hit', 0.02], ['hit', W(0, 5) - .05], ['pop', W(0, 7)], ['hit', L(1) - .05], ['thud', W(1, 3)], ['pop', W(2, 2)], ['thud', W(3, 2)], ['hit', L(4) - .05], ['thud', W(4, 0)], ['thud', W(4, 1)], ['thud', W(4, 2)], ['hit', W(5, 4) - .05], ['brass', W(5, 4) - .05], ['pop', W(6, 1)], ['hit', L(7) - .05], ['wipe', END]] };
}
