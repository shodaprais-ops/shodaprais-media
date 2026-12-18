// ===== Style B (graphic cinematic): flat shapes, light/shadow halves, no outlines. Feet at (0,0), height ~560*s =====
const PB = { night: '#14182E', night2: '#1D2342', moon: '#E9E3C9', floor: '#2A1F3A', floor2: '#3A2B4E', skin: '#E2A97E', skinS: '#B97A55', white: '#EDE6D6', whiteS: '#B9B2C4', hair: '#1A1420', red: '#D8432F', redS: '#9E2E22', gold: '#F2B33D', green: '#2E6B4F', greenS: '#1F4A37', plum: '#4E3B63', plumS: '#36284A', blue: '#3D6FB5', blueS: '#2A4E85', mustard: '#D99A2B', mustardS: '#A8741A', win: '#2B3566' };
// brighter daytime theme (18.12 feedback: less dark, stronger colour). Call useDay() at the top of a scene.
const DAY = { night: '#8FD3F4', night2: '#FFE3B8', moon: '#FFF1A8', floor: '#D9925B', floor2: '#B8743F', win: '#BFEAFF', white: '#FFF8EC', whiteS: '#E2D6C6', green: '#2FA36B', greenS: '#1E7A4E', red: '#F0452C', redS: '#C2311D', gold: '#FFC23D', blue: '#2F7FE0', blueS: '#1F5FB0', plum: '#7A4FB3', plumS: '#5A3A8A' };
function useDay() { Object.assign(PB, DAY); }
function faceB(o = {}) { // head centred (0,-500), r~50
  const e = o.eyes || 'normal';
  let eyes;
  if (e === 'shock') eyes = `<ellipse cx="-20" cy="-498" rx="11" ry="13" fill="${PB.white}"/><ellipse cx="20" cy="-498" rx="11" ry="13" fill="${PB.white}"/><circle cx="-20" cy="-497" r="5" fill="${PB.hair}"/><circle cx="20" cy="-497" r="5" fill="${PB.hair}"/>`;
  else if (e === 'narrow') eyes = `<path d="M-32 -500l24 2v4l-24-2zM32 -500l-24 2v4l24-2z" fill="${PB.hair}"/>`;
  else if (e === 'closed') eyes = `<path d="M-32 -496q12 8 24 0v4q-12 8-24 0zM8 -496q12 8 24 0v4q-12 8-24 0z" fill="${PB.hair}"/>`;
  else eyes = `<path d="M-30 -500h18v7h-18zM12 -500h18v7h-18z" fill="${PB.hair}"/>`;
  const brow = o.brow === 'angry' ? `<path d="M-36 -520l28 8v7l-30-6zM36 -520l-28 8v7l30-6z" fill="${PB.hair}"/>` : o.brow === 'up' ? `<path d="M-36 -526l28-4v7l-28 4zM36 -526l-28-4v7l28 4z" fill="${PB.hair}"/>` : `<path d="M-36 -518h28v7h-28zM8 -518h28v7h-28z" fill="${PB.hair}"/>`;
  let mouth = '';
  if (o.mouth === 'open') mouth = `<path d="M-12 -470h24l-4 14h-16z" fill="#5A1E1A"/>`;
  else if (o.mouth === 'smile') mouth = `<path d="M-16 -472q16 14 32 0z" fill="#5A1E1A"/>`;
  else if (o.mouth !== 'none') mouth = `<path d="M-12 -470h24v5h-24z" fill="#7A3A2A"/>`;
  return eyes + brow + mouth;
}
function dadB2(o = {}) {
  const arm = o.arms || 'rest';
  let armL = `<path d="M-60 -395l-30 170l26 6l34-160z" fill="${PB.skin}"/>`, armR = `<path d="M60 -395l30 170l-26 6l-34-160z" fill="${PB.skinS}"/>`;
  if (arm === 'up') { armL = `<path d="M-60 -395l-60-140l24-12l66 130z" fill="${PB.skin}"/>`; armR = `<path d="M60 -395l60-140l-24-12l-66 130z" fill="${PB.skinS}"/>`; }
  if (arm === 'hold') armL = `<path d="M-60 -395l-70 150l40 10l56-120z" fill="${PB.skin}"/><path d="M-130 -245l-60 30l10 20l70-30z" fill="${PB.skin}"/>`;
  return `<path d="M-34 0l10-210h20l4 210z" fill="#6A5A82"/><path d="M8 0l6-210h22l10 210z" fill="#54476B"/><path d="M-50 0h40v-14h-40zM10 0h44v-14h-44z" fill="#0E0B14"/>
   <path d="M-70 -200l20-200q50-30 100 0l20 200z" fill="${PB.white}"/><path d="M0 -430q40 0 50 30l20 200h-70z" fill="${PB.whiteS}"/>${armL}${armR}
   <path d="M-16 -420h32v-30h-32z" fill="${PB.skinS}"/>
   <path d="M-48 -450q-6-90 48-96q54 6 48 96q-20 30-48 30q-28 0-48-30z" fill="${PB.skin}"/><path d="M0 -546q54 6 48 96q-20 30-48 30z" fill="${PB.skinS}"/>
   <path d="M-50 -500q-6-40 12-44l6 30zM50 -500q6-40-12-44l-6 30z" fill="${PB.hair}"/>
   ${faceB(Object.assign({ brow: 'angry' }, o))}
   <path d="M-40 -470q20-16 40-8q20-8 40 8q-6 18-40 8q-34 10-40-8z" fill="${PB.hair}"/>`;
}
function momB(o = {}) {
  const arm = o.arms || 'rest';
  let armL = `<path d="M-46 -380l-24 160l22 4l26-150z" fill="${PB.skin}"/>`, armR = `<path d="M46 -380l24 160l-22 4l-26-150z" fill="${PB.skinS}"/>`;
  if (arm === 'hip') { armL = `<path d="M-46 -380l-50 90l40 70l16-14l-28-56l36-70z" fill="${PB.skin}"/>`; armR = `<path d="M46 -380l50 90l-40 70l-16-14l28-56l-36-70z" fill="${PB.skinS}"/>`; }
  if (arm === 'point') armL = `<path d="M-46 -380l-150 -40l-4 22l140 48z" fill="${PB.skin}"/>`;
  return `<path d="M-26 0l4-90h14l2 90zM8 0l4-90h14l4 90z" fill="${PB.skinS}"/><path d="M-40 0h32v-12h-32zM8 0h34v-12h-34z" fill="#0E0B14"/>
   <path d="M-50 -400q50-24 100 0l46 310h-192z" fill="${PB.green}"/><path d="M0 -412q34 2 50 12l46 310h-96z" fill="${PB.greenS}"/>
   <path d="M-36 -300h72l24 200h-120z" fill="#3E8A63"/>
   ${armL}${armR}
   <path d="M-12 -420h24v-26h-24z" fill="${PB.skinS}"/>
   <path d="M-44 -455q-4-86 44-90q48 4 44 90q-18 30-44 30q-26 0-44-30z" fill="${PB.skin}"/><path d="M0 -545q48 4 44 90q-18 30-44 30z" fill="${PB.skinS}"/>
   <path d="M-56 -470q-4-92 56-96q60 4 56 96l-14 0q0-50-42-62q-42 12-42 62z" fill="#3A2418"/><circle cx="0" cy="-576" r="26" fill="#3A2418"/>
   ${faceB(Object.assign({ brow: 'normal' }, o))}<path d="M-12 -470h24v5h-24z" fill="${PB.red}" opacity="${o.mouth ? 0 : 1}"/>`;
}
function grandmaB(o = {}) { // shorter, hunched
  const arm = o.arms || 'rest';
  let arms = `<path d="M-50 -300l-26 140l22 4l28-130z" fill="${PB.skin}"/><path d="M50 -300l26 140l-22 4l-28-130z" fill="${PB.skinS}"/>`;
  if (arm === 'hold') arms = `<path d="M-50 -300l-40 100l70 20l4-20l-50-14l30-80z" fill="${PB.skin}"/><path d="M50 -300l40 100l-70 20l-4-20l50-14l-30-80z" fill="${PB.skinS}"/>`;
  return `<path d="M-24 0l4-60h12l2 60zM8 0l4-60h12l4 60z" fill="#3B3046"/><path d="M-38 0h30v-12h-30zM8 0h32v-12h-32z" fill="#0E0B14"/>
   <path d="M-56 -320q56-24 112 0l30 260h-172z" fill="${PB.plum}"/><path d="M0 -332q40 2 56 12l30 260h-86z" fill="${PB.plumS}"/>
   <path d="M-60 -320l-6 170h24l10-150zM60 -320l6 170h-24l-10-150z" fill="#6E5A86"/>
   ${arms}
   <g transform="translate(0 110)">
   <path d="M-44 -455q-4-86 44-90q48 4 44 90q-18 30-44 30q-26 0-44-30z" fill="${PB.skin}"/><path d="M0 -545q48 4 44 90q-18 30-44 30z" fill="${PB.skinS}"/>
   <path d="M-62 -470q-6-100 62-104q68 4 62 104l-16 6q0-62-46-74q-46 12-46 74z" fill="${PB.red}"/><path d="M0 -574q68 4 62 104l-16 6q0-62-46-74z" fill="${PB.redS}"/>
   <circle cx="-30" cy="-520" r="5" fill="${PB.white}"/><circle cx="10" cy="-548" r="5" fill="${PB.white}"/><circle cx="40" cy="-510" r="5" fill="${PB.white}"/>
   <path d="M-40 -430l40 18l40-18l-14 30l-26-8l-26 8z" fill="${PB.red}"/>
   <path d="M-34 -548q34-14 68 0l-4 8q-30-10-60 0z" fill="#C9C3CF"/>
   <circle cx="-21" cy="-497" r="16" fill="${PB.white}" opacity=".25"/><circle cx="21" cy="-497" r="16" fill="${PB.white}" opacity=".25"/><path d="M-5 -497h10" stroke="${PB.hair}" stroke-width="4"/>
   ${faceB(Object.assign({ brow: 'none', mouth: 'smile' }, o)).replace(/<path d="M-36 -5[0-9][0-9][^>]*>/g,'')}</g>`;
}
function auntB(o = {}) {
  return `<path d="M-26 0l4-90h14l2 90zM8 0l4-90h14l4 90z" fill="${PB.skin}"/><path d="M-44 0h36v-14h-36zM8 0h38v-14h-38z" fill="${PB.red}"/>
   <path d="M-56 -400q56-26 112 0l40 310h-192z" fill="${PB.mustard}"/><path d="M0 -412q40 2 56 12l40 310h-96z" fill="${PB.mustardS}"/>
   <path d="M-46 -380l-24 160l22 4l26-150z" fill="${PB.skin}"/><path d="M46 -380l60 120l-30 40l-14-10l20-28l-56-110z" fill="${PB.skinS}"/>
   <path d="M-12 -420h24v-26h-24z" fill="${PB.skinS}"/>
   <path d="M-78 -470q-20-130 78-130q98 0 78 130q-20 20-30 0q4-70-48-74q-52 4-48 74q-10 20-30 0z" fill="#7A2236"/>
   <path d="M-44 -455q-4-86 44-90q48 4 44 90q-18 30-44 30q-26 0-44-30z" fill="${PB.skin}"/><path d="M0 -545q48 4 44 90q-18 30-44 30z" fill="${PB.skinS}"/>
   <path d="M-46 -540q46-50 92 0q-20-10-46-6q-26-4-46 6z" fill="#7A2236"/>
   <circle cx="-48" cy="-470" r="9" fill="${PB.gold}"/><circle cx="48" cy="-470" r="9" fill="${PB.gold}"/>
   ${faceB(Object.assign({ brow: 'up', mouth: 'smile' }, o))}<path d="M-16 -472q16 14 32 0z" fill="${PB.red}" opacity="${o.mouth === 'open' ? 0 : 1}"/>`;
}
function kidB(o = {}) { // the mascot, flat version: round white head, shrug
  const arm = o.arms || 'shrug';
  const arms = arm === 'shrug' ? `<path d="M-40 -250l-50 40l-30-40l14-8l18 22l40-30zM40 -250l50 40l30-40l-14-8l-18 22l-40-30z" fill="${PB.white}"/>` : `<path d="M-40 -250l-14 110h18l14-104zM40 -250l14 110h-18l-14-104z" fill="${PB.white}"/>`;
  const e = o.eyes || 'tired';
  const eyes = e === 'shock' ? `<circle cx="-18" cy="-340" r="8" fill="${PB.hair}"/><circle cx="18" cy="-340" r="8" fill="${PB.hair}"/>` : e === 'closed' ? `<path d="M-30 -338q12 8 24 0v4q-12 8-24 0zM6 -338q12 8 24 0v4q-12 8-24 0z" fill="${PB.hair}"/>` : `<path d="M-30 -342h22v6h-22zM8 -342h22v6h-22z" fill="${PB.hair}"/><path d="M-27 -336h16q-8 10-16 0zM11 -336h16q-8 10-16 0z" fill="${PB.hair}"/>`;
  return `<path d="M-22 0l2-120h14l2 120zM8 0l2-120h14l2 120z" fill="#5E6A8A"/><path d="M-34 0h28v-12h-28zM8 0h30v-12h-30z" fill="#0E0B14"/>
   <path d="M-44 -270q44-20 88 0l10 150h-108z" fill="${PB.white}"/><path d="M0 -282q34 2 44 12l10 150h-54z" fill="${PB.whiteS}"/>${arms}
   <g transform="rotate(${o.tilt ?? -8} 0 -340)"><circle cx="0" cy="-340" r="62" fill="${PB.white}"/><path d="M0 -402a62 62 0 0 1 0 124z" fill="${PB.whiteS}"/>${eyes}<path d="M-14 -312q8-3 16 0t12 3v5q-6-3-12-3t-16 0z" fill="${PB.hair}"/></g>`;
}

// ===== Style-B scene helpers (pilot template, 18.12) =====
function letterboxB() { $('cam').insertAdjacentHTML('afterend', `<defs><linearGradient id="topShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs><rect width="1080" height="400" fill="url(#topShade)"/><g id="ovl"></g>`); } // full-bleed 9:16 (no black bars) since 18.12
// progress bar in the top letterbox: marks = [[time, label], ...], last label usually '?'
function progB(t, marks, tEnd) {
  const x0 = 70, x1 = 1010, X = v => x0 + (x1 - x0) * cl(v / tEnd);
  let s = `<rect x="${x0}" y="306" width="${x1 - x0}" height="8" rx="4" fill="#3A3550"/><rect x="${x0}" y="306" width="${Math.max(0, X(t) - x0)}" height="8" rx="4" fill="${PB.gold}"/>`;
  marks.forEach(([tt, lb]) => { const x = X(tt), done = t >= tt; s += `<circle cx="${x}" cy="310" r="15" fill="${done ? PB.gold : '#14182E'}" stroke="${PB.gold}" stroke-width="3"/><text x="${x}" y="${lb === '?' ? 317 : 315}" text-anchor="middle" class="u8" font-size="${lb === '?' ? 18 : 11}" fill="${done ? PB.hair : PB.gold}">${lb}</text>`; });
  return s;
}
function bulbB(x, y, c, on, rot = 0, s = 1) {
  return `${on ? `<circle cx="${x}" cy="${y}" r="${38 * s}" fill="${c}" opacity=".45" filter="url(#glowS)"/>` : ''}<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><rect x="-7" y="-26" width="14" height="12" fill="#2A2A2A"/><path d="M0 -16q-13 0-13 16q0 14 13 22q13-8 13-22q0-16-13-16z" fill="${on ? c : mix(c, '#14182E', .62)}"/><path d="M0 -16q13 0 13 16q0 14-13 22z" fill="#000" opacity="${on ? .12 : .25}"/></g>`;
}
function garlandB(y0, sag, lit = true, n = 11) {
  const C = [PB.red, PB.gold, '#4DA8FF', '#7AD08F']; let s = `<path d="M-40 ${y0}Q540 ${y0 + sag * 2} 1120 ${y0}" fill="none" stroke="${PB.greenS}" stroke-width="8"/>`;
  for (let i = 1; i < n; i++) { const u = i / n, x = lerp(-40, 1120, u), y = (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * (y0 + sag * 2) + u * u * y0; s += bulbB(x, y + 22, C[i % 4], lit, i % 2 ? 8 : -8, 1.1); }
  return s;
}
function roomB(o = {}) { // night living room, picture area 330..1600; o.wall, o.tree, o.win
  const wall = o.wall || PB.night2;
  return `<rect y="0" width="1080" height="1300" fill="${wall}"/>
  ${o.win === false ? '' : `<path d="M700 470h290v470h-290z" fill="${PB.win}"/><circle cx="880" cy="590" r="60" fill="${PB.moon}"/><path d="M845 470v470M700 700h290" stroke="${wall}" stroke-width="16"/><path d="M700 940l-420 680h860l-150-680z" fill="${PB.win}" opacity=".3"/>`}
  <rect y="1290" width="1080" height="640" fill="${o.floor || PB.floor}"/><path d="M0 1290h1080v34h-1080z" fill="${PB.floor2}"/>
  ${o.tree ? `<path d="M130 640l110 250h-60l100 250h-300l100-250h-60z" fill="${PB.greenS}"/><path d="M130 640l110 250h-60l100 250h-150z" fill="${PB.green}"/><rect x="115" y="1140" width="30" height="60" fill="#3A2418"/>` : ''}`;
}
function shadowB(x, w = 260) { return `<path d="M${x} 1545l${-w} 90v30l${w + 30}-110z" fill="#000" opacity=".35"/>`; }
function eyesB(y0, h, t, o = {}) { // extreme close-up eye strip (dad by default)
  const sk = o.skin || PB.skin, skS = o.skinS || PB.skinS, ex = (o.look ?? 10 * Math.sin(t * 2.2)), cy = y0 + h * .5;
  return `<rect y="${y0}" width="1080" height="${h}" fill="${sk}"/><rect x="540" y="${y0}" width="540" height="${h}" fill="${skS}"/>
   <path d="M60 ${cy - 150}l350 60v44l-350-34zM1020 ${cy - 150}l-350 60v44l350-34z" fill="${PB.hair}"/>
   <path d="M120 ${cy + 20}q130-56 280 0q-140 36-280 0z" fill="${PB.white}"/><circle cx="${290 + ex}" cy="${cy + 18}" r="28" fill="${PB.hair}"/>
   <path d="M960 ${cy + 20}q-130-56-280 0q140 36 280 0z" fill="${PB.white}"/><circle cx="${790 + ex}" cy="${cy + 18}" r="28" fill="${PB.hair}"/>
   ${o.stache === false ? '' : `<path d="M140 ${y0 + h - 70}q200-80 400-30q200-50 400 30q-40 70-400 40q-360 30-400-40z" fill="${PB.hair}"/>`}`;
}
function giftB(x, y, s = 1, open = 0, tag = '') { // bottom-centre at (x,y)
  const lid = open * 120;
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-100" y="-150" width="200" height="150" fill="${PB.gold}"/><rect y="-150" width="100" height="150" fill="${PB.mustardS}"/><rect x="-16" y="-150" width="32" height="150" fill="${PB.red}"/>
   <g transform="translate(${open * 60} ${-lid}) rotate(${open * 25})"><rect x="-110" y="-186" width="220" height="40" fill="${PB.gold}"/><rect y="-186" width="110" height="40" fill="${PB.mustard}"/><rect x="-16" y="-186" width="32" height="40" fill="${PB.red}"/><path d="M0 -186l-60-40l-10 34zM0 -186l60-40l10 34z" fill="${PB.red}"/><path d="M0 -186l60-40l10 34z" fill="${PB.redS}"/></g>
   ${tag ? `<g transform="translate(120 -60) rotate(8)"><path d="M-10 -40h130v80h-130l-24-40z" fill="${PB.white}"/><circle cx="-14" cy="0" r="6" fill="${PB.hair}"/><text x="56" y="10" text-anchor="middle" class="u8" font-size="22" fill="${PB.hair}">${tag}</text></g>` : ''}</g>`;
}
function neighborB(o = {}) { return dadB2(o).split(PB.white).join(PB.blue).split(PB.whiteS).join(PB.blueS); }
function phoneB(x, y, s, screen, o = {}) { // centre (x,y), 360x720 body; screen = inner svg in 320x640 box at (-160,-320)
  return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${o.rot || 0})"><rect x="-190" y="-370" width="380" height="740" rx="48" fill="#1B1B22"/><rect x="0" y="-370" width="190" height="740" rx="0" fill="#000" opacity=".25"/>
   <rect x="-166" y="-330" width="332" height="660" rx="20" fill="${o.bg || '#F4F1EA'}"/><g transform="translate(-160 -320)">${screen}</g>
   ${o.crack ? `<path d="M-120 -300l60 90l-30 40l80 60l-20 70M-60 -210l-70 30" stroke="#fff" stroke-width="4" fill="none" opacity=".8"/>` : ''}<rect x="-40" y="-356" width="80" height="12" rx="6" fill="#000"/></g>`;
}
function billB(x, y, s = 1, rot = 0, v = '20') { return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><rect x="-70" y="-36" width="140" height="72" rx="6" fill="#6FBF73"/><rect y="-36" width="70" height="72" fill="#4E9A55"/><circle r="22" fill="#A8E0A0"/><text y="10" text-anchor="middle" class="u8" font-size="26" fill="#1E4D24">€${v}</text></g>`; }
function jarB(x, y, s = 1, glow = 0) { return `${glow ? `<circle cx="${x}" cy="${y - 80 * s}" r="${150 * s}" fill="${PB.gold}" opacity="${.35 * glow}" filter="url(#glow)"/>` : ''}<g transform="translate(${x} ${y}) scale(${s})"><rect x="-60" y="-150" width="120" height="150" rx="18" fill="#F6EFD2"/><rect y="-150" width="60" height="150" fill="#D9D0AE"/><rect x="-64" y="-186" width="128" height="40" rx="6" fill="${PB.blue}"/><rect y="-186" width="64" height="40" fill="${PB.blueS}"/><rect x="-52" y="-110" width="104" height="60" fill="${PB.red}"/><text y="-72" text-anchor="middle" class="u8" font-size="22" fill="${PB.white}">MAYO</text></g>`; }

// ===== Weekend props & genre overlays (19–20.12) =====
function grandpaB(o = {}) { return neighborB(o).split(PB.hair).join('#3B3340') + `<path d="M-56 -536q56-40 112 0l14 14h-140z" fill="#5B4A3A"/><path d="M0 -556q40 4 56 20l14 14h-70z" fill="#46382B"/>`; }
function tinB(x, y, s = 1, open = 0) { return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="0" rx="150" ry="40" fill="#1F4E9A"/><rect x="-150" y="-110" width="300" height="110" fill="#2D6CC8"/><rect y="-110" width="150" height="110" fill="#1F55A8"/><path d="M-150 -60h300" stroke="${PB.gold}" stroke-width="8"/>
  <g transform="translate(${open * 140} ${-open * 180}) rotate(${open * 30})"><ellipse cy="-110" rx="158" ry="42" fill="#3A80E0"/><ellipse cy="-118" rx="120" ry="28" fill="#2D6CC8"/><text y="-104" text-anchor="middle" class="u8" font-size="26" fill="#fff">BUTTER COOKIES</text></g></g>`; }
function sewingB(x, y, s = 1) { return `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-60" cy="-130" r="34" fill="${PB.red}"/><circle cx="-60" cy="-130" r="10" fill="#7A1A10"/><circle cx="20" cy="-140" r="30" fill="${PB.blue}"/><circle cx="20" cy="-140" r="9" fill="#123"/><circle cx="80" cy="-120" r="16" fill="${PB.gold}"/><circle cx="-10" cy="-100" r="12" fill="#fff"/><path d="M-110 -160l120 -60M40 -170l70 -50" stroke="#C9CCD6" stroke-width="5"/></g>`; }
function chairB(x, y, s = 1) { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-70" y="-150" width="140" height="24" fill="#8A5A3A"/><rect x="-70" y="-330" width="20" height="180" fill="#6B4430"/><rect x="-66" y="-126" width="16" height="126" fill="#6B4430"/><rect x="50" y="-126" width="16" height="126" fill="#5A3826"/></g>`; }
function kitchenB(wall) { return `<rect y="0" width="1080" height="1300" fill="${wall}"/><rect x="60" y="380" width="960" height="250" fill="#FFF6E8"/><rect x="540" y="380" width="480" height="250" fill="#EFE2CC"/>${[60, 380, 700].map(x => `<rect x="${x + 14}" y="394" width="292" height="222" fill="none" stroke="#D9C7A8" stroke-width="6"/>`).join('')}<rect y="1290" width="1080" height="640" fill="${PB.floor}"/><path d="M0 1290h1080v34h-1080z" fill="${PB.floor2}"/><rect x="0" y="1050" width="1080" height="40" fill="#C9B79A"/><rect x="0" y="1090" width="1080" height="200" fill="#E8D8BC"/>`; }
function tvB(x, y, s, screen = '') { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-220" y="-150" width="440" height="270" rx="10" fill="#1C1C24"/><rect x="-200" y="-132" width="400" height="232" fill="#2A3B66"/><g transform="translate(-200 -132)">${screen}</g><rect x="-30" y="120" width="60" height="40" fill="#1C1C24"/><rect x="-110" y="160" width="220" height="16" fill="#1C1C24"/></g>`; }
function sofaB(x, y, s = 1, c = '#B0413E') { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-300" y="-230" width="600" height="150" rx="30" fill="${c}"/><rect x="-330" y="-140" width="660" height="110" rx="26" fill="${c}"/><rect x="0" y="-230" width="330" height="200" fill="#000" opacity=".15"/><rect x="-300" y="-30" width="30" height="30" fill="#3A2418"/><rect x="270" y="-30" width="30" height="30" fill="#3A2418"/></g>`; }
function bottleB(x, y, s = 1, label = 'RAKIJA', rot = 0, glow = 0) { return `${glow ? `<circle cx="${x}" cy="${y - 140 * s}" r="${170 * s}" fill="${PB.gold}" opacity="${.35 * glow}" filter="url(#glow)"/>` : ''}<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M-60 0v-200q0-40 40-60v-60h40v60q40 20 40 60v200z" fill="#CFE9F2" opacity=".9"/><path d="M0 0v-260h20v60q40 20 40 60v140z" fill="#9FCBDB" opacity=".9"/><rect x="-20" y="-350" width="40" height="34" fill="#7A4A2A"/><path d="M-56 -150h112v-40h-112z" fill="#F4E9C8"/><rect x="-56" y="-150" width="112" height="70" fill="#E8D7A8"/><text y="-108" text-anchor="middle" class="u8" font-size="20" fill="${PB.red}">${label}</text><rect x="-50" y="-80" width="100" height="70" fill="${PB.gold}" opacity=".55"/></g>`; }
function drillB(x, y, s = 1, rot = 0, spin = 0) { return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><rect x="-40" y="-60" width="170" height="70" rx="14" fill="${PB.gold}"/><rect x="45" y="-60" width="85" height="70" fill="${PB.mustardS}"/><rect x="-30" y="10" width="50" height="130" rx="10" fill="#2A2A30"/><rect x="130" y="-38" width="40" height="26" fill="#555"/><g transform="translate(170 -25) rotate(${spin})"><path d="M0 -6h90l14 6l-14 6h-90z" fill="#C9CCD6"/></g></g>`; }
function frameB(x, y, s = 1, rot = 0) { return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><rect x="-110" y="-80" width="220" height="160" fill="#8A5A3A"/><rect x="-90" y="-60" width="180" height="120" fill="#BFE3F0"/><path d="M-90 60l60-60l40 40l30-30l50 50z" fill="#4FA86A"/><circle cx="50" cy="-30" r="16" fill="${PB.gold}"/></g>`; }
function grillB(x, y, s = 1, t = 0, smoke = 1) { let sm = ''; for (let i = 0; i < 5; i++) { const p = ((t * .5 + i / 5) % 1); sm += `<circle cx="${-40 + 30 * Math.sin(i * 2 + t * 2)}" cy="${-200 - p * 420}" r="${30 + p * 60}" fill="#DADDE3" opacity="${(1 - p) * .7 * smoke}"/>`; }
  return `<g transform="translate(${x} ${y}) scale(${s})">${sm}<path d="M-120 -170h240l-30 90h-180z" fill="#2A2A30"/><path d="M-110 -175h220" stroke="#888" stroke-width="10"/>${[-70, -20, 30, 80].map(a => `<rect x="${a - 25}" y="-200" width="50" height="22" rx="10" fill="#8A3A22"/>`).join('')}<path d="M-60 -80l-40 80M60 -80l40 80" stroke="#2A2A30" stroke-width="12"/></g>`; }
function carB(x, y, s = 1, c = PB.red) { return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-300 -60v-90q10-30 60-30l60-80h240l80 80q90 0 100 40v80z" fill="${c}"/><path d="M-170 -180l50-70h100v70zM0 -180v-70h110l60 70z" fill="#BFE3F0"/><path d="M-300 -110h540v50h-540z" fill="#000" opacity=".12"/><circle cx="-170" cy="-50" r="56" fill="#1C1C24"/><circle cx="-170" cy="-50" r="24" fill="#9A9AA6"/><circle cx="140" cy="-50" r="56" fill="#1C1C24"/><circle cx="140" cy="-50" r="24" fill="#9A9AA6"/></g>`; }
function stoveB(x, y, s = 1, on = 0) { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-160" y="-300" width="320" height="300" fill="#F2F2F2"/><rect y="-300" width="160" height="300" fill="#DCDCE2"/><rect x="-170" y="-320" width="340" height="30" fill="#2A2A30"/>${[-80, 80].map(a => `<ellipse cx="${a}" cy="-322" rx="56" ry="14" fill="${on ? PB.red : '#444'}"/>`).join('')}<rect x="-130" y="-250" width="260" height="170" rx="10" fill="#2A2A30"/>${[-90, -30, 30, 90].map(a => `<circle cx="${a}" cy="-280" r="12" fill="#888"/>`).join('')}</g>`; }
function plateB(x, y, s = 1, food = 'soup') { const F = { soup: `<ellipse cy="-14" rx="70" ry="16" fill="#E8A04A"/><rect x="-20" y="-24" width="18" height="12" fill="#8A3A22"/>`, sarma: `${[-40, 0, 40].map(a => `<ellipse cx="${a}" cy="-24" rx="22" ry="16" fill="#6E8B3D"/>`).join('')}`, schnitzel: `<ellipse cy="-20" rx="70" ry="22" fill="#D9963A"/><circle cx="50" cy="-30" r="12" fill="#F4E04A"/>`, pie: `<path d="M-70 -10q70-50 140 0z" fill="#E9C27A"/><path d="M-50 -18q50-30 100 0" stroke="#C99A4A" stroke-width="6" fill="none"/>` };
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="100" ry="26" fill="#fff"/><ellipse rx="76" ry="18" fill="#EDE6D6"/>${F[food] || ''}</g>`; }
function jacketB(x, y, s = 1, c = '#5B5A4A', tags = false) { return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-110 0v-300l60-40h100l60 40v300z" fill="${c}"/><path d="M0 -340h50l60 40v300h-110z" fill="#000" opacity=".15"/><path d="M-110 -300l-50 260h50zM110 -300l50 260h-50z" fill="${c}"/><path d="M0 -340v340" stroke="#2A2A30" stroke-width="6"/>${tags ? `<path d="M60 -240l50 60" stroke="#2A2A30" stroke-width="4"/><rect x="96" y="-190" width="60" height="80" fill="#fff" transform="rotate(20 110 -180)"/>` : ''}</g>`; }
function boxB(x, y, s = 1, open = 0) { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-200" y="-220" width="400" height="220" fill="#C9935A"/><rect y="-220" width="200" height="220" fill="#B07E48"/><rect x="-30" y="-220" width="60" height="220" fill="#E0C9A0" opacity=".7"/>${open ? `<path d="M-200 -220l-60 ${-80 * open}h200l60 ${80 * open}z" fill="#D9A56A"/><path d="M200 -220l60 ${-80 * open}h-200l-60 ${80 * open}z" fill="#B88752"/>` : `<rect x="-200" y="-236" width="400" height="20" fill="#D9A56A"/>`}<text x="-110" y="-120" class="u8" font-size="22" fill="#6B4430" transform="rotate(-8 -110 -120)">FRAGILE!!!</text></g>`; }
function trophyB(x, y, s = 1, glow = 0) { return `${glow ? `<circle cx="${x}" cy="${y - 160 * s}" r="${200 * s}" fill="${PB.gold}" opacity="${.35 * glow}" filter="url(#glow)"/>` : ''}<g transform="translate(${x} ${y}) scale(${s})"><rect x="-70" y="-40" width="140" height="40" fill="#3A2A1A"/><rect x="-24" y="-120" width="48" height="80" fill="${PB.gold}"/><path d="M-90 -300h180q0 170-90 180q-90-10-90-180z" fill="${PB.gold}"/><path d="M0 -300h90q0 170-90 180z" fill="${PB.mustardS}"/><path d="M-90 -280q-60 0-50 50q10 40 60 40M90 -280q60 0 50 50q-10 40-60 40" stroke="${PB.gold}" stroke-width="16" fill="none"/></g>`; }
function treeCostume(x, y, s = 1) { return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -420l130 230h-60l110 190h-360l110-190h-60z" fill="${PB.green}"/><path d="M0 -420l130 230h-60l110 190h-180z" fill="${PB.greenS}"/><circle cx="0" cy="-300" r="40" fill="${PB.skin}"/><path d="M-14 -300h8v6h-8zM6 -300h8v6h-8z" fill="${PB.hair}"/><path d="M-10 -282q10 8 20 0" stroke="${PB.hair}" stroke-width="4" fill="none"/><path d="M0 -440l12 24h-24z" fill="${PB.gold}"/><path d="M-40 0v40h20v-40zM20 0v40h20v-40z" fill="#444"/></g>`; }
function snowB(t, n = 60, op = .9) { let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${(i * 137 + 40 * Math.sin(t + i)) % 1080}" cy="${((i * 211) + t * 150 * (1 + i % 3)) % 1920}" r="${4 + i % 4}" fill="#fff" opacity="${op}"/>`; return s; }
function lowerThird(title, sub, p, y = 1120, c = PB.gold) { if (p <= .001) return ''; const w = Math.max(title.length, sub.length) * 24 + 80; return `<g transform="translate(${-w * (1 - p)} 0)"><rect x="0" y="${y}" width="${w}" height="110" fill="#121212" opacity=".85"/><rect x="0" y="${y}" width="14" height="110" fill="${c}"/><text x="40" y="${y + 50}" class="u8" font-size="34" fill="#fff">${title}</text><text x="40" y="${y + 90}" class="in" font-size="26" fill="${c}">${sub}</text></g>`; }
function tickerB(txt, t, y = 1180, bg = PB.red) { const w = txt.length * 22; const x = 1080 - ((t * 220) % (w + 1080)); return `<rect y="${y}" width="1080" height="64" fill="${bg}"/><text x="${x}" y="${y + 44}" class="u8" font-size="32" fill="#fff">${txt}</text>`; }
function bigTitle(txt, y, p, c = '#fff', sz = 96, rot = -3) { if (p <= .001) return ''; return `<g transform="translate(540 ${y}) rotate(${rot}) scale(${p})"><text text-anchor="middle" class="u8" font-size="${sz}" fill="#121212" transform="translate(6 6)">${txt}</text><text text-anchor="middle" class="u8" font-size="${sz}" fill="${c}">${txt}</text></g>`; }
