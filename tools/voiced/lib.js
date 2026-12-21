// ===== The Balkan Dictionary — shared video library (voiced sketches) =====
// Each scene page defines: TAG (header tag), SCENE_SVG (markup), sceneRender(t), END (end-card time), and loads WORDS/CAPS via build.py.
const NS = "http://www.w3.org/2000/svg";
const $ = id => document.getElementById(id);
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const eio = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const eo = t => 1 - Math.pow(1 - t, 3);
function spring(t) { if (t <= 0) return 0; if (t >= 1.2) return 1; return 1 - Math.exp(-7 * t) * Math.cos(14 * t); }
function pop(t, t0, d = .5) { return spring(cl((t - t0) / d * 1.2, 0, 1.2)); }
function win(t, a, b) { return t >= a && t < b; }
function hex2rgb(h) { h = h.replace('#', ''); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)); }
function mix(a, b, t) { const A = hex2rgb(a), B = hex2rgb(b); return 'rgb(' + A.map((v, i) => Math.round(lerp(v, B[i], t))).join(',') + ')'; }
const cache = {}; let DARK = false;
function setHTML(id, s) { if (cache[id] !== s) { $(id).innerHTML = s; cache[id] = s; } }
function talk(t, a, b, rate = 7) { return win(t, a, b) && (Math.floor(t * rate) % 2 === 1); }

// ---- timing helpers from voice (filled by build.py) ----
// LINES: [{start,end,words:[[w,s,e],...]}]
const L = k => LINES[k].start, LE = k => LINES[k].end;
const W = (k, j) => { const ws = LINES[k].words; return ws[Math.min(j, ws.length - 1)][1]; };

// ================= DEFS =================
const DEFS = `
<filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#2a1a10" flood-opacity=".28"/></filter>
<filter id="shs" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#2a1a10" flood-opacity=".3"/></filter>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .9 0"/></filter>
<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>
<filter id="glowS" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>
<filter id="blur4"><feGaussianBlur stdDeviation="4"/></filter>
<radialGradient id="vig" cx="50%" cy="45%" r="75%"><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#1a0c05" stop-opacity=".55"/></radialGradient>
<radialGradient id="warm" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#FFC56B" stop-opacity=".55"/><stop offset="1" stop-color="#FFC56B" stop-opacity="0"/></radialGradient>
<radialGradient id="tvglow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#9FD8FF" stop-opacity=".55"/><stop offset="1" stop-color="#9FD8FF" stop-opacity="0"/></radialGradient>
<radialGradient id="burstG" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset=".4" stop-color="#FFE14D" stop-opacity=".8"/><stop offset="1" stop-color="#FF5A4D" stop-opacity="0"/></radialGradient>
<linearGradient id="wallG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EADFC9"/><stop offset="1" stop-color="#E2D3B8"/></linearGradient>
<linearGradient id="sofaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8E4636"/><stop offset="1" stop-color="#6C3127"/></linearGradient>
<linearGradient id="woodG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9A6A45"/><stop offset="1" stop-color="#7A4E31"/></linearGradient>
<linearGradient id="floorG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B98A5E"/><stop offset="1" stop-color="#9C7049"/></linearGradient>
<linearGradient id="nightG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1430"/><stop offset="1" stop-color="#26355E"/></linearGradient>
<linearGradient id="steelG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C9CED6"/><stop offset=".5" stop-color="#F1F3F6"/><stop offset="1" stop-color="#B7BDC6"/></linearGradient>
<pattern id="damask" width="90" height="110" patternUnits="userSpaceOnUse"><path d="M45 10q14 22 0 44q-14-22 0-44zM45 66q8 12 0 26q-8-14 0-26z" fill="#D9C7A6" opacity=".55"/><circle cx="0" cy="55" r="4" fill="#D9C7A6" opacity=".5"/><circle cx="90" cy="55" r="4" fill="#D9C7A6" opacity=".5"/></pattern>
<pattern id="parquet" width="120" height="60" patternUnits="userSpaceOnUse"><path d="M0 0h120M0 30h120M40 0v30M100 30v30" stroke="#8A6040" stroke-width="2" opacity=".5"/></pattern>
<pattern id="rugP" width="80" height="80" patternUnits="userSpaceOnUse"><rect width="80" height="80" fill="#A8362B"/><path d="M40 8l32 32l-32 32l-32-32z" fill="#C9553F"/><path d="M40 24l16 16l-16 16l-16-16z" fill="#F0D9A8"/><circle cx="40" cy="40" r="5" fill="#2E3B63"/></pattern>
<pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#C8463A"/><circle cx="11" cy="11" r="3.5" fill="#F7E9D8"/></pattern>
<pattern id="dotsG" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#3E7D5A"/><circle cx="11" cy="11" r="3.5" fill="#F7E9D8"/></pattern>
<pattern id="tiles" width="90" height="90" patternUnits="userSpaceOnUse"><rect width="90" height="90" fill="#DCEBF2"/><path d="M0 0h90v90" fill="none" stroke="#B9D2DE" stroke-width="5"/><path d="M45 30l15 15l-15 15l-15-15z" fill="#7FB3CF" opacity=".5"/></pattern>
<pattern id="tilesK" width="70" height="70" patternUnits="userSpaceOnUse"><rect width="70" height="70" fill="#F4EFE2"/><path d="M0 0h70v70" fill="none" stroke="#DDD3BC" stroke-width="4"/><rect x="0" y="0" width="35" height="35" fill="#E9DFC6" opacity=".6"/><rect x="35" y="35" width="35" height="35" fill="#E9DFC6" opacity=".6"/></pattern>
<pattern id="check" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#F7F1E4"/><rect width="30" height="30" fill="#D84B3C" opacity=".85"/><rect x="30" y="30" width="30" height="30" fill="#D84B3C" opacity=".85"/></pattern>
`;

// ================= CHARACTERS =================
// mascot: local box 160x140, head center (80,50)
function mascot(o = {}) {
  const tilt = o.tilt ?? -8; let eyes, mouth, arms;
  if (o.eyes === 'shock') eyes = '<circle cx="70" cy="47" r="5" fill="#121212"/><circle cx="90" cy="47" r="5" fill="#121212"/><path d="M63 37l12 3M97 37l-12 3"/>';
  else if (o.eyes === 'closed') eyes = '<path d="M64 49q6 4 12 0M84 49q6 4 12 0"/>';
  else if (o.eyes === 'happy') eyes = '<path d="M64 50q6-6 12 0M84 50q6-6 12 0"/>';
  else if (o.eyes === 'wide') eyes = '<circle cx="70" cy="47" r="6" fill="#fff"/><circle cx="90" cy="47" r="6" fill="#fff"/><circle cx="71" cy="48" r="3" fill="#121212"/><circle cx="91" cy="48" r="3" fill="#121212"/>';
  else eyes = '<path d="M65 48h10M85 48h10"/><path d="M67 48a3 3 0 0 0 6 0M87 48a3 3 0 0 0 6 0" fill="#121212"/>';
  if (o.mouth === 'o') mouth = '<ellipse cx="80" cy="63" rx="5" ry="7" fill="#121212"/>';
  else if (o.mouth === 'flat') mouth = '<path d="M71 63h16"/>';
  else if (o.mouth === 'smile') mouth = '<path d="M70 60q10 9 20 0"/>';
  else mouth = '<path d="M70 62q6-1 12 0t8 2"/>';
  if (o.arms === 'shrug') arms = '<path d="M60 92L42 106L28 90M100 92L118 106L132 90"/><path d="M18 88q10 5 20 0M122 88q10 5 20 0"/>';
  else if (o.arms === 'up') arms = '<path d="M60 92L40 80L30 58M100 92L120 80L130 58"/>';
  else if (o.arms === 'ears') arms = '<path d="M60 92L44 74L58 52M100 92L116 74L102 52"/>';
  else arms = '<path d="M60 92L50 112L56 126M100 92L110 112L104 126"/>';
  return `<g fill="none" stroke="#121212" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
   <path d="M62 94l2 32h32l2-32q-4-16-20-18q-16 2-20 18z" fill="#FBF8F1" stroke="none"/>
   <g transform="rotate(${tilt} 80 52)"><circle cx="80" cy="50" r="24" fill="#FBF8F1"/>${eyes}${mouth}</g>
   <path d="M60 92q0-14 14-17M100 92q0-14-14-17"/><path d="M62 94l2 30M98 94l-2 30"/>${arms}</g>`;
}
// woman (mom / aunt): local box 160x290, head (80,46), feet ~286
function woman(o = {}) {
  const hair = o.hair || '#3A2A22', dress = o.dress || '#3D6FB5', apron = o.apron || 'url(#dots)';
  const mouth = o.mouth === 'open' ? '<ellipse cx="80" cy="60" rx="6" ry="6" fill="#121212"/>' : o.mouth === 'whisper' ? '<ellipse cx="80" cy="60" rx="3" ry="4" fill="#121212"/>' : o.mouth === 'flat' ? '<path d="M73 60h14"/>' : '<path d="M71 58q9 8 18 0"/>';
  let armL;
  if (o.arms === 'offer') armL = '<path d="M58 92L22 106L-6 104"/>';
  else if (o.arms === 'point') armL = '<path d="M58 90L30 62L8 70"/>';
  else if (o.arms === 'mouth') armL = '<path d="M58 92L48 74L66 60"/>';
  else if (o.arms === 'up') armL = '<path d="M58 90L36 60L30 28"/>';
  else armL = '<path d="M58 92L46 130L58 150"/>';
  const bun = o.bun === false ? '' : `<circle cx="80" cy="14" r="14" fill="${hair}"/>`;
  const glasses = o.glasses === false ? '<circle cx="70" cy="47" r="2" fill="#121212"/><circle cx="90" cy="47" r="2" fill="#121212"/>' :
    '<circle cx="70" cy="47" r="7" fill="#fff" fill-opacity=".4"/><circle cx="90" cy="47" r="7" fill="#fff" fill-opacity=".4"/><path d="M77 47h6"/><circle cx="70" cy="47" r="1.5" fill="#121212"/><circle cx="90" cy="47" r="1.5" fill="#121212"/>';
  return `<g fill="none" stroke="#121212" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
   <path d="M64 268v18h-14M96 268v18h14"/>
   <path d="M60 80q20-10 40 0l26 190h-92z" fill="${dress}"/>
   ${o.noApron ? '' : `<path d="M60 120h40l14 130h-68z" fill="${apron}"/>`}
   <path d="M102 92L116 130L104 150"/>${armL}
   ${bun}<circle cx="80" cy="46" r="26" fill="#F6E1CC"/>
   <path d="M54 44q2-28 26-28q24 0 26 28q-12-14-26-14q-14 0-26 14z" fill="${hair}"/>
   ${glasses}
   <circle cx="62" cy="58" r="5" fill="#E89A8A" stroke="none" opacity=".7"/><circle cx="98" cy="58" r="5" fill="#E89A8A" stroke="none" opacity=".7"/>
   ${mouth}</g>`;
}
// grandma: headscarf, same box as woman
function grandma(o = {}) {
  const mouth = o.mouth === 'open' ? '<ellipse cx="80" cy="62" rx="6" ry="6" fill="#121212"/>' : '<path d="M71 60q9 8 18 0"/>';
  let armL = o.arms === 'hold' ? '<path d="M58 92L40 118L62 128"/>' : '<path d="M58 92L46 130L58 150"/>';
  let armR = o.arms === 'hold' ? '<path d="M102 92L120 118L98 128"/>' : '<path d="M102 92L116 130L104 150"/>';
  return `<g fill="none" stroke="#121212" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
   <path d="M66 268v18h-14M94 268v18h14"/>
   <path d="M60 80q20-10 40 0l22 190h-84z" fill="#4A3B5C"/>
   <path d="M62 84l-6 100M98 84l6 100" stroke="#6E5A86" stroke-width="10"/>
   ${armL}${armR}
   <circle cx="80" cy="48" r="25" fill="#F3DCC6"/>
   <path d="M52 52q-4-40 28-40q32 0 28 40q-4 6-8 4q2-24-20-26q-22 2-20 26q-4 2-8-4z" fill="url(#dots)"/>
   <path d="M60 74l20 8l20-8l-8 14l-12-4l-12 4z" fill="#C8463A"/>
   <path d="M64 38q16-8 32 0" stroke="#BDBDBD" stroke-width="6"/>
   <circle cx="70" cy="50" r="7" fill="#fff" fill-opacity=".4"/><circle cx="90" cy="50" r="7" fill="#fff" fill-opacity=".4"/><path d="M77 50h6"/>
   <circle cx="70" cy="50" r="1.5" fill="#121212"/><circle cx="90" cy="50" r="1.5" fill="#121212"/>
   <circle cx="63" cy="61" r="5" fill="#E89A8A" stroke="none" opacity=".7"/><circle cx="97" cy="61" r="5" fill="#E89A8A" stroke="none" opacity=".7"/>
   ${mouth}</g>`;
}
// dad: mustache, tank top, belly; box 160x290 head (80,46)
function dad(o = {}) {
  const mouth = o.mouth === 'open' ? '<ellipse cx="80" cy="66" rx="7" ry="6" fill="#121212"/>' : o.mouth === 'smile' ? '<path d="M70 64q10 7 20 0"/>' : '<path d="M72 66h16"/>';
  const eyes = o.eyes === 'shock' ? '<circle cx="70" cy="46" r="5" fill="#121212"/><circle cx="90" cy="46" r="5" fill="#121212"/>' :
    o.eyes === 'sly' ? '<path d="M64 46h12M84 46h12"/><path d="M66 46a4 3 0 0 0 8 0M86 46a4 3 0 0 0 8 0" fill="#121212"/>' :
      '<circle cx="70" cy="46" r="3" fill="#121212"/><circle cx="90" cy="46" r="3" fill="#121212"/>';
  let armL, armR = '<path d="M106 94L122 134L112 156"/>';
  if (o.arms === 'hold') armL = '<path d="M54 94L30 120L4 112"/>';
  else if (o.arms === 'up') { armL = '<path d="M54 94L32 66L28 34"/>'; armR = '<path d="M106 94L128 66L132 34"/>'; }
  else if (o.arms === 'hide') armL = '<path d="M54 94L40 130L70 150"/>';
  else armL = '<path d="M54 94L38 134L48 156"/>';
  return `<g fill="none" stroke="#121212" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
   <path d="M66 270v16h-16M94 270v16h16"/>
   <path d="M58 190h44l-4 84h-14l-4-60l-4 60h-14z" fill="#5A5148"/>
   <path d="M56 86q24-12 48 0q20 40 6 104h-60q-14-64 6-104z" fill="#F2F0E8"/>
   <path d="M66 86q14 14 28 0" />
   ${armL}${armR}
   <circle cx="80" cy="46" r="27" fill="#EBC9A8"/>
   <path d="M54 42q-2-14 6-18M106 42q2-14-6-18" stroke="#3B2E26" stroke-width="8"/>
   <path d="M64 36l12 -2M84 34l12 2" stroke-width="6"/>
   ${eyes}
   <path d="M64 58q8-8 16-2q8-6 16 2q-6 6-16 2q-10 4-16-2z" fill="#3B2E26"/>
   ${mouth}</g>`;
}
// dog: box 200x140
function dog(o = {}) {
  return `<g fill="none" stroke="#121212" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
   <ellipse cx="110" cy="92" rx="62" ry="32" fill="#E4B77A"/>
   <path d="M168 84q22-10 20-30" />
   <path d="M70 116v18M90 120v14M130 120v14M150 116v18"/>
   <circle cx="54" cy="66" r="34" fill="#E4B77A"/>
   <path d="M30 46q-18 8-10 40q14-4 18-26z" fill="#9C6B3C"/><path d="M76 42q18 4 16 34q-14-2-20-20z" fill="#9C6B3C"/>
   <circle cx="44" cy="64" r="${o.eyes === 'wide' ? 6 : 4}" fill="#121212"/><circle cx="64" cy="64" r="${o.eyes === 'wide' ? 6 : 4}" fill="#121212"/>
   <ellipse cx="52" cy="80" rx="8" ry="6" fill="#121212"/>
   ${o.eyes === 'wide' ? '<path d="M36 52l12 4M72 52l-12 4"/>' : ''}</g>`;
}

// ================= COMMON LAYERS =================
function commonSVG() {
  return `
  <rect id="nightTint" width="1080" height="1920" fill="#1B2547" opacity="0" style="mix-blend-mode:multiply"/>
  <rect width="1080" height="1920" fill="url(#vig)"/>
  <g id="fx"></g>
  <g id="endCard"><clipPath id="endClip"><circle id="endCircle" cx="540" cy="900" r="0"/></clipPath>
   <g clip-path="url(#endClip)"><rect width="1080" height="1920" fill="#FFE14D"/>
    <g id="mEnd"></g>
    <text x="540" y="1120" text-anchor="middle" class="u8" font-size="82" fill="#121212">…what can</text>
    <text x="540" y="1220" text-anchor="middle" class="u8" font-size="82" fill="#121212">you do.</text>
    <text x="540" y="1300" text-anchor="middle" class="in" font-weight="600" font-size="34" fill="#121212" opacity=".7">@thebalkandictionary</text></g></g>
  <g id="header"><text id="hBrand" x="70" y="268" class="u8" font-size="30" letter-spacing="3" fill="#121212">THE BALKAN <tspan id="hBrand2" fill="#8B6A3A">DICTIONARY</tspan></text>
   <g transform="translate(1010 256)"><rect id="hTagBg" x="-330" y="-30" width="330" height="56" rx="28" fill="#121212"/><text id="hTag" x="-165" y="9" text-anchor="middle" class="u8" font-size="21" letter-spacing="1.5" fill="#FFE14D"></text></g></g>
  <rect id="grainR" x="-40" y="-40" width="1160" height="2000" filter="url(#grain)" opacity=".10" style="mix-blend-mode:overlay"/>
  <g id="cap" transform="translate(540 1440)"><rect id="capBg" x="-200" y="-58" width="400" height="104" rx="22" fill="#121212" fill-opacity=".92"/><text id="capTx" x="0" y="16" text-anchor="middle" class="in" font-weight="800" font-size="56"></text></g>`;
}
function initPage() {
  document.getElementById('svg').innerHTML = `<defs>${DEFS}${typeof EXTRA_DEFS !== 'undefined' ? EXTRA_DEFS : ''}</defs><g id="cam">${SCENE_SVG}</g>${commonSVG()}`;
  $('hTag').textContent = TAG;
  const w = TAG.length * 16 + 60; $('hTagBg').setAttribute('x', -w); $('hTagBg').setAttribute('width', w); $('hTag').setAttribute('x', -w / 2);
}
// camera: call with {s, cx, cy, dx, dy}
function camera(c) {
  const s = c.s ?? 1; let cx = c.cx ?? 540, cy = c.cy ?? 900;
  if (c.clamp !== false && s >= 1) { cx = cl(cx, 540 / s, 1080 - 540 / s); cy = cl(cy, 900 / s, 1920 - 1020 / s); }
  window.CAM = { s, cx, cy, dx: c.dx || 0, dy: c.dy || 0 };
  $('cam').setAttribute('transform', `translate(${540 + (c.dx || 0)} ${900 + (c.dy || 0)}) scale(${s}) translate(${-cx} ${-cy})`);
}
function shake(t, t0, dur = .45, amp = 18) { if (t < t0 || t > t0 + dur) return [0, 0]; const k = 1 - (t - t0) / dur; return [amp * k * Math.sin(t * 90), amp * .7 * k * Math.cos(t * 77)]; }
function commonRender(t, opts = {}) {
  // captions
  let ci = -1;
  for (let k = 0; k < CAPS.length; k++) if (t >= CAPS[k].start - .08) ci = k;
  const tEnd = END;
  let on = ci >= 0 && t < tEnd;
  if (on) { const c = CAPS[ci]; const next = CAPS[ci + 1]; if (t > c.end + .9 && (!next || t < next.start - .08)) on = false; }
  if (on) {
    const c = CAPS[ci]; let html = '';
    c.words.forEach((w, i) => {
      let col = '#7d7d7d'; if (t >= w[1] - .05) col = '#FFFFFF';
      const nxt = c.words[i + 1];
      if (t >= w[1] - .05 && t < w[2] + .05 && !(nxt && t >= nxt[1] - .05)) col = '#FFE14D';
      html += `<tspan fill="${col}">${w[0].replace(/&/g, '&amp;').replace(/</g, '&lt;')} </tspan>`;
    });
    $('capTx').innerHTML = html.trim();
    const bb = $('capTx').getBBox(); const w = bb.width + 76;
    $('capBg').setAttribute('x', -w / 2); $('capBg').setAttribute('width', w);
    const ap = eo(cl((t - (c.start - .08)) / .12));
    $('cap').setAttribute('transform', `translate(540 ${(opts.capY || 1440) + (1 - ap) * 14}) scale(${0.94 + 0.06 * ap})`);
    $('cap').setAttribute('opacity', 1);
  } else $('cap').setAttribute('opacity', 0);
  // end card
  const ep = eio(cl((t - tEnd) / .45));
  $('endCircle').setAttribute('r', ep * 1300);
  setHTML('mEnd', mascot({ arms: 'shrug' }));
  const es = spring(cl((t - tEnd - .15) / .5 * 1.2, 0, 1.2));
  $('mEnd').setAttribute('transform', `translate(540 700) scale(${4.2 * es}) translate(-80 -80)`);
  // header colour on dark scenes
  const dark = (opts.darkHeader || DARK) && t < tEnd + .1;
  $('hBrand').setAttribute('fill', dark ? '#F4EEE2' : '#121212'); $('hBrand2').setAttribute('fill', dark ? '#FFE14D' : '#8B6A3A');
  $('grainR').setAttribute('transform', `translate(${(Math.floor(t * 30) * 37) % 40 - 20} ${(Math.floor(t * 30) * 53) % 40 - 20})`);
}
// floating label pill (yellow) — returns svg string
function pill(txt, x, y, s = 1, rot = -4, bg = '#FFE14D', fg = '#121212') {
  if (s <= 0.001) return '';
  const w = txt.length * 27 + 60;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><rect x="${-w / 2}" y="-36" width="${w}" height="72" rx="36" fill="${bg}" stroke="#121212" stroke-width="4"/><text y="14" text-anchor="middle" class="u8" font-size="34" fill="${fg}">${txt}</text></g>`;
}
function render(t) { sceneRender(t); commonRender(t, typeof CAP_OPTS !== 'undefined' ? CAP_OPTS : {}); }
window.render = render;

function screenLayer(id, k = 1.35) { const c = window.CAM; if (!c) return; $(id).setAttribute('transform', `translate(${c.cx} ${c.cy}) scale(${1 / c.s}) translate(${-540 - c.dx} ${-900 - c.dy}) translate(540 600) scale(${k}) translate(-540 -600)`); }
