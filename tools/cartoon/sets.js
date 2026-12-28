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

// ---- 24.12: SERIJA living room (sofa is drawn by the animation) and IMA USTE bathroom + drive. World 1700x2400 (use wrap2, render bg with BH=2400)
const light2=(id,cx,cy,rad,a,o,e,eo)=>light(id,cx,cy,rad,a,o,e,eo).replace(/height="1920"/g,'height="2400"');
const plank2=(a,b)=>rc(0,1340,1700,1060,a)+rep(27,i=>ln(`M${850+(i-13)*105} 1340L${850+(i-13)*(105+110*1060/580)} 2400`,b,5))+[1430,1560,1740,1960,2200].map((y,k)=>rep(9,i=>ln(`M${k*70+i*200} ${y}h60`,b,5))).join('');
const check2=(a,b)=>{const ys=[1340,1385,1450,1540,1660,1820,1990,2210,2480];let s=rc(0,1340,1700,1060,a);for(let j=0;j<8;j++)for(let i=-10;i<10;i++)if((i+j)&1){const X=(k,y)=>850+k*(120+110*(y-1340)/580);s+=F(`M${X(i,ys[j])} ${ys[j]}L${X(i+1,ys[j])} ${ys[j]}L${X(i+1,ys[j+1])} ${ys[j+1]}L${X(i,ys[j+1])} ${ys[j+1]}z`,b);}return s;};
function living(){let s=flowerWall('#C48AD0','#B87AC6')+plank2('#B8743F','#93562E')+g('M-10 1306h1720v36h-1720z','#FFF3DC');
  s+=g('M250 1420h1200l170 560h-1540z','#2F8F8A')+g('M300 1450h1100l140 490h-1380z','#F6C04A')+g('M350 1480h1000l110 420h-1220z','#D8432F')+rep(8,i=>g(`M${440+i*110} 1690l50 -60l50 60l-50 60z`,'#F6E6C4'));
  s+=bx(90,430,330,400,'#FFF6E3',6)+clipTo(R(108,448,294,364,2),rc(90,430,330,400,'#2B3A72')+ci(330,520,30,'#FFF3D0',0)+rep(22,i=>`<circle cx="${110+(i*67)%290}" cy="${450+(i*113)%350}" r="${3+i%3}" fill="#fff" opacity=".85"/>`)+F('M80 770q80 -70 180 -16q80 -60 180 10v80h-360z','#DCE6FA'))+ln('M255 448v364M108 600h294','#E9D6AE',9)+g('M72 416q50 200 -10 420h-40v-420zM440 416q-50 200 10 420h36v-420z','#F2994A')+bx(20,396,480,24,'#A8683A',10)+bx(70,826,370,26,'#FFF6E3',5);
  s+=frame(660,520,380,270,'#D9A441',rc(-300,-300,600,600,'#8FCBE0')+F('M-200 60q80 -110 170 -20q90 -120 230 10v130h-400z','#5E8C6A')+F('M-200 80h400v90h-400z','#3D86B5')+G(F('M-70 0h140l-26 30h-88z','#D8432F')+ln('M0 0v-84','#6B4A2A',7)+F('M8 -80q50 34 54 70h-54z','#FFFDF6')+F('M-8 -70q-34 30 -38 60h38z','#FFE9A8'),'translate(0 92)'));
  s+=bx(1180,560,380,790,'#A8683A',8)+[0,1,2].map(j=>rc(1204,584+j*180,332,158,'#7A4526')).join('')+rep(9,i=>bx(1214+i*34,614,28,126,['#D8432F','#3D6FB5','#F6C04A','#3F9A6A'][i%4],3))+rep(5,i=>g(`M${1236+i*62} 920l-6 -66h44l-6 66z`,'#FFFDF6')+ln(`M${1232+i*62} 880h38`,'#D8432F',5))+frame(1224,960,120,130,'#FFE08A',G(c.lukaHead({}),'translate(0 10) scale(.5)'))+flower(1450,1098,'#FF8FB0')+bx(1200,1130,164,206,'#B87545',5)+bx(1376,1130,164,206,'#B87545',5)+ci(1346,1230,10,'#FFE08A')+ci(1394,1230,10,'#FFE08A');
  return s+light2('ll',850,900,1300,'#FFE9C0',.6,'#3A1A60',.34);}
const fx={curtain:()=>g('M40 380h430q-16 480 6 900h-440z','#FF8FB0',rep(6,i=>F(`M${70+i*72} 380q-18 460 4 900h26q-20 -450 0 -900z`,'#F272A0')))};
function bath(){let s=rc(0,0,1700,1345,'#FFD66B')+rep(16,i=>ln(`M${i*110} 0V1345`,'#F2BE45',5))+rep(13,j=>ln(`M0 ${j*110-10}H1700`,'#F2BE45',5))+rc(0,980,1700,40,'#3FA7A0')+rep(16,i=>F(`M${i*110+30} 1000l25 -16l25 16l-25 16z`,'#FFF6E3'))+check2('#FBF6EA','#58B0C9')+g('M-10 1306h1720v36h-1720z','#FFFDF6');
  s+=ln('M0 372H500','#8E99A8',14)+fx.curtain()+g('M-20 1130h560v60q-10 170 -90 190h-470z','#FFFDF6',F('M400 1100h160v300h-120z','#D9E3EA'))+bx(-20,1110,580,40,'#FFFDF6',18);
  s+=bx(1210,430,240,430,'#FFFDF6',90)+bx(1240,800,180,30,'#D9E3EA',8)+ci(1330,770,12,'#FF4A3D')+ln('M1290 860v150M1370 860v150','#B4BCC9',12)+tx('80',1330,640,40,'#8E99A8')+S('M1290 700a56 56 0 0 1 80 0','#D8432F',8);
  s+=bx(1180,1010,330,340,'#F4F7FA',14)+ci(1345,1195,104,'#B4C4D4',6)+ci(1345,1195,76,'#5A7FA8',5)+F('M1280 1200q60 -40 130 0q-10 66 -66 66t-64 -66z','#8FD6E8')+ci(1450,1050,16,'#8E99A8')+rc(1206,1034,120,30,'#D9E3EA')+g('M1240 1010l-20 -90h220l-20 90z','#E8A860',rep(4,i=>ln(`M1220 ${935+i*20}h230`,'#C4853F',4)))+g('M1236 924q30 -50 70 -24q40 -40 70 0q40 -20 56 24z','#8FD6E8');
  s+=g('M790 1180h120l24 160h-168z','#E9EEF3')+g('M640 1080h420q-10 120 -120 124h-180q-110 -4 -120 -124z','#FFFDF6',F('M960 1060h120v160h-90z','#D9E3EA'))+bx(620,1062,460,32,'#FFFDF6',14)+ln('M850 1062v-56q0 -26 34 -26h20v24','#8E99A8',16)+bx(630,1000,14,60,'#8FD6E8',4)+g('M960 1062l6 -54h52l6 54z','#FF8FB0');
  return s+light2('lb',850,700,1350,'#FFF8DC',.6,'#5A2A50',.2);}
// cupboard over the sink: o = 0 closed .. 1 open, inn = what is on the shelves
const CAB=[630,500,440,430];
const cab=(o,inn='')=>{const [x,y,w,h]=CAB,h2=w/2;let s=bx(x-14,y-14,w+28,h+28,'#FFFDF6',10)+rc(x,y,w,h,'#7FB9C9')+clipTo(R(x,y,w,h,0),inn);
  const leaf=(x0,k)=>G(bx(0,0,h2,h,'#FFFDF6',4)+g(R(16,16,h2-32,h-32,4),'#CDE9F0',F(`M${h2*.2} ${h}L${h2*.8} 0h40L${h2*.5} ${h}z`,'#EAF7FA'))+ci(h2-10,h/2,9,'#8E99A8'),`translate(${x0} ${y}) scale(${k} 1)`);
  const v=1-o*1.45;return s+leaf(x,v)+G(leaf(0,v).replace(`translate(0 ${y})`,`translate(0 ${y})`),`translate(${x+w} 0) scale(-1 1)`);};
function drive(){let s=`<defs>${LG('sd','#7CC7F2','#D8F1FB')}</defs>`+rc(0,0,1700,1500,'url(#sd)')+ci(1380,330,70,'#FFE98A',0)+[[330,420],[980,300]].map(([x,y])=>F(`M${x} ${y}q10 -60 70 -50q30 -50 90 -20q60 -20 70 40q40 4 30 40h-270q-20 -4 10 -10z`,'#fff')).join('');
  s+=F('M0 980q240 -220 520 -90q300 -200 620 -20q300 -160 560 40v600h-1700z','#C3DDF0')+F('M0 1150q400 -120 850 -20t850 -40v400h-1700z','#F1F8FD')+tree(200,1330,1.2)+tree(1540,1330,1.05);
  s+=bx(420,560,700,800,'#F6DDA6',4)+brick('#CF6F4A','#EBC4A8',420,560,700,330)+rc(406,876,730,36,'#C9C3BA')+g('M360 570L770 330L1180 570z','#C9573A')+g('M346 580L770 316L1194 580q-24 24 -50 -6q-40 -30 -70 6q-40 -44 -90 -4q-50 -40 -96 4q-44 -40 -96 0q-40 -34 -80 2q-50 -40 -90 4q-40 -36 -76 0q-24 18 -40 -6z','#fff')+bx(500,980,540,380,'#8E99A8',4)+rep(7,i=>ln(`M500 ${1030+i*50}h540`,'#717B8A',6))+[540,840].map(x=>bx(x,640,140,160,'#FFF6E3',4)+rc(x+14,654,112,132,'#8FCBE0')).join('');
  s+=rep(37,i=>i*46>380&&i*46<1130?'':g(`M${i*46} 1370v-150l16 -22l16 22v150z`,'#4E9C94')+F(`M${i*46} 1222l16 -24l16 24q-16 10 -32 0z`,'#fff'))+F('M0 1350h1700v1050h-1700z','#F4F9FD')+g('M480 1360h580l420 1060h-1420z','#AEB6C2')+F('M600 1500l60 -10l20 26zM980 1720l90 -6l-20 40zM420 1900l80 -14l40 40z','#96A0AE')+F('M0 1560q200 -30 330 60q-60 200 -330 260zM1700 1540q-240 -20 -390 90q90 190 390 260z','#fff');
  return s+light2('ld',850,800,1500,'#FFFBE8',.4,'#4A5AA0',.18);}
const wrap2=s=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1700 2400" width="1700" height="2400" style="display:block">${s}</svg>`;
Object.assign(module.exports,{living,bath,drive,cab,CAB,wrap2,frame,flower,flowerWall,light2});
// ---- 28.12: RUSKA kitchen, New Year (fridge and wall calendar are drawn by the animation). World 1700x2400
function feast(){let s=rc(0,0,1700,1345,'#5FBF95')+rep(17,i=>ln(`M${i*104} 0V1345`,'#4FAD84',5))+rep(14,j=>ln(`M0 ${j*104-20}H1700`,'#4FAD84',5))+rep(8,i=>G(F('M0 -20l20 20l-20 20l-20 -20z','#FFE9A8'),`translate(${104*(2*i+1)} ${84+104*8})`))+check2('#FFF3DC','#E8785A')+g('M-10 1306h1720v36h-1720z','#FFF9EC');
  s+=bx(470,440,340,400,'#FFF6E3',6)+clipTo(R(488,458,304,364,2),rc(470,440,340,400,'#2B3A72')+rep(26,i=>`<circle cx="${490+(i*67)%300}" cy="${460+(i*113)%350}" r="${3+i%3}" fill="#fff" opacity=".85"/>`)+F('M460 780q80 -70 180 -16q80 -60 180 10v80h-360z','#DCE6FA'))+ln('M640 458v364M488 610h304','#E9D6AE',9)+g('M452 426q50 200 -10 420h-40v-420zM828 426q-50 200 10 420h36v-420z','#D8432F')+bx(396,404,488,24,'#A8683A',10)+bx(450,836,380,26,'#FFF6E3',5);
  // counter, stove, shelf
  s+=bx(-20,960,1130,390,'#F2B04A',4)+[10,220,430,640,850].map(x=>bx(x,1010,190,310,'#F7C66E',6)+ln(`M${x+60} 1050h70`,'#A8683A',10)).join('')+g('M-30 930h1150v36h-1150z','#FFF3DC')+bx(60,470,300,24,'#A8683A',4)+[90,160,230,300].map((x,i)=>g(`M${x-26} 468v-62q0 -10 8 -12h36q8 2 8 12v62z`,['#C6331F','#E8A21C','#5E8C3A','#7B2D55'][i])+g(`M${x-22} 378h44v18h-44z`,'#FFF3DC')).join('')+bx(60,650,300,24,'#A8683A',4)+[110,200,290].map((x,i)=>g(`M${x-34} 590h68l-8 58h-52z`,['#FFFDF6','#8FD6E8','#FF8FB0'][i])).join('');
  s+=g('M900 928v-90h110v90z','#3D86D3')+g('M890 838h130v16h-130z','#2B62A5')+ln('M930 838l-14 -80M955 838v-90M980 838l16 -76','#B87545',9);
  return s+light2('lf',850,820,1300,'#FFF3CC',.6,'#1A4A50',.25);}
// fridge: o 0 closed .. 1 open, inn = drawn on the shelves (world coordinates)
const FR=[1140,430,420,910];
const fridge=(o,inn='')=>{const [x,y,w,h]=FR;let s=bx(x-10,y-10,w+20,h+24,'#C9D6E2',26)+rc(x+8,y+8,w-16,h-16,'#EAF7FF')+(o>.02?inn:'');
  const v=1-o*1.42,door=bx(0,0,w,h,'#F4F8FB',22)+ln(`M0 ${h*.3}h${w}`,'#B4C4D4',7)+bx(26,h*.12,18,120,'#8E99A8',8)+bx(26,h*.36,18,190,'#8E99A8',8)+G(bx(-54,-40,108,80,'#FFE14D',4)+tx('2027',0,10,28,'#D8432F'),`translate(${w*.6} ${h*.17}) rotate(-6)`)+ci(w*.42,h*.46,20,'#D8432F')+ci(w*.7,h*.52,20,'#3D86D3')+G(rc(-46,-36,92,72,'#FFFDF6')+S('M-30 14q30 -50 60 0','#3F9A6A',7)+ci(20,-14,10,'#FFC83D'),`translate(${w*.56} ${h*.62}) rotate(5)`);
  return s+G(door,`translate(${x+w} ${y}) scale(${v.toFixed(3)} 1) translate(${-w} 0)`);};
Object.assign(module.exports,{feast,fridge,FR,plank2,check2,tree,door});
// ---- 28.12: KOJ E? hallway with the front door (the door itself is drawn by the animation at x 1060-1390, y 470-1340)
function entry(){let s=rc(0,0,1700,1345,'#F7B84B')+rep(15,i=>rc(i*120,0,58,1345,'#F2AB38'))+rc(0,900,1700,446,'#FFF3DC')+rep(17,i=>ln(`M${i*104} 910V1306`,'#E6D3AC',5))+g('M-10 884h1720v26h-1720z','#C9883A')+plank2('#A9653C','#87502E')+g('M-10 1306h1720v36h-1720z','#FFF9EC');
  s+=bx(120,470,380,30,'#A8683A',6)+[170,260,350,440].map(x=>ln(`M${x} 500q0 34 22 26`,'#5A525E',9)).join('')+g('M128 530q42 -34 84 0l18 330q-60 18 -120 0z','#3F9A6A')+g('M306 530q42 -34 88 0l20 300q-64 18 -128 0z','#8C5A3C')+g('M424 524q30 -12 44 10l-6 150l-40 -4z','#D8432F')+bx(110,1210,400,130,'#A8683A',8)+rep(3,i=>g(`M${140+i*124} 1206q-6 -30 24 -32h26q22 4 26 32z`,['#FF8FB0','#8A5A38','#D8352F'][i]));
  s+=frame(600,520,250,300,'#D9A441',F('M-300 -300h600v600h-600z','#8FCBE0')+G(c.lukaHead({}),'translate(0 40) scale(.8)'))+bx(610,1090,250,250,'#A8683A',8)+bx(630,1112,210,96,'#B87545',6)+ci(735,1160,10,'#FFE08A')+flower(690,1090,'#FF8FB0')+bx(760,1050,70,40,'#D8432F',8);
  s+=g('M960 1360h540l70 190h-690z','#D8432F')+tx('WELCOME',1220,1480,58,'#FFE9A8')+bx(1450,640,90,130,'#FFF6E3',6)+ci(1495,690,20,'#E8C15A');
  return s+light2('le',850,800,1300,'#FFF3CC',.55,'#4A2040',.28);}
Object.assign(module.exports,{entry});

// ---- 28.12: KAFE sitting room (armchair and low table are drawn by the animation), time of day: 0 evening, 1 sunrise
function salon(m){let s=flowerWall(m?'#F0A08A':'#EF8F7C',m?'#E8917A':'#E67F6C')+plank2('#A96A40','#87502E')+g('M-10 1306h1720v36h-1720z','#FFF3DC')+g('M200 1450h1300l150 560h-1600z','#3D86B5')+g('M250 1480h1200l120 490h-1440z','#8FD6E8')+rep(7,i=>g(`M${420+i*140} 1720l56 -66l56 66l-56 66z`,'#FFF3DC'));
  s+=bx(620,440,380,420,'#FFF6E3',6)+clipTo(R(638,458,344,384,2),rc(620,440,380,420,m?'#FFB36B':'#2B3A72')+(m?ci(810,740,80,'#FFE98A',0):ci(900,540,30,'#FFF3D0',0)+rep(20,i=>`<circle cx="${640+(i*67)%340}" cy="${460+(i*113)%350}" r="${3+i%3}" fill="#fff" opacity=".85"/>`))+F('M600 800q100 -80 220 -20q90 -60 200 10v100h-420z',m?'#FFE3CC':'#DCE6FA'))+ln('M810 458v384M638 620h344','#E9D6AE',9)+g('M600 426q50 210 -10 440h-40v-440zM1020 426q-50 210 10 440h36v-440z','#4E9C94')+bx(546,400,528,24,'#A8683A',10)+bx(598,856,424,26,'#FFF6E3',5);
  s+=frame(1160,520,300,250,'#D9A441',F('M-300 -300h600v600h-600z','#C9A98B')+G(c.dadHead({mouth:'smile'}),'translate(-60 20) scale(.6)')+G(c.momHead({mouth:'grin',lid:.1}),'translate(62 26) scale(.6)'))+bx(1130,1010,420,330,'#A8683A',8)+bx(1150,1036,186,280,'#B87545',5)+bx(1350,1036,186,280,'#B87545',5)+ci(1320,1176,10,'#FFE08A')+ci(1366,1176,10,'#FFE08A')+flower(1450,1010,'#FFE14D')+bx(1180,930,130,80,'#D8432F',12)+ci(1245,970,22,'#FFF3DC');
  s+=ln('M170 1340V640','#A8683A',14)+g('M70 640q20 -150 60 -160h80q40 10 60 160z','#FFE08A')+g('M110 1340h120l-14 -26h-92z','#8C5A3C');
  return s+(m?light2('lm',810,700,1300,'#FFD98A',.7,'#8A3A60',.2):light2('ln2',200,640,1300,'#FFE9A8',.62,'#2A1A50',.4));}
Object.assign(module.exports,{salon});
// ---- 28.12: NE MRDAJ grandparents-style den, night, for the old TV
function den(){let s=rc(0,0,1700,1345,'#4FA9C4')+rep(17,i=>rep(11,j=>G(ci(0,0,30,'#5FB8D2',0)+ci(0,0,16,'#F2994A',0)+ci(0,0,7,'#FFE9A8',0),`translate(${i*110+(j%2)*55} ${70+j*122})`)))+plank2('#B06E42','#8C5331')+g('M-10 1306h1720v36h-1720z','#FFF3DC')+g('M150 1500h1400l150 520h-1700z','#8E3F6A')+g('M210 1530h1280l120 450h-1520z','#F2994A')+rep(9,i=>ci(300+i*140,1750,34,i%2?'#FFE9A8':'#8E3F6A',0));
  s+=bx(1130,430,330,400,'#FFF6E3',6)+clipTo(R(1148,448,294,364,2),rc(1130,430,330,400,'#1F2A5E')+ci(1380,520,30,'#FFF3D0',0)+rep(26,i=>`<circle cx="${1150+(i*67)%290}" cy="${450+(i*113)%350}" r="${4+i%3}" fill="#fff" opacity=".9"/>`)+F('M1120 770q80 -70 180 -16q80 -60 180 10v80h-360z','#DCE6FA'))+ln('M1295 448v364M1148 600h294','#E9D6AE',9)+g('M1112 416q50 200 -10 420h-40v-420zM1480 416q-50 200 10 420h36v-420z','#D8432F')+bx(1056,396,488,24,'#A8683A',10)+bx(1110,826,370,26,'#FFF6E3',5);
  s+=frame(330,480,360,270,'#D9A441',F('M-300 -300h600v600h-600z','#E9C98F')+G(r.grandmaHead({eyes:'happy'}),'translate(-70 26) scale(.7)')+G(c.grandpaHead({lid:.5}),'translate(80 22) scale(.74)'))+bx(60,560,170,24,'#A8683A',4)+g('M90 558v-60q50 -30 100 0v60z','#3F9A6A')+ci(140,520,12,'#FFE08A');
  return s+light2('ldn',850,1100,1200,'#FFE9C0',.55,'#1A1A50',.42);}
Object.assign(module.exports,{den});

// ---- 28.12: DOCEK, the living room on New Year's Eve (wall clock hands are drawn by the animation)
const nyTree=(x,y,k)=>G(g('M-26 0h52v-60h-52z','#7A4A2A')+[[0,190],[-120,160],[-230,126],[-330,90]].map(([dy,w])=>g(`M0 ${dy-250}L${w} ${dy-40}q${-w/2} 34 ${-w} 12q${-w/2} 22 ${-w} -12z`,'#2F8F5A',F(`M20 ${dy-260}h200v260h-150z`,'#237346'))).join('')+rep(16,i=>ci((((i*71)%100)/50-1)*(40+((i*37)%9)*14),-60-((i*37)%9<4?((i*53)%120):120+((i*53)%200)),14,['#FFE14D','#FF6B5A','#8FC8FF','#FF9AD0'][i%4]))+F('M0 -640l18 40l44 4l-34 28l12 42l-40 -24l-40 24l12 -42l-34 -28l44 -4z','#FFE14D',`stroke="#A98A1C" stroke-width="4"`),`translate(${x} ${y}) scale(${k})`);
function eve(){return living()+bx(646,480,408,340,'#8C4F2E',26)+bx(670,504,360,292,'#B87545',16)+ci(850,650,132,'#FFFDF6',8)+rep(12,i=>G(rc(-5,-116,10,i%3?14:28,'#3A2A30'),`translate(850 650) rotate(${i*30})`))+nyTree(1440,1470,1.25)+ln('M-60 206q150 90 300 0t300 0t300 0t300 0t300 0t300 0','#1F5A44',6)+rep(30,i=>ci(-40+i*60,212+Math.abs(Math.sin(i*.63))*40,14,['#FFE14D','#FF6B5A','#8FC8FF','#FF9AD0'][i%4],3));}
// ---- 28.12: RINGLA, winter road (the sign and car are drawn by the animation) and the kitchen with the stove
function road(){let s=`<defs>${LG('sr','#7CC7F2','#D8F1FB')}</defs>`+rc(0,0,1700,1500,'url(#sr)')+ci(330,400,70,'#FFE98A',0)+[[900,430],[1300,330]].map(([x,y])=>F(`M${x} ${y}q10 -60 70 -50q30 -50 90 -20q60 -20 70 40q40 4 30 40h-270q-20 -4 10 -10z`,'#fff')).join('');
  s+=F('M0 1000q240 -260 520 -100q300 -260 620 -20q300 -190 560 40v600h-1700z','#B9D6EC')+F('M330 838q90 -30 190 62q-60 -20 -90 10q-40 -40 -100 -72zM930 800q110 -10 210 80q-60 -14 -100 16q-40 -50 -110 -96z','#fff')+F('M0 1200q400 -130 850 -20t850 -40v400h-1700z','#F1F8FD')+rep(9,i=>G(rep(3,j=>g(`M0 ${-190+j*50}l${46+j*14} 80h${-92-j*28}z`,'#3F8F6A',F(`M10 ${-200+j*50}h90v90h-60z`,'#2F7354')+F(`M0 ${-194+j*50}l22 40q-20 14 -44 0z`,'#fff'))),`translate(${80+i*200} ${1290+(i%3)*22}) scale(${.9+(i%2)*.3})`));
  s+=F('M0 1400h1700v1000h-1700z','#F4F9FD')+rc(0,1500,1700,360,'#6D7584')+rc(0,1500,1700,16,'#C9D3DF')+rc(0,1844,1700,16,'#C9D3DF')+rep(8,i=>rc(i*230+20,1668,130,18,'#FFFDF6'))+F('M0 1900q400 40 850 0t850 20v500h-1700z','#E3EDF7');
  return s+light2('lr',850,900,1500,'#FFFBE8',.35,'#4A5AA0',.16);}
const stove=()=>check2('#FBF0DA','#D98A6A')+oven().replace(/height="1920"/g,'height="2400"');
// red family car, side view, nose to the left. inn = drawn in the windows (car units), wh = wheel angle
const wheel=(x,y,a)=>G(g('M-104 0a104 104 0 1 0 208 0a104 104 0 1 0 -208 0z','#2E2A38')+ci(0,0,56,'#C9CED6')+rep(5,i=>`<path d="M0 0V-46" stroke="#8E99A8" stroke-width="10" transform="rotate(${i*72})"/>`)+ci(0,0,13,'#5A525E'),`translate(${x} ${y}) rotate(${a.toFixed(0)})`);
const sh=(d,f,x='')=>F(d,f)+(x?clipTo(d,x):'')+S(d,INK,8);
const W1='M-276 -258l108 -160q10 -14 30 -14h110v174z',W2='M6 -432h210q30 0 40 24l56 150h-306z';
const car=(wa,inn='')=>sh('M-560 -60q-10 -150 60 -170l190 -26l130 -190q20 -26 60 -26h390q50 0 70 40l70 170q80 10 90 90v130q0 20 -30 20h-1000q-30 0 -30 -38z','#E8453A',F('M-600 -120h1200v200h-1200z','#C4322B'))+sh(W1,'#CDEAF5')+sh(W2,'#CDEAF5')+clipTo(W1+W2,inn)+S(W1,INK,8)+S(W2,INK,8)+S('M-10 -440V-20','#8E1F1A',7)+S('M-560 -110H540','#8E1F1A',6)+ci(-528,-150,30,'#FFF3B0',6)+rc(30,-190,70,14,'#FFFDF6')+sh('M-610 -40h90v44h-90z','#C9CED6')+sh('M500 -40h70v44h-70z','#C9CED6')+sh('M-60 -500h330v34h-330z','#A8683A')+sh('M-30 -580h170v80h-170z','#3D86D3',S('M10 -580v80M96 -580v80','#FFE9A8',12))+sh('M150 -556h110v56h-110z','#F2994A')+wheel(-360,0,wa)+wheel(350,0,wa);
Object.assign(module.exports,{eve,road,stove,car});
