// generic figure with free arms. R/Q = arm vectors (Q already mirrored), hx = hand kind, itR/itL drawn at the hand under the fingers, over = drawn on the face, front = arms over the head
const L=require('./lib.js'),c=require('./cast2.js');const {arm,mir,fig,H,G}=L;
const CF={vera:{f:L.grandma,s:[78,-228],w:38,a:['#6A4391','#4E2E73'],sk:'#F2C6A0',h:.95,hy:-326},mira:{f:c.mom,s:[58,-408],w:34,a:['#2FA46B','#1E7C52'],sk:'#F3C9A5',h:.9,hy:-520},
 zoran:{f:c.dad,s:[86,-396],w:38,a:['#E8B189','#CB865E'],sk:'#E8B189',h:1.05,hy:-508},luka:{f:c.luka,s:[52,-210],w:28,a:['#F5CCA9','#E0A680'],sk:'#F5CCA9',h:.74,hy:-298}};
// arm vector from hand position (own units, right side) + bend + hand angle
const to=(k,x,y,rot,bend=.25)=>{const [sx,sy]=CF[k].s,dx=x-sx,dy=y-sy;return [dx/2-dy*bend,dy/2+dx*bend,dx,dy,x,y,rot];};
function person(kind,x,y,k,o){const C=CF[kind],{R,Q,sp=0,hR='fist',hL='fist',itR='',itL='',front='',over='',lean=0,rot=0,sq=1,fR=1,fL=0}=o;
 const at=(v,s)=>s?G(s,`translate(${v[4].toFixed(1)} ${v[5].toFixed(1)})`):'';
 const rt=arm(C.s[0],C.s[1],R,C.w,...C.a)+at(R,itR)+H(hR,R[4],R[5],R[6],C.sk,C.h,fR),lt=arm(-C.s[0],C.s[1],Q,C.w,...C.a)+at(Q,itL)+H(hL,Q[4],Q[5],Q[6],C.sk,C.h,fL);
 const fr=front.includes('R'),fl=front.includes('L');
 return fig(C.f({...o,arms:()=>(fl?'':lt)+(fr?'':rt)})+(over?G(G(over,`translate(${(o.turn||0)*15} ${(o.nod||0)*9})`),`translate(0 ${C.hy}) rotate(${o.tilt||0})`):'')+(fl?lt:'')+(fr?rt:''),x,y-sp*6,k,lean,sq+sp*.03,rot);}
module.exports={person,to,CF};
