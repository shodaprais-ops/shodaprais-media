useDay(); PB.night2 = '#FF9FC4';
const TAG = "MOM'S PHONE";
// 0 hook | 1 Part one: the font | 2 Five words per screen | 3 Part two: the battery | 4 Four percent. Since 2019 | 5 Part three: long emotional message | 6 (mom) Okay. | 7 Then she calls... | 8 loop
const END = LE(8) + .05;
const CAP_OPTS = { capY: 1330, darkHeader: true };
function sceneInit() { letterboxB(); }
const SCENE_SVG = `<g id="sA"></g><rect id="flash" width="1080" height="1920" fill="#FFF6D8" opacity="0"/>`;
function bg(t, red = 0) { return `<rect y="300" width="1080" height="1330" fill="${PB.night}"/><circle cx="540" cy="960" r="620" fill="${red ? '#6B1A22' : PB.night2}" opacity="${red ? .55 + .15 * Math.sin(t * 9) : 1}" filter="url(#glow)"/>`; }
function hand(x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-230 260q-30-120 40-200l60 40q-50 60-30 160z" fill="${PB.skin}"/><path d="M190 -80q60 10 50 60l-40 10zM200 20q60 10 50 60l-40 10zM200 120q60 10 50 60l-40 10z" fill="${PB.skinS}"/></g>`; }
function lockScreen() { return `<rect width="320" height="640" fill="#E9B8C9"/><circle cx="160" cy="420" r="90" fill="#F4D35E"/><circle cx="110" cy="380" r="44" fill="#E8738A"/><circle cx="210" cy="380" r="44" fill="#E8738A"/><circle cx="160" cy="470" r="44" fill="#E8738A"/><text x="160" y="150" text-anchor="middle" class="u8" font-size="76" fill="#fff">23:59</text>`; }
function shotA(t) {
  let s = bg(t, t >= W(0, 3) - .05 ? 1 : 0) + phoneB(540, 900, 1.0, lockScreen(), { crack: true, rot: -4 + 2 * Math.sin(t * 1.5) }) + hand(540, 900, 1.0);
  s += pill('A HORROR STORY', 540, 470, pop(t, W(0, 3) - .05), -3, PB.red, PB.white);
  s += pill('IN 3 PARTS', 760, 560, pop(t, W(0, 6)), 4, PB.white);
  return `<g transform="translate(540 900) scale(${1 + .04 * t}) translate(-540 -900)">${s}</g>`;
}
function shotFont(t) {
  const words = ['HELLO', 'MY', 'SON', 'HOW', 'ARE'];
  let scr = `<rect width="320" height="640" fill="#F4F1EA"/>`;
  words.forEach((w, i) => { const on = t >= L(2) ? t >= W(2, Math.min(i, 3)) + i * .05 : i < 2; if (on) scr += `<text x="20" y="${120 + i * 118}" class="u8" font-size="${w.length > 3 ? 66 : 92}" fill="${PB.hair}">${w}</text>`; });
  let s = bg(t) + phoneB(540, 900, 1.0, scr, { crack: true }) + hand(540, 900, 1.0);
  s += pill('PART 1: THE FONT', 400, 455, pop(t, L(1)), -3, PB.gold);
  if (t >= L(2)) s += pill('FONT SIZE: MAX', 700, 1180, pop(t, W(2, 0)), 4, PB.red, PB.white);
  return `<g transform="translate(540 900) scale(${1 + .03 * (t - L(1))}) translate(-540 -900)">${s}</g>`;
}
function shotBattery(t) {
  const blink = Math.floor(t * 3) % 2 === 0;
  let scr = `<rect width="320" height="640" fill="#14161F"/><rect x="70" y="200" width="160" height="300" rx="18" fill="none" stroke="#fff" stroke-width="12"/><rect x="120" y="176" width="60" height="24" fill="#fff"/>${blink ? `<rect x="88" y="470" width="124" height="14" fill="${PB.red}"/>` : ''}<text x="160" y="580" text-anchor="middle" class="u8" font-size="56" fill="${PB.red}">4%</text>`;
  let s = bg(t, t >= L(4) ? 1 : 0) + phoneB(540, 900, 1.0, scr, { crack: true, bg: '#14161F' }) + hand(540, 900, 1.0);
  s += pill('PART 2: THE BATTERY', 420, 455, pop(t, L(3)), -3, PB.gold);
  if (t >= W(4, 2)) s += pill('SINCE 2019', 720, 1180, pop(t, W(4, 2)), 4, PB.white);
  return `<g transform="translate(540 900) scale(${1 + .03 * (t - L(3))}) translate(-540 -900)">${s}</g>`;
}
function chat(t, reply) {
  let scr = `<rect width="320" height="640" fill="#F4F1EA"/><rect width="320" height="60" fill="#E2DCCF"/><text x="160" y="40" text-anchor="middle" class="u8" font-size="22" fill="${PB.hair}">MOM ❤</text>`;
  const n = reply ? 9 : Math.floor(cl((t - W(5, 2)) / Math.max(.6, LE(5) - W(5, 2))) * 9);
  let y = 90; for (let i = 0; i < n; i++) { const w = 150 + (i * 53) % 110; scr += `<rect x="${300 - w}" y="${y}" width="${w}" height="34" rx="12" fill="${PB.blue}"/><rect x="${312 - w}" y="${y + 13}" width="${w - 30}" height="8" rx="4" fill="#fff" opacity=".7"/>`; y += 42; }
  if (reply) { const p = pop(t, L(6) - .05, .4); scr += `<g transform="translate(20 ${y + 10}) scale(${p})"><rect width="150" height="96" rx="18" fill="#D8D2C4"/><text x="75" y="68" text-anchor="middle" class="u8" font-size="52" fill="${PB.hair}">OK.</text></g>`; }
  return scr;
}
function shotChat(t, reply) {
  const z = reply ? 1 + .35 * eio(cl((t - L(6) + .05) / .5)) : 1 + .03 * (t - L(5));
  let s = bg(t) + phoneB(540, 900, 1.0, chat(t, reply), { crack: true }) + hand(540, 900, 1.0);
  if (!reply) s += pill('PART 3: THE TEXTS', 420, 455, pop(t, L(5)), -3, PB.gold);
  return `<g transform="translate(${reply ? 470 : 540} ${reply ? 1100 : 900}) scale(${z}) translate(${reply ? -470 : -540} ${reply ? -1100 : -900})">${s}</g>`;
}
function shotCall(t) {
  const vib = 6 * Math.sin(t * 70) * (Math.floor(t * 2) % 2);
  let scr = `<rect width="320" height="640" fill="#1F2A3F"/><circle cx="160" cy="210" r="70" fill="${PB.green}"/><text x="160" y="232" text-anchor="middle" class="u8" font-size="56" fill="#fff">M</text><text x="160" y="340" text-anchor="middle" class="u8" font-size="44" fill="#fff">MOM ❤</text><text x="160" y="380" text-anchor="middle" class="in" font-size="22" fill="#fff" opacity=".7">calling…</text><circle cx="80" cy="540" r="40" fill="${PB.red}"/><circle cx="240" cy="540" r="40" fill="#3BB273"/>`;
  let s = bg(t) + `<g transform="translate(${vib} 0)">${phoneB(540, 900, 1.0, scr, { bg: '#1F2A3F', rot: vib / 3 })}</g>`;
  s += pill('INCOMING', 400, 455, pop(t, L(7)), -3, PB.white);
  if (t >= W(7, 4)) s += pill('“DID YOU GET MY OK?”', 540, 1210, pop(t, W(7, 4)), 3, PB.gold);
  return s;
}
function overlay(t) {
  if (t >= L(8) - .05) return '';
  let s = progB(t, [[L(1), '1'], [L(3), '2'], [L(5), '3'], [L(7), '?']], L(8) - .05);
  if (t >= L(1) - .05) { const n = t >= L(7) - .05 ? 'BONUS' : t >= L(5) - .05 ? 'PART 3/3' : t >= L(3) - .05 ? 'PART 2/3' : 'PART 1/3'; s += pill(n, 840, 430, pop(t, L(1) - .05), 3, n === 'BONUS' ? PB.red : PB.white, n === 'BONUS' ? PB.white : PB.hair); }
  return s;
}
function sceneRender(t) {
  DARK = true;
  const c = [L(1), L(3), L(5), L(6), L(7), L(8)].map(x => x - .05);
  let h;
  if (t < c[0]) h = shotA(t);
  else if (t < c[1]) h = shotFont(t);
  else if (t < c[2]) h = shotBattery(t);
  else if (t < c[3]) h = shotChat(t, false);
  else if (t < c[4]) h = shotChat(t, true);
  else if (t < c[5]) h = shotCall(t);
  else h = shotA(t - L(8) + .2);
  setHTML('sA', h); setHTML('ovl', overlay(t));
  $('flash').setAttribute('opacity', (t < .15 ? 1 - t / .15 : 0) * .85);
  const [ax, ay] = shake(t, W(0, 3) - .05, .4, 16), [bx, by] = shake(t, L(6) - .05, .35, 12);
  camera({ s: 1 + .06 * (1 - eo(cl(t / .5))), dx: ax + bx, dy: ay + by });
}
function sfxEvents() {
  return { end: END, trombone: LE(8) + .12, style: 'B', bpm: 84, events: [['hit', 0.02], ['hit', W(0, 3) - .05], ['pop', W(0, 6)], ['hit', L(1) - .05], ['pop', W(2, 0)], ['ticks', W(2, 0), LE(2)], ['hit', L(3) - .05], ['taiko', W(4, 0)], ['pop', W(4, 2)], ['hit', L(5) - .05], ['ticks', W(5, 2), LE(5)], ['riser', L(6) - 1.0], ['thud', L(6) - .05], ['hit', L(7) - .05], ['ticks', L(7), L(7) + .5], ['ticks', L(7) + 1, L(7) + 1.5], ['pop', W(7, 4)], ['hit', L(8) - .05], ['wipe', END]],
    mute: [[L(6) - .25, L(7) - .1]] };
}
