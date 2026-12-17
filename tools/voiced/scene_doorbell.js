const TAG = "“DING-DONG”";
// lines: 0 In the Balkans.. 1 national emergency 2 TV off 3 Lights off 4 Dad drops 5 Mom whispers 6 Nobody breathes 7 Ten minutes 8 key turns 9 grandma 10 has keys 11 soup 12 what can you do
const END = L(12) - .1;
const CAP_OPTS = { capY: 1440 };
const SIT_CLIP = `<clipPath id="sitClip"><rect x="0" y="0" width="1080" height="1085"/></clipPath>`;
const EXTRA_DEFS = SIT_CLIP;
const SCENE_SVG = `
<g id="room">
  <rect width="1080" height="1220" fill="url(#wallG)"/><rect width="1080" height="1220" fill="url(#damask)"/>
  <rect y="1160" width="1080" height="24" fill="#CDB894"/><rect y="1184" width="1080" height="736" fill="url(#floorG)"/><rect y="1184" width="1080" height="736" fill="url(#parquet)"/>
  <g filter="url(#sh)"><rect x="780" y="380" width="230" height="330" fill="#2B3A66" stroke="#F4EEE2" stroke-width="16"/><path d="M895 380v330M780 545h230" stroke="#F4EEE2" stroke-width="10"/><circle cx="950" cy="430" r="3" fill="#fff"/><circle cx="830" cy="470" r="2" fill="#fff"/>
    <path d="M770 370q20 170 4 350h60q-26-180 -4-350z" fill="#FBF8F1" opacity=".92"/></g>
  <g id="clock" transform="translate(540 470)" filter="url(#sh)"><circle r="92" fill="#9A6A45" stroke="#121212" stroke-width="5"/><circle r="76" fill="#FBF7EC"/>
    <path id="hHand" d="M0 6V-38" stroke="#121212" stroke-width="9" stroke-linecap="round"/><path id="mHand" d="M0 8V-58" stroke="#121212" stroke-width="5" stroke-linecap="round"/><circle r="7" fill="#C2311F"/></g>
  <g filter="url(#sh)"><rect x="70" y="380" width="190" height="150" fill="#C9A24E" stroke="#8C6A2A" stroke-width="10"/><rect x="83" y="393" width="164" height="124" fill="#BFD9C8"/><path d="M83 490l46-46l36 32l28-22l54 50v3h-164z" fill="#6E9A6A"/></g>
  <!-- pendant lamp -->
  <path d="M540 230v80" stroke="#121212" stroke-width="4"/>
  <circle id="lampGlow" cx="540" cy="360" r="200" fill="#FFD27A" opacity=".35" filter="url(#glow)"/>
  <path id="lampShade" d="M490 350q50-60 100 0z" fill="#E9C46A" stroke="#121212" stroke-width="5"/>
  <!-- TV -->
  <g filter="url(#sh)"><rect x="40" y="930" width="300" height="190" fill="url(#woodG)" stroke="#121212" stroke-width="5"/><path d="M60 970h260M60 1030h260" stroke="#121212" stroke-width="3" opacity=".4"/>
    <rect x="70" y="740" width="240" height="180" rx="16" fill="#3A3A3A" stroke="#121212" stroke-width="5"/>
    <rect id="tvScreen" x="88" y="756" width="204" height="148" rx="8" fill="#7EC3F0"/>
    <g id="tvPic"><circle cx="150" cy="810" r="22" fill="#FFE14D"/><path d="M100 900l50-50l40 34l30-24l72 40v4h-192z" fill="#4E9A6A"/></g>
    <path d="M160 920l-20 12M220 920l20 12" stroke="#121212" stroke-width="5"/></g>
  <circle id="tvGlow" cx="190" cy="830" r="260" fill="url(#tvglow)"/>
  <!-- sofa back -->
  <g filter="url(#sh)"><rect x="330" y="800" width="680" height="260" rx="60" fill="url(#sofaG)" stroke="#121212" stroke-width="5"/>
   <path d="M560 815q-80 0 -80 70q80 30 160 0q0-70-80-70z" fill="#FBF8F1" stroke="#D8CCB6" stroke-width="3"/></g>
  <g clip-path="url(#sitClip)">
    <g id="dadSit"></g><g id="momSit"></g><g id="kidSit"></g>
  </g>
  <g filter="url(#sh)"><rect x="300" y="960" width="740" height="140" rx="40" fill="#7C3A2E" stroke="#121212" stroke-width="5"/>
   <rect x="282" y="870" width="110" height="250" rx="50" fill="url(#sofaG)" stroke="#121212" stroke-width="5"/><rect x="950" y="870" width="110" height="250" rx="50" fill="url(#sofaG)" stroke="#121212" stroke-width="5"/></g>
  <path d="M120 1300h880l50 300h-980z" fill="url(#rugP)" stroke="#6E2219" stroke-width="10"/>
  <g id="dadFloor"></g>
  <g id="sweat"></g>
  <rect id="dark" width="1080" height="1920" fill="#0D1226" opacity="0"/>
  <g id="labels"></g>
</g>
<g id="door" opacity="0">
  <rect width="1080" height="1920" fill="#0E1328"/>
  <rect width="1080" height="1220" fill="url(#wallG)" opacity=".25"/>
  <g id="doorLight" opacity="0"><path d="M300 1190l-300 730h1080l-300-730z" fill="#FFD27A" opacity=".45" filter="url(#blur4)"/></g>
  <rect x="300" y="330" width="480" height="860" fill="#F7D79A"/>
  <g id="gma"></g>
  <g id="steam"></g>
  <g id="doorLeaf"><rect x="300" y="330" width="480" height="860" fill="#7E4E31" stroke="#121212" stroke-width="6"/>
    <rect x="350" y="390" width="380" height="330" rx="10" fill="none" stroke="#5E3822" stroke-width="10"/><rect x="350" y="790" width="380" height="330" rx="10" fill="none" stroke="#5E3822" stroke-width="10"/>
    <circle cx="720" cy="760" r="22" fill="#D9A441" stroke="#121212" stroke-width="5"/>
    <g id="key" transform="translate(720 820)"><rect x="-8" y="-6" width="16" height="30" fill="#121212"/><g id="keyRot"><rect x="-6" y="-40" width="12" height="50" fill="#D9A441" stroke="#121212" stroke-width="4"/><circle cy="-56" r="20" fill="#D9A441" stroke="#121212" stroke-width="5"/></g></g></g>
  <rect x="290" y="320" width="500" height="880" fill="none" stroke="#F4EEE2" stroke-width="22"/>
  <rect y="1190" width="1080" height="730" fill="#2A1E18"/>
  <rect id="doorDark" width="1080" height="1920" fill="#0D1226" opacity=".35"/>
</g>`;

function sceneRender(t) {
  const tDoor = W(8, 1) - .2; // "the key turns"
  const inDoor = t >= tDoor && t < END + .5;
  $('door').setAttribute('opacity', inDoor ? 1 : 0); $('room').setAttribute('opacity', inDoor ? 0 : 1);
  // TV & lights
  const tvOff = t >= W(2, 1); const lightsOff = t >= W(3, 1);
  $('tvScreen').setAttribute('fill', tvOff ? '#1A1A1A' : mix('#7EC3F0', '#A9D8F5', .5 + .5 * Math.sin(t * 9)));
  $('tvPic').setAttribute('opacity', tvOff ? 0 : 1); $('tvGlow').setAttribute('opacity', tvOff ? 0 : .8 + .2 * Math.sin(t * 13));
  $('lampGlow').setAttribute('opacity', lightsOff ? 0 : .35); $('lampShade').setAttribute('fill', lightsOff ? '#8C7740' : '#E9C46A');
  $('dark').setAttribute('opacity', lightsOff ? .55 : 0); DARK = lightsOff;
  // doorbell punch: on ring (after line 1)
  const ring = LE(1) + .15;
  let [sx, sy] = shake(t, ring, .5, 14);
  let s = 1 + .012 * Math.sin(t * .7) + .05 * Math.exp(-4 * Math.max(0, t - ring)) * (t >= ring ? 1 : 0);
  // family on sofa
  const freeze = t >= ring;
  const dadDrop = W(4, 1); const dp = eio(cl((t - dadDrop) / .35));
  const dadO = { arms: 'rest', eyes: freeze ? 'shock' : 'normal', mouth: freeze ? 'flat' : 'smile' };
  if (t < dadDrop + .05) { setHTML('dadSit', `<g transform="translate(${420 - 80 * 2.4} ${760 - 46 * 2.4 + dp * 300}) scale(2.4)">${dad(dadO)}</g>`); setHTML('dadFloor', ''); }
  else { setHTML('dadSit', ''); const ly = 1330; setHTML('dadFloor', `<g transform="translate(560 ${ly}) rotate(-90) scale(2.2) translate(-80 -150)">${dad({ arms: 'rest', eyes: 'shock', mouth: 'flat' })}</g>`); }
  const momO = { arms: win(t, W(5, 1), LE(5) + .3) ? 'mouth' : 'rest', mouth: talk(t, W(5, 1), LE(5)) ? 'whisper' : (freeze ? 'flat' : 'smile'), dress: '#3E7D5A', apron: 'url(#dotsG)', hair: '#5A3A28' };
  setHTML('momSit', `<g transform="translate(${860 - 80 * 2.4} ${760 - 46 * 2.4}) scale(2.4)">${woman(momO)}</g>`);
  const kidO = { eyes: freeze ? (t >= L(6) ? 'wide' : 'shock') : 'normal', mouth: freeze ? (t >= L(6) ? 'flat' : 'o') : 'tired', tilt: freeze ? 0 : -8 };
  setHTML('kidSit', `<g transform="translate(${640 - 80 * 3.6} ${790 - 50 * 3.6}) scale(3.6)">${mascot(kidO)}</g>`);
  // clock: 10 minutes pass during line 7
  const base = 19 + 40 / 60; const mp = eio(cl((t - W(7, 0)) / 1.0)); const hrs = base + mp * 10 / 60;
  $('hHand').setAttribute('transform', `rotate(${(hrs % 12) * 30})`); $('mHand').setAttribute('transform', `rotate(${(hrs * 360) % 360})`);
  // sweat during silence
  if (win(t, L(6), tDoor)) { const y = (t * 1.5) % 1; setHTML('sweat', `<path d="M${700} ${700 + y * 70}q-12 20 0 26q12-6 0-26z" fill="#7EC3F0" stroke="#121212" stroke-width="4" opacity="${1 - y}"/>`); } else setHTML('sweat', '');
  // labels
  let lab = '';
  lab += pill('NATIONAL EMERGENCY', 540, 640, win(t, W(1, 2), LE(1) + .2) ? pop(t, W(1, 2)) : 0, -4, '#FF5A4D', '#fff');
  if (win(t, W(7, 0), tDoor)) lab += pill('+10 MIN', 700, 560, pop(t, W(7, 0)), 6);
  if (win(t, L(6), L(7))) lab += pill('0 BREATHS', 640, 660, pop(t, W(6, 1)), -5);
  setHTML('labels', lab);
  // ding-dong text burst
  const dd = (win(t, ring, ring + 1.0) || win(t, L(6) + .1, L(6) + .9)) ? 1 : 0;
  setHTML('fx', dd ? `<g transform="translate(540 1180) rotate(-6) scale(${pop(t, t < L(6) ? ring : L(6) + .1, .35)})"><text text-anchor="middle" class="u8" font-size="120" fill="#FFE14D" stroke="#121212" stroke-width="10" paint-order="stroke">DING-DONG!</text></g>` : '');
  // door scene
  if (inDoor) {
    const kr = eio(cl((t - tDoor - .1) / .5)); $('keyRot').setAttribute('transform', `rotate(${kr * 90})`);
    const op = eio(cl((t - W(9, 0) + .25) / .45)); // door opens on "grandma"
    $('doorLeaf').setAttribute('transform', `translate(300 0) scale(${1 - op * .85} 1) translate(-300 0)`);
    $('doorLight').setAttribute('opacity', op); $('doorDark').setAttribute('opacity', .35 * (1 - op));
    const gp = pop(t, W(9, 0));
    setHTML('gma', op > 0 ? `<g transform="translate(${540 - 80 * 2.9} ${620 - 48 * 2.9 + (1 - gp) * 40}) scale(2.9)">${grandma({ arms: 'hold', mouth: talk(t, L(11), LE(11)) ? 'open' : 'smile' })}
       <g transform="translate(80 132) scale(${pop(t, W(11, 2))})"><path d="M-46 -20h92l-6 48q-2 10-12 10h-56q-10 0-12-10z" fill="#C2311F" stroke="#121212" stroke-width="5"/><path d="M-50 -22h100" stroke="#121212" stroke-width="7" stroke-linecap="round"/><path d="M-54 -6h-10M54 -6h10" stroke="#121212" stroke-width="6" stroke-linecap="round"/></g></g>` : '');
    const st = t >= W(11, 2) ? 1 : 0; const ph = t * 1.2;
    setHTML('steam', st ? [0, 1, 2].map(i => { const y = (ph + i / 3) % 1; return `<path d="M${500 + i * 40} ${930 - y * 160}q-16 -20 0 -40q16 -20 0 -40" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity="${(1 - y) * .8}"/>`; }).join('') : '');
    if (win(t, W(10, 3), L(11))) setHTML('labels', '');
    const keysPill = win(t, W(10, 3), L(11) + .2) ? pill('SINCE 1987', 540, 1260, pop(t, W(10, 3))) : '';
    setHTML('fx', keysPill);
    s = op < 1 ? lerp(1.25, 1.1, op) : 1.1 + .03 * eio(cl((t - W(11, 0)) / .5));
    camera({ s, cx: 540 + (1 - op) * 180, cy: 820, dx: sx, dy: sy });
  } else camera({ s, dx: sx + 5 * Math.sin(t * .5), dy: sy });
}

function sfxEvents() { const ring = LE(1) + .15, tDoor = W(8, 1) - .2;
 return { end: END, trombone: LE(12) + .12, events: [['ding', ring], ['ding', L(6) + .1], ['click', W(2, 1)], ['click', W(3, 1)], ['thud', W(4, 1) + .3], ['ticks', W(7, 0), W(7, 0) + 1.0], ['whoosh', tDoor - .2], ['key', tDoor + .15], ['creak', W(9, 0) - .25], ['pop', W(11, 2)], ['pop', W(10, 3)], ['wipe', END]],
   mute: [[W(3, 1), W(8, 1) - .2]] }; }
