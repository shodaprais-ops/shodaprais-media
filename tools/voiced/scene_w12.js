useDay();
const TAG = "THE FAMILY PHOTO";
// 0 mission one photo | 1 take one dad eyes closed | 2 take two grandma not ready | 3 take nine dog gone | 4 take twenty perfect | 5 except for mom | 6 (mom) delete it hair | 7 wcyd
const END = LE(7) + .05;
const CAP_OPTS = { capY: 1330, darkHeader: true };
function sceneInit() { letterboxB(); }
const SCENE_SVG = `<g id="sA"></g><rect id="flash" width="1080" height="1920" fill="#FFF6D8" opacity="0"/>`;
function dogB(x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-60" rx="90" ry="50" fill="#C98A5A"/><circle cx="80" cy="-110" r="46" fill="#C98A5A"/><path d="M60 -150l-10-40l40 20zM110 -150l20-36l10 40z" fill="#8A5A3A"/><circle cx="96" cy="-114" r="6" fill="${PB.hair}"/><circle cx="122" cy="-100" r="8" fill="${PB.hair}"/><path d="M-60 -20v30M-20 -20v30M30 -20v30M60 -20v30" stroke="#8A5A3A" stroke-width="14"/><path d="M-90 -70q-40-20-30-60" stroke="#C98A5A" stroke-width="14" fill="none"/></g>`; }
function take(t) { return t >= L(4) - .05 ? 20 : t >= L(3) - .05 ? 9 : t >= L(2) - .05 ? 2 : t >= L(1) - .05 ? 1 : 0; }
function family(t, o = {}) {
  const k = o.take ?? take(t);
  let s = `<rect width="1080" height="1920" fill="#FF7FA8"/><rect y="1290" width="1080" height="640" fill="${PB.floor}"/>` + `<path d="M900 560l110 250h-60l100 250h-300l100-250h-60z" fill="${PB.green}"/>` + garlandB(380, 30, true, 12) + sofaB(540, 1450, 1.3, '#3E7F6A');
  s += `<g transform="translate(250 1420) scale(1.05)">${dadB2({ eyes: k === 1 ? 'closed' : 'normal', mouth: 'smile' })}</g>`;
  s += `<g transform="translate(430 1420) scale(1.0)">${momB({ eyes: 'normal' })}${o.hair ? `<path d="M-60 -560l-30-40M-20 -575l-10-50M30 -575l20-45M60 -555l40-30M0 -580l0-55" stroke="#3A2418" stroke-width="10"/>` : ''}</g>`;
  s += `<g transform="translate(${k === 2 ? 700 : 620} 1420) scale(1.0) rotate(${k === 2 ? 20 : 0})">${grandmaB({ eyes: k === 2 ? 'shock' : 'normal', mouth: 'smile' })}</g>`;
  s += `<g transform="translate(800 1450) scale(.95)">${kidB({ eyes: 'normal' })}</g>`;
  if (k !== 9) s += dogB(520, 1545, .9);
  return s;
}
function vf(t, n) { let s = `<g stroke="#fff" stroke-width="10" fill="none"><path d="M80 420v-80h80M1000 420v-80h-80M80 1220v80h80M1000 1220v80h-80"/></g><circle cx="140" cy="460" r="16" fill="${PB.red}" opacity="${Math.floor(t * 2) % 2 ? 1 : .2}"/>`;
  if (n) s += `<g transform="translate(830 470)"><rect x="-150" y="-40" width="300" height="80" rx="12" fill="#121212" opacity=".8"/><text y="18" text-anchor="middle" class="u8" font-size="40" fill="#fff">TAKE ${String(n).padStart(2, '0')}</text></g>`; return s; }
function shotA(t, loop) { let s = family(t, { take: 0 }) + vf(t, 0); if (!loop) s += pill('NEW YEAR CARD', 540, 760, pop(t, W(0, 3)), -3, PB.gold); return s; }
function shotB(t) {
  const n = take(t); let s = family(t) + vf(t, n);
  const lab = { 1: ["DAD'S EYES", W(1, 3)], 2: ['GRANDMA: NOT READY', W(2, 3)], 9: ['WHERE IS THE DOG?', W(3, 3)] }[n];
  if (lab) s += pill(lab[0], 540, 760, pop(t, lab[1]), -3, PB.red, PB.white);
  return s;
}
function shotC(t) {
  const mom = t >= L(5) - .05, z = mom ? 1 + 1.2 * eio(cl((t - L(5) + .05) / .6)) : 1;
  let s = family(t, { take: 20, hair: mom }) + vf(t, 20);
  if (!mom) s += pill('PERFECT!', 540, 760, pop(t, W(4, 2)), -3, '#7AD08F');
  else s += `<circle cx="430" cy="840" r="150" fill="none" stroke="${PB.red}" stroke-width="12"/>`;
  return `<g transform="translate(430 900) scale(${z}) translate(-430 -900)">${s}</g>` + (t >= L(6) - .05 ? pill('DELETE?!', 540, 760, pop(t, W(6, 0)), -3, PB.red, PB.white) : '');
}
function sceneRender(t) {
  DARK = true;
  const c = [L(1), L(4), L(7)].map(x => x - .05);
  const h = t < c[0] ? shotA(t) : t < c[1] ? shotB(t) : t < c[2] ? shotC(t) : shotA(t - L(7) + .2, true);
  setHTML('sA', h); setHTML('ovl', '');
  const shots = [L(1), L(2), L(3), L(4)].map(x => x - .05); let fl = t < .15 ? 1 - t / .15 : 0; shots.forEach(x => { if (t >= x && t < x + .3) fl = Math.max(fl, 1 - (t - x) / .3); });
  $('flash').setAttribute('opacity', fl * .9);
  const [ax, ay] = shake(t, W(6, 0), .35, 12);
  camera({ s: 1 + .06 * (1 - eo(cl(t / .5))), dx: ax, dy: ay });
}
function sfxEvents() {
  return { end: END, trombone: LE(7) + .12, style: 'B', bed: 'play', bpm: 112, events: [['hit', 0.02], ['pop', W(0, 3)], ['click', L(1) - .05], ['thud', W(1, 3)], ['click', L(2) - .05], ['boing', W(2, 3)], ['click', L(3) - .05], ['pop', W(3, 3)], ['click', L(4) - .05], ['ding', W(4, 2)], ['hit', L(5) - .05], ['whoosh', L(5)], ['thud', W(6, 0)], ['hit', L(7) - .05], ['wipe', END]], mute: [[L(5) - .1, L(7) - .1]] };
}
