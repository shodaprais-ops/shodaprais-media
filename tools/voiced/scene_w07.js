useDay();
const TAG = "AGENT GRANDMA";
// 0 Agent Grandma mission | 1 handshake obvious | 2 hug risky | 3 jacket pocket perfect | 4 mission complete | 5 mom does laundry | 6 (mom) whose fifty euros | 7 wcyd
const END = LE(7) + .05;
const CAP_OPTS = { capY: 1330, darkHeader: true };
function sceneInit() { letterboxB(); }
const SCENE_SVG = `<g id="sA"></g><rect id="flash" width="1080" height="1920" fill="#FFF6D8" opacity="0"/>`;
function shades() { return `<path d="M-46 -510h40q4 22-20 24q-22-2-20-24zM6 -510h40q2 22-20 24q-24-2-20-24zM-6 -506h12" fill="#121212" stroke="#121212" stroke-width="4"/>`; }
function barrel(t, loop) {
  let s = `<rect width="1080" height="1920" fill="#121212"/>`;
  for (let i = 0; i < 8; i++) s += `<circle cx="${540 + 300 * Math.cos(i / 8 * 6.283 + t)}" cy="${900 + 300 * Math.sin(i / 8 * 6.283 + t)}" r="16" fill="#fff" opacity=".25"/>`;
  s += `<circle cx="540" cy="900" r="330" fill="#FF9F68"/><circle cx="540" cy="900" r="330" fill="none" stroke="#fff" stroke-width="10"/>`;
  s += `<g transform="translate(540 1690) scale(2.0)">${grandmaB({ eyes: 'narrow' })}<g transform="translate(0 110)">${shades()}</g></g>`.replace('', '');
  s += `<path fill-rule="evenodd" fill="#121212" d="M0 300h1080v1620h-1080z M210 900a330 330 0 1 0 660 0a330 330 0 1 0 -660 0z"/>`;
  s += bigTitle('AGENT GRANDMA', 470, pop(t, loop ? 0 : .2), PB.gold, 80, -3);
  if (!loop) s += pill('MISSION: SECRET MONEY', 540, 1170, pop(t, W(0, 2)), 3, PB.white);
  return s;
}
function plan(t) {
  let s = roomB({ wall: '#4FC1B8', win: true });
  s += `<g transform="translate(870 1350) scale(.8)">${momB({ eyes: 'narrow' })}</g>`;
  s += chairB(620, 1545, 1.0) + `<g transform="translate(610 1360)">${jacketB(0, 0, .5, '#7A4FB3')}</g>`;
  s += `<g transform="translate(250 1545) scale(1.35)">${grandmaB({ eyes: 'narrow' })}<g transform="translate(0 110)">${shades()}</g></g>`;
  s += `<g transform="translate(450 1545) scale(-1.2 1.2)">${kidB({ eyes: 'normal' })}</g>`;
  const opts = [[L(1), 'HANDSHAKE', 'TOO OBVIOUS', 0], [L(2), 'HUG', 'TOO RISKY', 0], [L(3), 'JACKET POCKET', 'PERFECT', 1]];
  opts.forEach(([tt, a, b, ok], i) => { if (t < tt - .05) return; const p = pop(t, tt - .05); s += `<g transform="translate(110 ${420 + i * 110}) scale(${p})"><rect width="600" height="90" rx="14" fill="#121212" opacity=".85"/><text x="24" y="58" class="u8" font-size="34" fill="#fff">${a}</text><text x="580" y="58" text-anchor="end" class="u8" font-size="40" fill="${ok ? '#7AD08F' : PB.red}">${ok ? '✓' : '✗'}</text></g>`; });
  if (t >= W(3, 2)) { const u = eio(cl((t - W(3, 2)) / .6)); s += billB(lerp(330, 610, u), lerp(1200, 1330, u), .6 * (1 - .4 * u), -10, '50'); }
  return s;
}
function done(t) {
  let s = roomB({ wall: '#4FC1B8', win: true }) + `<g transform="translate(540 1545) scale(1.5)">${grandmaB({ eyes: 'closed', mouth: 'smile' })}<g transform="translate(0 110)">${shades()}</g></g>`;
  s += `<g transform="translate(540 700) rotate(-8) scale(${pop(t, L(4) - .05, .35)})"><rect x="-330" y="-70" width="660" height="140" fill="none" stroke="#2FA36B" stroke-width="12"/><text y="24" text-anchor="middle" class="u8" font-size="62" fill="#2FA36B">MISSION COMPLETE</text></g>`;
  return s;
}
function wash(t) {
  const sp = (t - L(5)) * 600;
  let s = `<rect width="1080" height="1920" fill="#B9A2FF"/><rect x="200" y="420" width="680" height="860" rx="30" fill="#F2F2F6"/><rect x="540" y="420" width="340" height="860" fill="#DCDCE6"/><rect x="200" y="420" width="680" height="130" rx="30" fill="#E2E2EA"/><circle cx="740" cy="485" r="30" fill="#888"/>`;
  s += `<circle cx="540" cy="900" r="250" fill="#555"/><circle cx="540" cy="900" r="210" fill="#8FD3F4"/><g transform="translate(540 900) rotate(${sp})">${billB(80, 0, .8, 0, '50')}<rect x="-140" y="-60" width="120" height="80" fill="#7A4FB3" rx="12"/><rect x="-60" y="60" width="100" height="60" fill="${PB.red}" rx="10"/></g>`;
  s += pill('LAUNDRY DAY', 400, 455, pop(t, W(5, 3)), -3, PB.white);
  return s;
}
function caught(t) {
  let s = roomB({ wall: '#4FC1B8', win: true });
  s += `<g transform="translate(320 1545) scale(1.4)">${momB({ eyes: 'narrow', arms: 'point' })}</g>` + billB(470, 1150, 1.2 * pop(t, W(6, 2) - .1), -8, '50');
  s += `<g transform="translate(700 1545) scale(-1.2 1.2)">${kidB({ eyes: 'shock' })}</g><g transform="translate(900 1545) scale(-1.2 1.2)">${grandmaB({ eyes: 'shock' })}</g>`;
  s += pill('BUSTED', 700, 760, pop(t, LE(6) + .05), 4, PB.red, PB.white);
  return s;
}
function sceneRender(t) {
  DARK = true;
  const c = [L(1), L(4), L(5), L(6), L(7)].map(x => x - .05);
  const h = t < c[0] ? barrel(t) : t < c[1] ? plan(t) : t < c[2] ? done(t) : t < c[3] ? wash(t) : t < c[4] ? caught(t) : barrel(t - L(7) + .2, true);
  setHTML('sA', h); setHTML('ovl', '');
  $('flash').setAttribute('opacity', t < .15 ? (1 - t / .15) * .85 : 0);
  const [ax, ay] = shake(t, L(4) - .05, .35, 12), [bx, by] = shake(t, W(6, 2), .35, 14);
  camera({ s: 1 + .06 * (1 - eo(cl(t / .5))), dx: ax + bx, dy: ay + by });
}
function sfxEvents() {
  return { end: END, trombone: LE(7) + .12, style: 'B', bed: 'tense', bpm: 104, events: [['hit', 0.02], ['brass', .2], ['pop', W(0, 2)], ['hit', L(1) - .05], ['thud', W(1, 1)], ['thud', W(2, 1)], ['ding', W(3, 3)], ['whoosh', W(3, 2)], ['hit', L(4) - .05], ['ding', L(4)], ['hit', L(5) - .05], ['ticks', L(5), L(6) - .2], ['hit', L(6) - .05], ['thud', W(6, 2)], ['pop', LE(6) + .05], ['hit', L(7) - .05], ['wipe', END]] };
}
