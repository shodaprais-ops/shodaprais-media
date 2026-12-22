// shared animation helpers + pinned title, dictionary label, captions
const fs=require('fs');const r=require('./rig.js');const {F,S,G,H,limb,shape,INK,ell}=r;const FPS=30;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=(a,b,t)=>{const x=cl((t-a)/(b-a));return x*x*(3-2*x);},lerp=(a,b,t)=>a+(b-a)*t;
const back=(a,b,t)=>{const x=cl((t-a)/(b-a))-1;return x*x*(2.7*x+1.7)+1;};
const K=(t,ks,d=.2)=>{let v=ks[0][1];for(let i=1;i<ks.length;i++)v=lerp(v,ks[i][1],ss(ks[i][0],ks[i][0]+(ks[i][2]||d),t));return v;};
const pose=(t,ks,d=.24)=>{let v=ks[0][1];for(let i=1;i<ks.length;i++){const k=back(ks[i][0],ks[i][0]+(ks[i][2]||d),t);if(k>0)v=v.map((a,j)=>lerp(a,ks[i][1][j],k));}return v;};
const arm=(x0,y0,p,w,a,b)=>limb(`M${x0} ${y0}q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${p[2].toFixed(1)} ${p[3].toFixed(1)}`,w,a,b);
const mir=p=>[-p[0],p[1],-p[2],p[3],-p[4],p[5],-p[6]];
const fig=(s,x,y,k,lean=0,sq=1,rot=0)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(2)}) skewX(${lean.toFixed(2)}) scale(${(k*(2-sq)).toFixed(4)} ${(k*sq).toFixed(4)})">${s}</g>`;
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const shadow=(x,y,w,o=.32)=>`<ellipse cx="${x.toFixed(0)}" cy="${y}" rx="${w}" ry="24" fill="#3A1A20" opacity="${o}"/>`;
function voice(TL){const EN=t=>TL.env[cl(Math.round(t*FPS),0,TL.env.length-1)]||0,sm=t=>(EN(t-.05)+EN(t-.02)*2+EN(t+.02)*2+EN(t+.05))/6;
 const line=(ls,t)=>ls.find(l=>t>l.start-.03&&t<l.end);
 return {sm,line,open:(ls,t,rest)=>line(ls,t)?`@${(sm(t)*.95>.09?.12+sm(t)*.95:0).toFixed(2)}|${rest}`:rest,spk:(ls,t)=>line(ls,t)?sm(t):0,wt:(l,i)=>l.words[i][1]};}
function blinks(keys,end){let seed=9;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,BL={};keys.forEach(k=>{BL[k]=[];let t=.9+rnd()*1.2;while(t<end){BL[k].push(t);t+=1.7+rnd()*2.3;}});
 return (k,t,b)=>{for(const x of BL[k])if(t>x&&t<x+.14)return lerp(b,1,Math.sin((t-x)/.14*Math.PI));return b;};}
const caps=TL=>{const c=[];TL.lines.forEach(l=>{let cur=[];l.words.forEach(w=>{if(cur.length&&(cur.length>=3||(cur.map(x=>x[0]).join(' ')+w[0]).length>17||/[.!?,]$/.test(cur[cur.length-1][0]))){c.push(cur);cur=[];}cur.push(w);});c.push(cur);});return c;};
function cap(x,t,t0){const full=x.map(w=>w[0]).join(' '),w=full.length*31+92,p=back(t0,t0+.14,t);
 return `<g transform="translate(540 1500) scale(${(.85+.15*p).toFixed(3)})"><rect x="${-w/2}" y="-56" width="${w}" height="112" rx="26" fill="${INK}"/><text y="20" text-anchor="middle" font-family="Inter, sans-serif" font-weight="800" font-size="58" xml:space="preserve">${x.map((a,i)=>`<tspan fill="${t>=a[1]-.03&&(i==x.length-1||t<x[i+1][1]-.03)?'#FFE14D':'#fff'}">${a[0]}${i<x.length-1?' ':''}</tspan>`).join('')}</text></g>`;}
const caption=(C,t)=>{let k=-1;C.forEach((x,i)=>{if(t>=x[0][1]-.06)k=i;});if(k<0)return'';const x=C[k];if(t>x[x.length-1][2]+.5)return'';return cap(x,t,x[0][1]-.06);};
const title=(lines,y=285)=>lines.map((l,i)=>`<text x="540" y="${y+i*76}" text-anchor="middle" font-family="Inter, sans-serif" font-weight="800" font-size="64" fill="#fff" stroke="${INK}" stroke-width="18" paint-order="stroke" stroke-linejoin="round">${l}</text>`).join('');
function dict(t,a,b,word,l1,l2,y=560,fs=150,w=900,f2=46){if(t<a||t>=b)return'';const p=back(a,a+.22,t)*(1-ss(b-.12,b,t));
 return `<g transform="translate(540 ${y}) rotate(-2.5) scale(${Math.max(.001,p).toFixed(3)})"><rect x="${-w/2}" y="-178" width="${w}" height="330" rx="40" fill="#FFE14D" stroke="${INK}" stroke-width="12"/><text y="6" text-anchor="middle" font-family="Unbounded, sans-serif" font-weight="800" font-size="${fs}" fill="${INK}">${word}</text><text y="70" text-anchor="middle" font-family="Inter, sans-serif" font-weight="800" font-size="${f2}" fill="${INK}">${l1}</text><text y="124" text-anchor="middle" font-family="Inter, sans-serif" font-weight="800" font-size="${f2}" fill="${INK}">${l2}</text></g>`;}
const burst=(x,y,k,rot,txt,sz)=>G(`<path d="M0 -150l40 74l84 -34l-22 86l92 34l-80 46l34 84l-88 -22l-34 82l-50 -72l-80 40l10 -88l-92 -20l70 -56l-46 -78l90 12z" fill="#FFE14D" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/><text y="26" text-anchor="middle" font-family="Unbounded" font-weight="800" font-size="${sz}" fill="${INK}">${txt}</text>`,`translate(${x} ${y}) rotate(${rot}) scale(${Math.max(.001,k).toFixed(3)})`);
const word=(txt,x,y,rot,size,k,f='#FFE14D')=>`<text x="${x}" y="${y}" transform="rotate(${rot} ${x} ${y})" text-anchor="middle" font-family="Unbounded" font-weight="800" font-size="${(size*k).toFixed(1)}" fill="${f}" stroke="${INK}" stroke-width="16" paint-order="stroke" stroke-linejoin="round">${txt}</text>`;
const cam=(SH,t)=>{const i=SH.reduce((a,x,j)=>t>=x[0]?j:a,0);return SH[i];};
module.exports={fs,FPS,cl,ss,lerp,back,K,pose,arm,mir,fig,rep,shadow,voice,blinks,caps,caption,title,dict,burst,word,cam,...r};
