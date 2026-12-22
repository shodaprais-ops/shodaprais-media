// The Balkan Dictionary — cartoon rig (basics + Grandma Vera). Every figure stands on y=0 at x=0, up is negative.
const INK='#2A1722', LW=7; let UID=0;
const P=(d,f='none',x='')=>`<path d="${d}" fill="${f}" stroke="${INK}" stroke-width="${LW}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const F=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`;
const S=(d,c=INK,w=LW,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const G=(s,t,x='')=>`<g transform="${t}" ${x}>${s}</g>`;
const clipTo=(d,inner)=>{const id='c'+(++UID);return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;};
const shape=(d,f,sh='')=>F(d,f)+(sh?clipTo(d,sh):'')+P(d);
const ell=(x,y,rx,ry)=>`M${x-rx} ${y}a${rx} ${ry} 0 1 0 ${2*rx} 0a${rx} ${ry} 0 1 0 ${-2*rx} 0z`;
const limb=(d,w,c,sc)=>S(d,INK,w+LW*2)+S(d,c,w)+(sc?G(S(d,sc,w*.3),`translate(${w*.3} ${w*.08})`):'');
const ft=o=>`<g transform="translate(${(o.turn||0)*15} ${(o.nod||0)*9}) scale(${1-Math.abs(o.turn||0)*.05} 1)">`;
function eye(x,y,rx,ry,o,skin,lidc){
  if(o.eyes==='happy')return S(`M${x-rx} ${y+4}q${rx} ${-ry*1.3} ${2*rx} 0`,INK,LW+1);
  if(o.eyes==='shut')return S(`M${x-rx} ${y}q${rx} ${ry*.8} ${2*rx} 0`,INK,LW+1);
  const e=ell(x,y,rx,ry),lid=o.lid??.2,low=o.low??0,px=x+(o.px??0)*rx*.45,py=y+(o.py??0)*ry*.45,r=Math.min(rx,ry)*(o.pr??.46);
  const top=y-ry+2*ry*lid;
  return F(e,'#FFFDF6')+clipTo(e,`<circle cx="${px}" cy="${py}" r="${r}" fill="${INK}"/><circle cx="${px-r*.35}" cy="${py-r*.4}" r="${r*.32}" fill="#fff"/>`+
    (lid>0?`<path d="M${x-rx-9} ${y-ry-20}h${2*rx+18}V${top}q${-rx-9} ${-ry*.22} ${-2*rx-18} 0z" fill="${lidc||skin}" stroke="${INK}" stroke-width="${LW-1}"/>`:'')+
    (low>0?`<path d="M${x-rx-9} ${y+ry+20}h${2*rx+18}V${y+ry-2*ry*low}q${-rx-9} ${ry*.25} ${-2*rx-18} 0z" fill="${skin}" stroke="${INK}" stroke-width="${LW-2}"/>`:''))+P(e);
}
function mouth(k,x,y,w){
  const T='#E2574F',D='#5B1A24';
  const open=(d,teeth,tongue)=>F(d,D)+clipTo(d,(tongue||'')+(teeth||''))+P(d);
  if(k[0]==='@'){const [n,rest]=k.slice(1).split('|'),q=+n;if(q<.1)return mouth(rest,x,y,w);const a=w*(.72+.22*q),h=w*(.25+1.15*q),d=`M${x-a} ${y-4}q${a} ${-w*.35*q-3} ${2*a} 0q${w*.12} ${h} ${-a} ${h}t${-a} ${-h}z`;
    return open(d,F(`M${x-w*1.3} ${y-34}h${2.6*w}v${30+w*.22}h${-2.6*w}z`,'#FFFDF6'),F(ell(x,y+h*.98,w*.55,h*.34),T));}
  if(k==='flat')return S(`M${x-w*.6} ${y}h${w*1.2}`);
  if(k==='smile')return S(`M${x-w} ${y-4}q${w} ${w*.9} ${2*w} 0`);
  if(k==='smirk')return S(`M${x-w*.7} ${y+5}q${w*.9} ${w*.25} ${w*1.6} ${-w*.5}q5 -3 7 3`);
  if(k==='frown')return S(`M${x-w*.8} ${y+9}q${w*.8} ${-w*.7} ${w*1.6} 0`);
  if(k==='wobble')return S(`M${x-w*.9} ${y+3}q${w*.25} ${-w*.4} ${w*.5} 0t${w*.5} 0t${w*.5} 0t${w*.3} 0`);
  if(k==='o')return open(ell(x,y+4,w*.42,w*.55));
  if(k==='O')return open(ell(x,y+8,w*.62,w*.95),'',F(ell(x,y+w*.95,w*.5,w*.4),T));
  if(k==='grin'){const d=`M${x-w*1.1} ${y-8}q${w*1.1} ${w*.35} ${w*2.2} 0q${-w*.15} ${w*1.15} ${-w*1.1} ${w*1.15}t${-w*1.1} ${-w*1.15}z`;return open(d,F(`M${x-w*1.3} ${y-20}h${w*2.6}v${w*.25+22}q${-w*1.3} ${w*.3} ${-w*2.6} 0z`,'#FFFDF6'),F(ell(x,y+w*1.05,w*.6,w*.42),T));}
  return '';
}
function hand(k,skin){
  if(k==='point')return shape('M-15 -4q-8 22 0 36q14 10 30 2q8 -16 2 -38z',skin)+shape('M-13 26q-3 34 0 48q8 9 16 0q3 -22 2 -46z',skin)+S('M4 36q9 2 13 -5',INK,LW-2)+shape('M15 4q16 4 14 20q-6 10 -16 2',skin);
  if(k==='fist')return shape('M-19 -4q-10 22 0 38q19 12 38 0q9 -18 0 -38z',skin)+S('M-7 22v12M6 22v13',INK,LW-3);
  if(k==='open')return shape('M-15 -4q-5 14 -4 24q-14 -4 -21 -13q-10 2 -6 12q10 20 26 26l1 24q7 9 14 0l1 -16l3 21q7 8 14 0l0 -23l7 14q8 4 12 -4q-3 -24 -9 -38q-4 -16 -9 -27z',skin);
  return shape('M-15 -4q-7 18 -3 34q3 14 18 14q16 0 18 -14q3 -16 -3 -34z',skin)+S('M-5 28v13M7 28v13',INK,LW-3)+S('M-15 8q-8 9 -4 18',INK,LW-2);
}
const H=(k,x,y,r,skin,s=1,flip)=>G(hand(k,skin),`translate(${x} ${y}) rotate(${r}) scale(${flip?-s:s} ${s})`);
// ============ GRANDMA VERA ============
const GM={skin:'#F2C6A0',sk2:'#DFA07E',red:'#D8352F',red2:'#A92232',plum:'#6A4391',plum2:'#4E2E73',skirt:'#2F4A6B',apron:'#FFF3DC',ap2:'#EBCFA6',hair:'#D9D7DE',sock:'#F4EBDD'};
function grandmaHead(o={}){const c=GM;
  const face='M-74 -4q-4 -66 74 -68q78 2 74 68q-3 66 -74 68q-71 -2 -74 -68z';
  const scarfOut='M-92 22q-24 -128 92 -134q116 6 92 134q-12 40 -46 58q-46 14 -92 0q-34 -18 -46 -58z';
  let s=shape(scarfOut,c.red,F('M30 -120q76 50 40 210h70v-220z',c.red2)+[[-70,-42],[-44,-82],[0,-98],[46,-80],[74,-38],[86,8],[-84,6]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="8" fill="#FFF3DC"/>`).join(''));
  s+=shape(face,c.skin,F('M46 -80q30 80 -30 150h90v-150z',c.sk2,'opacity=".45"'));
  s+=clipTo(face,P('M-84 -30q34 -4 84 -34q50 30 84 34v-60h-168z',c.hair)+S('M-40 -52q-10 10 -26 16M40 -52q10 10 26 16','#A9A6B4',5));
  s+=F(ell(-50,26,17,11),'#F08A78','opacity=".75"')+F(ell(50,26,17,11),'#F08A78','opacity=".75"');
  s+=ft(o);
  const b=o.brow??0,by=-46-(o.bl??0);s+=S(`M-50 ${by-b*9}q18 -10 34 ${b*16}M50 ${by-b*9}q-18 -10 -34 ${b*16}`,'#B4B0BE',10);
  s+=eye(-33,-6,25,26,o,c.skin,'#E8B48E')+eye(33,-6,25,26,o,c.skin,'#E8B48E');
  if(!o.noGlass)s+=`<g fill="none" stroke="#3B2230" stroke-width="9"><circle cx="-34" cy="-5" r="34"/><circle cx="34" cy="-5" r="34"/></g>`+S('M-66 -10l-10 -4M66 -10l10 -4','#3B2230',8)+S('M-56 -18q6 -12 16 -14M12 -18q6 -12 16 -14','#fff',5,'opacity=".8"');
  s+=shape('M-15 14q-5 20 15 21q20 -1 15 -21q-6 -9 -15 -9t-15 9z',c.skin,F('M4 0h20v50h-24z',c.sk2,'opacity=".5"'));
  s+=S('M-66 14q-3 10 2 18M66 14q3 10 -2 18','#C98767',4)+mouth(o.mouth||'smile',0,45,17)+'</g>';
  s+=shape('M-8 82q-46 10 -56 50q32 6 62 -28z',c.red)+shape('M8 82q46 10 56 50q-32 6 -62 -28z',c.red2)+shape('M-17 74q17 -10 34 0q8 18 -4 30q-13 6 -26 0q-12 -12 -4 -30z',c.red);
  return s;}
function grandma(o={}){const c=GM;let s='';
  s+=limb('M-34 -60v38',24,c.sock)+limb('M34 -60v38',24,c.sock);
  s+=shape('M-72 0q-6 -30 26 -32h26q14 6 12 32z','#B5495B')+shape('M72 0q6 -30 -26 -32h-26q-14 6 -12 32z','#B5495B')+`<circle cx="-46" cy="-22" r="9" fill="#FFE14D" stroke="${INK}" stroke-width="4"/><circle cx="46" cy="-22" r="9" fill="#FFE14D" stroke="${INK}" stroke-width="4"/>`;
  s+=shape('M-100 -170q-30 70 -34 122q134 26 268 0q-4 -52 -34 -122z',c.skirt,F('M50 -180h120v170h-90z','#1F3450'));
  s+=shape('M-66 -262q66 -26 132 0q46 50 44 122q-110 34 -220 0q-2 -72 44 -122z',c.plum,F('M40 -280q40 70 20 190h90v-190z',c.plum2));
  s+=shape('M-48 -236q-40 100 -46 176q94 20 188 0q-6 -76 -46 -176q-48 22 -96 0z',c.apron,F('M40 -250q26 90 24 200h60v-200z',c.ap2)+S('M-104 -74q104 26 208 0',c.red,8)+S('M-104 -90q104 26 208 0',c.red,3));
  s+=shape('M-52 -160q52 12 104 0l6 58q-58 16 -116 0z',c.apron,F('M20 -170h50v80h-44z',c.ap2)+S('M-54 -146q54 12 110 0',c.red,4));
  if(!o.front)s+=o.arms(c);
  s+=G(grandmaHead(o),`translate(0 -326) rotate(${o.tilt||0})`);
  if(o.front)s+=o.arms(c);
  return s;}
module.exports={limb,mouth,grandma,grandmaHead,shape,S,F,P,G,H,ell,INK,GM,clipTo,ft};
