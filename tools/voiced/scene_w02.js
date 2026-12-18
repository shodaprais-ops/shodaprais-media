useDay();
const TAG = "GRANDMA FORECAST";
// 0 Weather alert | 1 app sunny 12 | 2 grandma's knee says snow | 3 meteorologists confused | 4 next morning snow | 5 never wrong since 1970 | 6 (grandma) I told you | 7 wcyd
const END = LE(7) + .05;
const CAP_OPTS = { capY: 1330, darkHeader: true };
function sceneInit() { letterboxB(); }
const SCENE_SVG = `<g id="sA"></g><rect id="flash" width="1080" height="1920" fill="#FFF6D8" opacity="0"/>`;
function flake(x, y, s, rot = 0) { return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" stroke="#fff" stroke-width="16" stroke-linecap="round">${[0, 60, 120].map(a => `<path d="M0 -90v180M0 -60l-25-25M0 -60l25-25M0 60l-25 25M0 60l25 25" transform="rotate(${a})"/>`).join('')}</g>`; }
function sun(x, y, s) { let r = ''; for (let i = 0; i < 8; i++) r += `<path d="M0 -120v-40" transform="rotate(${i * 45})"/>`; return `<g transform="translate(${x} ${y}) scale(${s})"><g stroke="${PB.gold}" stroke-width="16" stroke-linecap="round">${r}</g><circle r="90" fill="${PB.gold}"/></g>`; }
function studio(t) {
  let s = `<rect width="1080" height="1920" fill="#2F7FE0"/><path d="M120 520q160-90 330-30q120-80 250 10q160 20 220 140q-40 170-200 240q-120 140-300 80q-170 40-250-90q-120-120-50-350z" fill="#6BC48A"/><path d="M450 490q120-80 250 10q160 20 220 140q-40 170-200 240q-60 70-140 90z" fill="#4FA86A"/>`;
  s += flake(560, 760, 1.4 * pop(t, W(0, 2) - .05), t * 30);
  s += `<rect x="70" y="390" width="470" height="80" fill="${PB.red}"/><text x="100" y="446" class="u8" font-size="44" fill="#fff">WEATHER ALERT</text><rect x="900" y="390" width="110" height="60" rx="8" fill="${PB.red}"/><text x="955" y="432" text-anchor="middle" class="u8" font-size="28" fill="#fff">LIVE</text>`;
  s += tickerB('SNOW EXPECTED  •  STOCK UP ON BREAD AND MILK  •  GRANDMA WAS RIGHT AGAIN  •  ', t, 1180);
  return `<g transform="translate(540 760) scale(${1 + .03 * t}) translate(-540 -760)">${s}</g>`;
}
function app(t) {
  const scr = `<rect width="320" height="640" fill="#8FD3F4"/>${sun(160, 220, .8)}<text x="160" y="450" text-anchor="middle" class="u8" font-size="96" fill="#fff">12°</text><text x="160" y="510" text-anchor="middle" class="u8" font-size="30" fill="#fff">SUNNY</text>`;
  let s = `<rect width="1080" height="1920" fill="#FFD35C"/>` + phoneB(540, 860, 1.0, scr, { bg: '#8FD3F4' });
  s += pill('THE APP', 300, 455, pop(t, L(1)), -4, PB.white);
  return s;
}
function knee(t) {
  let s = roomB({ wall: '#B9A2FF', win: true });
  s += `<g transform="translate(540 1420) scale(1.5)">${grandmaB({ eyes: 'narrow' })}</g>`;
  const g = .5 + .5 * Math.sin(t * 12);
  s += `<circle cx="480" cy="1240" r="${70 + 10 * g}" fill="${PB.gold}" opacity=".45" filter="url(#glowS)"/><path d="M430 1180l30 40l-20 10l40 50M540 1190l-30 40l20 10l-40 50" stroke="${PB.gold}" stroke-width="8" fill="none"/>`;
  s += pill('KNEE: SNOW 100%', 700, 760, pop(t, W(2, 4) - .05), 4, PB.red, PB.white);
  return `<g transform="translate(500 1200) scale(${1 + .05 * (t - L(2))}) translate(-500 -1200)">${s}</g>`;
}
function lab(t) {
  let s = `<rect width="1080" height="1920" fill="#4FC1B8"/><rect x="120" y="420" width="840" height="420" fill="#fff"/><path d="M160 780${Array.from({ length: 14 }, (_, i) => ` L${180 + i * 55} ${560 + 180 * Math.sin(i * 1.7 + t * 9)}`).join('')}" stroke="${PB.red}" stroke-width="10" fill="none"/>`;
  s += shadowB(300, 200) + `<g transform="translate(300 1545) scale(1.25)">${neighborB({ eyes: 'shock' })}</g>` + shadowB(780, 200) + `<g transform="translate(780 1545) scale(-1.25 1.25)">${dadB2({ eyes: 'shock', mouth: 'open' })}</g>`;
  s += bigTitle('???', 960, pop(t, W(3, 1) - .05), '#fff', 140, 6);
  return s;
}
function morning(t) {
  let s = `<rect width="1080" height="1920" fill="#B8C4D6"/>`;
  [[80, 700, 300, '#E9A07A'], [420, 640, 280, '#8FB8E0'], [740, 720, 300, '#F2C46A']].forEach(([x, y, w, c]) => s += `<rect x="${x}" y="${y}" width="${w}" height="${1300 - y}" fill="${c}"/><path d="M${x - 20} ${y}l${w / 2 + 20} -120l${w / 2 + 20} 120z" fill="#fff"/><rect x="${x + 50}" y="${y + 120}" width="70" height="90" fill="#FFF1A8"/><rect x="${x + w - 120}" y="${y + 120}" width="70" height="90" fill="#FFF1A8"/>`);
  s += `<rect y="1240" width="1080" height="700" fill="#FFFFFF"/><path d="M0 1240q270-40 540 0t540 0v40h-1080z" fill="#EEF4FA"/>` + snowB(t, 90);
  s += pill('NEXT MORNING', 400, 455, pop(t, L(4)), -3, PB.white);
  if (t >= L(5) - .05) s += pill('NEVER WRONG SINCE 1970', 540, 600, pop(t, W(5, 2)), 3, PB.gold);
  return `<g transform="translate(540 960) scale(${1 + .03 * (t - L(4))}) translate(-540 -960)">${s}</g>`;
}
function told(t) {
  let s = roomB({ wall: '#B9A2FF', win: true }) + `<g>${snowB(t, 30)}</g>`;
  s += `<g transform="translate(420 1545) scale(1.4)">${grandmaB({ eyes: 'closed', mouth: 'smile' })}</g>`;
  s += `<g transform="translate(640 1180) scale(${pop(t, W(6, 4) - .05)})"><path d="M-80 0q0-110 80-110q80 0 80 110z" fill="${PB.red}"/><path d="M-80 0h160v24h-160z" fill="#fff"/><circle cy="-120" r="24" fill="#fff"/></g>`;
  s += pill('TOLD YOU', 700, 760, pop(t, W(6, 1)), 4, PB.gold);
  return s;
}
function sceneRender(t) {
  DARK = true;
  const c = [L(1), L(2), L(3), L(4), L(6), L(7)].map(x => x - .05);
  const h = t < c[0] ? studio(t) : t < c[1] ? app(t) : t < c[2] ? knee(t) : t < c[3] ? lab(t) : t < c[4] ? morning(t) : t < c[5] ? told(t) : studio(t - L(7) + .2);
  setHTML('sA', h); setHTML('ovl', '');
  $('flash').setAttribute('opacity', Math.max(t < .15 ? 1 - t / .15 : 0, t >= L(4) - .05 ? .7 * (1 - cl((t - L(4) + .05) / .35)) : 0));
  const [ax, ay] = shake(t, W(2, 4) - .05, .35, 12), [bx, by] = shake(t, L(4) - .05, .4, 14);
  camera({ s: 1 + .06 * (1 - eo(cl(t / .5))), dx: ax + bx, dy: ay + by });
}
function sfxEvents() {
  return { end: END, trombone: LE(7) + .12, style: 'B', bed: 'show', bpm: 116, events: [['hit', 0.02], ['ding', W(0, 2)], ['whoosh', L(1) - .2], ['pop', L(1)], ['whoosh', L(2) - .2], ['thud', W(2, 4) - .05], ['hit', L(3) - .05], ['boing', W(3, 1)], ['hit', L(4) - .05], ['brass', L(4) - .05], ['pop', W(5, 2)], ['hit', L(6) - .05], ['pop', W(6, 1)], ['hit', L(7) - .05], ['wipe', END]] };
}
