const TAG = "“HAPPY NEW YEAR”";
// 0 start on Dec 1 | 1 Three pm Boom | 2 Three am Boom | 3 dog under bed | 4 Then Dec 31 | 5 Midnight everyone waits | 6 Silence | 7 used them all up | 8 end
const END = L(8) - .1;
const SCENE_SVG = `
<g id="ext">
 <rect id="sky" width="1080" height="1920" fill="url(#nightG)"/>
 <rect id="skyDay" width="1080" height="1920" fill="#8EC5E8" opacity="0"/>
 <g id="stars"></g>
 <g id="bursts"></g>
 <g id="blocks"></g>
 <rect y="1500" width="1080" height="420" fill="#2A2F3A"/><path d="M0 1500h1080" stroke="#121212" stroke-width="6"/>
 <path d="M0 1640h1080" stroke="#FFE14D" stroke-width="10" stroke-dasharray="60 50" opacity=".6"/>
 <g id="boxes"></g>
</g>
<g id="bed" opacity="0">
 <rect width="1080" height="1220" fill="#5B6B8C"/><rect width="1080" height="1220" fill="url(#damask)" opacity=".25"/>
 <rect y="1184" width="1080" height="736" fill="#4A3B33"/><rect y="1184" width="1080" height="736" fill="url(#parquet)" opacity=".5"/>
 <g filter="url(#sh)"><rect x="620" y="420" width="300" height="300" fill="#1B2547" stroke="#F4EEE2" stroke-width="16"/><path d="M770 420v300M620 570h300" stroke="#F4EEE2" stroke-width="10"/></g>
 <g id="winFlash"></g>
 <g filter="url(#sh)"><rect x="100" y="760" width="100" height="420" rx="16" fill="#7A4E31" stroke="#121212" stroke-width="5"/>
  <rect x="160" y="900" width="820" height="160" rx="20" fill="#F2F0E8" stroke="#121212" stroke-width="5"/>
  <path d="M180 900q300-60 600 0" fill="#7FB3CF" stroke="#121212" stroke-width="5"/>
  <rect x="190" y="1060" width="770" height="40" fill="#7A4E31" stroke="#121212" stroke-width="5"/>
  <rect x="190" y="1100" width="770" height="140" fill="#140F0C"/>
  <rect x="200" y="1240" width="28" height="40" fill="#7A4E31" stroke="#121212" stroke-width="5"/><rect x="920" y="1240" width="28" height="40" fill="#7A4E31" stroke="#121212" stroke-width="5"/>
  <path d="M190 1060v80q40-30 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t90 0v-80" fill="#E9C46A" stroke="#121212" stroke-width="4"/></g>
 <g id="dogEyes"></g>
</g>
<g id="labels"></g>`;
function sceneInit() {
  let st = ''; for (let i = 0; i < 60; i++) { const x = (i * 197) % 1080, y = 220 + (i * 131) % 900; st += `<circle cx="${x}" cy="${y}" r="${1.5 + (i % 3)}" fill="#fff" opacity="${.4 + (i % 4) * .15}"/>`; }
  $('stars').innerHTML = st;
}
function blocksSVG(lit, people, peep) {
  const B = [[40, 760, 330, 740], [380, 620, 330, 880], [720, 820, 320, 680]]; let s = '';
  B.forEach(([x, y, w, h], bi) => {
    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${['#C9B79A', '#B8A58A', '#C2AF92'][bi]}" stroke="#121212" stroke-width="5" filter="url(#sh)"/>`;
    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#0D1226" opacity=".45"/>`;
    for (let r = 0; r * 110 + 50 < h - 60; r++) for (let c = 0; c < 3; c++) {
      const wx = x + 30 + c * 100, wy = y + 40 + r * 110; const id = bi * 50 + r * 3 + c;
      const on = lit >= 1 ? true : ((id * 37) % 100) / 100 < lit;
      s += `<rect x="${wx}" y="${wy}" width="70" height="60" fill="${on ? '#FFD86B' : '#1B2547'}" stroke="#121212" stroke-width="4"/>`;
      if (people && r < 4 && (id % 2 === 0)) { s += `<g transform="translate(${wx + 35 - 80 * .55} ${wy + 30 - 50 * .55}) scale(.55)">${mascot({ eyes: peep, mouth: 'flat', tilt: (id % 3 - 1) * 6, arms: 'down' })}</g>`; }
      s += `<path d="M${wx - 6} ${wy + 62}h82" stroke="#121212" stroke-width="5"/>`;
    }
  });
  return s;
}
function burst(x, y, p, col, r0 = 170) {
  if (p <= 0 || p >= 1) return ''; const r = r0 * 1.45 * eo(p), o = 1 - p; let s = `<circle cx="${x}" cy="${y}" r="${r * .9}" fill="${col}" opacity="${o * .25}" filter="url(#glow)"/>`;
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; s += `<path d="M${x + Math.cos(a) * r * .35} ${y + Math.sin(a) * r * .35}L${x + Math.cos(a) * r} ${y + Math.sin(a) * r + p * 40}" stroke="${col}" stroke-width="7" stroke-linecap="round" opacity="${o}"/><circle cx="${x + Math.cos(a) * r}" cy="${y + Math.sin(a) * r + p * 40}" r="6" fill="#fff" opacity="${o}"/>`; }
  return s;
}
function sceneRender(t) {
  const inBed = win(t, L(3) - .1, L(4) - .1);
  $('ext').setAttribute('opacity', inBed ? 0 : 1); $('bed').setAttribute('opacity', inBed ? 1 : 0);
  const day = win(t, L(1) - .1, L(2) - .1);
  $('skyDay').setAttribute('opacity', day ? 1 : 0); $('stars').setAttribute('opacity', day ? 0 : 1);
  DARK = !day;
  // bursts: Dec 1 random ones, 3pm, 3am
  let b = '';
  const B1 = [[0.9, 300, 420, '#FF5A4D'], [1.8, 780, 360, '#4DA8FF'], [2.6, 520, 300, '#FFE14D']];
  B1.forEach(([tt, x, y, c]) => { if (t < L(1) - .1) b += burst(x, y, (t - tt) / 1.1, c, 140); });
  b += burst(560, 380, (t - W(1, 2)) / 1.2, '#FFE14D', 240); b += burst(330, 470, (t - W(1, 2) - .2) / 1.1, '#FF5A4D', 160);
  b += burst(540, 360, (t - W(2, 2)) / 1.2, '#4DA8FF', 260); b += burst(800, 460, (t - W(2, 2) - .15) / 1.1, '#FF5A4D', 170);
  // midnight sad sparkler
  if (win(t, W(6, 0) + .3, END)) { const p = cl((t - W(6, 0) - .3) / 2.4); const sx = 560, sy = 900; for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + t * 9; const rr = 10 + 14 * Math.abs(Math.sin(t * 20 + i)); b += `<path d="M${sx} ${sy}l${Math.cos(a) * rr * (1 - p)} ${Math.sin(a) * rr * (1 - p)}" stroke="#FFE14D" stroke-width="3" opacity="${1 - p}"/>`; } }
  setHTML('bursts', b);
  // windows: lit at 3am after boom (woken), people on balconies at midnight
  const mid = t >= L(4) - .1;
  const lit = t < L(1) - .1 ? .45 : day ? .1 : (t < L(3) ? cl((t - W(2, 2) - .3) / .6) * .95 + .05 : .9);
  const peep = t >= L(6) ? 'tired' : 'wide';
  setHTML('blocks', blocksSVG(mid ? 1 : lit, mid, peep));
  // empty boxes on line 7
  let bx = ''; if (t >= W(7, 2)) for (let i = 0; i < 7; i++) { const p = pop(t, W(7, 2) + i * .07); bx += `<g transform="translate(${180 + i * 115} ${1560}) rotate(${(i % 3 - 1) * 8}) scale(${p})"><rect x="-45" y="-80" width="90" height="80" fill="#C2311F" stroke="#121212" stroke-width="4"/><text y="-32" text-anchor="middle" class="u8" font-size="16" fill="#FFE14D">EMPTY</text></g>`; }
  setHTML('boxes', bx);
  // bedroom: dog eyes under bed + window flashes
  if (inBed) {
    const flash = (Math.floor(t * 2.2) % 3 === 0);
    setHTML('winFlash', flash ? `<rect x="628" y="428" width="284" height="284" fill="#FFE14D" opacity=".55"/>` : '');
    const blink = (t % 1.7) < .1;
    setHTML('dogEyes', `<g transform="translate(560 1170)"><ellipse cx="-30" cy="0" rx="${16}" ry="${blink ? 2 : 16}" fill="#fff"/><ellipse cx="30" cy="0" rx="16" ry="${blink ? 2 : 16}" fill="#fff"/><circle cx="-26" cy="2" r="${blink ? 0 : 7}" fill="#121212"/><circle cx="34" cy="2" r="${blink ? 0 : 7}" fill="#121212"/><path d="M-52 -26l18 8M52 -26l-18 8" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>`);
  }
  // labels
  let lab = '';
  if (win(t, W(0, 6) - .1, L(1) - .1)) lab += pill('DEC 1', 540, 560, pop(t, W(0, 7)), -4);
  if (win(t, L(1), L(2) - .1)) lab += pill('DEC 9 · 15:00', 540, 640, pop(t, L(1)), 3, '#FFFFFF');
  if (win(t, L(2), L(3) - .1)) lab += pill('DEC 16 · 03:00', 540, 640, pop(t, L(2)), -3, '#FFFFFF');
  if (inBed) lab += pill('UNDER THE BED: DAY 27', 540, 760, pop(t, W(3, 5)), -3);
  if (win(t, L(4) - .1, L(6))) lab += pill(t < L(5) ? 'DEC 31' : '00:00', 540, 470, pop(t, t < L(5) ? L(4) : L(5)), -3, t < L(5) ? '#FFE14D' : '#FF5A4D', t < L(5) ? '#121212' : '#fff');
  if (win(t, L(6), L(7))) lab += pill('…', 540, 470, pop(t, L(6)), 0, '#FFFFFF');
  if (win(t, L(7), END)) lab += pill('FIREWORKS LEFT: 0', 540, 470, pop(t, W(7, 3)), -3, '#FF5A4D', '#fff');
  setHTML('labels', lab);
  // camera
  let s = 1 + .012 * Math.sin(t * .7);
  const [ax, ay] = shake(t, W(1, 2), .5, 16), [bx2, by2] = shake(t, W(2, 2), .5, 20);
  if (win(t, L(4), END)) s = lerp(s, 1.3, eio(cl((t - L(4)) / 2.5)));
  if (inBed) s = 1.25;
  camera({ s, cy: inBed ? 1020 : (t >= L(4) ? 980 : 900), dx: ax + bx2 + 4 * Math.sin(t * .5), dy: ay + by2 });
}
function sfxEvents() {
  return { end: END, trombone: LE(8) + .12, events: [['boom', 0.9], ['boom', 1.8], ['boom', 2.6], ['whoosh', L(1) - .3], ['boom', W(1, 2)], ['boom', W(1, 2) + .2], ['boom', W(2, 2)], ['boom', W(2, 2) + .15], ['whoosh', L(3) - .3], ['boom', L(3) + .6], ['boom', L(3) + 1.9], ['whoosh', L(4) - .3], ['pop', L(4)], ['pop', L(5)], ['fizzle', W(6, 0) + .3], ['pop', W(7, 3)], ['wipe', END]],
    mute: [[L(5) + .2, L(7)]] };
}
