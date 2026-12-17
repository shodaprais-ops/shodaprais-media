// ===== Style B (graphic cinematic): flat shapes, light/shadow halves, no outlines. Feet at (0,0), height ~560*s =====
const PB = { night: '#14182E', night2: '#1D2342', moon: '#E9E3C9', floor: '#2A1F3A', floor2: '#3A2B4E', skin: '#E2A97E', skinS: '#B97A55', white: '#EDE6D6', whiteS: '#B9B2C4', hair: '#1A1420', red: '#D8432F', redS: '#9E2E22', gold: '#F2B33D', green: '#2E6B4F', greenS: '#1F4A37', plum: '#4E3B63', plumS: '#36284A', blue: '#3D6FB5', blueS: '#2A4E85', mustard: '#D99A2B', mustardS: '#A8741A' };
function faceB(o = {}) { // head centred (0,-500), r~50
  const e = o.eyes || 'normal';
  let eyes;
  if (e === 'shock') eyes = `<ellipse cx="-20" cy="-498" rx="11" ry="13" fill="${PB.white}"/><ellipse cx="20" cy="-498" rx="11" ry="13" fill="${PB.white}"/><circle cx="-20" cy="-497" r="5" fill="${PB.hair}"/><circle cx="20" cy="-497" r="5" fill="${PB.hair}"/>`;
  else if (e === 'narrow') eyes = `<path d="M-32 -500l24 2v4l-24-2zM32 -500l-24 2v4l24-2z" fill="${PB.hair}"/>`;
  else if (e === 'closed') eyes = `<path d="M-32 -496q12 8 24 0v4q-12 8-24 0zM8 -496q12 8 24 0v4q-12 8-24 0z" fill="${PB.hair}"/>`;
  else eyes = `<path d="M-30 -500h18v7h-18zM12 -500h18v7h-18z" fill="${PB.hair}"/>`;
  const brow = o.brow === 'angry' ? `<path d="M-36 -520l28 8v7l-30-6zM36 -520l-28 8v7l30-6z" fill="${PB.hair}"/>` : o.brow === 'up' ? `<path d="M-36 -526l28-4v7l-28 4zM36 -526l-28-4v7l28 4z" fill="${PB.hair}"/>` : `<path d="M-36 -518h28v7h-28zM8 -518h28v7h-28z" fill="${PB.hair}"/>`;
  let mouth = '';
  if (o.mouth === 'open') mouth = `<path d="M-12 -470h24l-4 14h-16z" fill="#5A1E1A"/>`;
  else if (o.mouth === 'smile') mouth = `<path d="M-16 -472q16 14 32 0z" fill="#5A1E1A"/>`;
  else if (o.mouth !== 'none') mouth = `<path d="M-12 -470h24v5h-24z" fill="#7A3A2A"/>`;
  return eyes + brow + mouth;
}
function dadB2(o = {}) {
  const arm = o.arms || 'rest';
  let armL = `<path d="M-60 -395l-30 170l26 6l34-160z" fill="${PB.skin}"/>`, armR = `<path d="M60 -395l30 170l-26 6l-34-160z" fill="${PB.skinS}"/>`;
  if (arm === 'up') { armL = `<path d="M-60 -395l-60-140l24-12l66 130z" fill="${PB.skin}"/>`; armR = `<path d="M60 -395l60-140l-24-12l-66 130z" fill="${PB.skinS}"/>`; }
  if (arm === 'hold') armL = `<path d="M-60 -395l-70 150l40 10l56-120z" fill="${PB.skin}"/><path d="M-130 -245l-60 30l10 20l70-30z" fill="${PB.skin}"/>`;
  return `<path d="M-34 0l10-210h20l4 210z" fill="#6A5A82"/><path d="M8 0l6-210h22l10 210z" fill="#54476B"/><path d="M-50 0h40v-14h-40zM10 0h44v-14h-44z" fill="#0E0B14"/>
   <path d="M-70 -200l20-200q50-30 100 0l20 200z" fill="${PB.white}"/><path d="M0 -430q40 0 50 30l20 200h-70z" fill="${PB.whiteS}"/>${armL}${armR}
   <path d="M-16 -420h32v-30h-32z" fill="${PB.skinS}"/>
   <path d="M-48 -450q-6-90 48-96q54 6 48 96q-20 30-48 30q-28 0-48-30z" fill="${PB.skin}"/><path d="M0 -546q54 6 48 96q-20 30-48 30z" fill="${PB.skinS}"/>
   <path d="M-50 -500q-6-40 12-44l6 30zM50 -500q6-40-12-44l-6 30z" fill="${PB.hair}"/>
   ${faceB(Object.assign({ brow: 'angry' }, o))}
   <path d="M-40 -470q20-16 40-8q20-8 40 8q-6 18-40 8q-34 10-40-8z" fill="${PB.hair}"/>`;
}
function momB(o = {}) {
  const arm = o.arms || 'rest';
  let armL = `<path d="M-46 -380l-24 160l22 4l26-150z" fill="${PB.skin}"/>`, armR = `<path d="M46 -380l24 160l-22 4l-26-150z" fill="${PB.skinS}"/>`;
  if (arm === 'hip') { armL = `<path d="M-46 -380l-50 90l40 70l16-14l-28-56l36-70z" fill="${PB.skin}"/>`; armR = `<path d="M46 -380l50 90l-40 70l-16-14l28-56l-36-70z" fill="${PB.skinS}"/>`; }
  if (arm === 'point') armL = `<path d="M-46 -380l-150 -40l-4 22l140 48z" fill="${PB.skin}"/>`;
  return `<path d="M-26 0l4-90h14l2 90zM8 0l4-90h14l4 90z" fill="${PB.skinS}"/><path d="M-40 0h32v-12h-32zM8 0h34v-12h-34z" fill="#0E0B14"/>
   <path d="M-50 -400q50-24 100 0l46 310h-192z" fill="${PB.green}"/><path d="M0 -412q34 2 50 12l46 310h-96z" fill="${PB.greenS}"/>
   <path d="M-36 -300h72l24 200h-120z" fill="#3E8A63"/>
   ${armL}${armR}
   <path d="M-12 -420h24v-26h-24z" fill="${PB.skinS}"/>
   <path d="M-44 -455q-4-86 44-90q48 4 44 90q-18 30-44 30q-26 0-44-30z" fill="${PB.skin}"/><path d="M0 -545q48 4 44 90q-18 30-44 30z" fill="${PB.skinS}"/>
   <path d="M-56 -470q-4-92 56-96q60 4 56 96l-14 0q0-50-42-62q-42 12-42 62z" fill="#3A2418"/><circle cx="0" cy="-576" r="26" fill="#3A2418"/>
   ${faceB(Object.assign({ brow: 'normal' }, o))}<path d="M-12 -470h24v5h-24z" fill="${PB.red}" opacity="${o.mouth ? 0 : 1}"/>`;
}
function grandmaB(o = {}) { // shorter, hunched
  const arm = o.arms || 'rest';
  let arms = `<path d="M-50 -300l-26 140l22 4l28-130z" fill="${PB.skin}"/><path d="M50 -300l26 140l-22 4l-28-130z" fill="${PB.skinS}"/>`;
  if (arm === 'hold') arms = `<path d="M-50 -300l-40 100l70 20l4-20l-50-14l30-80z" fill="${PB.skin}"/><path d="M50 -300l40 100l-70 20l-4-20l50-14l-30-80z" fill="${PB.skinS}"/>`;
  return `<path d="M-24 0l4-60h12l2 60zM8 0l4-60h12l4 60z" fill="#3B3046"/><path d="M-38 0h30v-12h-30zM8 0h32v-12h-32z" fill="#0E0B14"/>
   <path d="M-56 -320q56-24 112 0l30 260h-172z" fill="${PB.plum}"/><path d="M0 -332q40 2 56 12l30 260h-86z" fill="${PB.plumS}"/>
   <path d="M-60 -320l-6 170h24l10-150zM60 -320l6 170h-24l-10-150z" fill="#6E5A86"/>
   ${arms}
   <g transform="translate(0 110)">
   <path d="M-44 -455q-4-86 44-90q48 4 44 90q-18 30-44 30q-26 0-44-30z" fill="${PB.skin}"/><path d="M0 -545q48 4 44 90q-18 30-44 30z" fill="${PB.skinS}"/>
   <path d="M-62 -470q-6-100 62-104q68 4 62 104l-16 6q0-62-46-74q-46 12-46 74z" fill="${PB.red}"/><path d="M0 -574q68 4 62 104l-16 6q0-62-46-74z" fill="${PB.redS}"/>
   <circle cx="-30" cy="-520" r="5" fill="${PB.white}"/><circle cx="10" cy="-548" r="5" fill="${PB.white}"/><circle cx="40" cy="-510" r="5" fill="${PB.white}"/>
   <path d="M-40 -430l40 18l40-18l-14 30l-26-8l-26 8z" fill="${PB.red}"/>
   <path d="M-34 -548q34-14 68 0l-4 8q-30-10-60 0z" fill="#C9C3CF"/>
   <circle cx="-21" cy="-497" r="16" fill="${PB.white}" opacity=".25"/><circle cx="21" cy="-497" r="16" fill="${PB.white}" opacity=".25"/><path d="M-5 -497h10" stroke="${PB.hair}" stroke-width="4"/>
   ${faceB(Object.assign({ brow: 'none', mouth: 'smile' }, o)).replace(/<path d="M-36 -5[0-9][0-9][^>]*>/g,'')}</g>`;
}
function auntB(o = {}) {
  return `<path d="M-26 0l4-90h14l2 90zM8 0l4-90h14l4 90z" fill="${PB.skin}"/><path d="M-44 0h36v-14h-36zM8 0h38v-14h-38z" fill="${PB.red}"/>
   <path d="M-56 -400q56-26 112 0l40 310h-192z" fill="${PB.mustard}"/><path d="M0 -412q40 2 56 12l40 310h-96z" fill="${PB.mustardS}"/>
   <path d="M-46 -380l-24 160l22 4l26-150z" fill="${PB.skin}"/><path d="M46 -380l60 120l-30 40l-14-10l20-28l-56-110z" fill="${PB.skinS}"/>
   <path d="M-12 -420h24v-26h-24z" fill="${PB.skinS}"/>
   <path d="M-78 -470q-20-130 78-130q98 0 78 130q-20 20-30 0q4-70-48-74q-52 4-48 74q-10 20-30 0z" fill="#7A2236"/>
   <path d="M-44 -455q-4-86 44-90q48 4 44 90q-18 30-44 30q-26 0-44-30z" fill="${PB.skin}"/><path d="M0 -545q48 4 44 90q-18 30-44 30z" fill="${PB.skinS}"/>
   <path d="M-46 -540q46-50 92 0q-20-10-46-6q-26-4-46 6z" fill="#7A2236"/>
   <circle cx="-48" cy="-470" r="9" fill="${PB.gold}"/><circle cx="48" cy="-470" r="9" fill="${PB.gold}"/>
   ${faceB(Object.assign({ brow: 'up', mouth: 'smile' }, o))}<path d="M-16 -472q16 14 32 0z" fill="${PB.red}" opacity="${o.mouth === 'open' ? 0 : 1}"/>`;
}
function kidB(o = {}) { // the mascot, flat version: round white head, shrug
  const arm = o.arms || 'shrug';
  const arms = arm === 'shrug' ? `<path d="M-40 -250l-50 40l-30-40l14-8l18 22l40-30zM40 -250l50 40l30-40l-14-8l-18 22l-40-30z" fill="${PB.white}"/>` : `<path d="M-40 -250l-14 110h18l14-104zM40 -250l14 110h-18l-14-104z" fill="${PB.white}"/>`;
  const e = o.eyes || 'tired';
  const eyes = e === 'shock' ? `<circle cx="-18" cy="-340" r="8" fill="${PB.hair}"/><circle cx="18" cy="-340" r="8" fill="${PB.hair}"/>` : e === 'closed' ? `<path d="M-30 -338q12 8 24 0v4q-12 8-24 0zM6 -338q12 8 24 0v4q-12 8-24 0z" fill="${PB.hair}"/>` : `<path d="M-30 -342h22v6h-22zM8 -342h22v6h-22z" fill="${PB.hair}"/><path d="M-27 -336h16q-8 10-16 0zM11 -336h16q-8 10-16 0z" fill="${PB.hair}"/>`;
  return `<path d="M-22 0l2-120h14l2 120zM8 0l2-120h14l2 120z" fill="#5E6A8A"/><path d="M-34 0h28v-12h-28zM8 0h30v-12h-30z" fill="#0E0B14"/>
   <path d="M-44 -270q44-20 88 0l10 150h-108z" fill="${PB.white}"/><path d="M0 -282q34 2 44 12l10 150h-54z" fill="${PB.whiteS}"/>${arms}
   <g transform="rotate(${o.tilt ?? -8} 0 -340)"><circle cx="0" cy="-340" r="62" fill="${PB.white}"/><path d="M0 -402a62 62 0 0 1 0 124z" fill="${PB.whiteS}"/>${eyes}<path d="M-14 -312q8-3 16 0t12 3v5q-6-3-12-3t-16 0z" fill="${PB.hair}"/></g>`;
}
