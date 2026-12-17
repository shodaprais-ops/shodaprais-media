const TAG = "“IT'S NOT EMPTY”";
// 0 Normal people... 1 Balkan dad: it's not empty. 2 rolls (+2w) 3 spoon (+1w) 4 scissors (+10d) 5 Mom buys new 6 Dad hides it 7 For when this one runs out 8 What can you do
const END = L(8) - .1;
const SCENE_SVG = `
<rect width="1080" height="1100" fill="url(#tiles)"/>
<rect y="1060" width="1080" height="860" fill="#C9B79A"/>
<!-- shelf left -->
<g filter="url(#shs)"><rect x="70" y="760" width="200" height="18" fill="#F4EEE2" stroke="#121212" stroke-width="4"/>
 <path d="M110 760l8-80h44l8 80z" fill="#7FB3CF" stroke="#121212" stroke-width="5"/><path d="M128 690l-10-80M146 690l6-86M138 690l0-70" stroke="#121212" stroke-width="6"/><circle cx="118" cy="606" r="9" fill="#FF5A4D"/><circle cx="152" cy="600" r="9" fill="#4DA8FF"/><circle cx="138" cy="616" r="9" fill="#FFE14D"/>
 <rect x="190" y="700" width="50" height="60" rx="10" fill="#F2D98A" stroke="#121212" stroke-width="5"/></g>
<!-- mirror cabinet -->
<g filter="url(#sh)"><rect x="340" y="290" width="400" height="430" rx="10" fill="#F4EEE2" stroke="#121212" stroke-width="6"/>
 <rect x="360" y="310" width="360" height="390" fill="#6E5A4A"/>
 <path d="M360 440h360M360 570h360" stroke="#F4EEE2" stroke-width="10"/>
 <g id="stash"></g>
 <g id="mirrorDoor"><rect x="360" y="310" width="360" height="390" fill="#BFE0EE" stroke="#121212" stroke-width="5"/><path d="M400 340l-30 60M470 330l-100 200M720 420l-120 260" stroke="#fff" stroke-width="16" opacity=".55"/><circle cx="700" cy="505" r="9" fill="#D9A441" stroke="#121212" stroke-width="4"/></g></g>
<path d="M330 240q210-40 420 0" stroke="#121212" stroke-width="4" fill="none"/><circle cx="540" cy="232" r="16" fill="#FFE9A8" stroke="#121212" stroke-width="4"/>
<g id="person"></g>
<g id="mom"></g>
<!-- counter -->
<g filter="url(#sh)"><rect x="0" y="1060" width="1080" height="34" fill="#E9E4DA" stroke="#121212" stroke-width="5"/>
 <rect x="20" y="1094" width="1040" height="420" fill="#D7CCB8" stroke="#121212" stroke-width="5"/>
 <path d="M540 1094v420" stroke="#121212" stroke-width="4"/><circle cx="510" cy="1300" r="9" fill="#121212"/><circle cx="570" cy="1300" r="9" fill="#121212"/></g>
<g id="bin"><path d="M70 1060l12-110h96l12 110z" fill="#9AA3AD" stroke="#121212" stroke-width="5" filter="url(#shs)"/><path d="M60 945h140" stroke="#121212" stroke-width="7" stroke-linecap="round"/></g>
<g id="tubes"></g>
<g id="tools"></g>
<g id="labels"></g>`;
function tubeSVG(x, y, o = {}) { // cap at left x, centre line y
  const len = o.len ?? 460, h = o.h ?? 74, roll = o.roll || 0, cut = o.cut || 0, sc = o.s ?? 1, rot = o.rot || 0, shiny = o.shiny;
  const body = `<path d="M60 ${-h / 2}L${len} ${-h / 2 - 10}v${h + 20}L60 ${h / 2}z" fill="#FBFBF8" stroke="#121212" stroke-width="5" stroke-linejoin="round"/>
   <path d="M90 ${-h / 2 + 8}L${len - 20} ${-h / 2 - 2}v${h - 4}L90 ${h / 2 - 8}z" fill="#E8463A" opacity=".9"/>
   <text x="${(len + 60) / 2}" y="10" text-anchor="middle" class="u8" font-size="${Math.min(34, h * .45)}" fill="#fff">SMILE</text>
   <path d="M${len} ${-h / 2 - 10}v${h + 20}" stroke="#121212" stroke-width="8"/>`;
  const cap = `<rect x="0" y="-26" width="64" height="52" rx="6" fill="${shiny ? '#4DA8FF' : '#FFFFFF'}" stroke="#121212" stroke-width="5"/><path d="M12 -26v52M24 -26v52M36 -26v52M48 -26v52" stroke="#121212" stroke-width="2" opacity=".4"/>`;
  const coil = roll ? `<circle cx="${len + 30}" cy="0" r="${30 + roll * 8}" fill="#F0EEE8" stroke="#121212" stroke-width="5"/><path d="M${len + 30} 0m-${14 + roll * 4} 0a${14 + roll * 4} ${14 + roll * 4} 0 1 1 ${10} ${10}" fill="none" stroke="#E8463A" stroke-width="5"/>` : '';
  let inner = body;
  if (cut) inner = `<g transform="translate(0 ${-cut * 40}) rotate(${-cut * 6} 60 0)"><clipPath id="ct"><rect x="-10" y="-200" width="${len + 40}" height="200"/></clipPath><g clip-path="url(#ct)">${body}</g></g>
     <path d="M70 0q${len / 4} -14 ${len / 2} 0t${len / 2 - 70} 0" stroke="#fff" stroke-width="${10 + cut * 6}" fill="none" stroke-linecap="round"/>
     <g transform="translate(0 ${cut * 10})"><clipPath id="cb"><rect x="-10" y="0" width="${len + 40}" height="200"/></clipPath><g clip-path="url(#cb)">${body}</g></g>`;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})" filter="url(#shs)">${inner}${coil}${cap}${shiny ? `<path d="M100 ${-h / 2 + 4}l80 -4" stroke="#fff" stroke-width="6" opacity=".9"/>` : ''}</g>`;
}
function sceneRender(t) {
  const tDad = L(1) - .1;
  // person: mascot (normal people) then dad
  if (t < tDad) setHTML('person', `<g transform="translate(${840 - 80 * 4} ${760 - 50 * 4}) scale(4)">${mascot({ arms: 'down', eyes: 'happy', mouth: 'smile', tilt: 0 })}</g>`);
  else {
    const hide = win(t, W(6, 0), L(7) + .4);
    const eyes = t >= L(1) && t < L(2) ? 'sly' : (t >= L(5) && t < L(6) ? 'shock' : 'normal');
    setHTML('person', `<g transform="translate(${850 - 80 * 2.7} ${720 - 46 * 2.7 + (1 - pop(t, tDad)) * 60}) scale(2.7)">${dad({ arms: hide ? 'up' : 'rest', eyes: hide ? 'sly' : eyes, mouth: talk(t, L(1), LE(1)) ? 'open' : (t >= L(6) ? 'smile' : 'flat') })}</g>`);
  }
  // mom enters on line 5
  const mIn = eo(cl((t - (L(5) - .2)) / .5)), mOut = eio(cl((t - W(6, 0)) / .5));
  if (win(t, L(5) - .2, W(6, 0) + .6)) setHTML('mom', `<g transform="translate(${lerp(-260, 200, mIn) - mOut * 420 - 80 * 2.7} ${720 - 46 * 2.7}) scale(2.7)">${woman({ arms: 'offer', dress: '#3E7D5A', apron: 'url(#dotsG)', hair: '#5A3A28', mouth: 'smile' })}</g>`); else setHTML('mom', '');
  // tubes
  let tb = '';
  if (t < tDad) {
    const fly = eio(cl((t - W(0, 5)) / .55));
    if (fly < 1) tb += tubeSVG(lerp(230, 110, fly), lerp(1010, 880, Math.sin(fly * Math.PI)) + fly * 60, { s: lerp(1.35, .35, fly), rot: fly * 200 });
    tb += tubeSVG(230, 1010, { s: 1.35 * pop(t, W(0, 9)), shiny: true });
  } else {
    const r = eio(cl((t - W(2, 1)) / .8)), sp = cl((t - W(3, 1)) / 1.2), c = eio(cl((t - W(4, 1)) / .5));
    let len = lerp(460, 300, r), h = 74 - (t >= W(3, 1) ? 40 * eio(sp) : 0) - (t >= L(2) ? 0 : 0);
    if (t < L(2)) { const shake2 = win(t, L(1) + .3, LE(1)) ? 4 * Math.sin(t * 60) : 0; tb += tubeSVG(230 + shake2, 1010, { s: 1.35 }); }
    else tb += tubeSVG(230, 1010, { len, h: Math.max(30, h), roll: r * 2, cut: c, s: 1.35 });
    // new tube from mom
    const nt = pop(t, W(5, 2));
    if (t >= W(5, 2) && t < W(6, 0) + .1) tb += tubeSVG(140, 900, { s: .55 * nt, shiny: true, rot: -8 });
    // flying to cabinet
    const hf = eio(cl((t - W(6, 1)) / .6));
    if (t >= W(6, 0) + .1 && hf < 1) tb += tubeSVG(lerp(140, 470, hf), lerp(900, 500, hf) - Math.sin(hf * Math.PI) * 140, { s: .55, shiny: true, rot: -8 + hf * 8 });
  }
  setHTML('tubes', tb);
  $('bin').setAttribute('opacity', t < tDad + .3 ? 1 : 0);
  // tools: spoon & scissors
  let tl = '';
  if (win(t, W(3, 1) - .2, L(4) + .2)) { const sp = eio(cl((t - W(3, 1)) / 1.2)); const x = lerp(900, 330, sp); tl += `<g transform="translate(${x} ${1010 - 40 + sp * 16}) rotate(-12) scale(1.25)" filter="url(#shs)"><ellipse cx="0" cy="0" rx="44" ry="28" fill="url(#steelG)" stroke="#121212" stroke-width="5"/><rect x="40" y="-9" width="220" height="18" rx="9" fill="url(#steelG)" stroke="#121212" stroke-width="5"/></g>`; }
  if (win(t, W(4, 1) - .3, L(5))) { const cp = cl((t - (W(4, 1) - .3)) / .8); const x = lerp(920, 380, cp); const o = 18 * Math.abs(Math.sin(t * 16)); tl += `<g transform="translate(${x} 1010) scale(1.3)" filter="url(#shs)"><g transform="rotate(${-o})"><path d="M0 0l-150 -6l150 -10z" fill="url(#steelG)" stroke="#121212" stroke-width="4"/><circle cx="40" cy="-30" r="22" fill="none" stroke="#E8463A" stroke-width="10"/></g><g transform="rotate(${o})"><path d="M0 0l-150 6l150 10z" fill="url(#steelG)" stroke="#121212" stroke-width="4"/><circle cx="40" cy="30" r="22" fill="none" stroke="#E8463A" stroke-width="10"/></g><circle r="6" fill="#121212"/></g>`; }
  setHTML('tools', tl);
  // mirror cabinet with stash
  const open = cl(eio(cl((t - W(6, 0)) / .4)) - eio(cl((t - (L(8) - .5)) / .4)));
  $('mirrorDoor').setAttribute('transform', `translate(360 0) scale(${1 - open * .92} 1) translate(-360 0)`);
  let st = ''; const N = t >= W(6, 1) + .6 ? 7 : 6;
  for (let i = 0; i < N; i++) { const row = Math.floor(i / 3), col = i % 3; st += tubeSVG(380 + col * 110, 400 + row * 130, { s: .2, shiny: true, rot: -4 + i * 2 }); }
  setHTML('stash', open > 0.05 ? st : '');
  // labels
  let lab = '';
  if (t < tDad) lab += pill('NORMAL PEOPLE', 540, 860, pop(t, L(0) + .05), -3, '#FFFFFF');
  if (win(t, tDad, L(2))) { lab += pill('BALKAN DAD', 540, 860, pop(t, tDad), -3); lab += pill('NOT EMPTY', 520, 1180, pop(t, W(1, 4)), 5, '#FF5A4D', '#fff'); }
  const day = t < W(2, 1) ? 0 : t < W(3, 1) ? 14 : t < W(4, 1) ? 21 : 31;
  if (win(t, W(2, 1), L(5))) { const p = pop(t, [W(2, 1), W(3, 1), W(4, 1)][day === 14 ? 0 : day === 21 ? 1 : 2]); lab += pill(`DAY ${day}`, 860, 1190, p, 4); lab += pill(['+2 WEEKS', '+1 WEEK', '+10 DAYS'][day === 14 ? 0 : day === 21 ? 1 : 2], 380, 1190, p, -5, '#FFFFFF'); }
  if (win(t, W(7, 0), END)) lab += pill('BACKUP #7', 540, 780, pop(t, W(7, 3)), -4);
  setHTML('labels', lab);
  // camera
  let s = 1 + .012 * Math.sin(t * .7); let cy = 900, cx = 540;
  if (win(t, W(6, 0), END)) { const z = eio(cl((t - W(6, 0)) / .6)); s = lerp(s, 1.35, z); cy = lerp(900, 700, z); }
  const [dx, dy] = shake(t, W(4, 1), .4, 10);
  camera({ s, cx, cy, dx: dx + 5 * Math.sin(t * .5), dy });
}
function sfxEvents() { return { end: END, trombone: LE(8) + .12, events: [['whoosh', W(0, 5)], ['pop', W(0, 9)], ['boing', L(1) - .1], ['pop', W(1, 4)], ['squish', W(2, 1)], ['pop', W(2, 1)], ['squish', W(3, 1) + .3], ['pop', W(3, 1)], ['snip', W(4, 1)], ['snip', W(4, 1) + .3], ['pop', W(4, 1)], ['pop', W(5, 2)], ['click', W(6, 0)], ['whoosh', W(6, 1)], ['pop', W(7, 3)], ['click', L(8) - .5], ['wipe', END]] }; }
