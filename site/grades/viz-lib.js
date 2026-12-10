/* مكتبة رسوم عامة بمعاملات، تستعملها كل الصفوف */
{
const {A,AT,B,BT,TX,MU,LN,OK,SF,R,L,C,P,PG,T,G,FR,AR,mid,svg,NL,mv,box3,tileX,tile1}=VK;
const OKT='color-mix(in srgb,var(--ok) 18%,transparent)', MUT='color-mix(in srgb,var(--text-3) 22%,transparent)';
const N=v=>v<0?'−'+(-v):''+v;
const VL={};

// boxes joined by arrows, read right to left
VL.flow=(items,caps,o={})=>{ const n=items.length, w=Math.min(84,(330-(n-1)*16)/n), y=o.y||50; let g='';
  if(Math.max(...items.map(t=>t.length))*7.2>w){ items.forEach((t,i)=>{ const yy=10+i*50, last=i===n-1; g+=R(40,yy,280,36,{f:last?BT:AT,k:last?B:A,w:2,rx:10,s:i})+T(180,yy+23,t,{rtl:/[\u0621-\u064A]{3}/.test(t)&&!/[=×÷+−]/.test(t)?1:0,s:i,fs:14,col:last?B:A}); if(!last) g+=T(180,yy+48,'↓',{s:i+1,col:MU,fs:13}); });
    return {svg:svg(360,n*50+6,g+(o.extra||'')),caps}; }
  items.forEach((t,i)=>{ const x=345-(i+1)*w-i*16; g+=R(x,y,w,48,{f:i===n-1?BT:AT,k:i===n-1?B:A,w:2,rx:10,s:i})+T(x+w/2,y+30,t,{rtl:1,s:i,fs:w<70?12:14,col:i===n-1?B:A});
    if(i<n-1) g+=T(x-8,y+31,'←',{s:i+1,col:MU,fs:16}); });
  return {svg:svg(360,o.h||130,g+(o.extra||'')),caps}; };

// hops on a number line: start, then each step (signed)
VL.hops=(start,steps,caps,o={})=>{ let pos=[start]; steps.forEach(s=>pos.push(pos[pos.length-1]+s));
  const lo=o.lo!=null?o.lo:Math.min(...pos,0)-1, hi=o.hi!=null?o.hi:Math.max(...pos,0)+1, st=o.step||1;
  const n=NL(25,335,120,lo,hi,st,{lab:v=>(hi-lo)/st>14&&v%2?null:N(v)}); let g=n.g+C(n.X(start),120,7,{f:A,s:0,c:'pp'})+T(n.X(start),150,N(start),{s:0,col:A,fs:13});
  steps.forEach((s,i)=>{ const a=n.X(pos[i]), b=n.X(pos[i+1]), h=Math.min(60,18+Math.abs(b-a)*.35); const col=s<0?B:OK;
    g+=P(`M${a},110 Q${(a+b)/2},${110-h} ${b},110`,{k:col,w:2.5,s:i+1,c:'dr'})+T((a+b)/2,104-h*.55,(s>0?'+':'')+N(s),{s:i+1,col,fs:13}); });
  const e=pos[pos.length-1]; g+=C(n.X(e),120,8,{f:B,s:steps.length+1,c:'pp'})+T(n.X(e),150,N(e),{s:steps.length+1,col:B,fs:14});
  return {svg:svg(360,165,g+(o.eq?T(180,24,o.eq,{s:steps.length+1,col:A,fs:16}):'')),caps}; };

// balance for a·س + b = c (a,b ≥ 0)
VL.balance=(a,b,c,caps)=>{ const x=(c-b)/a; let L1='',R1='';
  for(let i=0;i<a;i++) L1+=G(tileX(50+i*26,62),{s:0});
  for(let i=0;i<b;i++) L1+=G(tile1(60+a*26+(i%3)*24,86-Math.floor(i/3)*24),{s:0,h:1});
  for(let i=0;i<c;i++) R1+=G(tile1(196+(i%6)*21,86-Math.floor(i/6)*24),{s:0,h:i<b?1:undefined});
  const eq=(a===1?'':a)+'س'+(b?' + '+b:'')+' = '+c;
  return {svg:svg(360,215,PG([[170,195],[190,195],[180,175]],{f:MU})+L(180,175,180,112,{k:MU,w:3})+L(40,112,320,112,{k:TX,w:3})+L1+R1+
    T(180,30,eq,{s:0,fs:18,h:1})+T(180,30,(a===1?'':a)+'س = '+(c-b),{s:1,fs:18,col:B,h:a>1?2:undefined})+(a>1?T(180,30,'س = '+x,{s:2,fs:20,col:A}):'')+
    T(110,140,b?'نطرح '+b+' من الكفتين':'',{rtl:1,s:1,fs:13,col:B})+(a>1?T(250,140,'نقسم الكفتين على '+a,{rtl:1,s:2,fs:13,col:B}):'')),caps}; };

// rectangle: area as unit squares, perimeter as the outline
VL.rect=(w,h,caps)=>{ const u=Math.min(26,220/w,120/h), x0=180-w*u/2, y0=30; let g='';
  for(let i=0;i<w;i++) for(let j=0;j<h;j++) g+=R(x0+i*u+1,y0+j*u+1,u-2,u-2,{f:AT,rx:3,s:1+(j>0?1:0),c:'pp'});
  g+=R(x0,y0,w*u,h*u,{k:B,w:3,s:3,c:'dr'})+T(180,y0+h*u+22,''+w,{s:0,fs:13})+T(x0-12,y0+h*u/2+5,''+h,{s:0,fs:13});
  return {svg:svg(360,y0+h*u+70,R(x0,y0,w*u,h*u,{k:TX,w:1.5,s:0})+g+T(180,y0+h*u+48,'المساحة = '+w+' × '+h+' = '+(w*h)+' · المحيط = '+(2*(w+h)),{rtl:1,s:4,fs:14,col:A})),caps}; };

// fraction bar n/d
VL.fracBar=(n,d,caps,o={})=>{ const x=40,w=280,y=50,h=46; let g=R(x,y,w,h,{k:TX,w:2,rx:4});
  for(let i=1;i<d;i++) g+=L(x+w*i/d,y,x+w*i/d,y+h,{k:MU,w:1.4,s:1,c:'dr'});
  for(let i=0;i<n;i++) g+=R(x+w*i/d+1,y+1,w/d-2,h-2,{f:AT,s:2,c:'gx'});
  return {svg:svg(360,170,g+FR(180,140,''+n,''+d,{s:3,col:A,fs:18})),caps}; };

// array r × c
VL.array=(r,c,caps,o={})=>{ const u=Math.min(30,260/c,120/r), x0=180-c*u/2, y0=25; let g='';
  for(let i=0;i<r;i++) for(let j=0;j<c;j++) g+=C(x0+j*u+u/2,y0+i*u+u/2,u*.32,{f:i%2?B:A,s:i+1,c:'pp'});
  return {svg:svg(360,y0+r*u+50,g+T(180,y0+r*u+32,r+' × '+c+' = '+(r*c),{s:r+1,col:A,fs:17})),caps}; };

// sharing total into g equal groups
VL.share=(total,gn,caps)=>{ const per=total/gn, gw=Math.min(90,320/gn); let g='';
  for(let k=0;k<gn;k++){ const x=180-gn*gw/2+k*gw; g+=R(x+4,90,gw-8,70,{f:'none',k:MU,w:1.5,rx:12,s:0});
    for(let i=0;i<per;i++) g+=C(x+gw/2+((i%3)-1)*16,108+Math.floor(i/3)*16,6,{f:A,s:1,c:'pp'}); }
  for(let i=0;i<total;i++) g+=C(60+(i%12)*20,30+Math.floor(i/12)*18,6,{f:A,s:0,h:1});
  return {svg:svg(360,200,g+T(180,190,total+' ÷ '+gn+' = '+per,{s:2,col:A,fs:17})),caps}; };

// compare two numbers on a number line
VL.compare=(a,b,caps)=>{ const lo=Math.min(a,b,0)-1, hi=Math.max(a,b,0)+1, n=NL(25,335,100,lo,hi,1,{lab:v=>(hi-lo)>14&&v%2?null:N(v)});
  const big=Math.max(a,b), sm=Math.min(a,b);
  return {svg:svg(360,160,n.g+C(n.X(a),100,7,{f:A,s:1,c:'pp'})+T(n.X(a),70,N(a),{s:1,col:A})+C(n.X(b),100,7,{f:B,s:2,c:'pp'})+T(n.X(b),70,N(b),{s:2,col:B})+
    T(180,150,N(sm)+' < '+N(big),{s:3,col:A,fs:18})),caps}; };

// a point in the coordinate plane reached by walking x then y
VL.point=(px,py,caps)=>{ const o=[180,110], u=20, X=v=>o[0]+v*u, Y=v=>o[1]-v*u; let g='';
  for(let i=-8;i<=8;i++) g+=L(X(i),Y(-4.5),X(i),Y(4.5),{k:LN,w:1}); for(let j=-4;j<=4;j++) g+=L(X(-8.5),Y(j),X(8.5),Y(j),{k:LN,w:1});
  g+=L(X(-8.5),Y(0),X(8.5),Y(0),{k:MU,w:1.6})+L(X(0),Y(-4.5),X(0),Y(4.5),{k:MU,w:1.6})+C(X(0),Y(0),5,{f:TX,s:0});
  g+=L(X(0),Y(0),X(px),Y(0),{k:A,w:3.5,s:1,c:'dr'})+L(X(px),Y(0),X(px),Y(py),{k:B,w:3.5,s:2,c:'dr'})+C(X(px),Y(py),7,{f:OK,s:3,c:'pp'})+T(X(px)+(px<0?-8:8),Y(py)-10,'('+N(px)+'، '+N(py)+')',{s:3,a:px<0?'end':'start',fs:14,col:OK});
  return {svg:svg(360,215,g),caps}; };

// circle facts
VL.circleC=caps=>{ const cx=70,cy=68,r=32,d=2*r,x0=40,yL=140,yD=158; let g=C(cx,cy,r,{f:AT,k:A,w:2.5,s:0})+L(cx-r,cy,cx+r,cy,{k:B,w:2.5,s:1,c:'dr'})+T(cx,cy-7,'ق',{s:1,col:B});
  g+=L(x0,yL,x0+Math.PI*d,yL,{k:A,w:4,s:2,c:'dr'})+T(x0+Math.PI*d+8,yL+5,'المحيط',{rtl:1,a:'start',s:2,col:A,fs:12});
  for(let i=0;i<3;i++) g+=L(x0+i*d+2,yD,x0+(i+1)*d-2,yD,{k:B,w:4,s:3+i,c:'dr'})+T(x0+i*d+d/2,yD+16,'ق',{s:3+i,col:B,fs:12});
  g+=L(x0+3*d+2,yD,x0+Math.PI*d,yD,{k:OK,w:4,s:6,c:'dr'});
  return {svg:svg(360,200,g+T(250,70,'المحيط ≈ ٣٫١٤ × ق',{rtl:1,s:6,col:A,fs:16})),caps}; };
VL.circleA=caps=>{ const cx=72,cy=95,r=46,n=8; let g='',k='';
  for(let i=0;i<n;i++){ const a0=i*2*Math.PI/n, a1=(i+1)*2*Math.PI/n; g+=P(`M${cx},${cy} L${(cx+r*Math.cos(a0)).toFixed(1)},${(cy+r*Math.sin(a0)).toFixed(1)} A${r},${r} 0 0 1 ${(cx+r*Math.cos(a1)).toFixed(1)},${(cy+r*Math.sin(a1)).toFixed(1)} Z`,{f:i%2?BT:AT,k:i%2?B:A,w:1.5,s:1}); }
  const w=r*Math.PI/ (n/2), x0=180, y0=125; for(let i=0;i<n;i++){ const up=i%2===0, x=x0+Math.floor(i/2)*w+(up?0:w/2);
    k+=up?P(`M${x},${y0} L${x+w},${y0} L${x+w/2},${y0-r} Z`,{f:AT,k:A,w:1.5,s:2}):P(`M${x},${y0-r} L${x+w},${y0-r} L${x+w/2},${y0} Z`,{f:BT,k:B,w:1.5,s:2}); }
  return {svg:svg(360,185,C(cx,cy,r,{k:TX,w:2,s:0})+g+k+T(255,160,'≈ نصف المحيط × نق',{rtl:1,s:3,col:A,fs:13})+T(255,180,'م = π × نق²',{s:3,col:A,fs:16})),caps}; };

// grow a quantity: bars with values
VL.bars=(vals,labels,caps,o={})=>{ const n=vals.length, bw=Math.min(50,260/n), mx=Math.max(...vals), base=170; let g=L(40,base,330,base,{k:MU,w:1.6});
  vals.forEach((v,i)=>{ const x=50+i*(bw+12), h=v/mx*120; g+=R(x,base-h,bw,h,{f:o.hi===i?BT:AT,k:o.hi===i?B:A,w:2,s:1+(o.seq?i:0),c:'gy'})+T(x+bw/2,base-h-8,''+v,{s:1+(o.seq?i:0),fs:13,col:o.hi===i?B:A})+(labels?T(x+bw/2,base+18,labels[i],{rtl:1,fs:11,col:MU}):''); });
  return {svg:svg(360,200,g+(o.extra||'')),caps}; };

window.VL=VL;
}
