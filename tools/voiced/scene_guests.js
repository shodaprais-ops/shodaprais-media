const TAG = "GUESTS IN 10 MIN";
// 0 call 1 turbo 2 dishes->oven 3 laundry->bedroom 4 dad->bedroom 5 shoes toys board 6 everything bedroom 7 perfect 8 guests arrive 9 auntie 10 mom no 11 wcyd
const END = L(11) - .1;
const CAP_OPTS = { capY: 1500 };
function Zp(svg, x, yF, s, flip) { return `<g transform="translate(${x} ${yF}) scale(${flip ? -s : s} ${s}) translate(-80 -286)">${svg}</g>`; }
const SCENE_SVG = `
<rect width="1080" height="1220" fill="url(#wallG)"/><rect width="1080" height="1220" fill="url(#damask)"/>
<rect y="1160" width="1080" height="24" fill="#CDB894"/><rect y="1184" width="1080" height="736" fill="url(#floorG)"/><rect y="1184" width="1080" height="736" fill="url(#parquet)"/>
<!-- oven -->
<g filter="url(#sh)"><rect x="50" y="820" width="250" height="360" rx="10" fill="#F1F3F6" stroke="#121212" stroke-width="6"/>
 <rect x="50" y="820" width="250" height="70" fill="#C9CED6" stroke="#121212" stroke-width="6"/>
 <circle cx="95" cy="855" r="14" fill="#121212"/><circle cx="145" cy="855" r="14" fill="#121212"/><circle cx="195" cy="855" r="14" fill="#121212"/>
 <g id="ovenDoor"><rect x="75" y="920" width="200" height="200" rx="12" fill="#3A3A3A" stroke="#121212" stroke-width="5"/><rect x="95" y="945" width="160" height="110" rx="8" fill="#5D4A3A"/><path d="M95 905h160" stroke="#121212" stroke-width="10" stroke-linecap="round"/></g>
 <g id="ovenFill"></g></g>
<!-- picture -->
<g filter="url(#sh)"><rect x="380" y="400" width="220" height="160" fill="#C9A24E" stroke="#8C6A2A" stroke-width="10"/><rect x="393" y="413" width="194" height="134" fill="#BFD9C8"/><path d="M393 520l56-56l40 36l30-24l68 54v17h-194z" fill="#6E9A6A"/></g>
<!-- bedroom door -->
<g id="bedDoor" filter="url(#sh)"><rect x="740" y="520" width="280" height="660" fill="#7E4E31" stroke="#121212" stroke-width="6"/>
 <rect x="775" y="560" width="210" height="250" rx="8" fill="none" stroke="#5E3822" stroke-width="10"/><rect x="775" y="860" width="210" height="270" rx="8" fill="none" stroke="#5E3822" stroke-width="10"/>
 <circle cx="770" cy="850" r="18" fill="#D9A441" stroke="#121212" stroke-width="5"/>
 <rect x="790" y="440" width="180" height="56" rx="10" fill="#F4EEE2" stroke="#121212" stroke-width="4"/><text x="880" y="478" text-anchor="middle" class="u8" font-size="26" fill="#121212">BEDROOM</text></g>
<g id="bulge"></g>
<path d="M120 1330h840l50 300h-940z" fill="url(#rugP)" stroke="#6E2219" stroke-width="10"/>
<g id="mess"></g>
<g id="mom"></g><g id="aunt"></g>
<g id="spark"></g>
<g id="labels"></g>`;
const ITEMS = [ // svg, x, y, line, target
  ['plates', 300, 1300, 2, 'oven'], ['laundry', 560, 1560, 3, 'bed'], ['dad', 330, 1600, 4, 'bed'],
  ['shoes', 720, 1640, 5, 'bed'], ['ball', 230, 1700, 5, 'bed'], ['board', 900, 1560, 5, 'bed'], ['cups', 470, 1340, 6, 'oven'], ['socks', 820, 1340, 6, 'bed']];
function itemSVG(k, t) {
  if (k === 'plates') return `<g stroke="#121212" stroke-width="5">${[0, 1, 2, 3, 4].map(i => `<ellipse cx="0" cy="${-i * 16}" rx="70" ry="16" fill="#FBF8F1"/>`).join('')}<path d="M-30 -86q10 -20 30 -6" fill="none" stroke="#C2311F" stroke-width="8"/></g>`;
  if (k === 'cups') return `<g stroke="#121212" stroke-width="5"><path d="M-60 -60h44l-6 60h-32z" fill="#F2D98A"/><path d="M10 -60h44l-6 60h-32z" fill="#7FB3CF"/></g>`;
  if (k === 'laundry') return `<g stroke="#121212" stroke-width="5"><path d="M-120 0q-10-80 60-90q40-50 90-10q60-10 70 50q20 30 0 50z" fill="#E86A5A"/><path d="M-60 -60q30 30 70 0" fill="none"/><path d="M-90 -10q50-30 120 -14" fill="none" stroke="#3D6FB5" stroke-width="16"/></g>`;
  if (k === 'dad') return `<g transform="scale(1.4) translate(-80 -286)">${dad({ arms: 'up', eyes: 'shock', mouth: 'open' })}</g>`;
  if (k === 'shoes') return `<g stroke="#121212" stroke-width="5"><path d="M-90 0v-40q30 0 50 20h20v20z" fill="#3B2E26"/><path d="M0 0v-40q30 0 50 20h20v20z" fill="#C2311F"/></g>`;
  if (k === 'ball') return `<g stroke="#121212" stroke-width="5"><circle cy="-44" r="44" fill="#FFE14D"/><path d="M-44 -44h88M0 -88v88" fill="none"/></g>`;
  if (k === 'board') return `<g stroke="#121212" stroke-width="5"><path d="M-40 0l60-120M40 0l-60-120" fill="none"/><path d="M-150 -130h260q40 0 40 14h-300z" fill="#7FB3CF"/></g>`;
  if (k === 'socks') return `<g stroke="#121212" stroke-width="5"><path d="M-40 0v-60h26v40h20v20z" fill="#FBF8F1"/><path d="M10 0v-60h26v40h20v20z" fill="#4E9A6A"/></g>`;
}
function sceneRender(t) {
  const tCall = W(0, 4); // "guests"
  const turbo = L(1), tPerfect = L(7), tArrive = W(8, 1);
  let [sx, sy] = shake(t, tCall, .45, 12);
  // mess & flights
  let mess = ''; let bedHits = [], ovenHits = [];
  ITEMS.forEach(([k, x, y, ln, tgt], i) => {
    const t0 = (ln === 5 ? W(5, [0, 1, 3][i - 3] ?? 0) : W(ln, ln === 6 ? i - 6 : 1)) - .05;
    const [tx, ty] = tgt === 'oven' ? [175, 1040] : [880, 900];
    const p = cl((t - t0) / .45);
    if (p >= 1) { (tgt === 'oven' ? ovenHits : bedHits).push(t0 + .45); return; }
    const e = eio(p); const xx = lerp(x, tx, e), yy = lerp(y, ty, e) - Math.sin(p * Math.PI) * 260; const sc = lerp(1, .35, e * e);
    const wob = t < t0 ? Math.sin(t * 3 + i) * 2 : p * 540;
    mess += `<g transform="translate(${xx} ${yy}) rotate(${wob}) scale(${sc * (k === 'dad' ? 1.3 : 1)})" filter="url(#shs)">${itemSVG(k, t)}</g>`;
  });
  setHTML('mess', mess);
  // door bulge: each hit bumps; then stays bulging more
  const nBed = bedHits.length; let bump = 0; bedHits.forEach(h => bump += Math.exp(-6 * (t - h)) * .06);
  const doorShake = t >= L(9) ? Math.sin(t * 40) * 6 * (t < END ? 1 : 0) : 0;
  const bs = 1 + nBed * .012 + bump;
  $('bedDoor').setAttribute('transform', `translate(${880 + doorShake} 850) scale(${bs} ${1 + bump * .5}) translate(-880 -850)`);
  setHTML('bulge', nBed >= 3 ? `<g transform="translate(${880 + doorShake} 1180)" stroke="#121212" stroke-width="4"><path d="M-130 0q30 -26 60 -6q20 -20 40 2q30 -24 60 0q30-14 60 4z" fill="#E86A5A"/><path d="M60 -6l40 -10l6 14" fill="#4E9A6A"/></g>` : '');
  let ob = 0; ovenHits.forEach(h => ob += Math.exp(-6 * (t - h)) * 14);
  $('ovenDoor').setAttribute('transform', `translate(0 ${-ob})`);
  setHTML('ovenFill', ovenHits.length && t < tPerfect ? '' : '');
  // mom
  const spinning = win(t, turbo, tPerfect);
  const mx = spinning ? 540 + Math.sin(t * 7) * 150 : 540;
  const momO = { dress: '#3E7D5A', apron: 'url(#dotsG)', hair: '#5A3A28',
    arms: t < turbo ? (t < LE(0) + .2 && t > .2 ? 'mouth' : 'rest') : t >= L(10) ? 'up' : spinning ? (Math.floor(t * 6) % 2 ? 'up' : 'point') : 'rest',
    mouth: talk(t, L(10), LE(10)) ? 'open' : t < turbo ? 'open' : 'smile' };
  let momX = t >= L(10) - .1 ? lerp(mx, 800, eio(cl((t - L(10) + .1) / .3))) : mx;
  let momSvg = Zp(woman(momO), momX, 1430, 2.4, spinning && Math.cos(t * 7) < 0);
  if (t < turbo) momSvg += `<g transform="translate(${momX - 60} 860) rotate(-15)"><rect x="-22" y="-44" width="44" height="88" rx="10" fill="#121212"/><rect x="-16" y="-34" width="32" height="64" fill="#7EC3F0"/></g>`;
  if (spinning) momSvg = [1, 2].map(k => `<g opacity="${.18 / k}" transform="translate(${-Math.cos(t * 7) * 60 * k} 0)">${momSvg}</g>`).join('') + momSvg + `<path d="M${momX - 220} 1420h120M${momX + 100} 1380h140M${momX - 200} 1300h90" stroke="#121212" stroke-width="8" stroke-linecap="round" opacity=".5"/>`;
  setHTML('mom', momSvg);
  // aunt
  if (t >= tArrive - .2) {
    const ap = eo(cl((t - tArrive + .2) / .5));
    const aO = { dress: '#B5418A', apron: 'url(#dots)', hair: '#C27A3A', noApron: true, arms: t >= W(9, 2) ? 'point' : 'offer', mouth: talk(t, W(9, 2), LE(9)) ? 'open' : 'smile' };
    setHTML('aunt', Zp(auntGift(aO), lerp(-200, 380, ap), 1440, 2.3, true));
  } else setHTML('aunt', '');
  // sparkles at perfect
  if (win(t, tPerfect, tArrive)) {
    setHTML('spark', [[300, 700], [640, 1300], [180, 1250], [960, 1400], [520, 520]].map(([x, y], i) => { const s = Math.max(0, Math.sin((t - tPerfect) * 6 + i * 1.3)); return `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -40l10 30l30 10l-30 10l-10 30l-10-30l-30-10l30-10z" fill="#FFE14D" stroke="#121212" stroke-width="4"/>`; }).join(''));
  } else setHTML('spark', '');
  // labels
  let lab = '';
  if (win(t, tCall, tPerfect + .2)) {
    const left = Math.max(0, 600 - Math.max(0, (t - tCall)) * 600 / (tPerfect - tCall));
    const mm = Math.floor(left / 60), ss = Math.floor(left % 60);
    lab += pill(`0${mm}:${ss < 10 ? '0' : ''}${ss}`, 540, 720, pop(t, tCall), 0, '#FF5A4D', '#fff');
  }
  if (win(t, W(1, 4), L(2))) lab += pill('TURBO MODE', 540, 640, pop(t, W(1, 4)), -5);
  if (win(t, tPerfect + .2, tArrive)) lab += pill('PERFECT', 540, 640, pop(t, W(7, 4)), -4);
  if (win(t, W(10, 2), END)) lab += pill('ABSOLUTELY NOT', 600, 640, pop(t, W(10, 2)), -6, '#FF5A4D', '#fff');
  setHTML('labels', lab);
  // camera
  let s = 1.02 + .01 * Math.sin(t * .8), cx = 540, cy = 980;
  if (t < turbo) { s = 1.25; cy = 900; }
  if (win(t, W(4, 1), LE(4) + .2)) { s = 1.2; cx = 760; cy = 980; }
  if (t >= L(9)) { const k = eio(cl((t - L(9)) / .4)); s = lerp(1.02, 1.12, k); cx = 560; }
  if (t >= L(10)) { s = 1.15; cx = 610; cy = 1000; [sx, sy] = shake(t, W(10, 2), .4, 14); }
  camera({ s, cx, cy, dx: sx, dy: sy });
}
function auntGift(o) { return woman(o) + `<g transform="translate(-10 130)"><rect x="-34" y="-30" width="68" height="60" fill="#FF5A4D" stroke="#121212" stroke-width="5"/><path d="M0 -30v60M-34 0h68" stroke="#FFE14D" stroke-width="8"/></g>`; }
function sfxEvents() {
  return { end: END, trombone: LE(11) + .12, events: [['ding', .25], ['ding', .75], ['boom', W(0, 4)], ['whoosh', L(1)], ['whoosh', W(2, 1)], ['thud', W(2, 1) + .45], ['whoosh', W(3, 1)], ['thud', W(3, 1) + .45], ['whoosh', W(4, 1)], ['thud', W(4, 1) + .45],
    ['pop', W(5, 0) + .4], ['pop', W(5, 1) + .4], ['thud', W(5, 3) + .4], ['thud', W(6, 0) + .4], ['ding', W(7, 4)], ['creak', W(8, 1) - .2], ['pop', W(9, 2)], ['thud', W(10, 2)], ['wipe', END]] };
}
