useDay();
const TAG = "UNBOXING: MOM";
// 0 unboxing package from mom abroad | 1 ajvar in sock | 2 rakija in shampoo bottle | 3 socks twelve pairs | 4 jar no label | 5 at the bottom a note | 6 (mom) eat call me socks | 7 wcyd
const END = LE(7) + .05;
const CAP_OPTS = { capY: 1330, darkHeader: true };
function sceneInit() { letterboxB(); }
const SCENE_SVG = `<g id="sA"></g><rect id="flash" width="1080" height="1920" fill="#FFF6D8" opacity="0"/>`;
function sock(x, y, s, c = '#B0413E', r = 0) { return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-30 -120h60v90q0 30 40 40q30 10 20 40q-10 20-60 10q-60-10-60-60z" fill="${c}"/><path d="M-30 -120h60v24h-60z" fill="#fff" opacity=".5"/></g>`; }
const ITEMS = [
  [1, 'AJVAR IN A SOCK', (x, y, s) => sock(x, y + 40, s * 1.4, '#7A4FB3') + `<rect x="${x - 26 * s}" y="${y - 90 * s}" width="${52 * s}" height="${30 * s}" fill="${PB.red}"/>`],
  [2, 'RAKIJA IN SHAMPOO', (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-45" y="-160" width="90" height="160" rx="30" fill="#4DA8FF"/><rect x="-18" y="-190" width="36" height="34" fill="#fff"/><text y="-70" text-anchor="middle" class="u8" font-size="18" fill="#fff">SHAMPOO</text></g>`],
  [3, 'SOCKS x12', (x, y, s) => [0, 1, 2].map(i => sock(x - 40 + i * 40, y, s * .9, ['#B0413E', '#2F7FE0', '#2FA36B'][i], -10 + i * 10)).join('')],
  [4, 'JAR: ???', (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-55" y="-140" width="110" height="140" rx="16" fill="#C9483A" opacity=".85"/><rect x="-60" y="-170" width="120" height="34" fill="#D9D0AE"/><text y="-50" text-anchor="middle" class="u8" font-size="56" fill="#fff">?</text></g>`]];
function table(t, loop) {
  let s = `<rect width="1080" height="1920" fill="#C98A5A"/>`; for (let i = 0; i < 12; i++) s += `<path d="M0 ${360 + i * 140}h1080" stroke="#B07A4A" stroke-width="6"/>`;
  s += boxB(540, 1180, 1.4, loop ? 0 : eo(cl((t - W(0, 0)) / .6)));
  if (!loop) { s += bigTitle('UNBOXING', 520, pop(t, W(0, 0)), '#fff', 110, -3); s += pill('ABROAD EDITION', 540, 640, pop(t, W(0, 6)), 3, PB.gold); s += `<g transform="translate(840 880) rotate(8)"><rect x="-130" y="-50" width="260" height="100" fill="#fff"/><text y="-8" text-anchor="middle" class="in" font-size="24" fill="${PB.hair}">FROM: MOM</text><text y="28" text-anchor="middle" class="in" font-size="22" fill="${PB.red}">FRAGILE!!!</text></g>`; }
  return s;
}
function items(t) {
  let s = table(t, true).replace('', '');
  s = `<rect width="1080" height="1920" fill="#C98A5A"/>` + boxB(540, 1300, 1.2, 1);
  ITEMS.forEach(([k, lb, fn], i) => { if (t < L(k) - .05) return; const u = eo(cl((t - L(k) + .05) / .45)); const x = 200 + i * 230, y = lerp(1150, 760, u); s += fn(x, y, 1.3); if (k === ITEMS.filter(q => t >= L(q[0]) - .05).length) s += pill(lb, 540, 455, pop(t, W(k, 2)), -3, PB.gold); });
  return s;
}
function note(t) {
  let s = `<rect width="1080" height="1920" fill="#C98A5A"/>` + boxB(540, 1500, 1.2, 1);
  const u = eo(cl((t - L(5) + .05) / .5));
  s += `<g transform="translate(540 ${lerp(1300, 860, u)}) rotate(${-4 + 4 * u}) scale(${.6 + .6 * u})"><rect x="-300" y="-300" width="600" height="560" fill="#FFF8EC"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M-260 ${-200 + i * 80}h520" stroke="#BFD8F0" stroke-width="4"/>`).join('')}`;
  const L6 = [['Eat.', W(6, 0)], ['Call me.', W(6, 1)], ['Wear the socks.', W(6, 3)]];
  L6.forEach(([tx, tt], i) => { if (t >= tt - .05) s += `<text x="-240" y="${-130 + i * 110}" class="in" font-size="64" fill="#2A4E85" font-style="italic">${tx}</text>`; });
  if (t >= L(7) - .4) s += `<text x="140" y="210" class="in" font-size="44" fill="${PB.red}">– Mom</text>`;
  s += `</g>`;
  if (t < L(6) - .05) s += pill('AT THE BOTTOM: A NOTE', 540, 455, pop(t, W(5, 4)), -3, PB.white);
  return s;
}
function sceneRender(t) {
  DARK = true;
  const c = [L(1), L(5), L(7)].map(x => x - .05);
  const h = t < c[0] ? table(t) : t < c[1] ? items(t) : t < c[2] ? note(t) : table(t - L(7) + .2, true);
  setHTML('sA', h); setHTML('ovl', '');
  $('flash').setAttribute('opacity', t < .15 ? (1 - t / .15) * .85 : 0);
  camera({ s: 1 + .06 * (1 - eo(cl(t / .5))) });
}
function sfxEvents() {
  return { end: END, trombone: LE(7) + .12, style: 'B', bed: 'play', bpm: 108, events: [['hit', 0.02], ['whoosh', W(0, 0)], ['pop', W(0, 6)], ['pop', L(1)], ['ding', W(1, 2)], ['pop', L(2)], ['ding', W(2, 2)], ['pop', L(3)], ['ding', W(3, 2)], ['pop', L(4)], ['thud', W(4, 6)], ['hit', L(5) - .05], ['whoosh', L(5)], ['hit', L(7) - .05], ['wipe', END]], mute: [[L(6) - .15, L(7) - .1]] };
}
