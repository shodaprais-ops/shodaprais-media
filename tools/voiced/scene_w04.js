useDay();
const TAG = "MISSION: MIDNIGHT";
// 0 NYE grandma swears | 1 10pm wide awake | 2 11pm resting eyes | 3 11:59 snoring | 4 Midnight fireworks | 5 (grandma) what happened | 6 wcyd
const END = LE(6) + .05;
const CAP_OPTS = { capY: 1330, darkHeader: true };
function sceneInit() { letterboxB(); }
const SCENE_SVG = `<g id="sA"></g><rect id="flash" width="1080" height="1920" fill="#FFF6D8" opacity="0"/>`;
function clock(txt, x, y, s, c = PB.red) { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-230" y="-90" width="460" height="180" rx="20" fill="#121212"/><rect x="-230" y="-90" width="460" height="180" rx="20" fill="none" stroke="${c}" stroke-width="6"/><text y="44" text-anchor="middle" class="u8" font-size="120" fill="${c}">${txt}</text></g>`; }
function armchair(x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-200" y="-420" width="400" height="320" rx="60" fill="#B0413E"/><rect x="-250" y="-220" width="500" height="200" rx="50" fill="#9A3532"/><rect x="0" y="-420" width="250" height="400" fill="#000" opacity=".15"/></g>`; }
function stage(t) { return t < L(1) - .05 ? 0 : t < L(2) - .05 ? 1 : t < L(3) - .05 ? 2 : t < L(4) - .05 ? 3 : t < L(5) - .05 ? 4 : 5; }
function room(t, loop) {
  const st = loop ? 0 : stage(t), fire = st === 4;
  let s = `<rect width="1080" height="1920" fill="${st >= 2 && st !== 4 ? '#3F3A78' : '#4FC1B8'}"/><rect x="640" y="430" width="340" height="420" fill="${fire ? '#1B1F45' : '#2B3566'}"/><path d="M810 430v420M640 640h340" stroke="#fff" stroke-width="14"/>`;
  if (fire) for (let i = 0; i < 5; i++) { const p = ((t - L(4)) * 1.4 + i * .23) % 1, cx = 690 + i * 60, cy = 520 + (i % 2) * 120; s += `<g opacity="${1 - p}">${Array.from({ length: 10 }, (_, k) => `<path d="M${cx} ${cy}l${70 * p * Math.cos(k * .63)} ${70 * p * Math.sin(k * .63)}" stroke="${[PB.gold, PB.red, '#7AD08F', '#fff'][i % 4]}" stroke-width="6"/>`).join('')}</g>`; }
  s += `<rect y="1290" width="1080" height="640" fill="${PB.floor}"/>` + garlandB(360, 30, true, 12);
  s += armchair(400, 1545, 1.25) + `<g transform="translate(400 ${1545 - 120 + (st >= 2 && st < 5 ? 30 : 0)}) scale(1.3) rotate(${st === 3 || st === 4 ? -10 : 0})">${grandmaB({ eyes: st === 5 ? 'shock' : st >= 2 ? 'closed' : 'normal', mouth: st === 5 ? 'open' : st === 0 ? 'smile' : undefined })}</g>`;
  if (st >= 2 && st < 5) for (let i = 0; i < 3; i++) { const p = (t * .7 + i / 3) % 1; s += `<text x="${500 + p * 120}" y="${860 - p * 200}" class="u8" font-size="${50 + 30 * p}" fill="#fff" opacity="${1 - p}">Z</text>`; }
  const T = loop ? '21:00' : ['21:00', '22:00', '23:00', '23:59', '00:00', '00:07'][st];
  s += clock(T, 540, 560 - 40, st === 3 ? 1.1 + .05 * Math.sin(t * 20) : 1, st === 4 ? PB.gold : PB.red);
  const bat = loop ? 100 : [100, 80, 30, 2, 0, 0][st];
  s += `<g transform="translate(110 1170)"><text y="-14" class="u8" font-size="26" fill="#fff">GRANDMA BATTERY</text><rect width="300" height="44" rx="8" fill="#121212"/><rect x="6" y="6" width="${288 * bat / 100}" height="32" rx="5" fill="${bat > 50 ? '#7AD08F' : bat > 10 ? PB.gold : PB.red}"/></g>`;
  if (!loop && st === 0) s += pill('MISSION: MIDNIGHT', 540, 760, pop(t, W(0, 3)), -3, PB.gold);
  if (st === 5) s += pill('MISSED IT', 760, 860, pop(t, W(5, 1)), 4, PB.red, PB.white);
  return `<g transform="translate(540 1000) scale(${1 + .03 * (t % 4)}) translate(-540 -1000)">${s}</g>`;
}
function sceneRender(t) {
  DARK = true;
  const loop = t >= L(6) - .05;
  setHTML('sA', room(loop ? t - L(6) + .2 : t, loop)); setHTML('ovl', '');
  $('flash').setAttribute('opacity', Math.max(t < .15 ? 1 - t / .15 : 0, t >= L(4) - .05 && t < L(5) ? .5 * (1 - cl(((t - L(4)) % .5) / .25)) : 0));
  const [ax, ay] = shake(t, L(4) - .05, .6, 18), [bx, by] = shake(t, W(3, 3), .3, 10);
  camera({ s: 1 + .06 * (1 - eo(cl(t / .5))), dx: ax + bx, dy: ay + by });
}
function sfxEvents() {
  return { end: END, trombone: LE(6) + .12, style: 'B', bed: 'epic', bpm: 90, events: [['hit', 0.02], ['pop', W(0, 3)], ['hit', L(1) - .05], ['ticks', L(1), L(2) - .2], ['hit', L(2) - .05], ['ticks', L(3) - .3, L(4) - .2], ['riser', L(4) - 1.2], ['hit', L(4) - .05], ['brass', L(4) - .05], ['hit', L(4) + .5], ['hit', L(4) + 1.0], ['thud', L(5) - .05], ['pop', W(5, 1)], ['hit', L(6) - .05], ['wipe', END]], mute: [[L(5) - .15, L(6) - .1]] };
}
