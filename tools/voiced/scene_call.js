const TAG = "MOM IS CALLING";
// 0 moved abroad 1 hello ear 2 did you eat 3 what did you eat 4 dark light 5 socks 6 fridge 7 sees fridge 8 package 9 wcyd
const END = L(9) - .1;
const CAP_OPTS = { capY: 1460 };
const SCENE_SVG = `
<rect width="1080" height="1920" fill="#20283A"/>
<g id="screen">
 <rect x="60" y="330" width="960" height="1360" rx="60" fill="#121212" stroke="#3A3A3A" stroke-width="10"/>
 <clipPath id="scrClip"><rect x="80" y="350" width="920" height="1320" rx="44"/></clipPath>
 <g clip-path="url(#scrClip)">
  <g id="momView"></g>
  <g id="fridgeView"></g>
 </g>
 <g id="selfView"></g>
 <g id="ui"><rect x="80" y="350" width="920" height="110" fill="#000" opacity=".35"/>
  <circle cx="150" cy="405" r="30" fill="#E86A5A" stroke="#fff" stroke-width="4"/><text x="150" y="418" text-anchor="middle" class="u8" font-size="30" fill="#fff">M</text>
  <text x="200" y="400" class="u8" font-size="32" fill="#fff">MOM</text><text id="clockT" x="200" y="438" class="in" font-weight="600" font-size="26" fill="#fff" opacity=".8">00:00</text>
  <circle cx="420" cy="1590" r="44" fill="#3A3A3A"/><circle cx="540" cy="1590" r="52" fill="#E0463A"/><path d="M515 1595q25-22 50 0" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="660" cy="1590" r="44" fill="#3A3A3A"/></g>
</g>
<g id="ring"></g>
<g id="labels"></g>`;
function momFace(o, x, y, s, rot) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s}) translate(-80 -46)">${woman({ dress: '#B5418A', apron: 'url(#dots)', hair: '#5A3A28', arms: 'rest', mouth: o.mouth })}</g>`;
}
function kidRoom(light, socks, t) {
  const bg = light ? '#F2E6CF' : '#141824';
  return `<rect x="0" y="0" width="300" height="420" fill="${bg}"/>${light ? '<rect x="190" y="40" width="80" height="110" fill="#BFE0EE" stroke="#121212" stroke-width="4"/>' : ''}
   <g transform="translate(150 250) scale(2.2) translate(-80 -60)" opacity="${light ? 1 : .35}">${mascot({ eyes: socks ? 'shock' : 'normal', mouth: socks ? 'o' : 'flat', tilt: socks ? 10 : -6 })}</g>
   <rect x="0" y="0" width="300" height="420" fill="#000" opacity="${light ? 0 : .35}"/>`;
}
function sceneRender(t) {
  const tAns = W(0, 4) + .1, tEar = L(1), tFr = W(6, 2), tSees = L(7) + .6, tPkg = W(8, 3);
  // phone ring before answer
  const ringing = t < tAns;
  let [sx, sy] = ringing ? [Math.sin(t * 60) * 6, 0] : shake(t, tSees + .2, .4, 12);
  setHTML('ring', ringing ? `<g transform="translate(540 1000) scale(${1 + .05 * Math.sin(t * 20)})"><circle r="120" fill="#3FBF6A" stroke="#fff" stroke-width="8"/><path d="M-40 10q40 40 80 0" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round"/></g><text x="540" y="760" text-anchor="middle" class="u8" font-size="80" fill="#fff">MOM</text><text x="540" y="840" text-anchor="middle" class="in" font-weight="700" font-size="38" fill="#fff" opacity=".7">video call…</text>` : '');
  $('screen').setAttribute('opacity', ringing ? 0 : 1);
  // mom framing
  let fx = 540, fy = 980, fs = 9, rot = 0, mouth = talk(t, L(1), LE(8)) ? 'open' : 'smile';
  if (t < L(2)) { fx = 1060; fy = 1000; fs = 17; rot = -8; } // only ear / side of head
  else { const k = eio(cl((t - L(2)) / .4)); fx = lerp(1060, 540, k); fy = lerp(1000, 1040, k); fs = lerp(17, 9, k); rot = lerp(-8, -4, k) + Math.sin(t * 2) * 3; }
  if (t >= tSees) { mouth = t < L(8) ? 'open' : mouth; fs = 9 + .8 * eio(cl((t - tSees) / .3)); }
  const momBg = `<rect x="0" y="0" width="1080" height="1920" fill="#E8D5B5"/><rect x="0" y="0" width="1080" height="1920" fill="url(#damask)"/><rect x="620" y="420" width="260" height="200" fill="#C9A24E" stroke="#8C6A2A" stroke-width="10"/>`;
  setHTML('momView', momBg + momFace({ mouth }, fx, fy, fs, rot));
  // fridge view (my fridge) replaces main view on "show me the fridge"
  if (win(t, tFr, tSees)) {
    setHTML('fridgeView', `<rect x="0" y="0" width="1080" height="1920" fill="#DCEFF6"/><rect x="160" y="420" width="760" height="1200" rx="20" fill="#F7FBFD" stroke="#121212" stroke-width="8"/>
     ${[700, 980, 1260].map(y => `<path d="M180 ${y}h720" stroke="#B9D2DE" stroke-width="10"/>`).join('')}
     <g transform="translate(320 680)"><ellipse rx="38" ry="30" fill="#FFE14D" stroke="#121212" stroke-width="5"/></g>
     <g transform="translate(700 960)"><rect x="-26" y="-90" width="52" height="90" rx="10" fill="#F2B233" stroke="#121212" stroke-width="5"/></g>
     <circle cx="540" cy="1100" r="300" fill="#fff" opacity=".25"/>`);
  } else setHTML('fridgeView', '');
  // self view (top-right)
  const light = t >= W(4, 6) + .1, socks = win(t, W(5, 3), L(6));
  setHTML('selfView', `<g transform="translate(680 490)"><rect x="-6" y="-6" width="312" height="432" rx="26" fill="#fff"/><clipPath id="sv"><rect width="300" height="420" rx="22"/></clipPath><g clip-path="url(#sv)">${kidRoom(light, socks, t)}</g></g>`);
  const tt = Math.max(0, t - tAns); $('clockT').textContent = `00:${tt < 10 ? '0' : ''}${Math.floor(tt)}`;
  // labels
  let lab = '';
  if (win(t, W(1, 2), L(2))) lab += pill('EAR CAM', 360, 900, pop(t, W(1, 2)), -6);
  if (win(t, L(2), L(4))) lab += pill(t < L(3) ? 'QUESTION 1' : 'QUESTION 2', 360, 1380, pop(t, t < L(3) ? L(2) : L(3)), -5);
  if (win(t, W(4, 6), L(5))) lab += pill('LIGHT ON', 830, 1000, pop(t, W(4, 6)), 5);
  if (win(t, L(5), L(6))) lab += pill('SOCKS?', 360, 1380, pop(t, L(5)), -5, '#FF5A4D', '#fff');
  if (win(t, tFr + .2, tSees + .1)) lab += pill('1 LEMON. 1 MUSTARD.', 540, 1300, pop(t, tFr + .2), -3);
  if (win(t, tPkg, END)) lab += pill('PACKAGE: 23 KG', 540, 1380, pop(t, tPkg), -4, '#FF5A4D', '#fff');
  setHTML('labels', ringing ? '' : lab);
  let s = 1 + .012 * Math.sin(t * .8);
  if (win(t, tSees, L(8))) s = 1.08;
  camera({ s, dx: sx, dy: sy });
}
function sfxEvents() {
  return { end: END, trombone: LE(9) + .12, events: [['ding', .15], ['ding', .9], ['click', W(0, 4) + .1], ['pop', W(1, 2)], ['pop', L(2)], ['pop', L(3)], ['click', W(4, 6) + .1], ['pop', L(5)], ['whoosh', W(6, 3) - .2], ['boom', L(7) + .2], ['thud', W(8, 3)], ['wipe', END]] };
}
