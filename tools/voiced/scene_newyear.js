const TAG = "“A LITTLE FOOD”";
const CAP_OPTS = { capY: 1575 };
// 0 NYE guests 8 | 1 salad bucket | 2 sarma 140 | 3 cakes 6 | 4 eat a little | 5 Jan 1 | 6 Jan 4 | 7 Jan 7 Mom who wants | 8 Nobody | 9 Then I'll make more | 10 end
const END = L(10) - .1;
const SCENE_SVG = `
<g id="sA">
 <rect width="1080" height="1220" fill="url(#wallG)"/><rect width="1080" height="1220" fill="url(#damask)"/>
 <rect y="1184" width="1080" height="736" fill="url(#floorG)"/><rect y="1184" width="1080" height="736" fill="url(#parquet)"/>
 <path d="M40 260q125 70 250 0t250 0t250 0t250 0" stroke="#3E7D5A" stroke-width="14" fill="none"/>
 <g id="bulbs"></g>
 <g filter="url(#sh)"><path d="M880 420l120 300h-240z" fill="#2F6B4A" stroke="#121212" stroke-width="5"/><path d="M880 560l150 330h-300z" fill="#2F6B4A" stroke="#121212" stroke-width="5"/><rect x="860" y="890" width="40" height="70" fill="#7A4E31" stroke="#121212" stroke-width="5"/><path d="M880 380l10 24h26l-20 16l8 26l-24-16l-24 16l8-26l-20-16h26z" fill="#FFE14D" stroke="#121212" stroke-width="4"/>
  <circle cx="850" cy="640" r="12" fill="#FF5A4D"/><circle cx="910" cy="700" r="12" fill="#4DA8FF"/><circle cx="830" cy="800" r="12" fill="#FFE14D"/><circle cx="950" cy="830" r="12" fill="#FF5A4D"/></g>
 <g filter="url(#sh)"><rect x="120" y="360" width="330" height="110" rx="14" fill="#C2311F" stroke="#121212" stroke-width="5"/><text x="285" y="432" text-anchor="middle" class="u8" font-size="50" fill="#FFE14D">2027</text></g>
 <!-- table -->
 <g filter="url(#sh)"><path d="M40 1010h1000l20 120h-1040z" fill="url(#check)" stroke="#121212" stroke-width="5"/><rect x="60" y="1130" width="960" height="40" fill="#B63A2E" stroke="#121212" stroke-width="5"/>
  <rect x="110" y="1170" width="30" height="190" fill="#7A4E31" stroke="#121212" stroke-width="5"/><rect x="940" y="1170" width="30" height="190" fill="#7A4E31" stroke="#121212" stroke-width="5"/></g>
 <g id="food"></g>
 <g id="guests"></g>
</g>
<g id="sB" opacity="0">
 <rect width="1080" height="1220" fill="url(#tilesK)"/><rect y="1184" width="1080" height="736" fill="#8E8A82"/>
 <rect y="1184" width="1080" height="736" fill="url(#parquet)" opacity=".4"/>
 <!-- calendar -->
 <g filter="url(#sh)"><rect x="110" y="330" width="250" height="290" rx="12" fill="#FBF7EC" stroke="#121212" stroke-width="5"/><rect x="110" y="330" width="250" height="80" rx="12" fill="#C2311F" stroke="#121212" stroke-width="5"/>
  <text x="235" y="386" text-anchor="middle" class="u8" font-size="40" fill="#fff">JAN</text><text id="calDay" x="235" y="565" text-anchor="middle" class="u8" font-size="140" fill="#121212">1</text>
  <circle cx="170" cy="330" r="10" fill="#121212"/><circle cx="300" cy="330" r="10" fill="#121212"/></g>
 <g id="pages"></g>
 <!-- fridge -->
 <g filter="url(#sh)"><rect x="470" y="330" width="460" height="900" rx="26" fill="#E9EEF2" stroke="#121212" stroke-width="6"/>
  <rect x="495" y="355" width="410" height="850" rx="12" fill="#FDFEFF" stroke="#121212" stroke-width="4"/>
  <rect x="490" y="350" width="420" height="860" rx="12" fill="#FFF6D8" opacity=".5" filter="url(#glowS)"/>
  <path d="M495 560h410M495 760h410M495 960h410" stroke="#AFC3CF" stroke-width="10"/>
  <g id="fstuff"></g>
  <path d="M930 340l110 50v810l-110 30z" fill="#DDE4EA" stroke="#121212" stroke-width="6" stroke-linejoin="round"/><rect x="960" y="700" width="16" height="140" rx="8" fill="#121212"/></g>
 <g id="momK"></g>
 <g id="crowd"></g>
</g>
<g id="labels"></g>`;
function bucket(x, y, s, lvl = 1, big = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#shs)"><path d="M-80 -150h160l-14 150h-132z" fill="#FBFBF8" stroke="#121212" stroke-width="5"/>
  <ellipse cx="0" cy="-150" rx="80" ry="16" fill="#EFE6C8" stroke="#121212" stroke-width="5"/>
  <path d="M-30 -150l8 -6M10 -152l6 -6M-10 -146l4 6M30 -148l6 4" stroke="#E8463A" stroke-width="6" stroke-linecap="round"/><path d="M-20 -150l-4 -6M24 -146l10 2" stroke="#7AB55C" stroke-width="6" stroke-linecap="round"/>
  <path d="M-84 -150q84 -110 168 0" fill="none" stroke="#121212" stroke-width="5"/>
  <rect x="-62" y="-104" width="124" height="54" rx="6" fill="#FFE14D" stroke="#121212" stroke-width="4"/><text y="-82" text-anchor="middle" class="u8" font-size="17" fill="#121212">RUSSIAN</text><text y="-60" text-anchor="middle" class="u8" font-size="17" fill="#121212">SALAD</text></g>`;
}
function pot(x, y, s) {
  let rolls = ''; for (let i = 0; i < 7; i++) rolls += `<ellipse cx="${-60 + i * 20}" cy="${-118 - (i % 2) * 10}" rx="20" ry="13" fill="#7E9A4A" stroke="#121212" stroke-width="4"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#shs)">${rolls}<path d="M-100 -110h200l-10 100q-2 12-14 12h-152q-12 0-14-12z" fill="#3D6FB5" stroke="#121212" stroke-width="5"/><circle cx="-60" cy="-60" r="6" fill="#fff"/><circle cx="-20" cy="-40" r="6" fill="#fff"/><circle cx="30" cy="-70" r="6" fill="#fff"/><circle cx="60" cy="-36" r="6" fill="#fff"/><path d="M-112 -100h-16M112 -100h16" stroke="#121212" stroke-width="8" stroke-linecap="round"/></g>`;
}
function cake(x, y, s, c1, c2) { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-60" y="-50" width="120" height="50" rx="8" fill="${c1}" stroke="#121212" stroke-width="4"/><path d="M-60 -36q15 12 30 0t30 0t30 0t30 0" stroke="${c2}" stroke-width="8" fill="none"/><circle cx="0" cy="-58" r="9" fill="#E8463A" stroke="#121212" stroke-width="3"/></g>`; }
function sceneRender(t) {
  const tB = L(5) - .15; const inB = t >= tB;
  // wipe between scenes
  $('sA').setAttribute('opacity', inB ? 0 : 1); $('sB').setAttribute('opacity', inB ? 1 : 0);
  // bulbs twinkle
  let b = ''; for (let i = 0; i < 12; i++) { const x = 60 + i * 85, y = 270 + 34 * Math.sin((x - 40) / 250 * Math.PI * 2) * -1 + 20; const on = (Math.floor(t * 3) + i) % 3 !== 0; b += `<circle cx="${x}" cy="${y}" r="13" fill="${['#FF5A4D', '#FFE14D', '#4DA8FF'][i % 3]}" stroke="#121212" stroke-width="3" opacity="${on ? 1 : .35}"/>`; }
  setHTML('bulbs', b);
  // food on table
  let f = '';
  f += bucket(250, 1060, 1.25 * pop(t, W(1, 2)));
  f += pot(540, 1070, 1.15 * pop(t, W(2, 0)));
  const cs = ['#F2D0A4', '#7A4E31', '#F7E9D8', '#E89A8A', '#B9822F', '#FBF7EC'], c2 = ['#7A4E31', '#F7E9D8', '#E8463A', '#FFFFFF', '#F7E9D8', '#E8463A'];
  for (let i = 0; i < 6; i++) { const p = pop(t, W(3, 1) + i * .09); f += cake(830, 1060 - i * 58, .95 * p, cs[i], c2[i]); }
  setHTML('food', t >= L(1) - .1 ? f : '');
  // guests: 8 little heads in front of table (backs/heads row)
  let g = ''; const gp = pop(t, W(0, 8));
  if (t >= W(0, 8) - .05) for (let i = 0; i < 8; i++) { const x = 90 + i * 128; const eat = win(t, L(4), LE(4) + .3) && (Math.floor(t * 6) + i) % 2 === 0; g += `<g transform="translate(${x - 80 * 1.9} ${1290 - 50 * 1.9 + (1 - gp) * 120}) scale(1.9)">${mascot({ tilt: (i % 2 ? 6 : -6), eyes: t >= L(4) ? 'happy' : 'normal', mouth: eat ? 'o' : 'smile', arms: 'down' })}</g>`; }
  setHTML('guests', g);
  // scene B
  if (inB) {
    const day = t < L(6) ? 1 : t < L(7) ? 4 : 7; $('calDay').textContent = day;
    const flip = [L(6), L(7)].map(tt => cl((t - tt + .05) / .35)).filter(x => x > 0 && x < 1);
    setHTML('pages', flip.length ? `<g transform="translate(235 420) scale(1 ${1 - flip[0]})"><rect x="-125" y="0" width="250" height="200" fill="#FBF7EC" stroke="#121212" stroke-width="4"/></g>` : '');
    // fridge stuff: containers + bucket + pot
    let fs = '';
    const cols = ['#FF5A4D', '#4DA8FF', '#FFE14D', '#7AB55C'];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) fs += `<rect x="${510 + c * 98}" y="${400 + r * 200 + 80}" width="88" height="66" rx="8" fill="${cols[(r + c) % 4]}" stroke="#121212" stroke-width="4" opacity=".9"/><rect x="${510 + c * 98}" y="${400 + r * 200 + 80}" width="88" height="16" rx="4" fill="#fff" stroke="#121212" stroke-width="3"/>`;
    fs += bucket(610, 1150, .8) + pot(800, 1150, .6);
    setHTML('fstuff', fs);
    // mom on line 7..9
    const mp = eo(cl((t - (W(7, 2) - .1)) / .45));
    const holding = t >= W(7, 2) - .1;
    const big = t >= W(9, 1);
    setHTML('momK', holding ? `<g transform="translate(${lerp(-200, 260, mp) - 80 * 2.8} ${780 - 46 * 2.8}) scale(2.8)">${woman({ arms: big ? 'up' : 'offer', dress: '#3E7D5A', apron: 'url(#dotsG)', hair: '#5A3A28', mouth: (talk(t, W(7, 2), LE(7)) || talk(t, L(9), LE(9))) ? 'open' : (t >= L(8) && t < L(9) ? 'flat' : 'smile') })}</g>` + (big ? bucket(lerp(-200, 260, mp) - 60, 720, 1.5 * pop(t, W(9, 1)) + .0) : bucket(lerp(-200, 260, mp) - 120, 1080, .9)) : '');
    // nobody: crowd of family hiding (tumbleweed vibe)
    setHTML('crowd', '');
  }
  // labels
  let lab = '';
  if (win(t, W(0, 8), L(1))) lab += pill('GUESTS: 8', 540, 870, pop(t, W(0, 8)), -3);
  if (win(t, W(2, 1), L(3))) lab += pill('×140', 540, 820, pop(t, W(2, 1)), 4, '#FFFFFF');
  if (win(t, L(4), tB)) lab += pill('EATEN: 3%', 540, 840, pop(t, W(4, 3)), -4, '#FF5A4D', '#fff');
  if (win(t, L(5), L(7))) lab += pill(t < L(6) ? 'LEFTOVERS' : 'STILL LEFTOVERS', 700, 1290, pop(t, t < L(6) ? W(5, 2) : W(6, 2)), -3);
  if (win(t, L(8), L(9))) lab += pill('HANDS UP: 0', 700, 1290, pop(t, L(8)), 4, '#FF5A4D', '#fff');
  if (win(t, W(9, 1), END)) lab += pill('BATCH #2', 700, 1290, pop(t, W(9, 3)), -5);
  setHTML('labels', lab);
  // camera
  let s = 1 + .012 * Math.sin(t * .7), cy = 900;
  if (win(t, L(9), END)) s += .08 * eio(cl((t - L(9)) / .4));
  const [dx, dy] = shake(t, W(9, 1), .4, 12);
  camera({ s, cy, dx: dx + 5 * Math.sin(t * .5), dy });
}
function sfxEvents() { const ev = [['pop', W(0, 8)], ['pop', W(1, 2)], ['pop', W(2, 0)], ['pop', W(2, 1)], ['pop', W(4, 3)], ['whoosh', L(5) - .4], ['click', L(6)], ['click', L(7)], ['pop', W(7, 2)], ['pop', L(8)], ['thud', W(9, 1)], ['pop', W(9, 3)], ['wipe', END]];
  for (let i = 0; i < 6; i++) ev.push(['pop', W(3, 1) + i * .09]); return { end: END, trombone: LE(10) + .12, events: ev, mute: [[L(8), L(9)]] }; }
