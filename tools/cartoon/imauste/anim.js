// "IMA UŠTE": a Balkan dad never throws away toothpaste. node anim.js bg | node anim.js -> frames.jsonl + v_sfx.json
const L0=require('/home/claude/cast/lib.js'),c=require('/home/claude/cast/cast2.js'),q=require('/home/claude/cast/sets.js'),{person,to}=require('/home/claude/cast/people.js');
const {fs,FPS,cl,ss,lerp,back,K,pose,mir,rep,shadow,F,S,G,H,limb,shape,INK,ell,clipTo}=L0;const {bx,ci,rc,tx,ln,R:RR}=q;
if(process.argv[2]==='bg'){const W=b=>'<body style="margin:0">'+q.wrap2(b),bl=b=>`<filter id="bb"><feGaussianBlur stdDeviation="5"/></filter><g filter="url(#bb)">${b}</g>`;
 fs.writeFileSync('bg_b.html',W(q.bath()));fs.writeFileSync('bg_c.html',W(bl(q.bath()+q.cab(0))));fs.writeFileSync('bg_d.html',W(q.drive()));process.exit();}
const TL=JSON.parse(fs.readFileSync('tl.json')),N=Math.floor(TL.end*FPS),V=L0.voice(TL),{open,spk,wt}=V;
const [Z1,L1,Z2,Z3,Z4,L2,Z5]=TL.lines;
const CATCH=Z1.start-.06,DROPZ=Z1.end+.12,EMP=L1.start-.12,ROLL=L1.end+.18,PL1=ROLL+1.0,SEE=Z2.start-.12,CAR=Z2.end+.4,RUN=CAR+.75,SQ=CAR+1.15,PL2=SQ+.62,OP=Z3.start-.75,SLAPB=Z3.end+.42,SNIP=SLAPB+.5,MIR=SNIP+.85,CUP=Z4.start-.45,FLAT=Z4.end+.12,BR=FLAT+.75,READ=L2.start-.12,LAB=wt(L2,3)-.06,SIL=L2.end+.42,GO=Z5.start-.35,FIN=Z5.end+.1;
const lid=L0.blinks(['m','l','z'],TL.end),bump=(t,a,d)=>t>a&&t<a+d?Math.sin((t-a)/d*Math.PI):0;
// ---- tube: lies on its side, cap on the left at x=0. u = how much is left, lab = big readable label, old = worn print
const foot=(x,y,k,f='#D8432F')=>G(F('M-8 34q-22 -8 -18 -34q4 -26 22 -30q22 2 20 28q-4 14 -2 26q-6 14 -22 10z',f)+[[-17,-42,9],[-1,-46,6.5],[10,-41,5.5],[19,-33,5],[25,-23,4.5]].map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}" fill="${f}"/>`).join(''),`translate(${x} ${y}) scale(${k})`);
function tube(u=1,o={}){const w=90+230*u,h=o.h||52,hh=h*(.35+.65*Math.min(1,u*1.3));const body=`M40 ${-h*.72}Q${40+w*.4} ${-h*.95} ${40+w} ${-hh}V${hh}Q${40+w*.4} ${h*.95} 40 ${h*.72}z`;
 return shape('M0 -26q-6 26 0 52h34v-52z','#3D86D3',S('M10 -30v60M21 -30v60','#2B62A5',5))+shape('M30 -20h14v40h-14z','#D9E3EA')+shape(body,'#F4F1E4',F(`M30 ${h*.28}H${60+w}v${h}H30z`,'#9FD6C6')+F(`M30 ${-h}H${60+w}v${h*.42}H30z`,'#9FD6C6')+S(`M${70+w*.3} ${-h*.5}l24 40l-20 30M${50+w*.62} ${-h*.6}l-14 34l22 40`,'#C9C3AE',5))+(o.plain?'':foot(82,2,.72))+(u>.75?tx('CREAM',52+w*.56,12,30,'#2B62A5'):'')+
 (u<.97?shape(ell(44+w,0,22+22*(1-u),hh+14),'#E3DECB',S(`M${44+w-14} ${-hh*.5}q26 -8 24 ${hh*.6}t-26 ${hh*.3}`,INK,5)):shape(`M${38+w} ${-hh-4}h16v${2*hh+8}h-16z`,'#C9C3AE'));}
const newTube=(f='#3D86D3')=>shape('M0 -24h34v48h-34z','#FFFDF6',S('M11 -26v52M22 -26v52','#C9CED6',5))+shape('M34 -36Q150 -52 290 -56V56Q150 52 34 36z',f,F('M20 6H310v70H20z',q.dark(f,.82)))+tx('MINT',168,16,42,'#FFFDF6')+shape('M288 -60h18v120h-18z','#FFFDF6');
const brush=(p)=>shape('M-14 -8h30l0 196q-15 14 -30 0z','#FF6B5A',F('M4 -12h20v220h-20z','#C9463A'))+shape('M-12 -84h26v80h-26z','#FF6B5A')+shape('M-34 -84h24v64h-24z','#FFFDF6',S('M-34 -68h24M-34 -52h24M-34 -36h24','#8FD6E8',5))+(p?drop(-46,-56,p):'');
const drop=(x,y,k)=>G(shape('M-16 10q-6 -20 10 -22q2 -14 14 -14q-2 10 6 14q16 10 6 24q-18 12 -36 -2z','#FFFFFF',S('M-4 2q8 -6 14 0','#8FD6E8',5)),`translate(${x} ${y}) scale(${k})`);
const star=(x,y,k)=>k<=0?'':F(`M${x} ${y-30*k}q${5*k} ${25*k} ${30*k} ${30*k}q${-25*k} ${5*k} ${-30*k} ${30*k}q${-5*k} ${-25*k} ${-30*k} ${-30*k}q${25*k} ${-5*k} ${30*k} ${-30*k}z`,'#fff',`stroke="${INK}" stroke-width="4"`);
const bin=()=>shape('M-96 -210h192l-22 214h-148z','#8E99A8',F('M30 -220h80v230h-80z','#6D7787')+S('M-50 -190l12 180M0 -190v180M50 -190l-12 180','#6D7787',6))+shape('M-108 -226h216v26h-216z','#A9B3C1');
const foam=k=>k<=0?'':G([[-26,58,20],[-6,68,22],[18,66,21],[34,54,15],[-40,48,13],[4,48,16]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r+4}" fill="${INK}"/>`).join('')+[[-26,58,20],[-6,68,22],[18,66,21],[34,54,15],[-40,48,13],[4,48,16]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join('')+S('M-30 52q6 -8 14 -4M10 60q8 -6 14 0','#BFE3F2',4),`translate(0 0) scale(${k})`);
const lamp=()=>S('M-72 -46q72 -26 144 0',INK,30)+S('M-72 -46q72 -26 144 0','#D8432F',17)+shape(ell(0,-62,30,27),'#C9CED6')+ci(0,-62,18,'#FFF6C2',5);
const mask=()=>S('M-68 26q14 44 34 58M68 26q-14 44 -34 58','#fff',6)+shape('M-52 78q52 -14 104 0q2 32 -52 40q-54 -8 -52 -40z','#8FD6E8',S('M-40 90q40 -8 80 0M-36 102q36 -6 72 0','#5DB0C8',4));
const surgCap=()=>shape('M-84 -26q-8 -84 84 -88q92 4 84 88q-84 -26 -168 0z','#5DB8A8',F('M36 -120h60v110h-60z','#3F9486')+S('M-82 -34q82 -26 164 0','#3F9486',10));
// ---- people
const zP={low:[70,70,20,120,86,-280,60],proud:to('zoran',176,-420,170,.3),brushH:to('zoran',70,-428,232,-.45),hip:[84,54,26,110,84,-290,66],reach:to('zoran',30,-700,182,.1),hold:to('zoran',150,-300,-100,.2),palm:to('zoran',214,-330,-100,.25),cut:to('zoran',60,-360,20,-.3),door:to('zoran',190,-560,176,.25)};
function zoran(t,x,y,k,m,rot=0){const Ls=[Z1,Z2,Z3,Z4,Z5],sp=spk(Ls,t);let R=zP.low,Q=mir(zP.low),o={},e={};
 if(m=='fly'){R=to('zoran',44,-690,182,.12);Q=mir(to('zoran',60,-660,176,.12));o={lid:0,pr:.34,px:0,py:-.7,nod:-.9,brow:1.1,bl:4,mouth:open(Ls,t,t<Z1.start?'O':'grin')};e={hR:t>CATCH?'fist':'open',hL:t>CATCH?'fist':'open',itR:t>CATCH?G(tube(.8),'translate(30 -20) rotate(180) scale(.62)'):'',front:''};}
 else if(m=='see'){R=pose(t,[[0,zP.proud]]);Q=mir(zP.hip);o={lid:lid('z',t,.2),px:K(t,[[0,.7],[Z2.start+.1,-.1]]),turn:.2,brow:K(t,[[0,-.4],[Z2.start,-.9]]),bl:8,tilt:-4+sp*3,nod:sp*.5,mouth:open(Ls,t,'grin')};e={itR:G(brush(.85),'translate(8 -40) rotate(10) scale(.95)'),fR:1};}
 else if(m=='op'){R=pose(t,[[0,zP.cut],[Z3.start-.05,zP.palm,.14],[SLAPB+.12,to('zoran',150,-360,170,.2),.16],[SNIP-.25,to('zoran',84,-314,0,-.3),.14]]);Q=mir(to('zoran',60,-372,20,-.3));o={lid:lid('z',t,.3),px:K(t,[[0,0],[SLAPB+.05,.5],[SNIP,0]]),py:K(t,[[0,.8],[Z3.start,.5],[SNIP,.8]]),nod:.5+sp*.4,brow:1.1,bl:0,mouth:open(Ls,t,'flat'),over:lamp()+mask()};const sc=G(S('M0 0l-14 -96M0 0l14 -96',INK,20)+S('M0 0l-14 -96M0 0l14 -96','#D9E3EA',10)+ci(-16,22,17,'none',10)+ci(16,22,17,'none',10),`rotate(180) scale(1.1)`);
  e={hR:t>Z3.start-.05&&t<SLAPB?'open':'fist',itR:t>=SLAPB&&t<SNIP?G(brush(0),'translate(4 -40)'):'',itL:G(sc,'translate(0 20)'),hL:'fist'};}
 else if(m=='cup'){const op=t>Z4.start-.2;R=pose(t,[[0,zP.hip],[CUP,zP.door,.15]]);Q=mir(zP.hip);o={lid:lid('z',t,.3),px:K(t,[[0,-.8],[Z4.start+.2,-.6]]),turn:-.6,brow:-.5,bl:6,tilt:-3+sp*3*Math.sin(t*9),nod:sp*.4,mouth:open(Ls,t,'smirk')};e={hR:op?'open':'fist'};}
 else{const stop=t>LAB+.25&&t<GO,j=stop||t<BR?0:Math.sin(t*26)*15;R=zP.brushH.slice();R[4]+=j;R[2]+=j;Q=mir(zP.hip);
  o={lid:lid('z',t,K(t,[[0,.35],[LAB+.3,0],[SIL+.35,.12],[GO,.36]])),eyes:0,pr:K(t,[[0,.46],[LAB+.3,.26],[GO,.44]]),px:K(t,[[0,0],[LAB+.3,.0],[SIL,-.95,.3],[SIL+.55,.95,.3],[GO,0]]),py:0,brow:K(t,[[0,-.3],[LAB+.3,-1.2],[GO,.3]]),bl:K(t,[[0,4],[LAB+.3,14],[GO,2]]),tilt:stop?0:Math.sin(t*13)*2,mouth:open(Ls,t,'flat'),over:foam(1)};e={itR:G(brush(0),'translate(-10 -30) rotate(-72) scale(.92)'),front:'R'};}
 return person('zoran',x,y,k,{...o,R,Q,sp,...e,rot,sq:1+.01*Math.sin(t*2.6)});}
const lP={low:[44,30,36,74,88,-136,-4],drop:to('luka',150,-214,-60,.12),pt:to('luka',120,-150,-70,.2),give:to('luka',-120,-260,120,.1),shrug:to('luka',134,-232,-130,.2),rd:to('luka',40,-200,186,-.3)};
function luka(t,x,y,k,m){const Ls=[L1,L2],sp=spk(Ls,t);let R=lP.low,Q=mir(lP.low),o={},e={};
 if(m=='bin'){R=pose(t,[[0,lP.drop],[CATCH+.25,lP.low]]);Q=pose(t,[[0,mir(lP.low)],[CATCH,mir(lP.shrug),.12],[Z1.end,mir(lP.low)]]);o={lid:lid('l',t,K(t,[[0,.4],[CATCH-.1,0]])),pr:K(t,[[0,.46],[CATCH,.3]]),px:.8,py:K(t,[[0,.3],[CATCH,.6]]),turn:.6,brow:K(t,[[0,0],[CATCH-.05,-1.1]]),bl:K(t,[[0,0],[CATCH-.05,12]]),mouth:t<CATCH?'flat':'O'};e={hR:'open',hL:t>CATCH&&t<Z1.end?'open':'fist'};}
 else if(m=='emp'){R=pose(t,[[0,lP.low],[L1.start-.08,lP.pt,.14]]);o={lid:lid('l',t,.4),px:.7,py:.3,turn:.5,brow:.2,nod:sp*.6,tilt:sp*3*Math.sin(t*11),mouth:open(Ls,t,'flat')};e={hR:'point'};}
 else if(m=='op'){const g=ss(Z3.end,SLAPB,t)*(1-ss(SLAPB,SLAPB+.1,t));Q=pose(t,[[0,mir(lP.low)],[Z3.end+.1,mir(to('luka',150,-300,150,.1)),.2],[SLAPB+.1,mir(lP.low)]]);o={lid:lid('l',t,.42),px:K(t,[[0,-.5],[SNIP,0]]),py:K(t,[[0,.4],[SNIP,0]]),turn:-.4,brow:.3,mouth:'flat',over:surgCap()};e={itL:t<SLAPB&&t>Z3.end+.02?G(brush(0),'translate(0 -30)'):'',hL:'fist'};}
 else if(m=='watch'){o={lid:lid('l',t,.35),px:K(t,[[0,.6],[FLAT,0]]),turn:.4,brow:.2,mouth:'flat'};}
 else{const lk=t>FIN+.1;R=pose(t,[[0,lP.rd],[SIL,to('luka',70,-176,150,-.1)]]);Q=mir(to('luka',40,-196,186,-.3));o={lid:lid('l',t,K(t,[[0,.3],[LAB,.1],[SIL,.1],[GO+.2,.42]])),px:K(t,[[0,0],[L2.start-.05,.8],[wt(L2,1),0],[LAB,.8],[FIN+.1,0]]),py:K(t,[[0,.9],[L2.start-.05,-.5],[wt(L2,1),.8],[LAB,-.5],[FIN+.1,0]]),turn:K(t,[[0,0],[L2.start,.5],[wt(L2,1),0],[LAB,.6],[FIN+.1,0]]),brow:K(t,[[0,.4],[LAB,-.6],[GO+.2,.2]]),bl:K(t,[[0,0],[LAB,8],[GO+.2,0]]),nod:sp*.5,tilt:sp*3*Math.sin(t*11),mouth:open(Ls,t,'flat')};e={itR:'',front:'RL',fL:0,over2:1};}
 const s=person('luka',x,y,k,{...o,R,Q,sp,...e,sq:1+.01*Math.sin(t*3.2)});
 return s;}
const mP={hip:[84,44,26,104,78,-302,66],show:to('mira',120,-440,170,.3),low:to('mira',90,-280,20,.2)};
function mira(t,x,y,k){const fl=t>FLAT-.02,R=pose(t,[[0,mP.show],[Z4.start+.2,mP.low]]);
 const o={lid:lid('m',t,K(t,[[0,.12],[CUP+.2,.0],[FLAT-.02,.48]])),px:K(t,[[0,.5],[CUP,.4],[FLAT+.1,0]]),py:K(t,[[0,0],[CUP,-.6],[FLAT+.1,0]]),turn:K(t,[[0,.3],[FLAT+.1,0]]),brow:K(t,[[0,-.4],[CUP+.1,-1],[FLAT,.5]]),bl:K(t,[[0,6],[CUP+.1,12],[FLAT,0]]),mouth:t<CUP?'grin':fl?'flat':'o',tilt:t<CUP?-4:0};
 return person('mira',x,y,k,{...o,R,Q:mir(mP.hip),hR:'fist',itR:G(newTube(),t<Z4.start+.2?'translate(-60 40) rotate(-74) scale(.74)':'translate(10 -20) rotate(80) scale(.74)'),sq:1+.01*Math.sin(t*2.1)});}
// ---- close-ups
function rollShot(t){const u=cl((t-ROLL-.2)/.75),e=u*u*(3-2*u),px=lerp(1240,560,e),sh=Math.sin(t*50)*4*(u>0&&u<1);
 let s=rc(-200,1180,2100,1400,'#58B0C9')+shape('M150 1290h1400q40 0 40 40v330q0 40 -40 40h-1400q-40 0 -40 -40v-330q0 -40 40 -40z','#D9A060',rep(6,i=>S(`M110 ${1345+i*62}q400 -30 800 0t760 0`,'#B87C40',5)));
 s+=G(tube(lerp(1,.16,e),{h:60}),`translate(470 ${1480+sh}) scale(2.0)`);
 // brush waits under the nozzle
 s+=G(brush(0),`translate(300 1560) scale(1.7)`);
 const d=t-PL1;if(d>-.25)s+=drop(d<0?440:lerp(440,232,cl(d/.2)),d<0?1482:lerp(1482,1462,cl(d/.2)),d<0?lerp(.2,1.1,(d+.25)/.25):1.1);
 s+=G(shape('M-46 -250h92v500h-92z','#E8B878',F('M14 -260h50v520h-50z','#C98F50'))+shape('M-22 -330h44v84h-44z','#D8432F')+shape('M-22 246h44v84h-44z','#D8432F'),`translate(${px} ${1480+sh}) rotate(${sh*.4})`);
 s+=S(`M${px+30} ${1100+sh}L${px+1420} 0`,INK,146)+S(`M${px+30} ${1100+sh}L${px+1420} 0`,'#E8B189',126)+H('fist',px+6,1120+sh,14,'#E8B189',3)+S(`M${px+30} ${1870+sh}L${px+1460} 2560`,INK,146)+S(`M${px+30} ${1870+sh}L${px+1460} 2560`,'#E8B189',126)+H('fist',px+6,1850+sh,166,'#E8B189',3,1);
 return s+(d>0&&d<.4?rep(6,i=>{const a=i*Math.PI/3+.4,r=60+d*180;return ln(`M${232+Math.cos(a)*r} ${1450+Math.sin(a)*r}l${Math.cos(a)*30} ${Math.sin(a)*30}`,'#fff',10);}):'');}
function carShot(t){const u=t-CAR,cx=u<RUN-CAR-.35?1900:lerp(1900,860,ss(RUN-.35,SQ+.25,t)),b=bump(t,SQ-.13,.16)*46+bump(t,SQ+.09,.18)*46,wh=-(1900-cx)/110*57.3,flat=t>SQ;
 let s=G(tube(flat?.1:.16,{h:flat?14:38}),`translate(470 ${flat?1748:1730}) scale(1.35)`);
 const wheel=(x,bb)=>G(shape(ell(0,0,104,104),'#2E2A38')+shape(ell(0,0,56,56),'#C9CED6')+rep(5,i=>S('M0 0V-46','#8E99A8',10,`transform="rotate(${i*72})"`))+ci(0,0,13,'#5A525E'),`translate(${x} ${1660-bb}) rotate(${wh.toFixed(0)})`);
 // the front wheel goes over the tube
 const z=t>SQ+.2;
 s+=shadow(cx+60,1764,560,.25)+G(shape('M-560 -60q-10 -150 60 -170l190 -26l130 -190q20 -26 60 -26h390q50 0 70 40l70 170q80 10 90 90v130q0 20 -30 20h-1000q-30 0 -30 -38z','#E8453A',F('M-600 -120h1200v200h-1200z','#C4322B'))+shape('M-276 -258l108 -160q10 -14 30 -14h110v174z','#CDEAF5')+shape('M6 -432h210q30 0 40 24l56 150h-306z','#CDEAF5')+S('M-10 -440V-20','#8E1F1A',7)+S('M-560 -110H540','#8E1F1A',6)+ci(-528,-150,30,'#FFF3B0',6)+rc(30,-190,70,14,'#FFFDF6')+shape('M-610 -40h90v44h-90z','#C9CED6')+shape('M500 -40h70v44h-70z','#C9CED6')+tx('IMA 017',-250,-40,30,'#FFFDF6'),`translate(${cx} ${1660-b*.6}) rotate(${(b*.05).toFixed(2)})`);
 // Zoran leans out of the window
 const la=ss(SQ+.22,SQ+.42,t),zx=cx-150-la*10,zy=1660-b*.6-250;const o={lid:la>.5?.05:.4,px:-.9,py:la>.5?.9:.1,turn:-.8,nod:la*.6,brow:.6,bl:4,mouth:t>PL2?'grin':'smirk',tilt:-la*22};
 s+=la<.05?clipTo(`M${cx-276} ${1660-258-b*.6}l108 -160q10 -14 30 -14h110v174z`,G(c.dadHead(o),`translate(${zx+30} ${zy-50}) scale(.95)`)):G(c.dadHead(o),`translate(${zx} ${zy-40+la*40}) rotate(${-la*24}) scale(1.05)`);
 if(la>=.05){const hx=lerp(zx,430,la),hy=lerp(zy,1390,la);s+=S(`M${zx+40} ${zy+110}Q${zx-110} ${zy+170} ${hx+10} ${hy}`,INK,58)+S(`M${zx+40} ${zy+110}Q${zx-110} ${zy+170} ${hx+10} ${hy}`,'#E8B189',44)+G(brush(0),`translate(${hx-30} ${hy+34}) rotate(-96) scale(-1.1 1.1)`)+H('fist',hx+10,hy-4,70,'#E8B189',1.3);
  s+=shape(`M${cx-60} ${1660-262-b*.6}h70v26h-70z`,'#E8453A');}
 s+=wheel(cx-360,b)+wheel(cx+350,0);
 const d=t-SQ-.02;if(d>0&&t<PL2){const v=cl(d/(PL2-SQ-.02));s+=drop(lerp(470,316,v),lerp(1740,1378,v)-Math.sin(v*Math.PI)*260,.75);}else if(t>=PL2)s+=drop(316,1380,.62);
 if(t>PL2&&t<PL2+.4)s+=star(270,1300,Math.sin((t-PL2)/.4*Math.PI)*1.6);
 return s;}
const TAB=()=>shape('M120 1560h1460l60 600h-1580z','#CFEDE6',F('M1200 1540h460v640h-400z','#A5D3CA')+S('M120 1600h1470','#A5D3CA',8));
function opShot(t){const cut=ss(SNIP,SNIP+.12,t);let s=zoran(t,760,1960,1.28,'op')+luka(t,1190,1900,1.45,'op')+TAB();
 s+=G(shape('M-240 -70h480v150h-480z','#FFFDF6')+(cut<1?G(tube(.1,{h:26}),'translate(-100 4) scale(1.25)'):G(tube(.02,{h:26}),'translate(-130 4) scale(1.1)')+G(shape(ell(0,0,40,34),'#E3DECB',S('M-14 -10q22 -8 20 12t-20 6',INK,5)),'translate(150 6)')),'translate(700 1690)');
 if(t>SNIP-.22&&t<SNIP+.5){const a=Math.abs(Math.cos((t-SNIP)*17))*16+2;s+=''+G([-1,1].map(k=>G(S('M0 40V170',INK,22)+S('M0 40V170','#D9E3EA',12)+S(ell(k*18,16,17,20),INK,16)+S(ell(k*18,16,17,20),'#D8432F',8),`rotate(${k*a} 0 60)`)).join(''),'translate(872 1580) rotate(24)')+H('fist',868,1566,0,'#E8B189',1.25);}
 // darkness with the headlamp beam
 const lx=760,ly=1960-(508+62)*1.28;s+=`<defs><radialGradient id="hb" gradientUnits="userSpaceOnUse" cx="740" cy="1440" r="640"><stop offset="0" stop-color="#101436" stop-opacity="0"/><stop offset=".55" stop-color="#101436" stop-opacity=".1"/><stop offset="1" stop-color="#101436" stop-opacity=".74"/></radialGradient></defs><rect x="-900" y="-400" width="3500" height="3300" fill="url(#hb)"/>`+F(`M${lx-20} ${ly}L380 1760H1080L${lx+20} ${ly}z`,'#FFF6C2','opacity=".26"')+`<circle cx="${lx}" cy="${ly}" r="44" fill="#FFF6C2" opacity=".55"/>`;
 // heart monitor
 const m=[[0,0],[30,0],[42,-46],[56,40],[68,-10],[80,0]],per=.72,ph=((t-OP)%per)/per;let M_=bx(1010,1010,350,230,'#4A5568',14)+rc(1034,1034,302,160,'#0F2A24')+S('M1034 1120'+rep(4,i=>`h24l12 -46l16 86l12 -40h12`),'#4BE08A',7)+rc(1034+ph*302,1034,60,160,'#0F2A24')+ci(1060,1218,9,'#FF4A3D')+tx('♥',1310,1078,34,ph<.3?'#FF6B5A':'#7A2A2A');
 return s+G(M_,'translate(222 196) scale(.85)');}
const CABF=['#3D86D3','#D8432F','#3F9A6A','#F2994A','#8E5FC0','#2F9FA6'];
const stock=t=>{const [x,y,w,h]=q.CAB;return rep(3,j=>rc(x,y+h/3*(j+1)-14,w,14,'#FFFDF6')+rep(10,i=>G(newTube(CABF[(i*2+j)%6]),`translate(${x+26+i*43} ${y+h/3*(j+1)-16}) rotate(-90) scale(${(.36+(i%3)*.0).toFixed(2)} .5)`)));};
function room(t,m){let s='';
 if(m=='a'){const fall=cl((t-.0)/Math.max(.2,CATCH)),fx=t<CATCH?lerp(2150,1560,Math.pow(cl(t/CATCH),.8)):t<DROPZ?1560-Math.sin((t-CATCH)*2)*6:1560,fy=t<CATCH?1500-Math.sin(cl(t/CATCH)*Math.PI)*90:t<DROPZ?1500+Math.sin((t-CATCH)*7)*8:lerp(1500,1905,cl((t-DROPZ)/.13)**2);
  s+=q.cab(0)+shadow(560,1804,110)+luka(t,560,1800,1.3,'bin')+shadow(890,1890,120)+G(bin(),'translate(890 1886)')+(t<CATCH?G(tube(.8),`translate(${lerp(770,850,fall)} ${lerp(1500,1560,fall*fall)}) rotate(${lerp(-10,50,fall).toFixed(0)}) scale(.72)`):'')+shadow(1240,1910,300,.22)+zoran(t,fx,fy,1.15,'fly',-86);
  if(t>=CATCH&&t<DROPZ)s+=rep(7,i=>ln(`M${1640+(i%3)*50} ${1360+i*42}h${170+(i%2)*90}`,'#fff',11));
  if(t>DROPZ+.12&&t<DROPZ+.5)s+=rep(8,i=>{const v=t-DROPZ-.12;return `<circle cx="${1240+(i-3.5)*(90+v*160)}" cy="${1890-v*70}" r="${34*(1-v*2.2)}" fill="#fff" opacity=".85"/>`;});}
 if(m=='l')s+=luka(t,560,1800,1.3,'emp')+G(bin(),'translate(890 1886)');
 if(m=='z')s+=zoran(t,850,1860,1.2,'see');
 if(m=='m'){const u=t-MIR;s+=mira(t,lerp(150,560,back(0,.4,u)),1830,1.2)+rep(4,i=>star([700,770,640,800][i],[1040,1180,1130,1080][i],Math.sin(cl((u-.35-i*.09)/.5)*Math.PI)*1.6));}
 if(m=='c'){const o=back(CUP+.1,CUP+.34,t);s+=q.cab(o,stock(t))+shadow(470,1834,130)+mira(t,470,1830,1.14)+shadow(1230,1864,150)+zoran(t,1230,1860,1.14,'cup')+rep(7,i=>star(670+(i*173)%370,540+(i*97)%340,Math.sin(cl((t-CUP-.3-i*.1)/.45)*Math.PI)*1.5));}
 if(m=='f')s+=mira(t,560,1830,1.2);
 if(m=='h'){s+=q.cab(0)+shadow(1010,1864,150)+zoran(t,1010,1860,1.2,'br')+shadow(620,1884,105)+luka(t,620,1880,1.3,'read');
  // the old tube, held in both hands under his eyes
  const lx=620,ly=1880-196*1.3;s+=G(tube(.8),`translate(${lx-118} ${ly+4}) scale(.78)`)+H('fist',lx-58,ly+14,150,'#F5CCA9',.95)+H('fist',lx+66,ly+14,-150,'#F5CCA9',.95,1);}
 return s;}
function labelShot(t){const z=1+(t-LAB)*.03;return rc(-200,-200,2200,2900,'#FFD66B')+rep(16,i=>F(`M850 1240L${850+Math.cos(i*Math.PI/8+.1)*2000} ${1240+Math.sin(i*Math.PI/8+.1)*2000}L${850+Math.cos(i*Math.PI/8+.28)*2000} ${1240+Math.sin(i*Math.PI/8+.28)*2000}z`,'#FFE79A'))+G(shape('M-560 -130h70v260h-70z','#3D86D3',S('M-544 -130v260M-522 -130v260M-502 -130v260','#2B62A5',8))+shape('M-490 -190Q0 -240 560 -230V230Q0 240 -490 190z','#F4F1E4',F('M-600 120H700v200H-600z','#9FD6C6')+F('M-600 -300H700v160H-600z','#9FD6C6')+S('M-420 -190l40 60l-30 50M300 -220l-30 70l40 60M420 220l-40 -60','#C9C3AE',10))+tx('FOOT',80,-8,150,'#D8432F')+tx('CREAM',80,104,120,'#2B62A5')+foot(-330,20,2.1)+H('fist',-250,240,176,'#F5CCA9',2.7)+H('fist',400,250,-176,'#F5CCA9',2.7,1),`translate(850 1230) rotate(-5) scale(${(.86*z*back(LAB,LAB+.14,t)).toFixed(3)})`);}
const SH=[[0,'b',960,1430,.98,1010,.02,'a'],[EMP,'c',700,1500,1.75,940,.03,'l'],[ROLL,'c',760,1470,.92,980,.03,'roll'],[SEE,'c',920,1330,2.0,960,.05,'z'],[CAR,'d',740,1440,.98,1010,.02,'car'],[OP,'c',900,1400,1.1,960,.04,'op'],[MIR,'c',640,1230,1.35,960,.03,'m'],[CUP-.05,'b',850,1015,1.04,960,.0,'c'],[FLAT,'c',580,1230,1.75,960,.05,'f'],[BR,'b',890,1400,1.12,960,.03,'h'],[LAB-.02,'c',850,1230,.98,960,0,'lab'],[SIL,'c',1000,1300,1.85,960,.05,'h'],[FIN,'b',890,1400,1.12,960,.03,'h']];
const CP=L0.caps(TL),out=fs.createWriteStream('frames.jsonl');
const tag=(t,a,b,txt,y=510)=>{if(t<a||t>=b)return'';const p=back(a,a+.16,t),w=txt.length*46+90;return `<g transform="translate(540 ${y}) rotate(-2) scale(${p.toFixed(3)})"><rect x="${-w/2}" y="-66" width="${w}" height="132" rx="30" fill="#FFE14D" stroke="${INK}" stroke-width="10"/><text y="22" text-anchor="middle" font-family="Unbounded" font-weight="800" font-size="60" fill="${INK}">${txt}</text></g>`;};
for(let f=0;f<N;f++){const t=f/FPS,[t0,bg,cx,cy,sc,py,push,k]=L0.cam(SH,t),z=sc*(1+push*(t-t0));let sx=0,sy=0;const Q=(a,d,n)=>{if(t>=a&&t<a+d){const e=1-(t-a)/d;sx+=Math.sin(t*95)*n*e;sy+=Math.cos(t*80)*n*e;}};Q(CATCH,.3,20);Q(DROPZ+.12,.4,28);Q(SQ,.3,24);Q(SLAPB,.2,12);Q(SNIP+.05,.2,10);Q(LAB,.25,14);
 const b=k=='roll'?rollShot(t):k=='car'?carShot(t):k=='op'?opShot(t):k=='lab'?labelShot(t):room(t,k);
 let s=G(`<image href="bg_${bg}.png" x="0" y="0" width="1700" height="2400"/>`+b,`translate(${(540+sx).toFixed(1)} ${(py+sy).toFixed(1)}) scale(${z.toFixed(4)}) translate(${-cx} ${-cy})`);
 if(t>PL1+.05&&t<SEE)s+=L0.word('plip',250,830,-8,84,back(PL1+.05,PL1+.17,t));if(t>PL2&&t<OP)s+=L0.word('plip',200,740,-8,64,back(PL2,PL2+.12,t));if(t>SNIP&&t<MIR)s+=L0.word('snip',400,1080,-7,80,back(SNIP,SNIP+.1,t));if(t>SQ&&t<SQ+.4)s+=L0.burst(330,1120,back(SQ,SQ+.12,t)*1.4,-8,'SPLAT',48);
 s+=L0.title(['A Balkan dad never','throws away toothpaste'])+L0.dict(t,Z1.start+.1,EMP,'IMA UŠTE',"There's some left.","Also: there isn't.",595,122,900,46)+tag(t,CAR+.02,OP,'DAY 12')+tag(t,OP+.02,MIR-.02,'DAY 20')+L0.caption(CP,t);
 out.write(JSON.stringify(s)+'\n');}
out.end();
const br=[];for(let x=BR+.05;x<LAB+.2;x+=.24)br.push(['scrub',+x.toFixed(2),.8]);for(let x=GO;x<TL.end-.1;x+=.24)br.push(['scrub',+x.toFixed(2),1]);
const mon=[];for(let x=OP+.1;x<MIR-.1;x+=.72)mon.push(['beep',+x.toFixed(2)]);
fs.writeFileSync('v_sfx.json',JSON.stringify({bpm:132,bed:.32,end:LAB-.02,trombone:FIN+.05,mute:[[CATCH-.02,CATCH+.12],[OP-.05,MIR]],events:[['whoosh',.05],['clap',CATCH],['pop',Z1.start+.1],['slam',DROPZ+.12],['whoosh',ROLL+.2],['creak',ROLL+.35],['drip',PL1+.15,.55],['shine',Z2.end],['motor',CAR+.25,1.3],['splat',SQ],['boing',SQ+.1],['drip',PL2,.4],...mon,['clap',SLAPB],['snip',SNIP],['snip',SNIP+.18],['whoosh',MIR],['shine',MIR+.35],['creak',CUP],['shine',CUP+.3],['tock',FLAT+.2,1150],['tock',FLAT+.5,1500],...br,['pop',LAB],['tock',SIL+.1,1150],['tock',SIL+.55,1500]]}));
console.log('frames',N,'cover',((Z1.start+.1+EMP)/2).toFixed(2));SH.forEach(x=>console.log(x[0].toFixed(2),x[7],x[1]));
