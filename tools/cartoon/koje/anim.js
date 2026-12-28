// "KOJ E?": the doorbell. node anim.js bg | node anim.js
const L0=require('/home/claude/cast/lib.js'),c=require('/home/claude/cast/cast2.js'),q=require('/home/claude/cast/sets.js'),P=require('/home/claude/cast/people.js'),{tag,drop,star,run}=require('/home/claude/cast/kit.js');
const {fs,cl,ss,lerp,back,K,rep,shadow,F,S,G,H,shape,limb,INK,ell,clipTo}=L0;const {bx,ci,rc,tx,ln,R:RR}=q;
if(process.argv[2]==='bg'){const W=b=>'<body style="margin:0">'+q.wrap2(b);fs.writeFileSync('bg_l.html',W(q.entry()));fs.writeFileSync('bg_m.html',W(`<filter id="bb"><feGaussianBlur stdDeviation="5"/></filter><g filter="url(#bb)">${q.entry()}</g>`));process.exit();}
const TL=JSON.parse(fs.readFileSync('tl.json')),V=L0.voice(TL),{wt}=V;P.init(TL);const act=(...a)=>P.act(V,...a);
const [M1,Z1,R1,V1]=TL.lines;
const DD=.08,NOD=Z1.end+.1,CLK=NOD+.5,FALL=CLK+.35,DOWN=FALL+.55,PH=DOWN+.45,SIT=PH+.75,FLAP=R1.start-.5,FEET=R1.end+.3,KEY=FEET+1.95,OPEN=V1.start-.42,LOOKV=V1.end+.05,DD2=V1.end+.75,DROP=DD2+.42,FLAT=DROP+.32;
const bump=(t,a,d)=>t>a&&t<a+d?Math.sin((t-a)/d*Math.PI):0;
const dark=t=>t<CLK?0:t<OPEN+.1?.46:.46*(1-ss(OPEN+.1,OPEN+.35,t));
// ---- front door: DX..DX+DW, bottom 1340
const DX=1060,DY=470,DW=330;
const leaf=()=>bx(DX,DY,DW,870,'#3D6FB5',4)+bx(DX+34,DY+40,DW-68,250,'#5486CC',4)+bx(DX+34,DY+440,DW-68,390,'#5486CC',4)+bx(DX+80,DY+345,DW-160,48,'#E8C15A',6)+ci(DX+36,DY+400,15,'#FFE08A')+rc(DX+30,DY+424,12,20,'#2A2A3A')+ci(DX+DW/2,DY+150,12,'#2A2A3A');
function door(t){const o=back(OPEN,OPEN+.3,t),op=t>=OPEN;let s=bx(DX-24,DY-24,DW+48,910,'#FFF6E3',4);if(op)s+=rc(DX,DY,DW,870,'#8FB8E8')+rc(DX,DY+620,DW,250,'#F4F9FD')+rep(16,i=>`<circle cx="${DX+20+(i*83)%300}" cy="${DY+((i*131+t*90)%620)}" r="${4+i%3}" fill="#fff"/>`);
 s+=op?G(leaf(),`translate(${DX+DW} 0) scale(${(1-1.38*cl(o,0,1.1)).toFixed(3)} 1) translate(${-DX-DW} 0)`):leaf();return s;}
// ---- props
const remote=()=>shape('M-16 -52h32v96h-32z','#2E2A38')+ci(0,-38,6,'#FF4A3D',0)+[-18,0,18].map(y=>ci(-6,y,4,'#A9B3C1',0)+ci(7,y,4,'#A9B3C1',0)).join('');
const plate=()=>shape(ell(0,0,56,14),'#FFFDF6')+shape('M-34 -4q34 -40 68 0z','#D79A52');
const pot=()=>S('M-104 -70h-26v26h26M104 -70h26v26h-26',INK,14)+S('M-104 -70h-26v26h26M104 -70h26v26h-26','#FFE08A',5)+shape('M-104 -92h208l-8 98q-96 26 -192 0z','#D8432F',F('M40 -100h80v120h-96z','#A92F22')+rep(5,i=>ci(-80+i*36,-46,9,'#FFF3DC',0)))+shape(ell(0,-92,104,22),'#F2A33A')+F(ell(-40,-94,14,6),'#5E8C3A')+F(ell(24,-90,16,6),'#C2431F')+F(ell(58,-95,10,5),'#5E8C3A');
const steam=t=>S([-40,0,40].map((x,i)=>`M${x} -130q${(-14*Math.cos(t*4+i)).toFixed(0)} -22 0 -44t0 -40`).join(''),'#fff',9,'opacity=".8"');
const phone=on=>shape('M-24 -44h48v88h-48z','#20202E')+F('M-17 -36h34v72h-34z',on?'#7FE0C0':'#3A6A5E');
// ---- the family lying on the floor: feet to the right, towards the door
const lie=(t,kind,x,y,k,d)=>act(d.ls||[],t,kind,x,y,k,{rot:-88,noblink:0,...d});
function floorRow(t,o={}){const fall=(i)=>FALL+i*.13,lk=t>LOOKV||t>OPEN+.3;const p=t<OPEN?{px:.9,py:0}:{px:.7,py:-.2};
 const it=[['mira',1330,1500,1.12,0],['luka',1130,1650,1.2,1],['zoran',1440,1840,1.15,2]];
 return it.map(([kd,x,y,k,i])=>{const z=kd=='zoran',ph=z&&t>PH&&t<SIT+.6,b=z?bump(t,SIT-.18,.36)*120:0;return shadow(x-300*k,y+70,300*k,.3)+(z&&t>PH-.1&&t<SIT+.02?G(phone(Math.sin(t*22)>-.3),`translate(${x-250} ${y-96+Math.sin(t*90)*5}) rotate(80) scale(1.2)`)+(t<SIT?`<circle cx="${x-250}" cy="${y-96}" r="150" fill="#9FFFE0" opacity="${(.18+.1*Math.sin(t*22)).toFixed(2)}"/>`:''):'')+
  lie(t,kd,x,y-b,k,{px:ph&&t<SIT?[[0,-.3]]:t>FEET-.2?[[0,.0]]:[[0,0],[DOWN+.2,.4]],py:t>OPEN+.25?.9:.7,lid:t>OPEN+.25?0:.03,noblink:t>OPEN,pr:t>OPEN+.25?.4:.3,brow:-1.1,bl:12,mouth:t>OPEN+.25?'wobble':ph?'teeth':'flat',R:kd=='luka'?[70,-90,20]:[100,-300,60],L:kd=='luka'?[70,-90,20]:[100,-300,60],...(o[kd]||{})});}).join('');}
function shotA(t){ // the freeze
 const fz={lid:0,noblink:1,pr:.28,brow:-1.1,bl:13},e=(a,b)=>t<DD+.12?a:b;
 let s=door(t)+shadow(420,1784,140)+act([M1],t,'mira',430,1780,1.18,{...fz,px:[[0,.2],[DD+.1,.9]],turn:[[0,0],[DD+.1,.7]],mouth:[[0,'smile'],[DD+.1,'o'],[NOD,'flat']],L:[[0,[150,-380,120,.2]]],R:[[0,[78,-302,66]],[M1.start-.12,[70,-440,190,-.4]],[M1.end+.3,[78,-302,66]]],itL:G(plate(),'translate(-10 -20)'),hL:'fist',hR:'open',front:t>M1.start-.1&&t<M1.end+.3?'R':'',tilt:t>NOD&&t<CLK?Math.sin((t-NOD)*22)*5:0})
  +shadow(1010,1864,100)+act([],t,'luka',1010,1860+(t<DD?0:0),1.2,{...fz,px:[[0,-.2],[DD+.1,.8]],py:[[0,0],[NOD-.4,-.5]],turn:[[0,0],[DD+.1,.6]],mouth:'O',R:[120,-300,186,.2],L:[90,-150,40],hR:'open',hL:'open',rot:0})
  +shadow(720,1914,150)+act([Z1],t,'zoran',720,1910,1.2,{...fz,px:[[0,0],[DD+.1,.9],[Z1.start-.1,-.8],[NOD,.6]],turn:[[0,0],[DD+.1,.7],[Z1.start-.1,-.6]],mouth:[[0,'grin'],[DD+.1,'O'],[Z1.start-.1,'flat']],R:[[0,[70,-420,196,-.4]],[NOD+.2,[150,-330,150,.2]]],L:[86,-280,60],itR:t>NOD?G(remote(),'translate(0 -30) rotate(170)'):G(shape('M-30 -30q30 -26 60 0l-8 46q-22 12 -44 0z','#D79A52',S('M-18 -20l10 12M4 -26l10 12','#A86A2C',5)),'translate(0 -40)'),front:'R'});
 return s;}
function fallShot(t){let s=door(t);const it=[['mira',400,1780,1.18,0],['luka',1010,1860,1.2,1],['zoran',720,1910,1.2,2]];return s+it.map(([k,x,y,z,i])=>{const u=Math.pow(cl((t-FALL-i*.12)/.24),2);return act([],t,k,x+u*260,y+u*20,z,{rot:-88*u,lid:0,noblink:1,pr:.28,px:.6,brow:-1.1,bl:13,mouth:'o',R:u>0?[150,-330,176,.2].map((v,j)=>k=='luka'?[130,-260,176,.2][j]:v):undefined,L:u>0?[150,-330,176,.2].map((v,j)=>k=='luka'?[130,-260,176,.2][j]:v):undefined,hR:'open',hL:'open'});}).join('');}
// ---- letterbox close-up
function flapShot(t){const o=back(FLAP+.12,FLAP+.34,t),sp=V.spk([R1],t);let s=rc(-300,-300,2300,3000,'#3D6FB5')+bx(100,300,1500,560,'#5486CC',10)+bx(100,1560,1500,900,'#5486CC',10)+ln('M850 -300V260','#2F5A98',10);
 s+=bx(330,1010,1040,340,'#E8C15A',24)+ci(380,1060,14,'#B8923A')+ci(1320,1060,14,'#B8923A')+ci(380,1300,14,'#B8923A')+ci(1320,1300,14,'#B8923A');
 const H_=lerp(4,210,cl(o,0,1.05)),y0=1180-H_/2+6,clip=`M430 ${y0}h840v${H_}h-840z`;
 const px=K(t,[[0,-.9],[R1.start-.05,.1],[wt(R1,3),.2]]),py=K(t,[[0,-.2],[R1.start+.2,.9]]);
 s+=F(clip,'#1A1430')+clipTo(clip,G(c.ratkaHead({px,py,lid:K(t,[[0,.15],[R1.end-.2,.4]]),pr:.5,brow:K(t,[[0,-.3],[R1.end-.3,.9]]),bl:4,turn:0,nod:sp*.4}),`translate(850 ${1196+sp*8}) scale(4.4)`))+S(clip,INK,12);
 s+=G(bx(430,-90,840,96,'#F6D77A',10)+(o>.5?tx('POST',850,-24,46,'#A8803A'):''),`translate(0 ${y0}) scale(1 ${lerp(-1.9,.5,cl(o)).toFixed(3)})`).replace('scale(1 -','scale(1 -');
 return s;}
// ---- six feet slide out of sight behind the wall
const legs=(kind,x,y,o)=>{const u={m:['#F3C9A5',34,'#FF8FB0',1.25,'slip'],l:['#F5CCA9',30,'#D8352F',1.2,'shoe'],z:['#2C4C8C',74,'#8A5A38',1.5,'slip']}[kind];return [0,1].map(i=>{const X=x-(o[i]||0),Y=y+i*(kind=='z'?92:70);return limb(`M-900 ${Y}H${X}`,u[1],u[0])+(kind=='z'?limb(`M${X-10} ${Y}h22`,40,'#FFFDF6'):kind=='l'?limb(`M${X-24} ${Y}h20`,34,'#FFFDF6'):'')+G(u[4]=='slip'?shape('M-30 0q-6 -30 24 -32h26q22 4 26 32z',u[2]):shape('M-22 -28h32q8 10 26 12q14 6 10 16h-68z',u[2],F('M-28 -7h90v10h-90z','#FFFDF6')),`translate(${X+16} ${Y+4}) rotate(${-90+(i?6:-6)}) scale(${u[3]*1.3})`);}).join('');};
function feetShot(t){const sl=(i,d=1)=>{const a=FEET+.42+i*.2;return ss(a,a+.34,t)*900;};const tw=(i)=>t>FEET&&t<FEET+.4?Math.sin(t*40+i)*5:0;
 return door(t)+legs('m',900,1470,[sl(0)+tw(0),sl(1)+tw(1)])+legs('l',1010,1640,[sl(2)+tw(2),sl(3)+tw(3)])+legs('z',940,1800,[sl(4)+tw(4),sl(5)+tw(5)])+bx(-600,-100,900,2700,'#F2A277',4)+rep(5,i=>rc(-560+i*170,-100,80,2700,'#EC9568'))+bx(286,-100,34,2700,'#FFF6E3',4);}
function openShot(t){const down=t>=DROP,u=Math.pow(cl((t-DROP)/.26),2),vx=1090,vy=1700,sp=V.spk([V1],t);
 let s=door(t);const near=t>OPEN+.02;
 const fl=floorRow(t,{});
 let v='';if(near){const enter=ss(OPEN+.05,OPEN+.4,t);
  if(!down||u<1){v=shadow(vx,vy+4,150)+act([V1],t,'vera',vx+u*150,lerp(1480,vy,enter)+u*430,lerp(1.0,1.28,enter),{rot:-88*u,px:[[0,-.7],[DD2,.8]],py:[[0,.7],[DD2,-.1]],turn:[[0,-.6],[DD2,.8]],lid:[[0,.25],[LOOKV,.35],[DD2,0]],pr:[[0,.46],[DD2,.26]],brow:[[0,.5],[DD2,-1.1]],bl:[[0,2],[DD2,12]],mouth:[[0,'flat'],[LOOKV,'frown'],[DD2,'o']],R:[100,-140,60,-.1],L:[100,-140,60,-.1],front:'RL'});}
  else v=shadow(860,2226,420,.3)+act([],t,'vera',1240,2130,1.28,{rot:-88,px:.7,py:0,lid:0,noblink:1,pr:.28,brow:-1.1,bl:12,mouth:t>FLAT+.4?'flat':'o',R:[40,-500,182,.1],L:[80,-150,40],hR:'open',front:'R'});
  // the pot never tilts
  const px=down?lerp(vx,500,u):vx,py=down?lerp(vy-128*1.28,2130,u):lerp(1480-128,vy-128*1.28,enter);v+=G((down?steam(t):'')+pot(),`translate(${px.toFixed(0)} ${py.toFixed(0)}) scale(1.16)`)+(down?'':H('fist',px-140,py-60,-60,'#F2C6A0',1.2)+H('fist',px+140,py-60,60,'#F2C6A0',1.2,1));}
 if(down)return s+G(fl,'translate(-330 90)')+v;return s+v+(near&&t<DD2?F(`M${DX} 1340L560 2300H1500L${DX+DW} 1340z`,'#FFF6D0','opacity=".22"'):'')+G(fl,'translate(-330 90)');}
const eyesGlow='';
function scene(t,k){let s=k=='a'?shotA(t):k=='fall'?fallShot(t):k=='row'?door(t)+G(floorRow(t),'translate(-60 0)'):k=='flap'?flapShot(t):k=='feet'?feetShot(t):openShot(t);
 const d=dark(t);if(d>.01&&k!='flap')s+=`<rect x="-900" y="-400" width="3500" height="3300" fill="#141A48" opacity="${d.toFixed(3)}"/>`;if(k=='flap')s+=`<rect x="-900" y="-400" width="3500" height="3300" fill="#141A48" opacity=".38"/>`;return s;}
const SH=[[0,'l',760,1300,1.02,960,.02,'a'],[M1.start-.1,'m',500,1130,1.7,960,.03,'a'],[Z1.start-.1,'m',660,1390,1.5,960,.03,'a'],[FALL-.02,'l',820,1390,1.0,960,.0,'fall'],[DOWN+.02,'m',780,1480,1.12,960,.03,'row'],[FLAP,'m',850,1180,.98,960,.04,'flap'],[FEET,'l',820,1420,1.0,960,.02,'feet'],[KEY,'l',800,1400,1.0,960,.02,'open'],[LOOKV,'m',560,1600,1.35,960,.04,'open'],[DD2-.02,'l',800,1400,1.02,960,.0,'open'],[DROP,'l',800,1455,1.02,960,.0,'open']];
const over=(t,k)=>{let s='';const dd=(a)=>t>a&&t<a+.75?L0.word('DING',320,560,-8,120,back(a,a+.1,t))+(t>a+.2?L0.word('DONG',760,620,6,120,back(a+.2,a+.3,t)):''):'';s+=dd(DD)+dd(DD2);
 if(t>CLK&&t<CLK+.35)s+=L0.word('click',540,900,-5,80,back(CLK,CLK+.1,t));if(t>PH&&t<SIT)s+=L0.word('RIIING',540,640+Math.sin(t*60)*8,-6,86,back(PH,PH+.1,t));if(t>SIT+.05&&t<FLAP)s+=L0.word('mmmmf',760,1370,4,64,back(SIT+.05,SIT+.2,t));if(t>KEY+.1&&t<OPEN)s+=L0.word('clack',760,800,6,80,back(KEY+.1,KEY+.2,t));
 return s+L0.title(['When the doorbell rings','in a Balkan home'])+L0.dict(t,M1.start+.02,Z1.start-.1,'KOJ E?','Who is it?','Also: nobody move.',595,150,860,46);};
run({TL,SH,scene,over,shakes:[[DD,.35,18],[FALL+.24,.18,16],[FALL+.36,.18,18],[FALL+.5,.3,30],[SIT,.2,14],[DD2,.3,16],[DROP+.26,.35,26]]});
fs.writeFileSync('v_sfx.json',JSON.stringify({bpm:120,bed:.3,end:CLK,trombone:FLAT+.35,mute:[[DD,M1.start-.05]],events:[['ding',DD],['tock',M1.start-.35,1150],['pop',M1.start+.02],['step',CLK,.8],['whoosh',FALL],['slam',FALL+.24],['slam',FALL+.36],['thud',FALL+.5],['ring',PH,.72],['whoosh',SIT-.18],['thud',SIT],['ringw',SIT+.08,.5],['creak',FLAP+.1],['creak',FEET+.42],['step',FEET+.6,.4],['step',FEET+.8,.4],['creak',FEET+1.0],['step',FEET+1.2,.4],['step',FEET+1.4,.4],['snip',KEY+.12],['step',KEY+.3,.8],['creak',OPEN],['shine',OPEN+.2],['tock',LOOKV+.2,1150],['tock',LOOKV+.5,1500],['ding',DD2],['whoosh',DROP],['slam',DROP+.26]]}));
