useDay();
const TAG = "WEDDING TOP 3";
// 0 top songs #3 same song | 1 #2 same | 2 #1 same again | 3 requested by uncle nine times | 4 money on forehead | 5 band crying singer rich | 6 (dad) one more time | 7 wcyd
const END = LE(7) + .05;
const CAP_OPTS = { capY: 1330, darkHeader: true };
function sceneInit() { letterboxB(); }
const SCENE_SVG = `<g id="sA"></g><rect id="flash" width="1080" height="1920" fill="#FFF6D8" opacity="0"/>`;
function disc(x, y, s, r) { return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><circle r="200" fill="#121212"/>${[60, 100, 140, 180].map(a => `<circle r="${a}" fill="none" stroke="#333" stroke-width="4"/>`).join('')}<circle r="60" fill="${PB.red}"/><circle r="10" fill="#fff"/><path d="M-30 -180a180 180 0 0 1 60 0" stroke="#555" stroke-width="10" fill="none"/></g>`; }
function chart(t, loop) {
  const n = loop ? 3 : t >= L(2) - .05 ? 1 : t >= L(1) - .05 ? 2 : 3;
  let s = `<rect width="1080" height="1920" fill="#5A2A8A"/>`; for (let i = 0; i < 8; i++) s += `<rect x="${i * 140}" y="${330 + ((t * 300 + i * 200) % 1200)}" width="60" height="400" fill="#FF4FA0" opacity=".12"/>`;
  s += disc(540, 880, 1.2, t * 200);
  s += `<g transform="translate(540 560) scale(${pop(t, n === 3 ? W(0, 6) : n === 2 ? L(1) - .05 : L(2) - .05, .35)})"><text text-anchor="middle" class="u8" font-size="200" fill="${PB.gold}">#${n}</text></g>`;
  s += `<g transform="translate(540 1180)"><rect x="-380" y="-60" width="760" height="110" rx="20" fill="#121212"/><text y="18" text-anchor="middle" class="u8" font-size="50" fill="#fff">♪ THE SAME SONG ♪</text></g>`;
  if (n === 1 && t >= W(2, 5)) s += pill('AGAIN', 860, 1000, pop(t, W(2, 5)), 6, PB.red, PB.white);
  return s;
}
function hall(t, o = {}) {
  let s = `<rect width="1080" height="1920" fill="#FF7FA8"/>` + garlandB(360, 40, true, 13) + `<rect y="1290" width="1080" height="640" fill="${PB.floor}"/><rect x="80" y="1060" width="920" height="40" fill="#8A3A6A"/>`;
  s += `<g transform="translate(540 1300) scale(1.2)">${auntB({ eyes: 'closed', mouth: 'open' })}</g><rect x="520" y="830" width="16" height="100" fill="#333"/><circle cx="528" cy="826" r="18" fill="#555"/>`;
  if (o.bills) for (let i = 0; i < Math.min(9, o.bills); i++) s += billB(470 + (i % 3) * 60, 690 + Math.floor(i / 3) * 34 - 20, .5, -15 + i * 5, '50');
  [[190, dadB2], [890, neighborB]].forEach(([x, fn]) => { s += `<g transform="translate(${x} 1300) scale(1.0)">${fn({ eyes: 'closed' })}</g>`; if (o.cry) for (let i = 0; i < 2; i++) { const p = (t * 1.5 + i / 2) % 1; s += `<path d="M${x - 20 + i * 40} ${830 + p * 90}q-10 20 0 26q10-6 0-26z" fill="#4DA8FF" opacity="${1 - p}"/>`; } });
  s += `<rect x="130" y="1010" width="120" height="110" rx="10" fill="#B0413E"/><rect x="150" y="1010" width="80" height="110" fill="#fff" opacity=".3"/>`;
  return s;
}
function uncle(t) {
  let s = `<rect width="1080" height="1920" fill="#FFD35C"/><rect y="1290" width="1080" height="640" fill="${PB.floor}"/><rect x="200" y="1150" width="680" height="40" fill="#fff"/>`;
  s += `<g transform="translate(540 1545) scale(1.45)">${dadB2({ eyes: 'narrow', mouth: 'smile', arms: 'hold' })}</g>` + billB(300, 1120, 1.1, -12, '50');
  const n = t >= W(3, 4) ? Math.min(9, 1 + Math.floor((t - W(3, 4)) * 14)) : 0;
  s += pill('REQUESTED BY UNCLE', 540, 455, pop(t, W(3, 2)), -3, PB.white);
  if (n) s += `<g transform="translate(540 700)"><rect x="-200" y="-70" width="400" height="130" rx="20" fill="#121212"/><text y="30" text-anchor="middle" class="u8" font-size="90" fill="${PB.gold}">x${n}</text></g>`;
  return s;
}
function sceneRender(t) {
  DARK = true;
  const c = [L(3), L(4), L(6), L(7)].map(x => x - .05);
  let h;
  if (t < c[0]) h = chart(t); else if (t < c[1]) h = uncle(t);
  else if (t < c[2]) h = hall(t, { bills: Math.floor(cl((t - L(4)) / .9) * 9), cry: t >= L(5) - .05 }) + (t >= L(5) - .05 ? pill('BAND: CRYING', 260, 600, pop(t, W(5, 3)), -5, '#4DA8FF') + pill('SINGER: RICH', 800, 600, pop(t, W(5, 7)), 5, PB.gold) : pill('MONEY ON THE FOREHEAD', 540, 455, pop(t, W(4, 3)), -3, PB.white));
  else if (t < c[3]) h = `<g>${hall(t, { bills: 9, cry: true })}</g><g transform="translate(540 1545) scale(1.5)">${dadB2({ eyes: 'closed', mouth: 'open', arms: 'up' })}</g>` + pill('ONE MORE TIME!', 540, 455, pop(t, L(6)), -3, PB.red, PB.white);
  else h = chart(t - L(7) + .2, true);
  setHTML('sA', h); setHTML('ovl', '');
  $('flash').setAttribute('opacity', t < .15 ? (1 - t / .15) * .85 : 0);
  const [ax, ay] = shake(t, L(2) - .05, .35, 12), [bx, by] = shake(t, L(6), .4, 16);
  camera({ s: 1 + .06 * (1 - eo(cl(t / .5))), dx: ax + bx, dy: ay + by });
}
function sfxEvents() {
  return { end: END, trombone: LE(7) + .12, style: 'B', bed: 'play', bpm: 132, events: [['hit', 0.02], ['hit', W(0, 6)], ['hit', L(1) - .05], ['hit', L(2) - .05], ['brass', L(2) - .05], ['pop', W(2, 5)], ['hit', L(3) - .05], ['ticks', W(3, 4), W(3, 4) + .65], ['hit', L(4) - .05], ['ticks', L(4), L(4) + .9], ['pop', W(5, 3)], ['ding', W(5, 7)], ['hit', L(6) - .05], ['hit', L(7) - .05], ['wipe', END]] };
}
