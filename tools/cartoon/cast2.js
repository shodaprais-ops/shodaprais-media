// The Balkan Dictionary — Grandpa Milan, Mom Mira, Dad Zoran, Luka, Burek the cat
const r=require('./rig.js');const {shape,S,F,P,G,H,ell,INK,limb,clipTo,mouth,ft}=r;
function eye(x,y,rx,ry,o,skin,lidc,lash){
  let l='';if(lash){const k=x<0?-1:1;l=S(`M${x+k*rx*.75} ${y-ry*.6}l${k*11} -8M${x+k*rx} ${y-ry*.15}l${k*12} -3`,INK,5);}
  if(o.eyes==='happy')return S(`M${x-rx} ${y+4}q${rx} ${-ry*1.3} ${2*rx} 0`,INK,8);
  if(o.eyes==='shut')return S(`M${x-rx} ${y}q${rx} ${ry*.8} ${2*rx} 0`,INK,8)+l;
  const e=ell(x,y,rx,ry),lid=o.lid??.2,low=o.low??0,px=x+(o.px??0)*rx*.45,py=y+(o.py??0)*ry*.45,q=Math.min(rx,ry)*(o.pr??.46),top=y-ry+2*ry*lid;
  return l+F(e,'#FFFDF6')+clipTo(e,`<circle cx="${px}" cy="${py}" r="${q}" fill="${INK}"/><circle cx="${px-q*.35}" cy="${py-q*.4}" r="${q*.32}" fill="#fff"/>`+
   (lid>0?`<path d="M${x-rx-9} ${y-ry-20}h${2*rx+18}V${top}q${-rx-9} ${-ry*.22} ${-2*rx-18} 0z" fill="${lidc||skin}" stroke="${INK}" stroke-width="6"/>`:'')+
   (low>0?`<path d="M${x-rx-9} ${y+ry+20}h${2*rx+18}V${y+ry-2*ry*low}q${-rx-9} ${ry*.25} ${-2*rx-18} 0z" fill="${skin}" stroke="${INK}" stroke-width="5"/>`:''))+P(e);
}
const brows=(o,x,y,w,c,t)=>{const b=o.brow??0,l=o.bl??0;return S(`M${-x-w/2} ${y-l-b*7}q${w/2} -8 ${w} ${b*14}M${x+w/2} ${y-l-b*7}q${-w/2} -8 ${-w} ${b*14}`,c,t);};
const ears=(x,y,c,c2,k=1)=>shape(`M${-x} ${y-14*k}q${-22*k} ${-8*k} ${-22*k} ${14*k}q${2*k} ${24*k} ${24*k} ${22*k}z`,c)+shape(`M${x} ${y-14*k}q${22*k} ${-8*k} ${22*k} ${14*k}q${-2*k} ${24*k} ${-24*k} ${22*k}z`,c2);
const slip=(x,c,k=1)=>G(shape('M-30 0q-6 -30 24 -32h26q22 4 26 32z',c),`translate(${x} 0) scale(${k} 1)`);
// ===== GRANDPA MILAN =====
const GP={skin:'#EFC19B',sk2:'#D2966E',ves:'#7A4A34',ves2:'#5A3325',sh:'#DDE7F0',sh2:'#B4C4D4',pan:'#76808F',pan2:'#565F6D',ber:'#2F3A5C',ber2:'#212947',w:'#F4F2F0'};
function grandpaHead(o={}){const c=GP;let s=ears(58,2,c.skin,c.sk2,1.5);const f='M-58 -44q0 -36 58 -38t58 38q6 50 -6 88q-14 44 -52 46q-38 -2 -52 -46q-12 -38 -6 -88z';
  s+=shape(f,c.skin,F('M30 -90q34 100 -20 190h80v-190z',c.sk2,'opacity=".5"'));
  s+=S('M-56 -26v24M56 -26v24','#D9D7DE',12);
  if(o.bare)s+=S('M-30 -80q-10 -26 6 -38M-6 -84q-4 -28 14 -34M18 -82q6 -22 24 -20',c.w,8);else s+=shape('M-84 -44q-10 -44 50 -52q60 -10 104 8q36 20 20 42q-86 -20 -174 2z',c.ber,F('M20 -110h90v80h-60z',c.ber2))+S('M4 -96l6 -16',INK,8);
  s+=ft(o)+S('M-34 -64q34 -8 68 -2','#C98F68',4);
  s+=eye(-25,-6,16,18,o,c.skin,'#DBA27A')+eye(25,-6,16,18,o,c.skin,'#DBA27A')+S('M-40 16q8 8 20 4M40 16q-8 8 -20 4M-46 24q10 8 20 5M46 24q-10 8 -20 5','#BC7F58',4);
  s+=brows(o,26,-34,34,c.w,15)+mouth(o.mouth||'flat',0,62,14);
  s+=shape('M0 36q-16 -10 -32 2q-20 14 -26 44q24 -2 38 -20q12 -12 20 -14q8 2 20 14q14 18 38 20q-6 -30 -26 -44q-16 -12 -32 -2z',c.w,S('M-42 68q12 -8 20 -22M42 68q-12 -8 -20 -22','#C9C6CF',4));
  s+=shape('M-15 -4q-18 36 -2 48q17 10 34 0q16 -12 -2 -48q-15 -10 -30 0z','#E6A581',F('M5 -12h30v64h-28z',c.sk2,'opacity=".6"'))+S('M-7 4q-6 12 -6 20','#FFDCC2',5);
  return s+'</g>';}
function grandpa(o={}){const c=GP;let s='';
  s+=limb('M-22 -230q-8 100 -10 190',46,c.pan)+limb('M34 -230q4 100 10 190',46,c.pan,c.pan2);
  s+=shape('M-72 0q-4 -28 26 -32h34q12 6 10 32z','#4A3328')+shape('M8 0q-2 -26 10 -32h34q30 6 26 32z','#4A3328');
  s+=shape('M-56 -426q36 -34 92 -8q50 60 40 212q-54 26 -126 2q0 -70 -22 -118q-8 -56 16 -88z',c.ves,F('M44 -450q40 110 6 250h60v-250z',c.ves2)+F('M-58 -450h58l-26 98z',c.sh)+S('M-90 -262h200M-90 -244h200','#C99A5A',6));
  s+=S('M-56 -424l32 76l28 -88')+S('M-24 -348q14 60 16 138')+[-316,-276,-236].map((y,i)=>`<circle cx="${-6+i*6}" cy="${y}" r="6" fill="#FFE14D" stroke="${INK}" stroke-width="4"/>`).join('');
  s+=o.arms(c)+G(grandpaHead(o),`translate(-34 -496) rotate(${(o.tilt||0)-4})`);
  return s;}
// ===== MOM MIRA =====
const MO={skin:'#F3C9A5',sk2:'#DDA37D',hair:'#9E2440',hair2:'#C43E58',dr:'#2FA46B',dr2:'#1E7C52'};
function momHead(o={}){const c=MO;let s='';
  s+=shape('M-84 40q-30 -30 -14 -70q-10 -62 46 -74q52 -26 104 0q56 12 46 74q16 40 -14 70q-20 14 -40 4h-88q-20 10 -40 -4z',c.hair,F('M50 -120h70v190h-60z','#7C1830'));
  s+=shape('M-24 -96q-22 -46 24 -52q46 6 24 52z',c.hair,S('M-12 -112q10 -20 26 -18',c.hair2,5));
  s+=shape('M-60 -20q0 -56 60 -56t60 56q4 40 -12 66q-18 32 -48 34q-30 -2 -48 -34q-16 -26 -12 -66z',c.skin,F('M34 -84q26 90 -20 176h70v-176z',c.sk2,'opacity=".5"'));
  s+=shape('M-68 -6q-8 -78 68 -80q76 2 68 80q-20 -14 -28 -40q-34 18 -76 6q-10 24 -32 34z',c.hair,S('M-48 -36q14 -30 46 -34',c.hair2,6));
  s+=F(ell(-42,30,13,9),'#EF8A78','opacity=".75"')+F(ell(42,30,13,9),'#EF8A78','opacity=".75"');
  s+=ft(o)+eye(-26,0,20,23,o,c.skin,'#7FBFA3',1)+eye(26,0,20,23,o,c.skin,'#7FBFA3',1)+brows(o,28,-32,32,'#6E1A2E',8);
  s+=S('M-3 14q-9 14 2 18h7',INK,6)+mouth(o.mouth||'smile',0,48,15);
  return s+'</g>'+`<circle cx="-68" cy="38" r="9" fill="#FFD23F" stroke="${INK}" stroke-width="5"/><circle cx="68" cy="38" r="9" fill="#FFD23F" stroke="${INK}" stroke-width="5"/>`;}
function mom(o={}){const c=MO;let s='';
  s+=limb('M-30 -130v104',30,c.skin)+limb('M30 -130v104',30,c.skin,c.sk2)+slip(-32,'#FF8FB0',-1)+slip(32,'#FF8FB0');
  s+=shape('M-22 -470h44v52h-44z',c.sk2)+shape('M-58 -432q58 -26 116 0q14 66 -10 118q50 100 70 196q-118 34 -236 0q20 -96 70 -196q-24 -52 -10 -118z',c.dr,F('M36 -450q-10 130 40 340h70v-340z',c.dr2)+[[-60,-170],[-20,-230],[30,-180],[70,-150],[-80,-125],[0,-140],[-24,-300],[24,-270],[-34,-390],[36,-370]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#FFF3DC"/>`).join('')+S('M-60 -316q60 18 120 0',INK,10));
  s+=S('M-28 -440q28 40 56 0')+(o.scarf||'')+o.arms(c)+G(momHead(o),`translate(0 -520) rotate(${o.tilt||0})`);
  return s;}
// ===== DAD ZORAN =====
const DA={skin:'#E8B189',sk2:'#CB865E',hair:'#3A2A24',tank:'#FFFDF6',tank2:'#D9D6D0',pan:'#2C4C8C',pan2:'#1D3568'};
function dadHead(o={}){const c=DA;let s=ears(68,0,c.skin,c.sk2,1.15);
  s+=shape('M-68 -44q0 -44 68 -46t68 46q8 50 2 82q-12 48 -70 50q-58 -2 -70 -50q-6 -32 2 -82z',c.skin,F('M42 -100q28 110 -28 200h90v-200z',c.sk2,'opacity=".5"')+F('M-80 24q34 14 52 0q28 -14 56 0q18 14 52 0v80h-160z','#6E5F63','opacity=".42"'));
  s+=S('M-70 -36q-6 24 0 34M70 -36q6 24 0 34',c.hair,15)+S('M-26 -84q-4 -22 16 -26M-4 -88q0 -22 20 -22M18 -86q6 -16 22 -14',c.hair,6);
  s+=ft(o)+eye(-27,-8,19,21,o,c.skin,'#D3956E')+eye(27,-8,19,21,o,c.skin,'#D3956E')+S('M-42 16q10 8 24 3M42 16q-10 8 -24 3','#B3704A',4)+brows(o,30,-40,40,c.hair,14);
  s+=mouth(o.mouth||'smirk',0,54,18);
  s+=shape('M-16 0q-18 28 -2 36q18 9 36 0q16 -8 -2 -36q-16 -10 -32 0z','#E39A74',F('M5 -8h30v52h-26z',c.sk2,'opacity=".6"'));
  return s+'</g>';}
function dad(o={}){const c=DA;let s='';
  s+=shape('M-100 -196q-4 90 0 168h84l16 -118l16 118h84q4 -78 0 -168z',c.pan,F('M56 -210h70v190h-50z',c.pan2)+S('M-88 -200v180M88 -200v180','#FFFDF6',9));
  s+=limb('M-58 -34v10',36,'#FFFDF6')+limb('M58 -34v10',36,'#FFFDF6')+slip(-60,'#8A5A38',-1.15)+slip(60,'#8A5A38',1.15);
  s+=shape('M-30 -452h60v50h-60z',c.sk2)+shape('M-86 -414q86 -30 172 0l10 80h-192z',c.skin);
  s+=shape('M-60 -424l16 50q44 30 88 0l16 -50l22 8q-6 50 14 96q40 60 24 116q-24 40 -120 42q-96 -2 -120 -42q-16 -56 24 -116q20 -46 14 -96z',c.tank,F('M54 -430q70 140 0 270h110v-270z',c.tank2)+S('M-30 -196q30 16 60 0','#C9C2B8',5));
  s+=S('M-14 -384q4 10 0 18M0 -386q2 10 0 20M14 -384q0 10 4 18',c.hair,5)+shape('M-26 -178q26 14 52 0q0 16 -26 18t-26 -18z',c.skin);
  s+=(o.scarf||'')+o.arms(c)+G(dadHead(o),`translate(0 -508) rotate(${o.tilt||0})`);
  return s;}
// ===== LUKA =====
const LU={skin:'#F5CCA9',sk2:'#E0A680',hair:'#C9742C',hair2:'#E59A4E',tee:'#FF7A3D',tee2:'#D6551F',sh:'#2F6FB5',sh2:'#21518A'};
function lukaHead(o={}){const c=LU;let s=ears(76,8,c.skin,c.sk2,1.1);
  s+=shape('M-76 -16q0 -62 76 -62t76 62q2 44 -18 66q-22 26 -58 26t-58 -26q-20 -22 -18 -66z',c.skin,F('M46 -84q26 90 -24 170h80v-170z',c.sk2,'opacity=".45"'));
  s+=shape('M-80 -20q-8 -40 8 -58l-10 -22l32 4l0 -26l32 14l14 -26l20 24l28 -14l2 28l30 -2l-10 24q18 20 10 54q-16 -10 -22 -32q-14 10 -34 8l-8 14l-14 -14q-20 6 -38 -8q-10 24 -40 32z',c.hair,S('M-48 -72q16 -18 34 -18M10 -92q18 0 32 14',c.hair2,6));
  s+=ft(o)+eye(-30,8,24,27,o,c.skin,'#E8B48E')+eye(30,8,24,27,o,c.skin,'#E8B48E')+brows(o,32,-32,26,c.hair,9);
  s+=F(ell(-54,38,12,8),'#EF8A78','opacity=".8"')+F(ell(54,38,12,8),'#EF8A78','opacity=".8"')+[[-46,30],[-60,28],[46,30],[60,28]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#B9713F"/>`).join('');
  s+=shape('M-9 28q-4 14 9 14t9 -14q-9 -7 -18 0z',c.skin)+mouth(o.mouth||'grin',0,54,19);
  if((o.mouth||'grin')==='grin')s+=`<path d="M4 54h10v9h-10z" fill="#5B1A24"/>`;
  return s+'</g>';}
function luka(o={}){const c=LU;let s='';
  const lf=o.lift||0,lx=-26-lf*62,ly=-28-lf*46;s+=limb(lf?`M-26 -96Q${-30-lf*66} ${-96-lf*14} ${lx} ${ly-8}`:'M-26 -90v62',26,c.skin)+limb('M26 -90v62',26,c.skin,c.sk2)+G(shape('M-15 -9h30v18h-30z','#FFF3DC'),'translate(26 -64) rotate(-16)');
  s+=(lf?'':limb('M-26 -34v6',28,'#FFFDF6'))+limb('M26 -34v6',28,'#FFFDF6')+[-1,1].map(k=>G(shape('M-22 -28h32q8 10 26 12q14 6 10 16h-68z','#D8352F',F('M-28 -7h90v10h-90z','#FFFDF6')),`translate(${k<0&&lf?lx-4:k*30} ${k<0&&lf?ly+26:0}) rotate(${k<0?lf*24:0}) scale(${k} 1)`)).join('');
  s+=shape('M-56 -140q-4 40 -4 66h52l8 -30l8 30h52q0 -26 -4 -66z',c.sh,F('M30 -150h50v90h-34z',c.sh2));
  s+=shape('M-50 -226q50 -20 100 0q14 40 12 94q-62 18 -124 0q-2 -54 12 -94z',c.tee,S('M-70 -196h140M-70 -164h140','#FFE14D',13)+F('M34 -240q14 60 4 120h50v-120z',c.tee2,'opacity=".55"'));
  s+=(o.scarf||'')+o.arms(c)+G(lukaHead(o),`translate(0 -298) rotate(${o.tilt||0})`);
  return s;}
// ===== NEIGHBOUR RATKA =====
const RA={skin:'#F1CDB0',sk2:'#D8A07F',hair:'#8C8794',cur:'#FF86B3',robe:'#6CC3E8',robe2:'#4498C2'};
function ratkaHead(o={}){const c=RA;let s=ears(50,4,c.skin,c.sk2);
  s+=shape('M-52 -30q0 -46 52 -46t52 46q4 44 -8 70q-16 34 -44 44q-28 -10 -44 -44q-12 -26 -8 -70z',c.skin,F('M28 -84q24 90 -18 180h60v-180z',c.sk2,'opacity=".5"'));
  s+=shape('M-56 -26q-6 -58 56 -62q62 4 56 62q-20 -30 -56 -30t-56 30z',c.hair);
  [[-56,-46,-50],[-32,-80,-24],[0,-92,0],[32,-80,24],[56,-46,50]].forEach(([x,y,a])=>s+=G(shape('M-20 -14q20 -8 40 0v28q-20 8 -40 0z',c.cur,S('M-8 -16v32M6 -16v32','#D9588A',5)),`translate(${x} ${y}) rotate(${a})`));
  s+=ft(o)+eye(-22,-2,20,24,o,c.skin,'#E2B393',1)+eye(22,-2,20,24,o,c.skin,'#E2B393',1)+brows(o,24,-34,26,'#6B6472',7);
  s+=mouth(o.mouth||'smirk',0,54,14)+shape('M-9 6q-14 30 -4 40q12 8 24 -2q6 -12 -8 -38z',c.skin,F('M4 0h20v50h-16z',c.sk2,'opacity=".6"'));
  return s+S('M-40 22q4 8 12 8M40 22q-4 8 -12 8','#C08868',4)+'</g>';}
function ratka(o={}){const c=RA;let s='';
  s+=limb('M-24 -90v60',24,c.skin)+limb('M24 -90v60',24,c.skin,c.sk2)+slip(-28,'#FF86B3',-1)+slip(28,'#FF86B3')+`<circle cx="-44" cy="-26" r="13" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="44" cy="-26" r="13" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
  s+=shape('M-18 -470h36v60h-36z',c.sk2)+shape('M-60 -420q60 -24 120 0q30 150 38 336q-98 26 -196 0q8 -186 38 -336z',c.robe,F('M34 -440q30 180 20 380h80v-380z',c.robe2)+S('M-110 -360l220 120M-110 -280l220 120M-110 -200l220 120M110 -360l-220 120M110 -280l-220 120M110 -200l-220 120','#A9E0F5',4)+S('M-90 -262q90 22 180 0','#FF86B3',18));
  s+=S('M-40 -424l40 110l40 -110')+S('M0 -314v236')+shape('M-14 -266l-26 62l16 8l14 -50l14 50l16 -8l-22 -62z','#FF86B3')+(o.coat?shape('M-64 -424q64 -26 128 0q36 160 44 326q-106 30 -216 0q8 -166 44 -326z','#8C5A3C',F('M34 -440q30 180 20 380h90v-380z','#6B4029')+S('M0 -400v330','#4E2D1C',7))+shape('M-66 -430q66 44 132 0l8 44q-74 50 -148 0z','#E9D3B0',S('M-50 -404q50 30 100 0','#C9AE86',6))+[-320,-240,-160].map(y=>`<circle cx="18" cy="${y}" r="9" fill="#FFE08A" stroke="${INK}" stroke-width="4"/>`).join(''):'')+o.arms(c)+G(ratkaHead(o),`translate(0 -500) rotate(${o.tilt||0})`);
  return s;}

// ===== LENA =====
const LE={skin:'#FBD9C0',sk2:'#E6AE8E',hair:'#E8935A',hair2:'#F5B27E',coat:'#FFD23F',coat2:'#E0A91A',pan:'#3C5A4C',pan2:'#2A4236'};
function lenaHead(o={}){const c=LE;let s='';const f='M-52 -22q0 -52 52 -52t52 52q4 42 -10 66q-16 28 -42 30q-26 -2 -42 -30q-14 -24 -10 -66z';
  s+=shape('M-66 40q-14 -60 -8 -84q8 -56 74 -58q66 2 74 58q6 24 -8 84q-20 10 -36 0h-60q-16 10 -36 0z',c.hair,F('M44 -110h50v170h-44z','#C9723C'));
  s+=shape(f,c.skin,F('M30 -80q22 90 -16 164h56v-164z',c.sk2,'opacity=".45"'));
  s+=shape('M-58 -4q-8 -78 58 -80q66 2 58 80q-6 -16 -8 -32q-50 6 -100 0q-2 16 -8 32z',c.hair,S('M-34 -44q4 -22 14 -28M0 -44v-28M34 -44q-4 -22 -14 -28',c.hair2,5));
  s+=ft(o)+eye(-23,4,16,19,o,c.skin,'#EFC2A4',1)+eye(23,4,16,19,o,c.skin,'#EFC2A4',1);
  const b=o.brow??0,bl=o.bl??0;s+=S(`M-36 ${-24-bl-b*5}q12 -6 24 ${b*10}M36 ${-24-bl-b*5}q-12 -6 -24 ${b*10}`,'#B8632E',6);
  s+=`<g fill="none" stroke="${INK}" stroke-width="5"><circle cx="-23" cy="4" r="25"/><circle cx="23" cy="4" r="25"/></g>`+S('M-48 0l-6 -4M48 0l6 -4',INK,5);
  s+=[[-34,34],[-26,38],[34,34],[26,38]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.8" fill="#D07A50"/>`).join('')+S('M-3 18q-6 10 4 12',INK,5)+mouth(o.mouth||'smile',0,48,14);
  return s+'</g>';}
function lena(o={}){const c=LE;let s='';
  s+=limb('M-26 -260q-4 110 -4 220',40,c.pan)+limb('M26 -260q4 110 4 220',40,c.pan,c.pan2);
  s+=[-1,1].map(k=>G(shape('M-24 -50h40v14q12 10 28 14q14 8 10 22h-78z','#A9673B',F('M-30 -8h100v12h-100z','#5E3822'))+S('M-4 -38h18M0 -26h20','#FFF3DC',4),`translate(${k*36} 0) scale(${k} 1)`)).join('');
  s+=shape('M-18 -610h36v60h-36z',c.sk2)+shape('M-58 -566q58 -26 116 0q28 150 36 296q-94 26 -188 0q8 -146 36 -296z',c.coat,F('M36 -580q28 160 16 340h70v-340z',c.coat2));
  s+=S('M0 -560v300')+[-510,-450,-390,-330].map(y=>`<circle cx="14" cy="${y}" r="6" fill="#fff" stroke="${INK}" stroke-width="4"/>`).join('')+S('M-70 -340h34M36 -340h34',INK,6);
  s+=shape('M-50 -574q50 34 100 0l6 30q-56 34 -112 0z','#D8553A',S('M-40 -548q40 20 80 0','#FFF3DC',5))+shape('M16 -536l34 -8l10 78l-32 6z','#D8553A',S('M22 -480l40 -8','#FFF3DC',5));
  return s+o.arms(c)+G(lenaHead(o),`translate(0 -640) rotate(${o.tilt||0})`);}
// ===== BUREK THE CAT =====
function cat(o={}){const c='#F08A2C',d='#C9621A';let s='';
  s+=limb('M66 -26q70 10 62 -50q-6 -26 -28 -16',26,c,d);
  s+=shape('M-70 0q-22 -40 -10 -90q14 -50 80 -52q66 2 80 52q12 50 -10 90q-70 12 -140 0z',c,F('M36 -160h80v180h-64z',d)+F(ell(-4,-34,44,46),'#FFE3BE')+S('M-84 -84q16 8 30 4M-88 -58q16 8 28 4M84 -84q-16 8 -30 4M88 -58q-16 8 -28 4',d,8));
  s+=shape(ell(-32,-4,26,14),c)+shape(ell(32,-4,26,14),c);
  s+=G(catHead(o),`translate(0 -166) rotate(${o.tilt||0})`);
  return s;}
function catHead(o={}){const c='#F08A2C',d='#C9621A';return shape('M-62 -24l-6 -56q30 6 42 26zM62 -24l6 -56q-30 6 -42 26z',c)+shape('M-70 0q0 -52 70 -54q70 2 70 54q-4 46 -70 48q-66 -2 -70 -48z',c,F('M36 -60h50v120h-50z',d,'opacity=".7"')+S('M-14 -54v18M0 -56v22M14 -54v18',d,8)+F(ell(0,26,34,22),'#FFE3BE'))+
    eye(-28,-6,17,17,{lid:.45,...o},c,d)+eye(28,-6,17,17,{lid:.45,...o},c,d)+shape('M-8 12h16l-8 9z','#E2574F')+(o.mouth?mouth(o.mouth,0,32,13):S('M0 22q-10 14 -20 4M0 22q10 14 20 4',INK,5))+S('M-48 18l-34 -4M-48 28l-34 6M48 18l34 -4M48 28l34 6',INK,4);}
module.exports={lena,lenaHead,LE,eye,grandpa,grandpaHead,mom,momHead,dad,dadHead,luka,lukaHead,ratka,ratkaHead,cat,catHead,GP,MO,DA,LU};
