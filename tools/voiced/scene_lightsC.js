const TAG = "DAD VS LIGHTS";
// 0 Balkan dad versus the Christmas lights | 1 Round one: the knot | 2 Two hours | 3 Round two: one bulb is dead, so nothing works
// 4 He checks all eighty | 5 Finally, they light up! | 6 Mom: I bought new ones | 7 What can you do
const END = LE(8) + .05;
const CAP_OPTS = { capY: 1330, darkHeader: true };
const BC = [PB.red, PB.gold, '#4DA8FF', '#7AD08F'];
let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
function bulb(x, y, c, on, rot = 0, s = 1) {
  return `${on ? `<circle cx="${x}" cy="${y}" r="${38 * s}" fill="${c}" opacity=".45" filter="url(#glowS)"/>` : ''}<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><rect x="-7" y="-26" width="14" height="12" fill="#2A2A2A"/><path d="M0 -16q-13 0-13 16q0 14 13 22q13-8 13-22q0-16-13-16z" fill="${on ? c : mix(c, '#14182E', .62)}"/><path d="M0 -16q13 0 13 16q0 14-13 22z" fill="#000" opacity="${on ? .12 : .25}"/>${on ? '<ellipse cx="-4" cy="-2" rx="3" ry="6" fill="#fff" opacity=".7"/>' : ''}</g>`;
}
function tangle(cx, cy, r, n, lit, jit = 0, w = 10) {
  sd = 11; let p = `M${cx} ${cy}`; const pts = [];
  for (let i = 0; i < n; i++) {
    const a = rnd() * 6.283, rr = r * Math.sqrt(rnd()); const x = cx + Math.cos(a) * rr + jit * Math.sin(i * 3.1), y = cy + Math.sin(a) * rr * .85 + jit * Math.cos(i * 2.3);
    const a2 = rnd() * 6.283; p += ` Q${cx + Math.cos(a2) * r * 1.05} ${cy + Math.sin(a2) * r * .9} ${x} ${y}`; pts.push([x, y]);
  }
  let s = `<path d="${p}" fill="none" stroke="${PB.greenS}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  pts.forEach(([x, y], i) => { if (i % 2) return; s += bulb(x, y, BC[i % 4], lit, (i * 37) % 180, 1.1); });
  return s;
}
function garland(y0, sag, lit, n = 11, x0 = -40, x1 = 1120, flick = 1) {
  let s = `<path d="M${x0} ${y0}Q${(x0 + x1) / 2} ${y0 + sag * 2} ${x1} ${y0}" fill="none" stroke="${PB.greenS}" stroke-width="8"/>`;
  for (let i = 1; i < n; i++) { const u = i / n, x = lerp(x0, x1, u), y = (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * (y0 + sag * 2) + u * u * y0; s += bulb(x, y + 22, BC[i % 4], lit && ((i * 7) % 10) / 10 < flick, (i % 2 ? 8 : -8), 1.2); }
  return s;
}
function room(lit) { // style-B living room, picture area 330..1600
  return `<rect y="300" width="1080" height="1000" fill="${PB.night2}"/>
  <path d="M700 470h290v470h-290z" fill="#2B3566"/><circle cx="880" cy="590" r="60" fill="${PB.moon}"/><path d="M845 470v470M700 700h290" stroke="${PB.night2}" stroke-width="16"/>
  <path d="M700 940l-420 680h860l-150-680z" fill="#2B3566" opacity=".3"/>
  <rect y="1290" width="1080" height="340" fill="${PB.floor}"/><path d="M0 1290h1080v34h-1080z" fill="${PB.floor2}"/>
  <path d="M130 640l110 250h-60l100 250h-300l100-250h-60z" fill="${PB.greenS}"/><path d="M130 640l110 250h-60l100 250h-150z" fill="${PB.green}"/><rect x="115" y="1140" width="30" height="60" fill="#3A2418"/>`;
}
const SCENE_SVG = `<g id="sA"></g><g id="sB"></g><g id="sC"></g><g id="sD"></g><g id="sE"></g><rect id="flash" width="1080" height="1920" fill="#FFF6D8" opacity="0"/>`;
function sceneInit() {
  $('cam').insertAdjacentHTML('afterend', `<rect width="1080" height="330" fill="#000"/><rect y="1600" width="1080" height="320" fill="#000"/><path d="M0 330h1080M0 1600h1080" stroke="${PB.gold}" stroke-width="3" opacity=".5"/><g id="ovl"></g>`);
}
function shotA(t) { // split standoff: dad's eyes vs the knot
  const z = 1 + .05 * t, eyeX = 10 * Math.sin(t * 2.2);
  const vs = pop(t, W(0, 2) - .05, .4);
  return `<rect width="1080" height="1920" fill="#000"/>
  <g transform="translate(540 640) scale(${z}) translate(-540 -640)"><rect y="330" width="1080" height="600" fill="${PB.skin}"/><rect x="540" y="330" width="540" height="600" fill="${PB.skinS}"/>
   <path d="M60 470l350 60v44l-350-34zM1020 470l-350 60v44l350-34z" fill="${PB.hair}"/>
   <path d="M120 640q130-56 280 0q-140 36-280 0z" fill="${PB.white}"/><circle cx="${290 + eyeX}" cy="638" r="28" fill="${PB.hair}"/>
   <path d="M960 640q-130-56-280 0q140 36 280 0z" fill="${PB.white}"/><circle cx="${790 + eyeX}" cy="638" r="28" fill="${PB.hair}"/>
   <path d="M140 860q200-80 400-30q200-50 400 30q-40 70-400 40q-360 30-400-40z" fill="${PB.hair}"/>
   <path d="M${470 + 0} ${740 + (t * 40) % 60}q-26 50 0 60q26-10 0-60z" fill="#A9D8F5" opacity="${t > .6 ? 1 : 0}"/></g>
  <rect y="960" width="1080" height="640" fill="${PB.night2}"/>
  <g transform="translate(540 1280) scale(${1 + .04 * t}) translate(-540 -1280)">${tangle(540, 1280, 300, 56, false, 3 * Math.sin(t * 6), 12)}</g>
  <path d="M0 945h1080M0 975h1080" stroke="${PB.gold}" stroke-width="6"/>
  <g transform="translate(540 960) scale(${vs}) rotate(-6)"><rect x="-110" y="-70" width="220" height="140" fill="${PB.red}"/><text y="40" text-anchor="middle" class="u8" font-size="110" fill="${PB.white}">VS</text></g>`;
}
function shotB(t) { // the knot, two hours
  const t0 = L(2) - .05, z = 1 + .05 * (t - t0), hrs = t >= L(3);
  const spin = hrs ? (t - L(3)) * 900 : 0;
  let s = room(false);
  s += `<g transform="translate(560 560)"><circle r="78" fill="${PB.white}"/><path d="M0 -78a78 78 0 0 1 0 156z" fill="${PB.whiteS}"/><path d="M0 0v-56" stroke="${PB.hair}" stroke-width="10" transform="rotate(${spin})"/><path d="M0 0v-36" stroke="${PB.red}" stroke-width="12" transform="rotate(${spin / 12 + 60})"/><circle r="9" fill="${PB.hair}"/></g>`;
  s += `<path d="M330 1530l-330 110v40l360-130z" fill="#000" opacity=".35"/>`;
  s += `<g transform="translate(330 1530) scale(-1.45 1.45)">${dadB2({ arms: 'hold', eyes: hrs ? 'shock' : 'narrow', mouth: hrs ? 'open' : undefined })}</g>`;
  s += `<path d="M605 1240Q680 1150 700 1300" stroke="${PB.greenS}" stroke-width="10" fill="none"/>`;
  const grow = hrs ? 1 + .25 * eo(cl((t - L(3)) / 1.2)) : 1;
  s += `<g transform="translate(760 1380) scale(${grow}) translate(-760 -1380)">${tangle(760, 1380, 220, 50, false, 6 * Math.sin(t * 9), 10)}</g>`;
  if (hrs) s += `<path d="M${300 + 0} ${780 + ((t - L(3)) * 90) % 80}q-16 30 0 38q16-8 0-38z" fill="#A9D8F5"/><path d="M380 ${760 + ((t - L(3) + .4) * 90) % 80}q-14 26 0 32q14-6 0-32z" fill="#A9D8F5"/>`;
  s += pill('ROUND 1: THE KNOT', 400, 420, pop(t, W(2, 0)), -3, PB.gold);
  if (hrs) s += pill('HOUR 2', 860, 760, pop(t, L(3)), 5, PB.red, PB.white);
  return `<g transform="translate(540 1000) scale(${z}) translate(-540 -1000)">${s}</g>`;
}
function shotC(t) { // dead bulb + checking all eighty
  const chk = t >= L(5) - .05, dead = t >= W(4, 3) - .05, none = t >= W(4, 7) - .05;
  const scroll = chk ? (t - L(5)) * 520 : 0;
  let s = `<rect y="300" width="1080" height="1330" fill="#0B0E1E"/>`;
  // strand
  let st = `<path d="M-200 1100${Array.from({ length: 40 }, (_, i) => ` Q${-200 + i * 160 + 80} ${i % 2 ? 1060 : 1140} ${-200 + (i + 1) * 160} 1100`).join('')}" fill="none" stroke="${PB.greenS}" stroke-width="10"/>`;
  for (let i = 0; i < 40; i++) { const x = -40 + i * 160; const isDead = i === 4; st += bulb(x, 1126, BC[i % 4], !none && !isDead && !chk, (i % 2 ? 10 : -10), 2.2); if (isDead && dead) st += `<circle cx="${x}" cy="1140" r="74" fill="none" stroke="${PB.red}" stroke-width="10"/>`; }
  s += `<g transform="translate(${-scroll % 160 - (chk ? 160 * 2 : 0)} 0)">${st}</g>`;
  if (dead && !chk) s += pill('DEAD', 600, 950, pop(t, W(4, 5)), 4, PB.red, PB.white);
  if (none && !chk) s += pill('ALL 80: OFF', 540, 780, pop(t, W(4, 7)), -3, PB.gold);
  if (chk) { // dad eye close-up from top
    s += `<rect y="330" width="1080" height="460" fill="${PB.skin}"/><rect x="540" y="330" width="540" height="460" fill="${PB.skinS}"/>
    <path d="M220 470l300 40v36l-300-26zM860 470l-300 40v36l300-26z" fill="${PB.hair}"/>
    <path d="M250 620q120-40 260 0q-130 26-260 0z" fill="${PB.white}"/><circle cx="${400 + 20 * Math.sin(t * 14)}" cy="622" r="20" fill="${PB.hair}"/>
    <path d="M830 620q-120-40-260 0q130 26 260 0z" fill="${PB.white}"/><circle cx="${700 + 20 * Math.sin(t * 14)}" cy="622" r="20" fill="${PB.hair}"/>
    <path d="M200 790q340-90 680 0z" fill="${PB.hair}"/><path d="M0 790h1080" stroke="${PB.gold}" stroke-width="6"/>`;
    const n = Math.min(80, 1 + Math.floor(79 * cl((t - L(5) - .1) / (L(6) - L(5) - .5))));
    s += pill(`BULB ${n}/80`, 540, 920, pop(t, L(5)), -2, PB.gold);
  } else s += pill('ROUND 2', 400, 420, pop(t, L(4)), 3, PB.gold);
  return s;
}
function shotD(t) { // hero shot: lights on
  const on = t >= W(6, 2) - .05, k = on ? eo(cl((t - W(6, 2)) / .4)) : 0;
  let s = `<rect y="300" width="1080" height="1330" fill="${PB.night}"/>`;
  if (on) { let r = ''; for (let i = 0; i < 14; i++) { const a = i / 14 * 360 + t * 12; r += `<path d="M540 900L${540 + 1400 * Math.cos((a - 4) * Math.PI / 180)} ${900 + 1400 * Math.sin((a - 4) * Math.PI / 180)}L${540 + 1400 * Math.cos((a + 4) * Math.PI / 180)} ${900 + 1400 * Math.sin((a + 4) * Math.PI / 180)}z" fill="${PB.gold}"/>`; } s += `<g opacity="${.16 * k}">${r}</g><circle cx="540" cy="900" r="420" fill="${PB.gold}" opacity="${.22 * k}" filter="url(#glow)"/>`; }
  s += garland(420, 60, on, 11) + garland(560, 50, on, 9, -60, 1140);
  s += `<rect y="1480" width="1080" height="150" fill="${PB.floor}"/>`;
  s += `<g transform="translate(540 1560) scale(1.75)">${dadB2({ arms: 'up', eyes: on ? 'closed' : 'narrow', mouth: on ? 'open' : undefined })}</g>`;
  if (on) s += pill('80 / 80', 240, 1000, pop(t, W(6, 3)), -4, PB.gold);
  return `<g transform="translate(540 1560) scale(${1.08 - .05 * cl((t - L(6)) / 2)}) translate(-540 -1560)">${s}</g>`;
}
function shotE(t) { // mom with the new box
  const fl = t >= LE(7) - .1 ? 1 - cl((t - LE(7) + .1) / .5) : 1;
  let s = room(true) + garland(380, 40, true, 13, -40, 1120, fl);
  s += `<path d="M260 1540l-260 90v30l290-110zM800 1540l280 90v30l-300-110z" fill="#000" opacity=".35"/>`;
  s += `<g transform="translate(270 1545) scale(1.35)">${momB({ eyes: 'narrow' })}</g>`;
  const bp = pop(t, W(7, 3) - .05, .45);
  s += `<g transform="translate(270 1185) scale(${.8 + .15 * bp})"><rect x="-120" y="-80" width="240" height="160" fill="${PB.gold}"/><rect y="-80" width="120" height="160" fill="${PB.mustardS}"/><text y="-12" text-anchor="middle" class="u8" font-size="44" fill="${PB.hair}">NEW</text><text y="40" text-anchor="middle" class="u8" font-size="30" fill="${PB.hair}">LED · 200</text>${bulb(-80, -110, PB.red, true, -10, 1.3)}${bulb(80, -110, '#4DA8FF', true, 10, 1.3)}</g>`;
  if (t >= LE(7) + .1) { const op = pop(t, LE(7) + .1, .45); s += `<g transform="translate(270 1040) scale(${op})">${tangle(0, 0, 95, 26, false, 2 * Math.sin(t * 8), 7).replace(/translate\(/g, 'translate(')}</g>`; s += pill('NEW. ALREADY TANGLED.', 560, 760, pop(t, LE(7) + .3), -3, PB.red, PB.white); }
  s += `<g transform="translate(790 1545) scale(-1.45 1.45)">${dadB2({ eyes: 'shock', mouth: 'open' })}</g>`;
  return `<g transform="translate(540 1100) scale(${1 + .04 * (t - L(7))}) translate(-540 -1100)">${s}</g>`;
}
function timerS(t) {
  if (t < W(1, 0) - .05) return null;
  const a1 = 179 - (L(3) - L(1));
  if (t < L(3)) return 179 - (t - L(1));
  if (t < L(5)) return lerp(a1, 59, eio(cl((t - L(3)) / .6))) - Math.max(0, t - L(3) - .6);
  const a2 = 59 - Math.max(0, L(5) - L(3) - .6);
  if (t < W(6, 2)) return lerp(a2, 4, eio(cl((t - L(5)) / (W(6, 2) - L(5) - .3))));
  return 3;
}
function overlay(t) {
  if (t >= L(8) - .05) return '';
  let s = '';
  // progress bar in top letterbox: rounds + teaser flag
  const x0 = 70, x1 = 1010, X = v => x0 + (x1 - x0) * cl(v / (L(8) - .05));
  s += `<rect x="${x0}" y="306" width="${x1 - x0}" height="8" rx="4" fill="#3A3550"/><rect x="${x0}" y="306" width="${X(t) - x0}" height="8" rx="4" fill="${PB.gold}"/>`;
  [[L(2), 'R1'], [L(4), 'R2'], [L(7), '?']].forEach(([tt, lb]) => { const x = X(tt), done = t >= tt; s += `<circle cx="${x}" cy="310" r="15" fill="${done ? PB.gold : '#14182E'}" stroke="${PB.gold}" stroke-width="3"/><text x="${x}" y="316" text-anchor="middle" class="u8" font-size="${lb === '?' ? 18 : 12}" fill="${done ? PB.hair : PB.gold}">${lb}</text>`; });
  // countdown to Mom
  const v = timerS(t);
  if (v !== null) {
    const sc = pop(t, W(1, 0) - .05);
    if (t >= L(7) - .05) s += pill('MOM: HOME', 840, 430, pop(t, L(7) - .05), 3, PB.red, PB.white);
    else { const n = Math.max(0, Math.ceil(v)), txt = `MOM IN ${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
      const ok = t >= W(6, 2), warn = n <= 10 && !ok && Math.floor(t * 4) % 2 === 0;
      s += pill(ok ? '✓ ' + txt.slice(7) : txt, 840, 430, sc, 3, ok ? '#7AD08F' : warn ? PB.red : PB.white, ok ? PB.hair : warn ? PB.white : PB.hair); }
  }
  return s;
}
function sceneRender(t) {
  DARK = true;
  const cuts = [L(2) - .05, L(4) - .05, L(6) - .05, L(7) - .05, L(8) - .05];
  const sh = t < cuts[0] ? 'A' : t < cuts[1] ? 'B' : t < cuts[2] ? 'C' : t < cuts[3] ? 'D' : t < cuts[4] ? 'E' : 'A';
  for (const k of 'ABCDE') { if (k !== sh) setHTML('s' + k, ''); }
  setHTML('s' + sh, sh === 'A' && t >= cuts[4] ? shotA(t - L(8) + .25) : { A: shotA, B: shotB, C: shotC, D: shotD, E: shotE }[sh](t));
  setHTML('ovl', overlay(t));
  const fl = Math.max(t < .15 ? 1 - t / .15 : 0, t >= W(6, 2) - .05 ? 1 - cl((t - W(6, 2) + .05) / .35) : 0);
  $('flash').setAttribute('opacity', fl * .85);
  const [ax, ay] = shake(t, W(0, 2) - .05, .4, 22), [bx, by] = shake(t, W(6, 2) - .05, .5, 16), [cx, cy] = shake(t, W(7, 3) - .05, .3, 10);
  const hook = 1 + .06 * (1 - eo(cl(t / .5)));
  camera({ s: hook, dx: ax + bx + cx, dy: ay + by + cy });
}
function sfxEvents() {
  return { end: END, trombone: LE(8) + .12, style: 'B', bpm: 84, events: [['hit', 0.02], ['hit', W(0, 2) - .05], ['pop', W(1, 0)], ['click', W(1, 2)], ['hit', L(2) - .05], ['pop', W(2, 0)], ['pop', L(3)], ['ticks', L(3), L(4) - .2], ['hit', L(4) - .05], ['click', W(4, 3)], ['taiko', W(4, 7)], ['hit', L(5) - .05], ['ticks', L(5), L(6) - .3], ['riser', L(6) - 1.2], ['hit', L(6) - .05], ['ding', W(6, 2)], ['brass', W(6, 2)], ['hit', L(7) - .05], ['thud', W(7, 3)], ['fizzle', LE(7) - .1], ['pop', LE(7) + .1], ['hit', L(8) - .05], ['wipe', END]],
    mute: [[L(6) - .3, W(6, 2) + .05], [L(7) - .1, L(8) - .1]] };
}
