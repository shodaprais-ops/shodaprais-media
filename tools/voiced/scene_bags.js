const TAG = "THE BAG OF BAGS";
// 0 sacred object 1 bag full of bags 2 four hundred 3 uses zero 4 dad throws one 5 mom hears 6 put it back 7 from 1998 8 wcyd
const END = L(8) - .1;
const CAP_OPTS = { capY: 1500 };
function Zp(svg, x, yF, s, flip) { return `<g transform="translate(${x} ${yF}) scale(${flip ? -s : s} ${s}) translate(-80 -286)">${svg}</g>`; }
function bag(col, s = 1, rot = 0, x = 0, y = 0) { return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" stroke="#121212" stroke-width="5" stroke-linejoin="round"><path d="M-40 -60h80l10 90q0 10-10 10h-80q-10 0-10-10z" fill="${col}"/><path d="M-24 -60q0-30 12-30q12 0 12 30M0 -60q0-30 12-30q12 0 12 30" fill="none"/><path d="M-20 0h40" stroke-width="3" opacity=".5"/></g>`; }
const COLS = ['#FBF8F1', '#F2D98A', '#7FB3CF', '#E86A5A', '#B5E3C0', '#FFE14D', '#D8C7F0'];
const SCENE_SVG = `
<g id="kitchen">
<rect width="1080" height="1920" fill="url(#tilesK)"/>
<rect y="0" width="1080" height="620" fill="#F2E6CF"/><path d="M0 620h1080" stroke="#C9B79A" stroke-width="10"/>
<g filter="url(#sh)"><rect x="40" y="160" width="430" height="300" fill="#C98E5A" stroke="#121212" stroke-width="6"/><path d="M255 160v300" stroke="#121212" stroke-width="5"/><circle cx="235" cy="320" r="9" fill="#121212"/><circle cx="275" cy="320" r="9" fill="#121212"/>
 <rect x="610" y="160" width="430" height="300" fill="#C98E5A" stroke="#121212" stroke-width="6"/><path d="M825 160v300" stroke="#121212" stroke-width="5"/></g>
<rect x="0" y="1000" width="1080" height="40" fill="#E9DFC6" stroke="#121212" stroke-width="5"/>
<g filter="url(#sh)"><rect x="0" y="1040" width="1080" height="560" fill="#C98E5A" stroke="#121212" stroke-width="6"/>
 <path d="M360 1040v560M720 1040v560" stroke="#121212" stroke-width="5"/><circle cx="330" cy="1180" r="12" fill="#D9A441" stroke="#121212" stroke-width="4"/><circle cx="750" cy="1180" r="12" fill="#D9A441" stroke="#121212" stroke-width="4"/></g>
<rect x="0" y="1600" width="1080" height="320" fill="#9C7049"/>
<g id="halo"></g>
<g id="bigBag"></g>
<g id="rain"></g>
<g id="bin"><g filter="url(#sh)"><path d="M820 1820l-20-200h200l-20 200z" fill="#5E6B7A" stroke="#121212" stroke-width="6"/><rect x="790" y="1596" width="220" height="30" rx="8" fill="#4A5563" stroke="#121212" stroke-width="5"/></g></g>
<g id="dad"></g><g id="mom"></g>
</g>
<g id="far" opacity="0"><rect width="1080" height="1920" fill="#3E5A7A"/><rect width="1080" height="1920" fill="url(#damask)" opacity=".3"/>
 <rect y="1300" width="1080" height="620" fill="#7A5A44"/><g filter="url(#sh)"><rect x="100" y="1080" width="880" height="260" rx="50" fill="url(#sofaG)" stroke="#121212" stroke-width="5"/></g>
 <g id="momFar"></g><g id="ears"></g>
 <text x="540" y="1250" text-anchor="middle" class="u8" font-size="56" fill="#F4EEE2" opacity=".9">3 ROOMS AWAY</text></g>
<g id="labels"></g>`;
function sceneRender(t) {
  const tReveal = W(1, 1), t400 = W(2, 2), tDad = L(4), tFar = L(5), tBack = L(6), t98 = W(7, 4);
  const inFar = win(t, tFar, tBack - .05);
  $('far').setAttribute('opacity', inFar ? 1 : 0); $('kitchen').setAttribute('opacity', inFar ? 0 : 1);
  let [sx, sy] = shake(t, tBack, .45, 16);
  // halo & big bag on cabinet handle (center)
  const glow = t < tDad ? .55 + .2 * Math.sin(t * 4) : .2;
  setHTML('halo', `<circle cx="540" cy="1160" r="${260 + 20 * Math.sin(t * 3)}" fill="#FFE9A8" opacity="${glow}" filter="url(#glow)"/>` + (t < tDad ? [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4 + t * .4; return `<path d="M${540 + Math.cos(a) * 250} ${1160 + Math.sin(a) * 250}L${540 + Math.cos(a) * 330} ${1160 + Math.sin(a) * 330}" stroke="#FFD27A" stroke-width="12" stroke-linecap="round" opacity="${glow}"/>`; }).join('') : ''));
  const grow = 1 + (t >= t400 ? .25 * eio(cl((t - t400) / .5)) : 0);
  let bb = `<g transform="translate(540 1180) scale(${1.9 * grow})" filter="url(#sh)"><path d="M-70 -90h140l18 160q0 14-14 14h-148q-14 0-14-14z" fill="#FBF8F1" stroke="#121212" stroke-width="5"/>`;
  bb += [[-40, -100, 0], [10, -110, 2], [45, -95, 4], [-20, -120, 3], [25, -125, 6]].map(([x, y, c]) => bag(COLS[c], .55, x / 3, x, y)).join('');
  bb += `<path d="M-40 -90q0-50 40-50q40 0 40 50" fill="none" stroke="#121212" stroke-width="6"/></g>`;
  setHTML('bigBag', bb);
  // rain of bags on 400
  if (win(t, t400, L(4))) {
    let r = ''; for (let i = 0; i < 26; i++) { const ph = ((t - t400) * 1.1 + i * .137) % 1.3; const x = (i * 211) % 1080; r += bag(COLS[i % 7], .9, (i * 37) % 60 - 30 + ph * 90, x, -120 + ph * 1600); }
    setHTML('rain', r);
  } else setHTML('rain', '');
  // dad sneaking
  if (t >= tDad && !inFar) {
    const p = cl((t - tDad) / (tBack - tDad + .01)); const dx = t < tBack ? lerp(250, 700, eio(cl((t - tDad) / 1.4))) : 700;
    const tip = Math.abs(Math.sin(t * 6)) * 14;
    const caught = t >= tBack;
    let d = Zp(dad({ arms: 'hold', eyes: caught ? 'shock' : 'sly', mouth: caught ? 'open' : 'flat' }), dx, 1800 - (caught ? 0 : tip), 2.3);
    d += bag(COLS[3], caught ? 1.2 : 1.1, caught ? -20 : 10, dx - 175 + (caught ? 0 : 0), 1530 + (caught ? -40 : 0));
    setHTML('dad', d);
  } else setHTML('dad', '');
  // mom appears at put it back
  if (t >= tBack) {
    const mp = pop(t, tBack, .35);
    setHTML('mom', `<g transform="translate(${lerp(1200, 330, eo(cl((t - tBack) / .25)))} 0)">${Zp(woman({ dress: '#3D6FB5', apron: 'url(#dots)', arms: 'point', mouth: talk(t, L(6), LE(7)) ? 'open' : 'flat' }), 0, 1800, 2.4 * (.9 + .1 * mp), true)}</g>`);
  } else setHTML('mom', '');
  // far room
  if (inFar) {
    const hear = W(5, 2);
    setHTML('momFar', Zp(woman({ dress: '#3D6FB5', apron: 'url(#dots)', arms: 'rest', mouth: t > hear ? 'flat' : 'smile' }), 540, 1420, 2.6));
    const e = t > hear ? pop(t, hear) : 0;
    setHTML('ears', e ? `<g transform="translate(540 700) scale(${e * .8})"><text text-anchor="middle" class="u8" font-size="200" fill="#FFE14D" stroke="#121212" stroke-width="10" paint-order="stroke">!</text></g>` + [0, 1, 2].map(i => `<path d="M${380 - i * 40} ${760 - i * 10}q-30 40 0 80M${700 + i * 40} ${760 - i * 10}q30 40 0 80" stroke="#FFE14D" stroke-width="10" fill="none" stroke-linecap="round" opacity="${1 - i * .3}"/>`).join('') : '');
  }
  // labels
  let lab = '';
  if (win(t, W(0, 5), tReveal)) lab += pill('SACRED OBJECT', 540, 600, pop(t, W(0, 5)), -4);
  if (win(t, tReveal, L(2))) lab += pill('THE BAG OF BAGS', 540, 600, pop(t, tReveal), -4);
  if (win(t, t400, L(3))) lab += pill('BAGS: 400', 540, 600, pop(t, t400), 4, '#FF5A4D', '#fff');
  if (win(t, W(3, 2), L(4))) lab += pill('USED: 0', 540, 600, pop(t, W(3, 2)), -4);
  if (win(t, t98, END)) lab += pill('SINCE 1998', 540, 600, pop(t, t98), 6, '#FF5A4D', '#fff');
  setHTML('labels', inFar ? '' : lab);
  // camera
  let s = 1.06 + .01 * Math.sin(t * .7), cx = 540, cy = 1100;
  if (t < tReveal) { s = lerp(1.0, 1.35, eio(cl(t / Math.max(.5, tReveal)))); cy = 1150; }
  else if (t < tDad) { s = 1.2; cy = 1100; }
  else if (t < tBack) { s = 1.1; cx = 560; cy = 1350; }
  else { s = 1.18 + .04 * eio(cl((t - t98) / .4)); cx = 520; cy = 1330; }
  if (inFar) { s = 1 + .2 * eio(cl((t - W(5, 2)) / .4)); cx = 540; cy = 1000; }
  camera({ s, cx, cy, dx: sx, dy: sy }); screenLayer('labels');
}
function sfxEvents() {
  return { end: END, trombone: LE(8) + .12, events: [['ding', W(0, 5)], ['pop', W(1, 1)], ['boom', W(2, 2)], ['pop', W(3, 2)], ['whoosh', L(5) - .1], ['ding', W(5, 2)], ['thud', L(6)], ['pop', W(7, 4)], ['wipe', END]] };
}
