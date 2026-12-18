useDay();
const TAG = "WARDROBE CHALLENGE";
// 0 contestant dad, task one wardrobe | 1 instructions? | 2 hour one confident | 3 hour three doors upside down | 4 lifeline call son? never | 5 finished nine screws | 6 (dad) extra | 7 wcyd
const END = LE(7) + .05;
const CAP_OPTS = { capY: 1330, darkHeader: true };
function sceneInit() { letterboxB(); }
const SCENE_SVG = `<g id="sA"></g><rect id="flash" width="1080" height="1920" fill="#FFF6D8" opacity="0"/>`;
function stageBg(t) { let s = `<rect width="1080" height="1920" fill="#3A1F7A"/>`; for (let i = 0; i < 6; i++) { const a = -25 + i * 10 + 8 * Math.sin(t * 1.5 + i); s += `<path d="M${90 + i * 180} 330l${-120 + a} 1000h240z" fill="${i % 2 ? '#FF4FA0' : '#4FC1FF'}" opacity=".22"/>`; } return s + `<rect y="1300" width="1080" height="640" fill="#2A1550"/><path d="M0 1300h1080" stroke="${PB.gold}" stroke-width="8"/>`; }
function wardrobe(x, y, s, o = {}) { const ud = o.upside, tilt = o.tilt || 0; return `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${s})"><rect x="-200" y="-560" width="400" height="560" fill="#E8D2A8"/><rect y="-560" width="200" height="560" fill="#D4B987"/><path d="M0 -560v560" stroke="#A88A5A" stroke-width="6"/>${[-30, 30].map(a => `<rect x="${a - 8}" y="${ud ? -90 : -330}" width="16" height="${ud ? 50 : 70}" rx="6" fill="#5A4A3A"/>`).join('')}${ud ? `<text x="-100" y="-300" text-anchor="middle" class="u8" font-size="60" fill="${PB.red}">↓</text><text x="100" y="-300" text-anchor="middle" class="u8" font-size="60" fill="${PB.red}">↓</text>` : ''}<rect x="-200" y="-20" width="400" height="20" fill="#A88A5A"/></g>`; }
function shotA(t, loop) {
  let s = stageBg(t) + `<rect x="380" y="1180" width="320" height="200" fill="${PB.gold}"/><rect x="540" y="1180" width="160" height="200" fill="${PB.mustardS}"/>`;
  s += `<g transform="translate(540 1200) scale(1.2)">${dadB2({ eyes: 'narrow', mouth: 'smile' })}</g>`;
  s += bigTitle('WARDROBE', 500, pop(t, loop ? 0 : W(0, 7) - .1), PB.gold, 100, -3) + bigTitle('CHALLENGE', 610, pop(t, loop ? 0 : W(0, 7)), '#fff', 84, -3);
  if (!loop) s += pill('CONTESTANT: DAD', 540, 760, pop(t, W(0, 2)), 3, PB.white);
  return s;
}
function shotB(t) {
  let s = stageBg(t); const fly = t >= W(1, 1) ? eio(cl((t - W(1, 1)) / .6)) : 0;
  s += `<g transform="translate(${lerp(540, 860, fly)} ${lerp(820, 1200, fly)}) rotate(${fly * 220}) scale(${1 - .4 * fly})"><rect x="-160" y="-210" width="320" height="420" fill="#fff"/><text y="-120" text-anchor="middle" class="u8" font-size="34" fill="${PB.hair}">INSTRUCTIONS</text>${[0, 1, 2, 3].map(i => `<rect x="-120" y="${-60 + i * 60}" width="240" height="30" fill="#DDD"/>`).join('')}</g>`;
  s += `<path d="M800 1180h120l-20 160h-80z" fill="#555"/>`;
  s += bigTitle('✗', 600, pop(t, W(1, 3)), PB.red, 200, 0);
  return s;
}
function shotC(t) {
  const ud = t >= W(3, 3) - .05; let s = roomB({ wall: '#4FC1B8', win: false });
  if (t < L(3) - .05) { [[200, 1500, 20], [420, 1530, -8], [700, 1510, 12]].forEach(([x, y, r]) => s += `<rect x="${x - 120}" y="${y - 30}" width="240" height="40" fill="#E8D2A8" transform="rotate(${r} ${x} ${y})"/>`); s += `<g transform="translate(880 1545) scale(-1.3 1.3)">${dadB2({ eyes: 'normal', mouth: 'smile', arms: 'up' })}</g>`; s += pill('HOUR 1: CONFIDENT', 400, 455, pop(t, L(2)), -3, PB.gold); }
  else { s += wardrobe(460, 1545, 1.2, { upside: ud }) + `<g transform="translate(880 1545) scale(-1.3 1.3)">${dadB2({ eyes: ud ? 'shock' : 'narrow' })}</g>`; s += pill('HOUR 3', 400, 455, pop(t, L(3)), -3, PB.red, PB.white); if (ud) s += pill('UPSIDE DOWN', 460, 760, pop(t, W(3, 5)), 4, PB.white); }
  return s;
}
function shotD(t) {
  let s = stageBg(t) + `<text x="540" y="520" text-anchor="middle" class="u8" font-size="56" fill="#fff">LIFELINES</text>`;
  [['50:50', 260], ['CALL', 540], ['ASK', 820]].forEach(([lb, x], i) => { s += `<g transform="translate(${x} 800) scale(${i === 1 ? 1.4 + .05 * Math.sin(t * 8) : 1})"><ellipse rx="120" ry="80" fill="#1F1050" stroke="${PB.gold}" stroke-width="8"/><text y="20" text-anchor="middle" class="u8" font-size="56" fill="#fff">${lb}</text></g>`; });
  s += pill('CALL HIS SON?', 540, 1060, pop(t, W(4, 1)), -3, PB.white);
  s += bigTitle('NEVER', 820, pop(t, W(4, 4) - .05), PB.red, 160, -8);
  return s;
}
function shotE(t) {
  let s = roomB({ wall: '#4FC1B8', win: false }) + wardrobe(330, 1545, 1.15, { upside: true, tilt: -4 });
  s += `<g transform="translate(760 1545) scale(-1.35 1.35)">${dadB2({ eyes: t >= L(6) ? 'closed' : 'normal', mouth: 'smile', arms: t >= L(6) ? 'hold' : 'up' })}</g>`;
  for (let i = 0; i < 9; i++) { const p = cl((t - W(5, 1) - i * .06) / .2); s += `<g transform="translate(${560 + (i % 5) * 46} ${1250 + Math.floor(i / 5) * 40}) scale(${p})"><rect x="-6" y="-20" width="12" height="34" fill="#9AA0AA"/><rect x="-14" y="-24" width="28" height="8" fill="#9AA0AA"/></g>`; }
  s += pill('FINISHED!', 400, 455, pop(t, L(5)), -3, '#7AD08F');
  s += pill('x9 LEFT OVER', 640, 1120, pop(t, W(5, 2)), 4, PB.red, PB.white);
  return s;
}
function sceneRender(t) {
  DARK = true;
  const c = [L(1), L(2), L(4), L(5), L(7)].map(x => x - .05);
  const h = t < c[0] ? shotA(t) : t < c[1] ? shotB(t) : t < c[2] ? shotC(t) : t < c[3] ? shotD(t) : t < c[4] ? shotE(t) : shotA(t - L(7) + .2, true);
  setHTML('sA', h); setHTML('ovl', '');
  $('flash').setAttribute('opacity', t < .15 ? (1 - t / .15) * .85 : 0);
  const [ax, ay] = shake(t, W(4, 4) - .05, .4, 16), [bx, by] = shake(t, W(3, 3), .3, 10);
  camera({ s: 1 + .06 * (1 - eo(cl(t / .5))), dx: ax + bx, dy: ay + by });
}
function sfxEvents() {
  return { end: END, trombone: LE(7) + .12, style: 'B', bed: 'show', bpm: 120, events: [['hit', 0.02], ['pop', W(0, 2)], ['brass', W(0, 7) - .1], ['hit', L(1) - .05], ['whoosh', W(1, 1)], ['thud', W(1, 3)], ['hit', L(2) - .05], ['pop', L(2)], ['hit', L(3) - .05], ['boing', W(3, 3)], ['hit', L(4) - .05], ['ticks', W(4, 1), W(4, 4) - .1], ['hit', W(4, 4) - .05], ['hit', L(5) - .05], ['ding', L(5)], ['ticks', W(5, 1), W(5, 1) + .6], ['hit', L(7) - .05], ['wipe', END]], mute: [[L(6) - .1, L(7) - .1]] };
}
