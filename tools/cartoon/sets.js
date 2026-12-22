// The Balkan Dictionary — sets used by PETARDA: grandparents' room (day / night) and the front of the house, winter night. World 1700x1920, floor line y=1340.
const r=require('./rig.js'),c=require('./cast2.js');const {S,F,G,ell,INK,clipTo}=r;
const dark=(h,k)=>'#'+[1,3,5].map(i=>Math.min(255,Math.round(parseInt(h.substr(i,2),16)*k)).toString(16).padStart(2,'0')).join('');
const LG=(id,a,b)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const g=(d,f,sh)=>F(d,f)+(sh?clipTo(d,sh):'')+S(d,dark(f,.62),3.5);
const ln=(d,col,w=4)=>S(d,col,w);
const R=(x,y,w,h,q=8)=>{q=Math.min(q,w/2,h/2);return `M${x+q} ${y}h${w-2*q}q${q} 0 ${q} ${q}v${h-2*q}q0 ${q} ${-q} ${q}h${-(w-2*q)}q${-q} 0 ${-q} ${-q}v${-(h-2*q)}q0 ${-q} ${q} ${-q}z`;};
const rc=(x,y,w,h,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`;
const bx=(x,y,w,h,f,q=8)=>g(R(x,y,w,h,q),f,rc(x+w*.76,y,w*.24,h,dark(f,.86)));
const ci=(x,y,q,f,w=3.5)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" stroke="${dark(f,.62)}" stroke-width="${w}"/>`;
const tx=(t,x,y,z,f,o='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Unbounded" font-weight="800" font-size="${z}" fill="${f}" ${o}>${t}</text>`;
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const flowerWall=(a,b)=>rc(0,0,1700,1345,a)+rep(17,i=>rep(11,j=>G(F('M0 -20q14 10 0 24q-14 -14 0 -24zM-16 8q10 -4 14 6q-12 6 -14 -6zM16 8q-10 -4 -14 6q12 6 14 -6z',b),`translate(${i*100+(j%2)*50} ${60+j*120})`)));
const brick=(a,b,x,y,w,h)=>`<g>${clipTo(R(x,y,w,h,0),rc(x,y,w,h,a)+rep(Math.ceil(h/52)+1,j=>ln(`M${x} ${y+j*52}h${w}`,b,5)+rep(Math.ceil(w/120)+1,i=>ln(`M${x+i*120+(j%2)*60} ${y+j*52}v52`,b,5))))}</g>`;
const plank=(a,b)=>rc(0,1340,1700,580,a)+rep(21,i=>ln(`M${850+(i-10)*105} 1340L${850+(i-10)*215} 1920`,b,5))+[1430,1560,1740].map((y,k)=>rep(9,i=>ln(`M${k*70+i*200} ${y}h60`,b,5))).join('');
const frame=(x,y,w,h,f,inn)=>bx(x,y,w,h,f,6)+clipTo(R(x+13,y+13,w-26,h-26,2),G(inn,`translate(${x+w/2} ${y+h/2})`));
const flower=(x,y,f)=>ln(`M${x} ${y-32}q-14 -34 -24 -42M${x} ${y-32}v-56M${x} ${y-32}q14 -34 24 -42`,'#3F7A44',6)+[[-26,-78],[0,-94],[26,-78],[-10,-68],[12,-66]].map(([a,b])=>ci(x+a,y+b,13,f,3)).join('')+g(`M${x-30} ${y-42}h60l-9 44h-42z`,'#C4653A');
const door=(x,y,w,h,f)=>bx(x-16,y-16,w+32,h+16,dark(f,.8),4)+bx(x,y,w,h,f,4)+bx(x+26,y+30,w-52,h*.36,f,4)+bx(x+26,y+h*.36+64,w-52,h*.46,f,4)+ci(x+w-20,y+h*.5,12,'#FFE08A');
const light=(id,cx,cy,rad,a='#FFF0B8',o=.7,e='#4A2040',eo=.3)=>`<defs><radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${rad}"><stop offset="0" stop-color="${a}" stop-opacity="${o}"/><stop offset=".45" stop-color="${a}" stop-opacity="${o*.25}"/><stop offset="1" stop-color="${e}" stop-opacity="${eo}"/></radialGradient></defs><rect width="1700" height="1920" fill="url(#${id})" style="mix-blend-mode:soft-light"/><rect width="1700" height="1920" fill="url(#${id})" opacity=".34"/>`;
// window left of centre, so a firework can be drawn in it by the animation; WIN is the glass
const WIN=[678,418,304,384];
function room(night){let s=flowerWall('#7FA3C7','#7197BD')+plank('#A96A40','#87502E')+g('M-10 1306h1720v36h-1720z','#F3E1C2');
  const sky=night?'#27325E':'#A9D8F0',hill=night?'#5B6796':'#F7FBFF';
  s+=bx(660,400,340,420,'#FFF6E3',6)+clipTo(R(...WIN,2),rc(660,400,340,420,sky)+(night?ci(900,500,34,'#FFF3D0',0):'')+F('M640 740q100 -80 190 -10q90 -70 200 20v140h-390z',hill))+ln('M830 418v384M678 576h304','#E9D6AE',9)+bx(638,814,384,26,'#FFF6E3',5);
  s+=g('M640 386q50 210 -10 386h-34v-386zM1020 386q-50 210 10 386h34v-386z','#FFFDF6')+bx(590,368,480,22,'#A8683A',10);
  // wood stove, left
  s+=ln('M250 -20V760','#4A434C',44)+ln('M238 -20V760','#6B636E',10)+bx(110,760,300,560,'#5A525E',16)+bx(140,960,240,190,'#2E2730',10)+F('M160 1140q10 -90 50 -120q0 40 26 50q10 -60 44 -80q10 70 30 80q20 40 10 70z','#FF8A2A')+F('M210 1140q10 -50 40 -70q30 30 34 70z','#FFE08A')+rep(4,i=>ln(`M${178+i*54} 960v190`,'#5A525E',10))+bx(140,1180,240,90,'#6B636E',8)+bx(90,740,340,30,'#4A434C',8)+g('M180 740q-6 -70 70 -72q76 2 70 72z','#D8432F')+ci(250,660,11,'#3A2A30')+ln('M320 700q40 -6 44 -36','#D8432F',14);
  // tapestry and wedding picture, right
  s+=g('M1160 420h460v300h-460z','#8E2F2A',F('M1190 450h400v240h-400z','#5E8C6A')+F('M1190 610q90 -90 200 -20q100 -70 200 0v100h-400z','#3F6A4E')+G(F('M-60 40l10 -60q30 -20 70 0l10 -40l16 0l4 34l-20 26v40h-12v-30h-50v30z','#B87545')+ln('M36 -62l-14 -26M44 -62l18 -26','#B87545',6),'translate(1390 600)'))+rep(15,i=>ln(`M${1175+i*31} 720v26`,'#D9A441',7));
  s+=frame(1230,800,300,220,'#D9A441',F('M-300 -300h600v600h-600z','#E9C98F')+G(r.grandmaHead({eyes:'happy'}),'translate(-58 24) scale(.56)')+G(c.grandpaHead({lid:.5}),'translate(66 20) scale(.6)'));
  // dresser with radio
  s+=bx(1150,1100,460,260,'#A8683A',8)+rep(2,i=>bx(1172+i*212,1124,200,96,'#B87545',6)+ci(1272+i*212,1172,10,'#FFE08A')+bx(1172+i*212,1236,200,96,'#B87545',6)+ci(1272+i*212,1284,10,'#FFE08A'))+g('M1140 1096h480l-30 44l-30 -20l-30 20l-30 -20l-30 20l-30 -20l-30 20l-30 -20l-30 20l-30 -20l-30 20l-30 -20l-30 20l-30 -20l-30 20l-30 -20z','#FFFDF6')+bx(1200,990,190,106,'#8C4F2E',14)+rc(1216,1006,96,74,'#E9C98F')+rep(6,i=>ln(`M${1224+i*16} 1012v62`,'#C9A060',4))+ci(1352,1024,15,'#FFE08A')+ci(1352,1064,11,'#FFE08A')+flower(1500,1096,'#F08AA0');
  return s+(night?rc(0,0,1700,1920,'#1C2358','opacity=".5"')+light('ln',250,1060,1300,'#FFB060',.7,'#141A48',.45):light('lg',260,1060,1500,'#FFD9A0',.8));}
const tree=(x,y,k)=>G(ln('M0 0q-6 -160 0 -260M0 -150l-70 -80M0 -190l70 -70M0 -230l-40 -70','#7A4A2A',26)+ln('M-76 -240l24 26M50 -262l-18 20M-44 -306l18 34','#fff',10),`translate(${x} ${y}) scale(${k})`);
function house(){const lit='#FFD98A';let s='';
  const wi=(x,y,W,Q)=>bx(x-10,y-10,W+20,Q+20,'#FFF6E3',4)+rc(x,y,W,Q,lit)+F(`M${x} ${y}h${W*.3}q-6 ${Q*.5} ${-W*.3} ${Q*.8}z`,'#FFFDF6','opacity=".8"')+F(`M${x+W} ${y}h${-W*.3}q6 ${Q*.5} ${W*.3} ${Q*.8}z`,'#FFFDF6','opacity=".8"')+ln(`M${x+W/2} ${y}v${Q}`,'#C9A27C',7)+bx(x-20,y+Q+6,W+40,16,'#FFF6E3',3);
  s+=bx(130,960,320,360,'#EBD3A6',4)+bx(160,1030,260,290,'#8E99A8',4)+rep(5,i=>ln(`M160 ${1080+i*50}h260`,'#717B8A',5))+g('M110 966v-40h360v40z','#C9573A')+g('M104 934q170 -36 372 0v-14q-180 -40 -372 0z','#FFFFFF');
  s+=bx(450,860,1010,460,'#F6DDA6',4)+brick('#CF6F4A','#EBC4A8',450,500,1010,360)+S(R(450,500,1010,360,0),'#8E4428',4)+rc(436,846,1040,34,'#C9C3BA')+rc(436,486,1040,28,'#C9C3BA')+[450,790,1120,1430].map(x=>rc(x,500,34,360,'#C9C3BA')).join('');
  s+=g('M380 500L620 290H1300L1530 500z','#C9573A')+g('M366 508L614 280H1306L1544 508q-24 22 -46 -8q-26 -34 -56 -8q-24 -44 -62 -14q-40 -42 -84 -4q-50 -36 -96 4q-46 -44 -100 -4q-60 -38 -104 6q-50 -44 -104 -4q-50 -36 -96 8q-40 -36 -76 6q-34 -26 -54 14q-28 24 -54 4z','#FFFFFF');
  s+=bx(1130,220,70,130,'#B95A3A',3)+F('M1165 210q-40 -40 0 -80t0 -90q60 40 20 90t10 80z','#FFFFFF','opacity=".5"')+ln('M820 290v-120M780 190h80M790 216h60','#8E99A8',8);
  s+=wi(540,590,150,170)+wi(1220,590,150,170)+bx(860,560,210,290,'#A8573A',4)+rc(882,584,166,150,lit)+bx(800,836,330,24,'#C9C3BA',3)+rep(11,i=>ln(`M${812+i*30} 740v96`,'#5A525E',7))+ln('M804 740h322','#5A525E',10);
  s+=wi(520,960,190,190)+wi(1190,960,200,190)+door(850,940,200,380,'#8E3F2A')+rc(880,970,140,110,lit)+g('M800 916h300l30 -46h-360z','#C9573A')+bx(820,1306,260,26,'#C9C3BA',3)+tx('17',1100,1010,34,'#8E3F2A');
  // fairy lights along the roof
  s+=ln('M440 520q90 50 180 0t180 0t180 0t180 0t180 0t130 0','#2A3A2A',5)+rep(23,i=>ci(456+i*44,528+Math.abs(Math.sin(i*1.53))*20,9,['#FFE14D','#FF6B5A','#7FE0C0','#8FC8FF'][i%4],0));
  return s;}
const lion=(x,y,fl)=>G(g('M-46 0q-8 -90 30 -120h40q40 40 34 120z','#E2D3B0')+g('M-46 0v-22q18 -14 34 0v22zM2 0v-22q18 -14 34 0v22z','#EFE4C8')+rep(12,i=>{const a=i*Math.PI/6;return ci(Math.cos(a)*50,-160+Math.sin(a)*50,24,'#B9A272');})+ci(0,-160,46,'#E9DCBB')+ci(-17,-170,6,'#4A3A2A',0)+ci(17,-170,6,'#4A3A2A',0)+ln('M-28 -186l18 5M28 -186l-18 5','#4A3A2A',6)+F(ell(0,-138,28,18),'#F6EDD6')+g('M-13 -154h26l-13 14z','#5A4A3A')+F('M-60 -214q60 -40 120 0q-60 -14 -120 0z','#fff'),`translate(${x} ${y}) scale(${fl?-1.05:1.05} 1.05)`);
// night front: the whole picture sits lower so there is a lot of empty sky
function front(){let s=`<defs>${LG('sf','#18204F','#6B6CB4')}</defs>`+rc(0,0,1700,1920,'url(#sf)')+rep(60,i=>`<circle cx="${(i*337)%1700}" cy="${(i*211)%760}" r="${1.6+i%3}" fill="#FFF6D8" opacity="${.5+.1*(i%5)}"/>`)+ci(1440,170,54,'#FFF3D0',0);
  s+=F('M0 1040q240 -220 520 -90q300 -200 620 -20q300 -160 560 40v400h-1700z','#8E9BCB')+F('M0 1310h1700v610h-1700z','#D5DFF2')+tree(60,1330,1.05)+tree(1620,1330,.95)+house();
  const fen=(a,b)=>rep(Math.floor((b-a)/46),i=>g(`M${a+i*46} 1560v-130l16 -22l16 22v130z`,'#4E9C94')+F(`M${a+i*46} 1432l16 -24l16 24q-16 10 -32 0z`,'#fff'))+ln(`M${a} 1470h${b-a}M${a} 1530h${b-a}`,'#3B7A73',9);
  s+=F('M0 1560h1700v360h-1700z','#E4ECF8')+fen(0,640)+fen(1080,1700)+[660,1040].map(x=>bx(x-34,1390,68,180,'#D9D3C6',3)+bx(x-44,1376,88,22,'#C9C3BA',3)).join('')+lion(660,1380)+lion(1040,1380,1);
  return s+light('lw',850,1150,1100,'#FFD890',.6,'#1A1F58',.42);}
// ---- GOSTI: hallway-living room (bedroom door is drawn by the animation at x 1110-1390, y 560-1340) and the oven corner
const check=(a,b)=>{const ys=[1340,1385,1450,1540,1660,1820,1990];let s=rc(0,1340,1700,580,a);for(let j=0;j<6;j++)for(let i=-10;i<10;i++)if((i+j)&1){const X=(k,y)=>850+k*(120+110*(y-1340)/580);s+=F(`M${X(i,ys[j])} ${ys[j]}L${X(i+1,ys[j])} ${ys[j]}L${X(i+1,ys[j+1])} ${ys[j+1]}L${X(i,ys[j+1])} ${ys[j+1]}z`,b);}return s;};
function hall(){let s=rc(0,0,1700,1345,'#F2A277')+rep(15,i=>rc(i*120,0,58,1345,'#EC9568'))+check('#FBF0DA','#5FA9A0')+g('M-10 1306h1720v36h-1720z','#FFF3DC');
  s+=bx(300,470,330,380,'#FFF6E3',6)+clipTo(R(318,488,294,344,2),rc(300,470,330,380,'#9FD0F0')+F('M290 800q80 -80 180 -20q90 -60 180 10v90h-360z','#F4F8FC'))+ln('M465 488v344M318 630h294','#E9D6AE',9)+bx(278,844,374,26,'#FFF6E3',5)+g('M280 456q46 200 -10 370h-34v-370zM650 456q-46 200 10 370h34v-370z','#D8432F')+bx(230,438,470,22,'#A8683A',10);
  s+=frame(760,520,230,270,'#D9A441',F('M-300 -300h600v600h-600z','#C9A98B')+G(c.dadHead({mouth:'smile'}),'translate(-46 24) scale(.56)')+G(c.momHead({mouth:'grin',lid:.1}),'translate(50 30) scale(.56)'));
  s+=bx(740,1090,290,260,'#A8683A',8)+bx(760,1112,250,100,'#B87545',6)+ci(885,1162,10,'#FFE08A')+bx(760,1228,250,100,'#B87545',6)+ci(885,1278,10,'#FFE08A')+g('M730 1086h310l-28 44l-28 -20l-28 20l-28 -20l-28 20l-28 -20l-28 20l-28 -20l-28 20l-28 -20l-28 20z','#FFFDF6')+flower(885,1086,'#F08AA0')+bx(1440,700,200,240,'#D9A441',100)+g(R(1458,718,164,204,82),'#CDE9F0');
  return s+light('lh',850,700,1200,'#FFF3CC',.65);}
function oven(){let s=rc(0,0,1700,1345,'#BFE3E0')+rep(19,i=>ln(`M${i*92} 0V1345`,'#A3CFCB',4))+rep(15,j=>ln(`M0 ${j*92}H1700`,'#A3CFCB',4))+check('#FBF0DA','#D98A6A');
  s+=[[60,'#E4803A'],[300,'#E4803A'],[1180,'#E4803A'],[1420,'#E4803A']].map(([x,f])=>bx(x,300,230,360,f,6)+ci(x+200,600,10,'#FFE08A')).join('')+g('M640 200h420v240l80 90h-580l80 -90z','#D9DEE6',F('M900 190h300v350h-200z','#B4BCC9'));
  s+=bx(0,940,560,420,'#E4803A',4)+bx(1140,940,600,420,'#E4803A',4)+[40,300,1180,1440].map(x=>bx(x,990,230,330,'#F09A55',6)+ln(`M${x+70} 1030h90`,'#FFE08A',10)).join('')+g('M-10 910h1720v36h-1720z','#E8D2A6')+bx(560,930,580,420,'#EEF1F5',6)+[640,730,970,1060].map(x=>ci(x,972,17,'#3B3F50')).join('')+bx(790,952,120,40,'#2A4236',4);
  return s+light('lo',850,900,1200,'#FFF3CC',.5);}
const wrap=s=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1700 1920" width="1700" height="1920" style="display:block">${s}</svg>`;
module.exports={room,front,hall,oven,ell,wrap,WIN,dark,LG,g,ln,R,rc,bx,ci,tx,rep,brick,light};
