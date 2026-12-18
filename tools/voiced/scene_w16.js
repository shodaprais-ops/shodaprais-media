useDay();
const TAG = "THE BALKAN OSCARS";
// 0 Balkan Oscars best performance school show | 1 nominees snowflake no.3 | 2 bunny no lines | 3 tree no.4 | 4 tree's mom filming three angles | 5 winner tree no.4 | 6 (mom) best tree | 7 wcyd
const END = LE(7) + .05;
const CAP_OPTS = { capY: 1330, darkHeader: true };
function sceneInit() { letterboxB(); }
const SCENE_SVG = `<g id="sA"></g><rect id="flash" width="1080" height="1920" fill="#FFF6D8" opacity="0"/>`;
function curtains(t) { let s = `<rect width="1080" height="1920" fill="#7A1A2A"/>`; for (let i = 0; i < 9; i++) s += `<rect x="${i * 120}" y="330" width="60" height="1600" fill="#5A1020"/>`; return s + `<path d="M0 330h1080v80q-540 60-1080 0z" fill="#B0303E"/><rect y="1290" width="1080" height="640" fill="#3A1A10"/><ellipse cx="540" cy="1300" rx="420" ry="50" fill="${PB.gold}" opacity=".25"/>`; }
function snowKid(x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s})">${kidB({ eyes: 'normal', mouth: 'smile' })}<g transform="translate(0 -380)" stroke="#fff" stroke-width="10" stroke-linecap="round">${[0, 60, 120].map(a => `<path d="M0 -50v100" transform="rotate(${a})"/>`).join('')}</g></g>`; }
function bunKid(x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 -330q-20-140 10-150q30 10 10 150zM30 -330q20-140-10-150q-30 10-10 150z" fill="#fff"/>${kidB({ eyes: 'normal' })}</g>`; }
function card(x, y, p, inner, lb, hl) { if (p <= .001) return ''; return `<g transform="translate(${x} ${y}) scale(${p})"><rect x="-150" y="-260" width="300" height="360" rx="16" fill="${hl ? PB.gold : '#fff'}"/><rect x="-130" y="-240" width="260" height="260" fill="#8FD3F4"/><g transform="translate(0 20)">${inner}</g><text y="70" text-anchor="middle" class="u8" font-size="24" fill="${PB.hair}">${lb}</text></g>`; }
function shotA(t, loop) { let s = curtains(t) + trophyB(540, 1250, 2.0, 1); s += bigTitle('THE BALKAN', 520, pop(t, loop ? 0 : W(0, 1)), '#fff', 80, -3) + bigTitle('OSCARS', 640, pop(t, loop ? 0 : W(0, 2)), PB.gold, 130, -3); return s; }
function nominees(t) {
  let s = curtains(t) + pill('THE NOMINEES', 540, 455, pop(t, L(1)), -3, PB.gold);
  s += card(220, 900, pop(t, W(1, 2)), snowKid(0, 0, .45), 'SNOWFLAKE #3');
  s += card(540, 900, pop(t, L(2) - .05), bunKid(0, 0, .45), 'BUNNY (NO LINES)');
  s += card(860, 900, pop(t, W(3, 1)), treeCostume(0, 0, .5), 'TREE #4', false);
  return s;
}
function filming(t) {
  let s = roomB({ wall: '#FF7FA8', win: false }) + `<rect x="0" y="600" width="1080" height="80" fill="#B0303E"/>`;
  s += treeCostume(820, 1450, 1.2);
  s += `<g transform="translate(300 1545) scale(1.35)">${momB({ eyes: 'narrow', arms: 'point' })}</g>`;
  [[480, 1080, -10], [200, 900, 15], [560, 860, 5]].forEach(([x, y, r], i) => { if (t >= W(4, 5) + i * .15 || i === 0) s += `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-50" y="-80" width="100" height="160" rx="14" fill="#1B1B22"/><rect x="-40" y="-66" width="80" height="132" fill="#8FD3F4"/><circle cx="20" cy="-50" r="8" fill="${PB.red}"/></g>`; });
  s += pill('3 ANGLES', 540, 455, pop(t, W(4, 6)), -3, PB.red, PB.white);
  return s;
}
function winner(t) {
  let s = curtains(t) + treeCostume(540, 1480, 1.5) + trophyB(700, 1100, .8, 1);
  for (let i = 0; i < 40; i++) { const p = ((t - L(5)) * .8 + i / 40) % 1; s += `<rect x="${(i * 97) % 1080}" y="${330 + p * 1300}" width="16" height="26" fill="${[PB.gold, PB.red, '#4DA8FF', '#7AD08F'][i % 4]}" transform="rotate(${i * 40 + t * 200} ${(i * 97) % 1080} ${330 + p * 1300})"/>`; }
  s += pill(t >= L(6) - .05 ? 'BEST TREE. EVERYONE SAID.' : 'WINNER: TREE #4', 540, 455, pop(t, t >= L(6) - .05 ? W(6, 4) : W(5, 4)), -3, PB.gold);
  if (t >= L(6) - .05) s += `<g transform="translate(220 1545) scale(1.25)">${momB({ eyes: 'closed', mouth: 'smile' })}</g>` + [0, 1].map(i => { const p = (t * 1.4 + i / 2) % 1; return `<path d="M${200 + i * 40} ${880 + p * 80}q-8 16 0 22q8-6 0-22z" fill="#4DA8FF" opacity="${1 - p}"/>`; }).join('');
  return s;
}
function sceneRender(t) {
  DARK = true;
  const c = [L(1), L(4), L(5), L(7)].map(x => x - .05);
  const h = t < c[0] ? shotA(t) : t < c[1] ? nominees(t) : t < c[2] ? filming(t) : t < c[3] ? winner(t) : shotA(t - L(7) + .2, true);
  setHTML('sA', h); setHTML('ovl', '');
  $('flash').setAttribute('opacity', Math.max(t < .15 ? 1 - t / .15 : 0, t >= W(5, 4) && t < W(5, 4) + .3 ? .7 * (1 - (t - W(5, 4)) / .3) : 0));
  const [ax, ay] = shake(t, W(5, 4), .45, 16);
  camera({ s: 1 + .06 * (1 - eo(cl(t / .5))), dx: ax, dy: ay });
}
function sfxEvents() {
  return { end: END, trombone: LE(7) + .12, style: 'B', bed: 'epic', bpm: 84, events: [['hit', 0.02], ['brass', W(0, 2)], ['hit', L(1) - .05], ['pop', W(1, 2)], ['pop', L(2)], ['pop', W(3, 1)], ['hit', L(4) - .05], ['click', W(4, 5)], ['click', W(4, 5) + .15], ['click', W(4, 5) + .3], ['riser', L(5) - 1.0], ['hit', W(5, 4)], ['brass', W(5, 4)], ['ding', W(5, 4) + .2], ['hit', L(6) - .05], ['hit', L(7) - .05], ['wipe', END]], mute: [[L(5), W(5, 4) - .05]] };
}
