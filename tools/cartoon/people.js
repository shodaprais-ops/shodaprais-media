// generic figure with free arms. R/Q = arm vectors (Q already mirrored), hx = hand kind, itR/itL drawn at the hand under the fingers, over = drawn on the face, front = arms over the head
const L=require('./lib.js'),c=require('./cast2.js');const {arm,mir,fig,H,G}=L;
const CF={vera:{f:L.grandma,s:[78,-228],w:38,a:['#6A4391','#4E2E73'],sk:'#F2C6A0',h:.95,hy:-326},mira:{f:c.mom,s:[58,-408],w:34,a:['#2FA46B','#1E7C52'],sk:'#F3C9A5',h:.9,hy:-520},
 zoran:{f:c.dad,s:[86,-396],w:38,a:['#E8B189','#CB865E'],sk:'#E8B189',h:1.05,hy:-508},luka:{f:c.luka,s:[52,-210],w:28,a:['#F5CCA9','#E0A680'],sk:'#F5CCA9',h:.74,hy:-298},
 ratka:{f:c.ratka,s:[62,-398],w:38,a:['#6CC3E8','#4498C2'],sk:'#F1CDB0',h:.95,hy:-500},lena:{f:c.lena,s:[60,-540],w:34,a:['#FFD23F','#E0A91A'],sk:'#FBD9C0',h:.85,hy:-640},milan:{f:c.grandpa,s:[48,-396],w:38,a:['#DDE7F0','#B4C4D4'],sk:'#EFC19B',h:.95,hy:-496}};
// arm vector from hand position (own units, right side) + bend + hand angle
const to=(k,x,y,rot,bend=.25)=>{const [sx,sy]=CF[k].s,dx=x-sx,dy=y-sy;return [dx/2-dy*bend,dy/2+dx*bend,dx,dy,x,y,rot];};
function person(kind,x,y,k,o){const C={...CF[kind],...(o.cfg||{})},{R,Q,sp=0,hR='fist',hL='fist',itR='',itL='',front='',over='',lean=0,rot=0,sq=1,fR=1,fL=0}=o;
 const at=(v,s)=>s?G(s,`translate(${v[4].toFixed(1)} ${v[5].toFixed(1)})`):'';
 const rt=arm(C.s[0],C.s[1],R,C.w,...C.a)+at(R,itR)+H(hR,R[4],R[5],R[6],C.sk,C.h,fR),lt=arm(-C.s[0],C.s[1],Q,C.w,...C.a)+at(Q,itL)+H(hL,Q[4],Q[5],Q[6],C.sk,C.h,fL);
 const fr=front.includes('R'),fl=front.includes('L');
 return fig(C.f({...o,arms:()=>(fl?'':lt)+(fr?'':rt)})+(over?G(G(over,`translate(${(o.turn||0)*15} ${(o.nod||0)*9})`),`translate(0 ${C.hy}) rotate(${o.tilt||0})`):'')+(fl?lt:'')+(fr?rt:''),x,y-sp*6,k,lean,sq+sp*.03,rot);}
// data-driven actor: every value is a number or a list of keys [[t,v,dur?],...]. arms: [x,y,angle,bend] of the hand on its own side; words (mouth, hand kinds, items) switch at their time
const {K,pose,blinks}=L;let BL=null;const LOW={vera:[104,-142,40],mira:[78,-302,66],zoran:[86,-280,60],luka:[88,-136,-4],ratka:[78,-262,40],lena:[80,-350,30],milan:[84,-262,50]};
const init=(TL)=>{BL=blinks(Object.keys(CF),TL.end);};
const at=(t,v)=>Array.isArray(v)?v.reduce((a,x)=>t>=x[0]?x[1]:a,v[0][1]):v,num=(t,v,d=0)=>v===undefined?d:Array.isArray(v)?K(t,v):v;
function act(V,Ls,t,kind,x,y,k,d={}){const v=a=>{const p=a||LOW[kind];return to(kind,p[0],p[1],p[2],p[3]??.2);},keys=a=>a&&Array.isArray(a[0])?a.map(z=>[z[0],v(z[1]),z[2]]):[[0,v(a)]];
 const sp=V.spk(Ls,t),R=pose(t,keys(d.R)),Q=mir(pose(t,keys(d.L)));
 const o={pr:num(t,d.pr,.46),px:num(t,d.px),py:num(t,d.py),turn:num(t,d.turn),brow:num(t,d.brow),bl:num(t,d.bl,2),nod:num(t,d.nod)+sp*.5,tilt:num(t,d.tilt)+sp*3*Math.sin(t*11),mouth:V.open(Ls,t,at(t,d.mouth||'flat'))};
 const l=num(t,d.lid,.18);o.lid=d.noblink||l<.04?l:BL(kind,t,l);if(d.eyes)o.eyes=at(t,d.eyes);
 return person(kind,x,y,k,{...o,...(d.o||{}),cfg:d.cfg,R,Q,sp,hR:at(t,d.hR||'fist'),hL:at(t,d.hL||'fist'),itR:d.itR||'',itL:d.itL||'',front:at(t,d.front||''),over:d.over||'',rot:num(t,d.rot),lean:num(t,d.lean),sq:num(t,d.sq,1)+.01*Math.sin(t*2.4+x)});}
module.exports={person,to,CF,act,init,at,num};
