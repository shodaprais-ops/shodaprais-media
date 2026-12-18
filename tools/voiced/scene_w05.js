useDay();
const TAG = "WILD BALKANS";
// 0 Shh series starting | 1 mother takes position | 2 any movement dangerous | 3 young male asks for remote | 4 fatal mistake | 5 (mom) Shh brother | 6 wcyd
const END = LE(6) + .05;
const CAP_OPTS = { capY: 1330, darkHeader: true };
function sceneInit() { letterboxB(); }
const SCENE_SVG = `<g id="sA"></g><rect id="flash" width="1080" height="1920" fill="#FFF6D8" opacity="0"/>`;
function soap(t, txt) { return `<rect width="400" height="232" fill="#5A2A4A"/><circle cx="130" cy="110" r="44" fill="#E2A97E"/><rect x="90" y="150" width="80" height="90" fill="#8A1F3A"/><circle cx="270" cy="105" r="44" fill="#C98A5E"/><rect x="230" y="148" width="80" height="90" fill="#1F2A5A"/><path d="M100 70q30-40 60 0" fill="#2A1A10"/><path d="M240 64q30-30 60 0" fill="#2A1A10"/>${txt ? `<text x="200" y="40" text-anchor="middle" class="u8" font-size="30" fill="${PB.gold}">${txt}</text>` : ''}`; }
function den(t, o = {}) {
  let s = `<rect width="1080" height="1920" fill="#FF9F68"/><rect y="1290" width="1080" height="640" fill="${PB.floor}"/>` + tvB(780, 760, 1.0, soap(t, o.tv)) + `<rect x="680" y="920" width="200" height="370" fill="#6B4A36"/>`;
  s += sofaB(330, 1500, 1.0, '#3E7F6A');
  if (o.mom !== false) s += `<g transform="translate(260 ${1430}) scale(1.15)">${momB({ eyes: o.momEyes || 'narrow', arms: o.point ? 'point' : 'rest' })}</g>`;
  if (o.kid) s += `<g transform="translate(560 1545) scale(-1.3 1.3)">${kidB({ arms: 'shrug', eyes: o.kidEyes || 'normal' })}</g>`;
  return s;
}
function shotA(t, loop) {
  let s = `<rect width="1080" height="1920" fill="#1C1C28"/>` + tvB(540, 860, 2.0, soap(t, 'EPISODE 847'));
  if (!loop) s += lowerThird('HABITAT: LIVING ROOM', '8:00 P.M. — PRIME TIME', eo(cl((t - .4) / .4)), 1140, '#7AD08F');
  return `<g transform="translate(540 860) scale(${1 + .04 * t}) translate(-540 -860)">${s}</g>`;
}
function shotB(t) { return den(t) + lowerThird('THE BALKAN MOTHER', 'Mater balcanica', eo(cl((t - W(1, 1)) / .4)), 1140, '#7AD08F'); }
function shotC(t) {
  let s = den(t) + `<g transform="translate(560 1545) scale(-1.3 1.3)">${kidB({ eyes: 'shock' })}</g>`;
  s += `<path d="M0 0h1080v1920h-1080zM540 900m-460 0a300 300 0 1 0 920 0a300 300 0 1 0-920 0" fill="#000" fill-rule="evenodd" opacity=".0"/>`;
  s += `<path fill-rule="evenodd" fill="#000" d="M0 0h1080v1920h-1080z M100 980a240 240 0 1 0 480 0a240 240 0 1 0 -480 0z M500 980a240 240 0 1 0 480 0a240 240 0 1 0 -480 0z"/>`;
  s += pill('DANGER ZONE', 540, 600, pop(t, W(2, 3)), -3, PB.red, PB.white);
  return s;
}
function shotD(t) {
  if (t < L(4) - .05) return den(t, { kid: true }) + pill('THE REMOTE?', 700, 600, pop(t, W(3, 6)), 4, PB.white);
  let s = `<rect width="1080" height="1920" fill="#000"/>` + eyesB(0, 980, t, { stache: false, look: 30 });
  s += `<rect y="980" width="1080" height="940" fill="#7A1A10"/>` + bigTitle('FATAL MISTAKE', 1150, pop(t, W(4, 1) - .05), '#fff', 84, -3);
  return s;
}
function shotE(t) { return den(t, { tv: 'BROTHER?!', point: true, momEyes: 'shock', kid: true, kidEyes: 'closed' }) + pill('SHH!', 300, 760, pop(t, L(5)), -4, PB.gold); }
function sceneRender(t) {
  DARK = true;
  const c = [L(1), L(2), L(3), L(5), L(6)].map(x => x - .05);
  const h = t < c[0] ? shotA(t) : t < c[1] ? shotB(t) : t < c[2] ? shotC(t) : t < c[3] ? shotD(t) : t < c[4] ? shotE(t) : shotA(t - L(6) + .2, true);
  setHTML('sA', h); setHTML('ovl', '');
  $('flash').setAttribute('opacity', t < .15 ? (1 - t / .15) * .85 : 0);
  const [ax, ay] = shake(t, L(4) - .05, .45, 18), [bx, by] = shake(t, L(5) - .05, .3, 10);
  camera({ s: 1 + .06 * (1 - eo(cl(t / .5))), dx: ax + bx, dy: ay + by });
}
function sfxEvents() {
  return { end: END, trombone: LE(6) + .12, style: 'B', bed: 'tense', bpm: 72, events: [['hit', 0.02], ['whoosh', .4], ['whoosh', W(1, 1)], ['hit', L(2) - .05], ['taiko', W(2, 3)], ['hit', L(3) - .05], ['pop', W(3, 6)], ['riser', L(4) - 1.0], ['hit', L(4) - .05], ['brass', L(4) - .05], ['hit', L(5) - .05], ['pop', L(5)], ['hit', L(6) - .05], ['wipe', END]], mute: [[L(2) - .05, L(3) - .2]] };
}
