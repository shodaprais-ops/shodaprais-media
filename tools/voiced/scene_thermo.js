const TAG = "WHO TOUCHED IT?";
// 0 somebody touched 1 dad feels from garage 2 twenty two 3 who did this 4 point at dog 5 back to eighteen 6 sweater 7 second sweater 8 heating expensive 9 wcyd
const END = L(9) - .1;
const CAP_OPTS = { capY: 1500 };
function Zp(svg, x, yF, s, flip) { return `<g transform="translate(${x} ${yF}) scale(${flip ? -s : s} ${s}) translate(-80 -286)">${svg}</g>`; }
const SCENE_SVG = `
<g id="hall">
 <rect width="1080" height="1220" fill="#CFE3D8"/><rect width="1080" height="1220" fill="url(#damask)" opacity=".5"/>
 <rect y="1160" width="1080" height="24" fill="#9FB8AA"/><rect y="1184" width="1080" height="736" fill="url(#floorG)"/><rect y="1184" width="1080" height="736" fill="url(#parquet)"/>
 <g filter="url(#sh)"><rect x="60" y="900" width="420" height="200" rx="14" fill="#F1F3F6" stroke="#121212" stroke-width="6"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${95 + i * 56} 920v160" stroke="#C9CED6" stroke-width="22" stroke-linecap="round"/>`).join('')}</g>
 <g id="heat"></g>
 <g id="thermo" filter="url(#sh)"><rect x="620" y="560" width="260" height="300" rx="30" fill="#F7F4EC" stroke="#121212" stroke-width="6"/>
  <rect x="650" y="595" width="200" height="120" rx="12" fill="#1B2547"/><text id="tTx" x="750" y="685" text-anchor="middle" class="u8" font-size="72" fill="#FF7A4D">22°</text>
  <g id="dial" transform="translate(750 785)"><circle r="44" fill="#E0D8C8" stroke="#121212" stroke-width="5"/><path d="M0 -10v-30" stroke="#121212" stroke-width="8" stroke-linecap="round"/></g></g>
 <g id="fam"></g><g id="dad"></g>
</g>
<g id="garage" opacity="0"><rect width="1080" height="1920" fill="#5E6B7A"/>
 <path d="M0 400h1080M0 520h1080M0 640h1080M0 760h1080M0 880h1080" stroke="#4A5563" stroke-width="12"/>
 <rect y="1250" width="1080" height="670" fill="#3A3F48"/>
 <g filter="url(#sh)"><rect x="620" y="1020" width="380" height="240" fill="#B33A2E" stroke="#121212" stroke-width="6"/><rect x="640" y="1040" width="340" height="60" fill="#8C2A20"/></g>
 <g id="dadG"></g><g id="alert"></g></g>
<g id="labels"></g>`;
function sweater(n) {
  if (!n) return '';
  const c = ['#C2311F', '#3E7D5A'];
  let s = '';
  for (let k = 0; k < n; k++) { const g = k * 10; s += `<path d="M${52 - g} ${86 - g / 2}q28-14 56 0l${10 + g} ${70 + g}l${-8} 6l-6 ${30 + g}h${-60 - g * 0}l-6 ${-30 - g}l-8 -6z" fill="${c[k]}" stroke="#121212" stroke-width="5"/><path d="M${60 - g} ${120}h${40 + g * 2}" stroke="#FBF8F1" stroke-width="6" stroke-dasharray="8 8"/>`; }
  return s;
}
function sceneRender(t) {
  const tG = L(1), t22 = L(2), tWho = L(3), tDog = W(4, 3), t18 = W(5, 5), tS1 = W(6, 3), tS2 = W(7, 3);
  const inG = win(t, tG, t22 - .05);
  $('garage').setAttribute('opacity', inG ? 1 : 0); $('hall').setAttribute('opacity', inG ? 0 : 1);
  let [sx, sy] = inG ? shake(t, W(1, 2), .4, 14) : shake(t, t22, .45, 16);
  // temperature
  const temp = t < t18 ? 22 : Math.round(lerp(22, 18, eio(cl((t - t18) / .5))));
  $('tTx').textContent = temp + '°'; $('tTx').setAttribute('fill', temp > 19 ? '#FF7A4D' : '#7EC3F0');
  $('dial').setAttribute('transform', `translate(750 785) rotate(${(temp - 20) * 30})`);
  setHTML('heat', temp > 19 ? [0, 1, 2].map(i => { const y = (t * .8 + i / 3) % 1; return `<path d="M${150 + i * 120} ${880 - y * 220}q-20 -25 0 -50q20 -25 0 -50" stroke="#FF7A4D" stroke-width="10" fill="none" stroke-linecap="round" opacity="${(1 - y) * .8}"/>`; }).join('') : '');
  // family lineup (from "who did this")
  if (t >= tWho) {
    const pt = t >= tDog;
    let f = Zp(woman({ dress: '#3D6FB5', apron: 'url(#dots)', arms: pt ? 'point' : 'rest', mouth: pt ? 'flat' : 'smile' }), 480, 1600, 1.9, false);
    f += `<g transform="translate(320 1330) scale(2.2) translate(-80 -60)">${mascot({ arms: pt ? 'up' : 'rest', eyes: pt ? 'closed' : 'shock', mouth: pt ? 'flat' : 'o', tilt: pt ? 12 : -6 })}</g>`;
    if (pt) f += `<path d="M380 1330l-120 60" stroke="#121212" stroke-width="10" stroke-linecap="round"/>`;
    f += `<g transform="translate(60 1560) scale(1.5)">${dog({ eyes: pt ? 'wide' : 'normal' })}</g>`;
    if (pt) f += `<g transform="translate(150 1380) scale(${pop(t, tDog)})"><text text-anchor="middle" class="u8" font-size="110" fill="#FFE14D" stroke="#121212" stroke-width="8" paint-order="stroke">?!</text></g>`;
    setHTML('fam', f);
  } else setHTML('fam', '');
  // dad
  if (!inG && t >= t22 - .05) {
    const n = t >= tS2 ? 2 : t >= tS1 ? 1 : 0; const puff = n === 2 ? 1.12 : 1;
    const turning = win(t, t18 - .2, t18 + .5);
    const d = dad({ arms: turning ? 'up' : 'rest', eyes: t < tWho + .3 ? 'shock' : 'sly', mouth: talk(t, L(3), LE(3)) ? 'open' : 'flat' });
    setHTML('dad', `<g transform="translate(${t < tWho ? 760 : 820} ${1640}) scale(${2.3 * puff} 2.3) translate(-80 -286)">${d}${sweater(n)}</g>`);
  } else setHTML('dad', '');
  if (inG) {
    const al = t >= W(1, 2) ? pop(t, W(1, 2)) : 0;
    setHTML('dadG', Zp(dad({ arms: 'hold', eyes: al ? 'shock' : 'normal', mouth: al ? 'open' : 'flat' }), 400, 1560, 2.6));
    setHTML('alert', al ? `<g transform="translate(420 760) scale(${al})"><text text-anchor="middle" class="u8" font-size="220" fill="#FFE14D" stroke="#121212" stroke-width="10" paint-order="stroke">!</text></g><g transform="translate(540 620) scale(${al})">${pill('+4°C DETECTED', 0, 0, 1, -4, '#FF5A4D', '#fff')}</g>` : '');
  }
  // labels
  let lab = '';
  if (win(t, W(0, 1), L(1))) lab += pill('SOMEBODY TOUCHED IT', 540, 560, pop(t, W(0, 1)), -3, '#FF5A4D', '#fff');
  if (win(t, t22, L(3))) lab += pill('22°C ?!', 540, 560, pop(t, t22), -5, '#FF5A4D', '#fff');
  if (win(t, t18, L(6))) lab += pill('18°C', 540, 560, pop(t, t18), 4, '#7EC3F0', '#121212');
  if (win(t, tS1, L(7))) lab += pill('SWEATER 1', 540, 560, pop(t, tS1), -4);
  if (win(t, tS2, L(8))) lab += pill('SWEATER 2', 540, 560, pop(t, tS2), 4);
  if (win(t, L(8), END)) { lab += pill('HEATING: $$$', 540, 540, pop(t, W(8, 0)), -4, '#FF5A4D', '#fff'); if (t > W(8, 3)) lab += pill('SWEATERS: FREE', 540, 640, pop(t, W(8, 3)), 3); }
  setHTML('labels', inG ? '' : lab);
  // camera
  let s = 1.04 + .01 * Math.sin(t * .7), cx = 540, cy = 980;
  if (t < tG) { s = lerp(1.1, 1.5, eio(cl(t / Math.max(.6, tG)))); cx = 750; cy = 700; }
  else if (inG) { s = 1.05 + .15 * eio(cl((t - W(1, 2)) / .4)); cx = 420; cy = 1000; }
  else if (t < tWho) { s = 1.5; cx = 750; cy = 700; }
  else if (t < t18 - .2) { s = 1.0; cx = 540; cy = 1050; }
  else if (t < L(6)) { s = 1.45; cx = 750; cy = 700; }
  else { s = 1.1 + .03 * (t >= tS2); cx = 700; cy = 1150; }
  camera({ s, cx, cy, dx: sx, dy: sy }); screenLayer('labels');
}
function sfxEvents() {
  return { end: END, trombone: LE(9) + .12, events: [['ding', W(0, 1)], ['whoosh', L(1) - .1], ['boom', W(1, 2)], ['whoosh', L(2) - .1], ['thud', L(2)], ['pop', W(4, 3)], ['boing', W(4, 3) + .1], ['ticks', W(5, 5), W(5, 5) + .5], ['pop', W(6, 3)], ['pop', W(7, 3)], ['ding', W(8, 3)], ['wipe', END]] };
}
