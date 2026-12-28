
// shared: tag, shake list, frame loop, drops
const L0=require('./lib.js');const {fs,FPS,back,G,INK,shape,rep}=L0;
const tag=(t,a,b,txt,y=510)=>{if(t<a||t>=b)return'';const p=back(a,a+.16,t),w=txt.length*46+90;return `<g transform="translate(540 ${y}) rotate(-2) scale(${p.toFixed(3)})"><rect x="${-w/2}" y="-66" width="${w}" height="132" rx="30" fill="#FFE14D" stroke="${INK}" stroke-width="10"/><text y="22" text-anchor="middle" font-family="Unbounded" font-weight="800" font-size="60" fill="${INK}">${txt}</text></g>`;};
const drop=(x,y,k=1)=>G(shape('M0 -16q-14 22 0 28q14 -6 0 -28z','#8FD6E8'),`translate(${x} ${y}) scale(${k})`);
const star=(x,y,k)=>k<=0?'':`<path d="M${x} ${y-30*k}q${5*k} ${25*k} ${30*k} ${30*k}q${-25*k} ${5*k} ${-30*k} ${30*k}q${-5*k} ${-25*k} ${-30*k} ${-30*k}q${25*k} ${-5*k} ${30*k} ${-30*k}z" fill="#fff" stroke="${INK}" stroke-width="4"/>`;
function run({TL,SH,shakes,scene,over,H=2400}){const N=Math.floor(TL.end*FPS),CP=L0.caps(TL),out=fs.createWriteStream('frames.jsonl');
 for(let f=0;f<N;f++){const t=f/FPS,[t0,bg,cx,cy,sc,py,push,k]=L0.cam(SH,t),z=sc*(1+push*(t-t0));let sx=0,sy=0;for(const [a,d,n] of shakes)if(t>=a&&t<a+d){const e=1-(t-a)/d;sx+=Math.sin(t*95)*n*e;sy+=Math.cos(t*80)*n*e;}
  const s=G(`<image href="bg_${bg}.png" x="0" y="0" width="1700" height="${H}"/>`+scene(t,k),`translate(${(540+sx).toFixed(1)} ${(py+sy).toFixed(1)}) scale(${z.toFixed(4)}) translate(${-cx} ${-cy})`);
  out.write(JSON.stringify(s+over(t,k)+L0.caption(CP,t))+'\n');}
 out.end();console.log('frames',N);SH.forEach(x=>console.log(x[0].toFixed(2),x[7],x[1]));}
module.exports={tag,drop,star,run};
