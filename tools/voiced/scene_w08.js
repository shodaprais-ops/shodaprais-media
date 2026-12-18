useDay();
const TAG = "SUNDAY 8 A.M.";
// 0 Sunday 8am sleep in | 1 then you hear it | 2 the drill | 3 inside the house | 4 (dad) one picture | 5 pictures one holes eleven | 6 wcyd
const END = LE(6) + .05;
const CAP_OPTS = { capY: 1330, darkHeader: true };
function sceneInit() { letterboxB(); }
const SCENE_SVG = `<g id="sA"></g><rect id="flash" width="1080" height="1920" fill="#FFF6D8" opacity="0"/>`;
function bedroom(t, loop) {
  let s = `<rect width="1080" height="1920" fill="#8FB8E0"/><rect x="620" y="430" width="340" height="380" fill="#FFF1A8"/><path d="M790 430v380M620 620h340" stroke="#8FB8E0" stroke-width="14"/><path d="M620 810l-300 700h640l40-700z" fill="#FFF1A8" opacity=".35"/><rect y="1290" width="1080" height="640" fill="#C98A5A"/>`;
  s += `<rect x="80" y="1080" width="760" height="300" rx="30" fill="#fff"/><rect x="80" y="1180" width="760" height="200" fill="${PB.blue}"/><rect x="80" y="980" width="60" height="400" fill="#8A5A3A"/><ellipse cx="220" cy="1150" rx="90" ry="50" fill="#F4F1EA"/><circle cx="250" cy="1110" r="62" fill="${PB.skin}"/><path d="M215 1105h22M262 1105h22" stroke="${PB.hair}" stroke-width="6"/>`;
  for (let i = 0; i < 3; i++) { const p = (t * .6 + i / 3) % 1; s += `<text x="${330 + p * 120}" y="${1040 - p * 180}" class="u8" font-size="${44 + 30 * p}" fill="#fff" opacity="${1 - p}">Z</text>`; }
  s += `<g transform="translate(860 1100)"><rect x="-110" y="-60" width="220" height="110" rx="14" fill="#121212"/><text y="26" text-anchor="middle" class="u8" font-size="62" fill="${PB.red}">08:00</text></g>`;
  if (!loop) s += pill('SUNDAY', 380, 455, pop(t, W(0, 0)), -3, PB.gold);
  return `<g transform="translate(400 1100) scale(${1 + .03 * t}) translate(-400 -1100)">${s}</g>`;
}
function wake(t) {
  let s = `<rect width="1080" height="1920" fill="#000"/>` + eyesB(0, 980, t, { stache: false, look: -30 * Math.sin(t * 3) }).replace(/M60 [^z]*z/, '');
  s += `<rect y="980" width="1080" height="940" fill="#2A1550"/>`;
  for (let i = 0; i < 4; i++) { const p = ((t * 1.2) + i / 4) % 1; s += `<circle cx="540" cy="1250" r="${60 + p * 400}" fill="none" stroke="${PB.red}" stroke-width="10" opacity="${1 - p}"/>`; }
  return s;
}
function drillTitle(t) {
  let s = `<rect width="1080" height="1920" fill="#7A1A10"/>` + drillB(420, 1020, 2.6, -8, t * 2000);
  s += `<g transform="translate(540 600) scale(${pop(t, L(2) - .05, .3)})"><text text-anchor="middle" class="u8" font-size="150" fill="#fff">THE DRILL</text>${[-300, -80, 150, 300].map((x, i) => `<rect x="${x}" y="20" width="18" height="${40 + 30 * i + 40 * cl((t - L(2)) / 1)}" rx="9" fill="#fff"/>`).join('')}</g>`;
  return s;
}
function hall(t) {
  const z = 1 + .25 * eio(cl((t - L(3)) / 1.6));
  let s = `<rect width="1080" height="1920" fill="#3F3A78"/><path d="M0 300l340 380v820l-340 420zM1080 300l-340 380v820l340 420z" fill="#2B275A"/><rect x="340" y="680" width="400" height="820" fill="#2B275A"/><rect x="390" y="720" width="300" height="780" fill="#FFF1A8" transform="translate(${4 * Math.sin(t * 60)} 0)"/><rect x="390" y="720" width="300" height="780" fill="none" stroke="#8A5A3A" stroke-width="14"/>`;
  s += pill('INSIDE THE HOUSE', 540, 560, pop(t, W(3, 4)), -3, PB.red, PB.white);
  return `<g transform="translate(540 1100) scale(${z}) translate(-540 -1100)">${s}</g>`;
}
function wall(t) {
  const n = t >= L(5) - .05 ? 11 : Math.min(11, Math.floor(cl((t - L(4)) / (L(5) - L(4))) * 6));
  let s = `<rect width="1080" height="1920" fill="#FFD35C"/><rect y="1290" width="1080" height="640" fill="${PB.floor}"/>`;
  const H = [[300, 600], [360, 640], [420, 580], [500, 700], [340, 760], [560, 620], [620, 690], [450, 800], [300, 860], [700, 600], [520, 520]];
  H.slice(0, n).forEach(([x, y]) => s += `<circle cx="${x}" cy="${y}" r="12" fill="#3A2A1A"/>`);
  s += frameB(t >= L(5) - .05 ? 460 : 230, t >= L(5) - .05 ? 700 : 1480, 1.1, t >= L(5) - .05 ? 12 : 0);
  s += `<g transform="translate(820 1545) scale(-1.4 1.4)">${dadB2({ eyes: 'closed', mouth: 'smile', arms: 'hold' })}</g>` + drillB(640, 1020, .9, 180, t * 1500);
  if (t >= L(5) - .05) { s += pill('PICTURES: 1', 330, 455, pop(t, W(5, 0)), -3, PB.white); s += pill('HOLES: 11', 760, 455, pop(t, W(5, 2)), 3, PB.red, PB.white); }
  return s;
}
function sceneRender(t) {
  DARK = true;
  const c = [L(1), L(2), L(3), L(4), L(6)].map(x => x - .05);
  const h = t < c[0] ? bedroom(t) : t < c[1] ? wake(t) : t < c[2] ? drillTitle(t) : t < c[3] ? hall(t) : t < c[4] ? wall(t) : bedroom(t - L(6) + .2, true);
  setHTML('sA', h); setHTML('ovl', '');
  $('flash').setAttribute('opacity', t < .15 ? (1 - t / .15) * .85 : 0);
  const dr = t >= L(2) - .05 && t < L(4) ? 6 : 0;
  const [ax, ay] = shake(t, L(2) - .05, .6, 22);
  camera({ s: 1 + .06 * (1 - eo(cl(t / .5))), dx: ax + dr * Math.sin(t * 90), dy: ay + dr * Math.cos(t * 77) });
}
function sfxEvents() {
  return { end: END, trombone: LE(6) + .12, style: 'B', bed: 'tense', bpm: 70, events: [['hit', 0.02], ['pop', W(0, 0)], ['hit', L(1) - .05], ['riser', L(2) - 1.0], ['hit', L(2) - .05], ['brass', L(2) - .05], ['ticks', L(2), L(4)], ['hit', L(3) - .05], ['taiko', W(3, 4)], ['hit', L(4) - .05], ['ticks', W(4, 2), L(5) - .2], ['hit', L(5) - .05], ['pop', W(5, 0)], ['thud', W(5, 2)], ['hit', L(6) - .05], ['wipe', END]], mute: [[L(0), L(1) - .3], [L(4) - .1, L(5) - .1]] };
}
