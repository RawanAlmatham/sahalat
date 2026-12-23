/* Shared lesson kit: parameterised lesson factories (mainly elementary).
   Each factory returns {idea, rule, gen}; pass {idea, rule} to override the text. Original content. */
const K={};
{
const css=document.createElement('style');
css.textContent=`.dt{border-collapse:collapse;margin:8px 0;font-size:15px}.dt td,.dt th{border:1px solid var(--hairline);padding:5px 12px;text-align:center}.dt th{background:var(--fill);font-weight:600}
.emo{font-size:26px;letter-spacing:4px;line-height:1.6;direction:ltr;display:inline-block}.kfig{display:block;margin:10px 0}`;
document.head.appendChild(css);
const X=n=>x(N(n));
const NEG=/^<span class="ex">−\u200E?\d[\d,.\u200E]*<\/span>$/;
const W=(o,d)=>{ const g=d.gen; d.gen=function(){ const q=g.call(this), c=q.opts[q.ans]; if(!NEG.test(c)){ const k=q.opts.filter(v=>!NEG.test(v)); if(k.length>=2&&k.length<q.opts.length){ q.opts=k; q.ans=k.indexOf(c); } } return q; };
 return Object.assign(d,o.idea?{idea:o.idea}:{},o.rule?{rule:o.rule}:{}); };
const rng=a=>Array.isArray(a)?R(a[0],a[1]):a;
const digitsRange=d=>[10**(d-1),10**d-1];
const sum=a=>a.reduce((s,v)=>s+v,0);
const fmt=n=>{ const s=String(Math.abs(n)); return (n<0?'−':'')+s.replace(/\B(?=(\d{3})+(?!\d))/g,','); };
const XF=n=>x(fmt(n));
const EMO=['🍎','⭐','🐟','🌸','🚗','🎈','🐞','🍓','📘','⚽'];
const WORDS=['صفر','واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة','أحد عشر','اثنا عشر','ثلاثة عشر','أربعة عشر','خمسة عشر','ستة عشر','سبعة عشر','ثمانية عشر','تسعة عشر','عشرون'];
const ORD=['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع','العاشر'];
const PLACES=['الآحاد','العشرات','المئات','الألوف','عشرات الألوف','مئات الألوف','الملايين','عشرات الملايين','مئات الملايين','البلايين'];
const emoRow=(e,n)=>`<span class="emo">${Array.from({length:n},()=>e).join('')}</span>`;
function tenFrame(n){ const fr=Math.ceil(n/10)||1; let g=''; for(let f=0;f<fr;f++) for(let i=0;i<10;i++){ const cx=14+(i%5)*26, cy=14+Math.floor(i/5)*26+f*62; g+=`<rect x="${cx-12}" y="${cy-12}" width="24" height="24" fill="none" stroke="var(--faint)"/>`; if(f*10+i<n) g+=`<circle cx="${cx}" cy="${cy}" r="9" fill="var(--accent)"/>`; }
  return `<svg class="kfig" viewBox="0 0 134 ${fr*62}" width="134" height="${fr*62}" role="img" aria-label="إطار العشرة">${g}</svg>`; }
function barFrac(n,d,w=240){ let g=''; const s=w/d; for(let i=0;i<d;i++) g+=`<rect x="${(i*s).toFixed(1)}" y="2" width="${s.toFixed(1)}" height="36" fill="${i<n?'var(--accent)':'var(--surface)'}" stroke="var(--text-3)" stroke-width="1.5"/>`;
  return `<svg class="kfig" viewBox="-2 0 ${w+4} 40" width="${w+4}" height="40" role="img" aria-label="شريط كسور">${g}</svg>`; }
function gridFrac(n){ let g=''; for(let i=0;i<100;i++){ const c=i%10, r=Math.floor(i/10); g+=`<rect x="${c*16}" y="${r*16}" width="16" height="16" fill="${i<n?'var(--accent)':'var(--surface)'}" stroke="var(--faint)"/>`; }
  return `<svg class="kfig" viewBox="-1 -1 162 162" width="162" height="162" role="img" aria-label="شبكة مئوية">${g}</svg>`; }
function clockSVG(h,m){ const a=(m/60)*2*Math.PI, b=((h%12)+m/60)/12*2*Math.PI; let t='';
  for(let i=1;i<=12;i++){ const q=i/12*2*Math.PI; t+=`<text x="${(70+52*Math.sin(q)).toFixed(1)}" y="${(75-52*Math.cos(q)).toFixed(1)}" font-size="13" text-anchor="middle">${i}</text>`; }
  return `<svg class="kfig" viewBox="0 0 140 140" width="140" height="140" role="img" aria-label="ساعة"><circle cx="70" cy="70" r="66" fill="var(--surface)" stroke="var(--text-3)" stroke-width="3"/>${t}<line x1="70" y1="70" x2="${(70+32*Math.sin(b)).toFixed(1)}" y2="${(70-32*Math.cos(b)).toFixed(1)}" stroke="var(--text)" stroke-width="5" stroke-linecap="round"/><line x1="70" y1="70" x2="${(70+48*Math.sin(a)).toFixed(1)}" y2="${(70-48*Math.cos(a)).toFixed(1)}" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/><circle cx="70" cy="70" r="4" fill="var(--text)"/></svg>`; }
const tm=(h,m)=>x(`${h}:${String(m).padStart(2,'0')}`);
function rectSVG(w,h,lw,lh){ const s=Math.min(180/w,110/h,26), W_=w*s, H_=h*s; return `<svg class="kfig" viewBox="-30 -8 ${W_+60} ${H_+34}" width="${W_+60}" height="${H_+34}" role="img" aria-label="مستطيل"><rect x="0" y="0" width="${W_}" height="${H_}" fill="var(--accent-tint)" stroke="var(--accent)" stroke-width="3"/><text x="${W_/2}" y="${H_+20}" font-size="14" text-anchor="middle">${lw}</text><text x="-8" y="${H_/2+5}" font-size="14" text-anchor="end">${lh}</text></svg>`; }
function sqGrid(w,h){ let g=''; for(let i=0;i<w;i++) for(let j=0;j<h;j++) g+=`<rect x="${i*20}" y="${j*20}" width="20" height="20" fill="var(--accent-tint)" stroke="var(--accent)"/>`; return `<svg class="kfig" viewBox="-1 -1 ${w*20+2} ${h*20+2}" width="${w*20+2}" height="${h*20+2}" role="img" aria-label="شكل على شبكة">${g}</svg>`; }
const table=(head,rows)=>`<table class="dt"><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
function barChart(labels,vals){ const mx=Math.max(...vals), bw=44, H=120; let g='';
  vals.forEach((v,i)=>{ const h=v/mx*H, xx=20+i*(bw+18); g+=`<rect x="${xx}" y="${H-h+10}" width="${bw}" height="${h}" fill="var(--accent)" rx="3"/><text x="${xx+bw/2}" y="${H-h+3}" font-size="18" font-weight="600" text-anchor="middle">${v}</text><text x="${xx+bw/2}" y="${H+30}" font-size="15" text-anchor="middle">${labels[i]}</text>`; });
  const w=20+vals.length*(bw+18); return `<svg class="kfig" viewBox="0 -16 ${w} ${H+54}" width="${w}" height="${H+54}" role="img" aria-label="تمثيل بالأعمدة"><line x1="10" y1="${H+10}" x2="${w}" y2="${H+10}" stroke="var(--text-3)"/>${g}</svg>`; }
const ITEMS=[['التفاح','🍎'],['الموز','🍌'],['البرتقال','🍊'],['العنب','🍇'],['الفراولة','🍓']];
const NAMES=['سارة','نورة','ريم','لمى','جود','هيا','دانة','لين'];
K.X=X; K.XF=XF; K.fmt=fmt; K.table=table; K.barChart=barChart; K.barFrac=barFrac; K.clockSVG=clockSVG; K.rectSVG=rectSVG; K.emoRow=emoRow; K.NAMES=NAMES;

/* ---------- small helper to build a lesson from a plain generator ---------- */
K.L=(idea,rule,gen)=>({idea,rule,gen});

/* ---------- early numbers ---------- */
K.count=(o={})=>W(o,{idea:['نعدّ الأشياء واحدًا واحدًا، ونشير إلى كل شيء مرة واحدة فقط.','آخر عدد نقوله هو عدد الأشياء كلها.','إطار العشرة فيه ١٠ خانات، فإذا امتلأ صفّ واحد فهو ٥.'],rule:'نشير إلى كل شيء مرة واحدة · آخر عدد = العدد الكلي',
 gen(){ const n=R(o.min??1,o.max??10); if(Math.random()<.5) return MC(`كم نقطة في الإطار؟${tenFrame(n)}`, X(n), [X(n+1),X(n-1),X(n+2)].filter((_,i)=>n-1>=0||i!==1), ['نعدّ النقاط واحدة واحدة.', `عدد النقاط ${X(n)}.`]);
  const e=pick(EMO); return MC(`كم عدد الأشياء؟<br>${emoRow(e,n)}`, X(n), [X(n+1),X(Math.max(0,n-1)),X(n+2)], ['نعدّ ونشير إلى كل شيء مرة واحدة.', `العدد ${X(n)}.`]); }});
K.numWord=(o={})=>W(o,{idea:['لكل عدد رمز نكتبه بالأرقام، واسم نقرؤه بالكلمات.','مثلًا: الرقم ٥ نقرؤه «خمسة»، والرقم ٠ نقرؤه «صفر» ويعني لا شيء.'],rule:'الرمز ↔ الاسم',
 gen(){ const n=R(o.min??0,o.max??10); const ws=shuffle([...Array(Math.min(21,(o.max??10)+3)).keys()].filter(v=>v!==n)).slice(0,3);
  if(Math.random()<.5) return MC(`كيف نكتب العدد «${WORDS[n]}» بالأرقام؟`, X(n), ws.map(X), [`«${WORDS[n]}» يعني ${X(n)}.`]);
  return MC(`كيف نقرأ العدد ${X(n)}؟`, WORDS[n], ws.map(v=>WORDS[v]), [`${X(n)} يُقرأ «${WORDS[n]}».`]); }});
K.compare=(o={})=>W(o,{idea:['لمقارنة عددين: العدد الذي فيه أرقام أكثر هو الأكبر.','إذا تساوى عدد الأرقام نقارن من اليسار: نبدأ بأكبر منزلة، وأول رقم مختلف يحدد الأكبر.','نستعمل الرموز: > أكبر من، < أصغر من، = يساوي.'],rule:'نقارن المنازل من الأكبر إلى الأصغر',
 gen(){ const O=['&gt;','&lt;','=']; let a,b; const lo=o.min??0, hi=o.max??100;
  if(o.dec){ const p=o.dec; a=R(lo*10**p,hi*10**p)/10**p; b=Math.random()<.2?a:+(a+pick([1,-1])*R(1,9)/10**R(1,p)).toFixed(p); if(b<0) b=a; }
  else { a=R(lo,hi); b=Math.random()<.2?a:Math.random()<.6?a+pick([1,-1])*pick([1,10,100,1000].filter(s=>s<=hi)):R(lo,hi); if(b<0) b=a; }
  const s=a>b?'&gt;':a<b?'&lt;':'=', f=v=>o.dec?x(String(v)):XF(v);
  return MC(`لنختر الرمز المناسب: ${f(a)} ◯ ${f(b)}`, x(s), O.filter(v=>v!==s).map(x), [`نقارن المنازل من اليسار.`, `${f(a)} ${s} ${f(b)}`], {order:O.map(x)}); }});
K.order=(o={})=>W(o,{idea:['الترتيب التصاعدي يبدأ من الأصغر إلى الأكبر، والتنازلي من الأكبر إلى الأصغر.','نقارن الأعداد مثنى مثنى، أو نضعها على خط الأعداد.'],rule:'تصاعدي: من الأصغر · تنازلي: من الأكبر',
 gen(){ const n=o.n??3; let a=[]; const dp=o.dec||0; while(a.length<n){ const v=dp?R((o.min??0)*10**dp,(o.max??10)*10**dp)/10**dp:R(o.min??0,o.max??100); if(!a.includes(v)) a.push(v); }
  const up=Math.random()<.5, s=a.slice().sort((p,q)=>up?p-q:q-p), f=(arr,sep='<span style="font-size:.7em;margin:0 .35em">←</span><wbr>')=>'<span dir="rtl" style="unicode-bidi:isolate">'+arr.map(v=>x(dp?String(v):fmt(v))).join(sep)+'</span>'; /*rtlorder: arrows show that the order starts at the right*/
  const w=[s.slice().reverse(), shuffle(s.slice()), [s[1],s[0],...s.slice(2)]].filter(c=>c.join()!==s.join());
  return MC(`لنرتّب الأعداد ${up?'تصاعديًا (من الأصغر إلى الأكبر)':'تنازليًا (من الأكبر إلى الأصغر)'}: ${f(a,' ، ')}`, f(s), w.map(v=>f(v)), [`${up?'أصغر':'أكبر'} عدد هو ${x(dp?String(s[0]):fmt(s[0]))}.`, `الترتيب: ${f(s)}`]); }});
K.beforeAfter=(o={})=>W(o,{idea:['العدد الذي يأتي بعد عدد ما يزيد عليه ١، والذي يأتي قبله ينقص عنه ١.','العدد «بين» عددين يقع في وسطهما على خط الأعداد.'],rule:'بعد = +١ · قبل = −١',
 gen(){ const n=R((o.min??1)+1,(o.max??10)-1), t=R(0,2);
  if(t===0) return MC(`ما العدد الذي يأتي بعد ${X(n)} مباشرة؟`, X(n+1), [X(n-1),X(n+2),X(n)], [`نعدّ: ${X(n)} ثم ${X(n+1)}.`]);
  if(t===1) return MC(`ما العدد الذي يأتي قبل ${X(n)} مباشرة؟`, X(n-1), [X(n+1),X(n-2),X(n)], [`نعدّ تنازليًا: ${X(n)} ثم ${X(n-1)}.`]);
  return MC(`ما العدد الذي يقع بين ${X(n-1)} و ${X(n+1)}؟`, X(n), [X(n-2),X(n+2),X(n+1)], [`${X(n-1)} ، ${X(n)} ، ${X(n+1)}`]); }});
K.ordinal=(o={})=>W(o,{idea:['العدد الترتيبي يخبرنا بموقع الشيء في صف: الأول، الثاني، الثالث...','نبدأ العدّ من جهة البداية المتفق عليها، وهنا من اليمين.'],rule:'الأول ، الثاني ، الثالث ، ... ، العاشر',
 gen(){ const n=R(4,o.max??10), k=R(0,n-1), e=pick(EMO); const row=Array.from({length:n},(_,i)=>i===k?'🔷':e).join('');
  return MC(`ما ترتيب الشكل 🔷 في الصف، بدءًا من اليمين؟<br><span class="emo" style="direction:rtl">${row}</span>`, ORD[k], ORD.filter((_,i)=>i!==k&&i<n+1).slice(0,6).sort(()=>Math.random()-.5).slice(0,3), ['نبدأ من اليمين: الأول، الثاني، ...', `الشكل 🔷 هو ${ORD[k]}.`]); }});
K.tensOnes=(o={})=>W(o,{idea:['كل ١٠ آحاد تكوّن عشرة واحدة.','في العدد المكوّن من رقمين: الرقم الأيمن آحاد، والرقم الأيسر عشرات.','فالعدد ٤٧ = ٤ عشرات و ٧ آحاد.'],rule:'العدد = (العشرات × ١٠) + الآحاد',
 gen(){ const n=R(o.min??11,o.max??99), t=Math.floor(n/10), u=n%10;
  if(Math.random()<.5) return MC(`كم عشرة وكم آحادًا في العدد ${X(n)}؟`, `${X(t)} عشرات و ${X(u)} آحاد`, [`${X(u)} عشرات و ${X(t)} آحاد`,`${X(t)} عشرات و ${X(u+1)} آحاد`,`${X(t+1)} عشرات و ${X(u)} آحاد`].filter(s=>!s.includes('NaN')), [`الرقم الأيسر ${X(t)} في منزلة العشرات، والأيمن ${X(u)} في منزلة الآحاد.`]);
  return MC(`ما العدد المكوّن من ${X(t)} عشرات و ${X(u)} آحاد؟`, X(n), [X(u*10+t),X(t+u),X(n+10)], [x(`${t} × 10 + ${u} = ${n}`)]); }});
K.placeValue=(o={})=>W(o,{idea:['لكل رقم في العدد منزلة: الآحاد ثم العشرات ثم المئات ثم الألوف، وهكذا كل منزلة أكبر بعشر مرات من التي على يمينها.','قيمة الرقم = الرقم × قيمة منزلته. ففي ٣٥٢ قيمة الرقم ٣ هي ٣٠٠.','نفصل كل ثلاث منازل بفاصلة لتسهيل القراءة.'],rule:'القيمة = الرقم × قيمة المنزلة',
 gen(){ const d=rng(o.digits??[3,4]); let n; do{ n=R(...digitsRange(d)); }while(new Set(String(n)).size<Math.min(d,4));
  const s=String(n), ok=[...s].map((c,k)=>k).filter(k=>s[k]!=='0'&&s.indexOf(s[k])===s.lastIndexOf(s[k])); /*uniqdig*/
  if(!ok.length) return this.gen(); const i=ok[R(0,ok.length-1)], dig=+s[i], p=s.length-1-i;
  if(Math.random()<.5){ const v=dig*10**p; return MC(`ما قيمة الرقم ${X(dig)} في العدد ${XF(n)}؟`, XF(v), [XF(dig),XF(dig*10**(p+1)),XF(p?dig*10**(p-1):dig*100),XF(dig*10**(p+2))].filter(w=>w!==XF(v)), [`الرقم ${X(dig)} في منزلة ${PLACES[p]}.`, `قيمته ${x(`${dig} × ${fmt(10**p)} = ${fmt(v)}`)}`], 1); }
  const ws=[p+1,p-1,p+2,p-2].filter(q=>q>=0&&q<PLACES.length&&q!==p).slice(0,3).map(q=>PLACES[q]);
  return MC(`في أي منزلة يقع الرقم ${X(dig)} في العدد ${XF(n)}؟`, PLACES[p], ws, ['نعدّ المنازل من اليمين: الآحاد، العشرات، المئات، الألوف...', `الرقم ${X(dig)} في منزلة ${PLACES[p]}.`]); }});
K.expanded=(o={})=>W(o,{idea:['الصيغة التحليلية تكتب العدد مجموعًا لقيم أرقامه.','مثلًا: ٤٠٢٥ = ٤٠٠٠ + ٢٠ + ٥، ونترك المنزلة التي فيها صفر.'],rule:'العدد = مجموع قيم أرقامه',
 gen(){ const d=rng(o.digits??[3,4]), n=R(...digitsRange(d)), s=String(n);
  const parts=s.split('').map((c,i)=>+c*10**(s.length-1-i)).filter(Boolean), ex=parts.map(fmt).join(' + ');
  const w1=s.split('').map(c=>c).filter(c=>c!=='0').join(' + '), w2=parts.map((v,i)=>fmt(i===0?v/10:v)).join(' + '), w3=parts.map((v,i)=>fmt(i===parts.length-1?v*10:v)).join(' + ');
  if(Math.random()<.5) return MC(`لنكتب العدد ${XF(n)} بالصيغة التحليلية.`, x(ex), [x(w1),x(w2),x(w3)], ['نكتب قيمة كل رقم حسب منزلته.', x(ex)]);
  return MC(`ما العدد الذي صيغته التحليلية ${x(ex)}؟`, XF(n), [XF(+String(n).split('').reverse().join('')),XF(n+10**(s.length-1)),XF(sum(parts)+1)], ['نجمع القيم.', XF(n)]); }});
K.round=(o={})=>W(o,{idea:['لتقريب عدد ننظر إلى الرقم الذي على يمين المنزلة المطلوبة.','إذا كان ٥ أو أكثر نزيد رقم المنزلة ١، وإذا كان أقل من ٥ نُبقيه كما هو، ثم نجعل ما على يمينه أصفارًا.'],rule:'٥ فأكثر ← نزيد · أقل من ٥ ← نُبقي',
 gen(){ const to=pick(o.to??[10,100]), d=rng(o.digits??[2,4]); let n=R(Math.max(to+1,10**(d-1)),10**d-1); if(n%to===0) n+=R(1,to-1);
  const r=Math.round(n/to)*to, dn=Math.floor(n/to)*to, up=dn+to, nm={10:'عشرة',100:'مئة',1000:'ألف',10000:'عشرة آلاف',100000:'مئة ألف'}[to];
  return MC(`لنقرّب العدد ${XF(n)} إلى أقرب ${nm}.`, XF(r), [XF(r===dn?up:dn),XF(n-n%(to/10||1)),XF(r+to)].filter(w=>w!==XF(r)), [`العدد يقع بين ${XF(dn)} و ${XF(up)}.`, `الرقم على يمين منزلة التقريب هو ${X(Math.floor((n%to)/(to/10)))}، ${Math.floor((n%to)/(to/10))>=5?'وهو ٥ أو أكثر فنقرّب إلى الأكبر':'وهو أقل من ٥ فنقرّب إلى الأصغر'}.`, `الناتج ${XF(r)}.`]); }});
K.pattern=(o={})=>W(o,{idea:['النمط ترتيب يتكرر وفق قاعدة.','في الأنماط العددية نبحث عن الفرق بين كل عدد والذي يليه، ثم نكمل بالقاعدة نفسها.'],rule:'نكتشف القاعدة ← نكمل بها',
 gen(){ if(o.shapes||(o.mixShapes&&Math.random()<.4)){ const A=shuffle(['🔴','🟦','🔺','⭐','🟩']).slice(0,R(2,3)), seq=[]; for(let i=0;i<R(6,8);i++) seq.push(A[i%A.length]); const nx=A[seq.length%A.length];
   return MC(`ما الشكل التالي في النمط؟<br><span class="emo">${seq.join('')} ؟</span>`, `<span class="emo">${nx}</span>`, A.filter(a=>a!==nx).concat(['🟣']).map(a=>`<span class="emo">${a}</span>`), [`الوحدة المتكررة: ${A.join('')}`, `الشكل التالي ${nx}.`]); }
  const st=pick(o.steps??[1,2,5,10]), dn=!o.up&&Math.random()<.3, a=dn?R(st*6,(o.max??100)):R(o.min??0,(o.max??100)-st*6);
  const seq=[0,1,2,3].map(i=>dn?a-st*i:a+st*i), nx=dn?a-st*4:a+st*4;
  return MC(`ما العدد التالي في النمط: ${x(seq.map(fmt).join(' ، ')+' ، ...')}؟`, XF(nx), [XF(dn?nx-st:nx+st),XF(dn?nx+1:nx-1),XF(dn?seq[3]-1:seq[3]+1)], [`القاعدة: ${dn?'نطرح':'نضيف'} ${X(st)} في كل مرة.`, x(`${fmt(seq[3])} ${dn?'−':'+'} ${st} = ${fmt(nx)}`)]); }});

/* ---------- operations on whole numbers ---------- */
function carryTest(a,b){ const s=String(a).split('').reverse(), t=String(b).split('').reverse(); for(let i=0;i<Math.max(s.length,t.length);i++) if((+s[i]||0)+(+t[i]||0)>=10) return true; return false; }
function borrowTest(a,b){ const s=String(a).split('').reverse(), t=String(b).split('').reverse(); for(let i=0;i<t.length;i++) if((+s[i]||0)<(+t[i]||0)) return true; return false; }
const ctx=(op,a,b,r)=>{ const nm=pick(NAMES), I=pick([['قلمًا','أقلام'],['كتابًا','كتب'],['ملصقًا','ملصقات'],['وردة','ورود'],['خرزة','خرزات']]), m=a%100, it=[I[0],m>=3&&m<=10?I[1]:I[0]];
  if(op==='+') return `مع ${nm} ${XF(a)} ${it[1]}، وأعطتها أمها ${XF(b)} أخرى. كم أصبح معها؟`;
  if(op==='−') return `مع ${nm} ${XF(a)} ${it[1]}، أعطت صديقتها ${XF(b)} منها. كم بقي معها؟`;
  if(op==='×') return `في كل علبة ${XF(b)} ${it[1]}، ومع ${nm} ${XF(a)} علب. كم ${it[1]} معها؟`;
  return `وزّعت ${nm} ${XF(a)} ${it[1]} بالتساوي في ${b===2?'علبتين':b<=10?XF(b)+' علب':XF(b)+' علبة'}. كم في كل علبة؟`; };
K.add=(o={})=>W(o,{idea:['الجمع يعني ضمّ مجموعتين معًا لمعرفة العدد الكلي، وناتجه يسمى المجموع.','نرتب الأعداد رأسيًا ونجمع الآحاد أولًا ثم العشرات ثم المئات.','إذا كان مجموع منزلة ١٠ أو أكثر نكتب الآحاد ونُعيد تجميع العشرة إلى المنزلة التالية.'],rule:'نجمع من الآحاد ← إذا زاد على ٩ نعيد التجميع',
 gen(){ const n=o.n??2; let v,t=0; do{ v=Array.from({length:n},(_,i)=>R(...(o['t'+i]||o.a||[1,9]))); t++; }while(t<80&&o.regroup!=null&&(n===2?carryTest(v[0],v[1]):v.some((_,i)=>i&&carryTest(sum(v.slice(0,i)),v[i])))!==o.regroup);
  const s=sum(v), e=v.map(fmt).join(' + ');
  const q=o.story&&Math.random()<.4&&n===2?ctx('+',v[0],v[1]):`لنوجد ناتج ${x(e+' = ؟')}`;
  return MC(q, XF(s), [XF(s+10),XF(s-10),XF(s+1),XF(s-1)].filter(w=>w!==XF(s)), [`نجمع الآحاد ثم العشرات${s>=100?' ثم المئات':''}.`, x(e+' = '+fmt(s))]); }});
K.sub=(o={})=>W(o,{idea:['الطرح يعني أخذ جزء من مجموعة لمعرفة الباقي، وناتجه يسمى الفرق.','نطرح الآحاد أولًا ثم العشرات ثم المئات.','إذا كان الرقم العلوي أصغر من الذي تحته نُعيد التجميع: نأخذ عشرة من المنزلة التالية.','نتحقق من صحة الطرح بالجمع: الفرق + المطروح = المطروح منه.'],rule:'نطرح من الآحاد ← إذا لم يكفِ الرقم نعيد التجميع',
 gen(){ let a,b,t=0; do{ a=R(...(o.a||[2,10])); b=R(...(o.b||[1,9])); if(b>a) [a,b]=[b,a]; if(o.zeros){ const s=String(a).split(''); for(let i=1;i<s.length;i++) if(Math.random()<.6) s[i]='0'; a=+s.join(''); if(b>a) b=R(1,a); } t++; }while(t<80&&(o.regroup!=null&&borrowTest(a,b)!==o.regroup||(o.zeros&&!/0/.test(String(a).slice(1)))));
  const d=a-b; if(o.check) return MC(`ناتج ${x(`${fmt(a)} − ${fmt(b)}`)} هو ${XF(d)}. أي عملية جمع تتحقق بها من صحة الناتج؟`, x(`${fmt(d)} + ${fmt(b)} = ${fmt(a)}`), [x(`${fmt(a)} + ${fmt(b)} = ${fmt(a+b)}`),x(`${fmt(d)} + ${fmt(a)} = ${fmt(d+a)}`),x(`${fmt(d)} − ${fmt(b)} = ${fmt(d-b)}`)], ['الفرق + المطروح = المطروح منه.', x(`${fmt(d)} + ${fmt(b)} = ${fmt(a)}`)]);
  const q=o.story&&Math.random()<.4?ctx('−',a,b):`لنوجد ناتج ${x(`${fmt(a)} − ${fmt(b)} = ؟`)}`;
  return MC(q, XF(d), [XF(d+10),XF(Math.abs(d-10)),XF(a+b),XF(d+1)].filter(w=>w!==XF(d)), [`نطرح الآحاد ثم العشرات${a>=100?' ثم المئات':''}${borrowTest(a,b)?'، مع إعادة التجميع عند الحاجة':''}.`, x(`${fmt(a)} − ${fmt(b)} = ${fmt(d)}`), `للتحقق: ${x(`${fmt(d)} + ${fmt(b)} = ${fmt(a)}`)}`]); }});
K.missing=(o={})=>W(o,{idea:['الجمع والطرح عمليتان متعاكستان: إحداهما تلغي الأخرى.','لإيجاد العدد المفقود في جملة جمع نطرح: ٥ + ؟ = ٩ ⟸ ٩ − ٥ = ٤.','وفي جملة الطرح: ؟ − ٣ = ٤ ⟸ ٤ + ٣ = ٧.'],rule:'المفقود في الجمع ← نطرح · المفقود في الطرح ← نفكّر بالجمع',
 gen(){ const mx=o.max??20, c=R(3,mx), a=R(1,c-1), b=c-a, t=R(0,2);
  if(t===0) return MC(`ما العدد المفقود؟ ${x(`${a} + ☐ = ${c}`)}`, X(b), [X(c),X(b+1),X(a)].filter(w=>w!==X(b)), [`نطرح: ${x(`${c} − ${a} = ${b}`)}`]);
  if(t===1) return MC(`ما العدد المفقود؟ ${x(`${c} − ☐ = ${a}`)}`, X(b), [X(c+a),X(b+1),X(a)].filter(w=>w!==X(b)), [`نسأل: ${X(a)} + كم = ${X(c)}؟`, x(`${c} − ${a} = ${b}`)]);
  return MC(`ما العدد المفقود؟ ${x(`☐ − ${a} = ${b}`)}`, X(c), [X(b-a<0?a-b:b-a),X(c+1),X(b)].filter(w=>w!==X(c)), [`نجمع: ${x(`${b} + ${a} = ${c}`)}`]); }});
K.factFamily=(o={})=>W(o,{idea:['الحقائق المترابطة جمل جمع وطرح تستعمل الأعداد الثلاثة نفسها.','مثلًا: ٣ + ٥ = ٨ ، ٥ + ٣ = ٨ ، ٨ − ٥ = ٣ ، ٨ − ٣ = ٥.'],rule:'ثلاثة أعداد ← أربع حقائق',
 gen(){ const mul=o.mul, a=R(2,9), b=R(2,9); if(a===b) return this.gen(); const c=mul?a*b:a+b, op=mul?'×':'+', iv=mul?'÷':'−';
  return MC(`أي جملة ليست من الحقائق المترابطة للأعداد ${x(`${a} ، ${b} ، ${c}`)}؟`, x(`${a} ${iv} ${b} = ${c}`), [x(`${a} ${op} ${b} = ${c}`),x(`${c} ${iv} ${a} = ${b}`),x(`${c} ${iv} ${b} = ${a}`),x(`${b} ${op} ${a} = ${c}`)], [`الحقائق المترابطة: ${x(`${a} ${op} ${b} = ${c}`)} ، ${x(`${c} ${iv} ${b} = ${a}`)} ...`, `أما ${x(`${a} ${iv} ${b} = ${c}`)} فليست صحيحة، فليست منها.`], 1); }});
K.props=(o={})=>W(o,{idea:['خاصية الإبدال: تغيير ترتيب العددين لا يغيّر الناتج، مثل ٣ + ٤ = ٤ + ٣.','خاصية التجميع: تغيير طريقة تجميع ثلاثة أعداد لا يغيّر الناتج.','خاصية العنصر المحايد: ٧ + ٠ = ٧ ، و ٧ × ١ = ٧. وخاصية الصفر في الضرب: ٧ × ٠ = ٠.'],rule:'الإبدال · التجميع · المحايد',
 gen(){ const a=R(2,30), b=(a+R(1,28))%29+2, c=R(2,9), m=o.mul;
  const P=m?[[`${a} × ${b} = ${b} × ${a}`,'الإبدال'],[`(${c} × ${b}) × 2 = ${c} × (${b} × 2)`,'التجميع'],[`${a} × 1 = ${a}`,'العنصر المحايد'],[`${a} × 0 = 0`,'الصفر في الضرب'],[`${c} × (${b} + 2) = ${c}×${b} + ${c}×2`,'التوزيع']]
   :[[`${a} + ${b} = ${b} + ${a}`,'الإبدال'],[`(${a} + ${b}) + ${c} = ${a} + (${b} + ${c})`,'التجميع'],[`${a} + 0 = ${a}`,'العنصر المحايد'],[`${a} − 0 = ${a}`,'طرح الصفر']];
  const p=pick(P); return MC(`ما الخاصية المستعملة في: ${x(p[0])}؟`, `خاصية ${p[1]}`, P.map(q=>'خاصية '+q[1]).filter(s=>s!=='خاصية '+p[1]&&!(/طرح الصفر|المحايد/.test(s)&&/طرح الصفر|المحايد/.test(p[1]))), ['ننظر ماذا تغيّر بين الطرفين.', `الخاصية: ${p[1]}.`]); }});
K.estimate=(o={})=>W(o,{idea:['التقدير يعطينا ناتجًا قريبًا من الناتج الصحيح بسرعة.','نقرّب كل عدد أولًا إلى منزلة مناسبة، ثم نجري العملية على الأعداد المقرّبة.','التقدير مفيد للتحقق من معقولية الإجابة.'],rule:'نقرّب أولًا ← ثم نحسب',
 gen(){ const op=pick(o.ops??['+']), to=o.to??10; let a,b;
  if(op==='×'){ a=R(...(o.a||[12,99])); b=R(...(o.b||[2,9])); } else if(op==='÷'){ b=R(2,9); const q=R(...(o.q||[10,99])); a=b*q+R(1,b-1); } else { a=R(...(o.a||[10,99])); b=R(...(o.b||[10,99])); if(op==='−'&&b>a) [a,b]=[b,a]; }
  const rd=v=>Math.round(v/to)*to;
  let ra=rd(a), rb=op==='×'||op==='÷'?b:rd(b), e, why;
  if(op==='÷'){ ra=b*Math.round(a/b/to)*to||b*to; e=ra/b; why=`نختار عددًا قريبًا من ${XF(a)} يقبل القسمة على ${X(b)} بسهولة: ${XF(ra)}`; }
  else { e=op==='+'?ra+rb:op==='−'?ra-rb:ra*rb; why=`نقرّب: ${XF(a)} ≈ ${XF(ra)}${op!=='×'?` و ${XF(b)} ≈ ${XF(rb)}`:''}`; }
  return MC(`لنقدّر ناتج ${x(`${fmt(a)} ${op} ${fmt(b)}`)}${op==='÷'?'':` بتقريب ${op==='×'?X(a):'العددين'} إلى أقرب ${to===10?'عشرة':'مئة'}`}.`, XF(e), [XF(e+to*(op==='×'?b:1)),XF(Math.abs(e-to*(op==='×'?b:1))),XF(e*10)].filter(w=>w!==XF(e)), [why, `${x(`${fmt(ra)} ${op} ${fmt(rb)} = ${fmt(e)}`)} تقريبًا.`]); }});
K.mulFact=(o={})=>W(o,{idea:['الضرب جمع متكرر لمجموعات متساوية: ٤ × ٣ يعني ٤ مجموعات في كل منها ٣.','نستطيع تمثيل الضرب بشبكة (صفوف وأعمدة)، فعدد المربعات = الصفوف × الأعمدة.','حفظ حقائق الضرب يجعل الحساب أسرع.'],rule:'أ × ب = ب + ب + ... (أ مرة)',
 gen(){ const b=pick(o.by??[2,3,4,5]), a=R(o.min??0,o.max??10), p=a*b;
  if(o.array&&Math.random()<.5&&a>0) return MC(`كم مربعًا في الشبكة؟ (صفوف × أعمدة)${sqGrid(b,a)}`, X(p), [X(p+b),X(a+b),X(p-1)], [`عدد الصفوف ${X(a)} وعدد الأعمدة ${X(b)}.`, x(`${a} × ${b} = ${p}`)]);
  if(Math.random()<.25&&a>0) return MC(ctx('×',a,b), X(p), [X(p+b),X(a+b),X(p-b)], [`${X(a)} مجموعات في كل منها ${X(b)}.`, x(`${a} × ${b} = ${p}`)]);
  const s=Math.random()<.5;
  return MC(`لنوجد ناتج ${x(s?`${a} × ${b}`:`${b} × ${a}`)}.`, X(p), [X(p+b),X(Math.abs(p-b)),X(a+b)].filter(w=>w!==X(p)), [a===0?'أي عدد مضروب في الصفر يساوي صفرًا.':a===1?'أي عدد مضروب في ١ يساوي العدد نفسه.':`جمع متكرر: ${x(Array(Math.min(a,6)).fill(b).join(' + ')+(a>6?' + ...':''))}`, x(`${a} × ${b} = ${p}`)]); }});
K.mul=(o={})=>W(o,{idea:['نضرب كل رقم في العدد الأول في العدد الثاني، بدءًا من الآحاد.','إذا كان الناتج في منزلة ١٠ أو أكثر نكتب الآحاد ونحمل العشرات إلى المنزلة التالية.','عند الضرب في عدد من رقمين: نضرب في الآحاد، ثم في العشرات (ونضع صفرًا في منزلة الآحاد)، ثم نجمع الناتجين.'],rule:'نضرب من الآحاد ← نحمل ← نجمع النواتج الجزئية',
 gen(){ let a,b,t=0; do{ a=R(...(o.a||[12,99])); b=R(...(o.b||[2,9])); t++; }while(t<60&&o.regroup!=null&&((String(a).split('').some(d=>+d*b%10!==+d*b))!==o.regroup&&b<10));
  const p=a*b; const why=b<10?[`نضرب كل رقم في ${X(b)} بدءًا من الآحاد.`, x(`${fmt(a)} × ${b} = ${fmt(p)}`)]:[`${x(`${fmt(a)} × ${b%10} = ${fmt(a*(b%10))}`)}`, `${x(`${fmt(a)} × ${b-b%10} = ${fmt(a*(b-b%10))}`)}`, `نجمع: ${x(`${fmt(a*(b%10))} + ${fmt(a*(b-b%10))} = ${fmt(p)}`)}`];
  const q=o.story&&Math.random()<.35?ctx('×',b,a):`لنوجد ناتج ${x(`${fmt(a)} × ${fmt(b)}`)}.`;
  return MC(q, XF(p), [XF(p+a),XF(p-a),XF(p+10),XF(a*(b%10)+a*Math.floor(b/10))].filter(w=>w!==XF(p)), why); }});
K.mulTen=(o={})=>W(o,{idea:['عند ضرب عدد في ١٠ أو ١٠٠ أو ١٠٠٠ نضيف إلى يمينه صفرًا أو صفرين أو ثلاثة.','وعند ضرب مضاعفات العشرة مثل ٣٠٠ × ٤: نضرب ٣ × ٤ = ١٢ ثم نضيف الأصفار: ١٢٠٠.'],rule:'نضرب الأرقام غير الصفرية ← نضيف الأصفار',
 gen(){ const a=R(2,9), z=R(o.minZ??1,o.maxZ??3), b=o.two?R(2,9)*10:R(2,9), A=a*10**z, p=A*b;
  return MC(`لنوجد ناتج ${x(`${fmt(A)} × ${b}`)}.`, XF(p), [XF(p/10),XF(p*10),XF(a*b)].filter(w=>w!==XF(p)), [x(`${a} × ${b} = ${a*b}`), `نضيف ${X(z+(o.two?1:0))} من الأصفار: ${XF(p)}`]); }});
K.div=(o={})=>W(o,{idea:['القسمة توزيع بالتساوي، أو تكوين مجموعات متساوية.','القسمة عكس الضرب: ١٢ ÷ ٣ = ٤ لأن ٤ × ٣ = ١٢.','القسمة طرح متكرر أيضًا: نطرح ٣ من ١٢ حتى نصل إلى الصفر ونعدّ المرات.','أي عدد مقسوم على ١ يساوي نفسه، والصفر مقسوم على أي عدد يساوي صفرًا، ولا نقسم على الصفر.'],rule:'أ ÷ ب = ؟ ⟸ ؟ × ب = أ',
 gen(){ const b=pick(o.by??[2,5,10]), q=R(o.min??0,o.max??10), a=b*q;
  if(o.rep&&Math.random()<.5&&q>0&&q<7) return MC(`نطرح ${X(b)} من ${X(a)} مرات متكررة حتى نصل إلى الصفر. كم مرة نطرح؟`, X(q), [X(q+1),X(q-1),X(b)].filter(w=>w!==X(q)), [x(Array.from({length:q},(_,i)=>a-b*i).concat([0]).join(' → ')), `عدد المرات ${X(q)}، إذن ${x(`${a} ÷ ${b} = ${q}`)}`]);
  if(Math.random()<.25&&q>1) return MC(ctx('÷',a,b), X(q), [X(q+1),X(a-b),X(b)].filter(w=>w!==X(q)), [`نقسم ${X(a)} على ${X(b)}.`, x(`${a} ÷ ${b} = ${q}`), `للتحقق: ${x(`${q} × ${b} = ${a}`)}`]);
  return MC(`لنوجد ناتج ${x(`${a} ÷ ${b}`)}.`, X(q), [X(q+1),X(Math.abs(q-1)),X(a-b),X(b)].filter(w=>w!==X(q)), [`نسأل: أي عدد × ${X(b)} = ${X(a)}؟`, x(`${q} × ${b} = ${a}`), `إذن ${x(`${a} ÷ ${b} = ${q}`)}`]); }});
K.divLong=(o={})=>W(o,{idea:['في القسمة الطويلة نكرر الخطوات: نقسم، نضرب، نطرح، ننزل الرقم التالي.','نبدأ من أكبر منزلة في المقسوم.','إذا بقي عدد أصغر من المقسوم عليه في النهاية فهو باقي القسمة.'],rule:'نقسم ← نضرب ← نطرح ← نُنزل',
 gen(){ const b=R(...(o.b||[2,9])), q=R(...(o.q||[12,99])), r=o.rem?R(1,b-1):0, a=b*q+r;
  const ans=r?x(`${fmt(q)} والباقي ${r}`):XF(q);
  const w=r?[x(`${fmt(q)} والباقي ${r+1>=b?r-1||b-1:r+1}`),x(`${fmt(q+1)} والباقي ${r}`),x(`${fmt(q-1)} والباقي ${r}`)]:[XF(q+1),XF(q-1),XF(q+10)];
  return MC(`لنوجد ناتج ${x(`${fmt(a)} ÷ ${fmt(b)}`)}.`, ans, w.filter(v=>v!==ans), [`نقسم منزلة منزلة بدءًا من اليسار.`, `${x(`${fmt(q)} × ${b} = ${fmt(b*q)}`)}${r?` ، والباقي ${x(`${fmt(a)} − ${fmt(b*q)} = ${r}`)}`:''}`, `الناتج ${ans}`]); }});
K.divInterp=(o={})=>W(o,{idea:['في المسائل الحياتية نقرر ماذا نفعل بالباقي حسب السؤال.','أحيانًا نهمل الباقي، وأحيانًا نزيد الناتج واحدًا، وأحيانًا يكون الباقي هو الجواب.'],rule:'نقرأ السؤال ← نقرر مصير الباقي',
 gen(){ const b=R(4,9), q=R(3,12), r=R(1,b-1), a=b*q+r;
  if(Math.random()<.5) return MC(`في رحلة ${X(a)} طالبًا، وتتسع كل سيارة لـ ${X(b)} طلاب. كم سيارة نحتاج على الأقل؟`, X(q+1), [X(q),X(r),X(q+2)], [x(`${a} ÷ ${b} = ${q}`)+` والباقي ${X(r)}`, `الطلاب الباقون يحتاجون سيارة إضافية، فالجواب ${X(q+1)}.`]);
  return MC(`مع هيا ${X(a)} حبة حلوى، تريد وضع ${X(b)} في كل كيس. كم كيسًا ممتلئًا تحصل عليه؟`, X(q), [X(q+1),X(r),X(b)], [x(`${a} ÷ ${b} = ${q}`)+` والباقي ${X(r)}`, `الحلوى الباقية لا تملأ كيسًا، فالجواب ${X(q)}.`]); }});
K.chooseOp=(o={})=>W(o,{idea:['نقرأ المسألة جيدًا ونسأل: هل نضمّ أشياء (جمع)، أم نأخذ منها (طرح)، أم مجموعات متساوية (ضرب)، أم نوزّع بالتساوي (قسمة)؟','كلمات مثل «أصبح، معًا» تشير غالبًا إلى الجمع، و«بقي، أكثر بكم» إلى الطرح.'],rule:'ضمّ ← جمع · أخذ أو مقارنة ← طرح',
 gen(){ const ops=o.ops??['+','−'], op=pick(ops), a=R(20,90), b=R(2,op==='×'||op==='÷'?9:19), A=op==='÷'?a-a%b:a;
  const names={'+':'الجمع','−':'الطرح','×':'الضرب','÷':'القسمة'};
  return MC(`ما العملية المناسبة لحل المسألة؟<br>${ctx(op,A,b)}`, names[op], ops.concat(['+','−','×','÷']).filter((v,i,s)=>s.indexOf(v)===i&&v!==op).slice(0,3).map(v=>names[v]), [{'+':'نضمّ عددين معًا.','−':'نأخذ جزءًا ونبحث عن الباقي.','×':'مجموعات متساوية.','÷':'توزيع بالتساوي.'}[op], `العملية: ${names[op]}.`]); }});
K.orderOps=(o={})=>W(o,{idea:['عندما تحتوي العبارة على أكثر من عملية نتبع ترتيبًا ثابتًا:','أولًا ما بين الأقواس، ثم القوى، ثم الضرب والقسمة من اليمين إلى اليسار، ثم الجمع والطرح من اليمين إلى اليسار.'],rule:'أقواس ← قوى ← ضرب وقسمة ← جمع وطرح',
 gen(){ const a=R(2,9), b=R(2,9), c=R(2,9), d=R(1,9), t=R(0,o.pow?3:2);
  let e,v,w;
  if(t===0){ e=`${a} + ${b} × ${c}`; v=a+b*c; w=(a+b)*c; }
  else if(t===1){ e=`(${a} + ${b}) × ${c}`; v=(a+b)*c; w=a+b*c; }
  else if(t===2){ e=`${a*b} ÷ ${b} − ${d}`; v=a-d; w=a*b/(b-d)|0; if(a-d<0) return this.gen(); }
  else { e=`${a} + ${pw(c,2)} × 2`; v=a+c*c*2; w=(a+c*c)*2; }
  return MC(`لنوجد قيمة ${x(e)}.`, X(v), [X(w),X(v+1),X(v+c)].filter(s=>s!==X(v)), ['نتبع ترتيب العمليات.', t===1?`الأقواس أولًا: ${X(a+b)}`:t===3?`القوة أولًا: ${x(pw(c,2)+' = '+c*c)}`:'الضرب أو القسمة قبل الجمع والطرح.', `الناتج ${X(v)}`]); }});

/* ---------- algebra for elementary ---------- */
K.evalExpr=(o={})=>W(o,{idea:['المتغير رمز أو حرف يمثل عددًا مجهولًا، مثل س أو ن.','العبارة الجبرية تحتوي على متغير وعدد وعملية، مثل ن + ٥.','لحساب قيمة العبارة نعوّض قيمة المتغير ثم نحسب.'],rule:'نعوّض ← نحسب',
 gen(){ const v=pick(['س','ن','ص']), a=R(2,9), b=R(1,12), n=R(1,10), ops=o.ops??['+','−','×'], op=pick(ops);
  const e=op==='+'?`${v} + ${b}`:op==='−'?`${v+''} − ${b}`:op==='×'?`${a}${v}`:`${v} ÷ ${a}`;
  const nn=op==='÷'?a*n:op==='−'?n+b:n, r=op==='+'?nn+b:op==='−'?nn-b:op==='×'?a*nn:nn/a;
  return MC(`لنوجد قيمة العبارة ${x(e)} عندما ${x(`${v} = ${nn}`)}.`, X(r), [X(r+1),X(op==='×'?a+nn:r+b),X(Math.abs(r-1))].filter(s=>s!==X(r)), [`نعوّض ${x(`${v} = ${nn}`)}.`, x(e.replace(op==='×'?`${a}${v}`:v,op==='×'?`${a} × ${nn}`:nn)+' = '+r)]); }});
K.eq=(o={})=>W(o,{idea:['المعادلة جملة فيها إشارة يساوي (=) ومتغير.','لحلها نستعمل العملية العكسية: إذا جُمع عدد نطرحه من الطرفين، وإذا ضُرب نقسم الطرفين عليه.','نتحقق بتعويض الحل في المعادلة.'],rule:'العملية العكسية للطرفين',
 gen(){ const v=pick(['س','ن','م']), op=pick(o.ops??['+','−','×']), n=R(1,12), a=R(2,9);
  let e,why; if(op==='+'){ e=`${v} + ${a} = ${n+a}`; why=`نطرح ${X(a)} من الطرفين.`; } else if(op==='−'){ e=`${v} − ${a} = ${n}`; why=`نجمع ${X(a)} للطرفين.`; } else if(op==='×'){ e=`${a}${v} = ${a*n}`; why=`نقسم الطرفين على ${X(a)}.`; } else { e=`${v} ÷ ${a} = ${n}`; why=`نضرب الطرفين في ${X(a)}.`; }
  const ans=op==='−'?n+a:op==='÷'?n*a:n;
  return MC(`لنحلّ المعادلة ${x(e)}.`, x(`${v} = ${ans}`), [x(`${v} = ${ans+a}`),x(`${v} = ${Math.abs(ans-a)||ans+2}`),x(`${v} = ${ans+1}`)], [why, x(`${v} = ${ans}`)]); }});
K.funcTable=(o={})=>W(o,{idea:['جدول الدالة يبيّن كيف تتحول قيمة المدخلة إلى المخرجة وفق قاعدة ثابتة.','نكتشف القاعدة بمقارنة كل مدخلة بمخرجتها، ونتأكد أنها تنطبق على كل الصفوف.'],rule:'المدخلة ← القاعدة ← المخرجة',
 gen(){ const op=pick(o.ops??['+','−','×','÷']), k=R(2,9); const f=v=>op==='+'?v+k:op==='−'?v-k:op==='×'?v*k:v/k;
  let ins=shuffle([1,2,3,4,5,6,7,8].map(v=>op==='÷'?v*k:op==='−'?v+k:v)).slice(0,4).sort((a,b)=>a-b);
  const last=ins.pop(), rows=ins.map(v=>[X(v),X(f(v))]).concat([[X(last),'؟']]);
  return MC(`لنكمل الجدول باكتشاف القاعدة:${table(['المدخلة','المخرجة'],rows)}`, X(f(last)), [X(f(last)+1),X(f(last)+k),X(last)].filter(s=>s!==X(f(last))), [`القاعدة: ${{'+':'نضيف','−':'نطرح','×':'نضرب في','÷':'نقسم على'}[op]} ${X(k)}.`, x(`${last} ${op} ${k} = ${f(last)}`)]); }});
K.numSentence=(o={})=>W(o,{idea:['الجملة العددية تستعمل الأعداد والرموز لتمثيل موقف، مثل ٨ − ٣ = ٥.','العبارة العددية لا تحتوي على إشارة يساوي، مثل ٨ − ٣.'],rule:'جملة = عبارة = عبارة',
 gen(){ const a=R(10,60), b=R(2,20), op=pick(['+','−']), nm=pick(NAMES);
  const st=op==='+'?`كان مع ${nm} ${X(a)} ريالًا، ثم أخذت ${X(b)} ريالات أخرى.`:`كان مع ${nm} ${X(a)} ريالًا، وصرفت منها ${X(b)} ريالات.`;
  const r=op==='+'?a+b:a-b;
  return MC(`أي جملة عددية تمثل الموقف؟<br>${st}`, x(`${a} ${op} ${b} = ${r}`), [x(`${a} ${op==='+'?'−':'+'} ${b} = ${op==='+'?a-b:a+b}`),x(`${b} − ${a} = ${b-a}`),x(`${a} × ${b} = ${a*b}`)], [op==='+'?'زادت النقود، فنجمع.':'نقصت النقود، فنطرح.', x(`${a} ${op} ${b} = ${r}`)]); }});

/* ---------- number theory ---------- */
const factors=n=>{ const f=[]; for(let i=1;i<=n;i++) if(n%i===0) f.push(i); return f; };
const isPrime=n=>n>1&&factors(n).length===2;
K.factors=(o={})=>W(o,{idea:['عوامل العدد هي الأعداد التي تقسمه دون باقٍ، مثل عوامل ١٢: ١، ٢، ٣، ٤، ٦، ١٢.','مضاعفات العدد هي نواتج ضربه في ١، ٢، ٣، ... مثل مضاعفات ٤: ٤، ٨، ١٢، ١٦.'],rule:'العامل يقسم العدد · المضاعف ناتج ضرب العدد',
 gen(){ const n=pick([12,16,18,20,24,28,30,32,36,40,42,45,48]);
  if(Math.random()<.5){ const f=factors(n), nf=[...Array(n).keys()].slice(2).filter(v=>n%v); const k=pick(f.filter(v=>v>1&&v<n)); return MC(`أي الأعداد التالية عامل من عوامل ${X(n)}؟`, X(k), shuffle(nf).slice(0,3).map(X), [`${x(`${n} ÷ ${k} = ${n/k}`)} دون باقٍ.`, `عوامل ${X(n)}: ${x(f.join('، '))}`]); }
  const m=R(3,9), k=R(2,9); return MC(`أي الأعداد التالية من مضاعفات ${X(m)}؟`, X(m*k), [X(m*k+1),X(m*k-1),X(m*k+m-1)].filter(s=>s!==X(m*k)), [x(`${m} × ${k} = ${m*k}`)]); }});
K.gcf=(o={})=>W(o,{idea:['القاسم المشترك الأكبر (ق.م.أ) لعددين هو أكبر عدد يقسم كلًا منهما دون باقٍ.','نكتب عوامل كل عدد، ثم نختار أكبر عامل مشترك.','ونستعمله لتبسيط الكسور.'],rule:'ق.م.أ = أكبر عامل مشترك',
 gen(){ const g=R(2,9), a=g*R(2,7), b=g*R(2,7); if(a===b) return this.gen(); const G=gcd(a,b);
  return MC(`ما القاسم المشترك الأكبر للعددين ${X(a)} و ${X(b)}؟`, X(G), [X(Math.min(a,b)),X(G===1?2:1),X(a*b/G),X(G*2)].filter(s=>s!==X(G)), [`عوامل ${X(a)}: ${x(factors(a).join('، '))}`, `عوامل ${X(b)}: ${x(factors(b).join('، '))}`, `أكبر عامل مشترك: ${X(G)}`]); }});
K.lcmK=(o={})=>W(o,{idea:['المضاعف المشترك الأصغر (م.م.أ) لعددين هو أصغر عدد غير الصفر يكون مضاعفًا لكل منهما.','نكتب مضاعفات كل عدد حتى نجد أول عدد مشترك.','ونستعمله لتوحيد المقامات.'],rule:'م.م.أ = أصغر مضاعف مشترك',
 gen(){ const a=R(2,12), b=R(2,12); if(a===b) return this.gen(); const Lm=lcm(a,b);
  return MC(`ما المضاعف المشترك الأصغر للعددين ${X(a)} و ${X(b)}؟`, X(Lm), [X(a*b===Lm?Lm*2:a*b),X(gcd(a,b)),X(Lm+Math.min(a,b))].filter(s=>s!==X(Lm)), [`مضاعفات ${X(a)}: ${x([1,2,3,4,5,6].map(i=>a*i).join('، ')+'، ...')}`, `مضاعفات ${X(b)}: ${x([1,2,3,4,5,6].map(i=>b*i).join('، ')+'، ...')}`, `أصغر مضاعف مشترك: ${X(Lm)}`]); }});
K.prime=(o={})=>W(o,{idea:['العدد الأولي عدد أكبر من ١ له عاملان فقط: ١ والعدد نفسه، مثل ٢، ٣، ٥، ٧، ١١.','العدد غير الأولي له أكثر من عاملين، مثل ٩ (١، ٣، ٩).','العدد ١ ليس أوليًا ولا غير أولي.'],rule:'أولي: عاملان فقط',
 gen(){ if(o.factorize&&Math.random()<.6){ const ps=[2,2,3,5,2,3,7]; const k=shuffle(ps.slice()).slice(0,R(3,4)).sort((a,b)=>a-b), n=k.reduce((a,b)=>a*b,1);
   const tree=k.join(' × '), w=[k.slice(0,-1).concat([k[k.length-1]+1]), [k[0]*k[1],...k.slice(2)], k.slice(1)].map(a=>a.join(' × '));
   return MC(`لنكتب العدد ${X(n)} على صورة حاصل ضرب عوامله الأولية.`, x(tree), w.filter(s=>s!==tree).map(x), ['نقسم على أصغر عدد أولي ممكن، ونكرر.', x(`${n} = ${tree}`)]); }
  const pr=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47], cp=[4,6,8,9,10,12,14,15,16,18,20,21,22,25,27,33,35,39,49,51];
  if(Math.random()<.5){ const p=pick(pr); return MC('أي الأعداد التالية عدد أولي؟', X(p), shuffle(cp.slice()).slice(0,3).map(X), [`عوامل ${X(p)}: ${x('1، '+p)} فقط.`, 'إذن هو عدد أولي.']); }
  const c=pick(cp); return MC('أي الأعداد التالية عدد غير أولي؟', X(c), shuffle(pr.slice()).slice(0,3).map(X), [`عوامل ${X(c)}: ${x(factors(c).join('، '))}`, 'له أكثر من عاملين، فهو غير أولي.']); }});
K.powers=(o={})=>W(o,{idea:['القوة طريقة مختصرة لكتابة الضرب المتكرر: ٢³ = ٢ × ٢ × ٢ = ٨.','العدد الكبير يسمى الأساس، والصغير المرفوع يسمى الأس ويبين عدد مرات تكرار الأساس.'],rule:'أساسᵃ = الأساس مضروبًا في نفسه أ مرة',
 gen(){ const b=R(2,o.maxB??6), e=R(2,o.maxE??4), v=b**e;
  if(Math.random()<.5) return MC(`لنوجد قيمة ${x(pw(b,e))}.`, X(v), [X(b*e),X(b**(e-1)),X(b+e),X(v+b)].filter(s=>s!==X(v)), [x(`${pw(b,e)} = ${Array(e).fill(b).join(' × ')}`), `= ${X(v)}`]);
  return MC(`لنكتب ${x(Array(e).fill(b).join(' × '))} على صورة قوة.`, x(pw(b,e)), [x(pw(e,b)),x(`${b} × ${e}`),x(pw(b,e+1))], [`الأساس ${X(b)} تكرر ${X(e)} مرات.`, x(pw(b,e))]); }});

/* ---------- fractions ---------- */
const FR=(n,d)=>x(frs(n,d));
const mixed=(w,n,d)=>x(`${w}${n?' '+frs(n,d):''}`);
K.fracPart=(o={})=>W(o,{idea:['الكسر يمثل جزءًا من كلّ مقسوم إلى أجزاء متطابقة.','المقام (الأسفل) عدد الأجزاء كلها، والبسط (الأعلى) عدد الأجزاء المظللة أو المأخوذة.','وكسر الوحدة بسطه ١، مثل ½ و ⅓.'],rule:'الكسر = الأجزاء المظللة ÷ الأجزاء كلها',
 gen(){ const d=R(2,o.maxD??8), n=o.unit?1:R(1,o.allowWhole?d:d-1);
  if(o.set&&Math.random()<.5){ const e=pick(EMO); const tot=d, k=n; const row=Array.from({length:tot},(_,i)=>i<k?e:'⚪').join('');
   return MC(`ما الكسر الذي يمثل الأشياء الملوّنة من المجموعة؟<br><span class="emo">${row}</span>`, FR(k,tot), [FR(tot-k||1,tot),FR(k,tot+1),FR(tot,k)].filter(s=>s!==FR(k,tot)), [`عدد الأشياء كلها ${X(tot)}، والملوّنة ${X(k)}.`, `الكسر ${FR(k,tot)}`]); }
  return MC(`ما الكسر الذي يمثل الجزء المظلل؟${barFrac(n,d)}`, FR(n,d), [FR(d-n||d,d),FR(n,d+1),FR(d,n),FR(n+1,d)].filter(s=>s!==FR(n,d)), [`الشكل مقسوم إلى ${X(d)} أجزاء متطابقة، المظلل منها ${X(n)}.`, `الكسر ${FR(n,d)}`]); }});
K.fracEquiv=(o={})=>W(o,{idea:['الكسور المتكافئة كسور مختلفة في الشكل لكنها تمثل الكمية نفسها، مثل ½ = ²⁄٤.','نحصل على كسر مكافئ بضرب البسط والمقام في العدد نفسه، أو قسمتهما على العدد نفسه.'],rule:'(البسط × ك) ÷ (المقام × ك) كسر مكافئ',
 gen(){ const d=R(2,6), n=R(1,d-1), k=R(2,5); if(gcd(n,d)>1) return this.gen();
  if(Math.random()<.5) return MC(`أي كسر يكافئ ${FR(n,d)}؟`, FR(n*k,d*k), [FR(n+k,d+k),FR(n*k,d),FR(n,d*k)], [`نضرب البسط والمقام في ${X(k)}.`, `${FR(n,d)} = ${FR(n*k,d*k)}`]);
  return MC(`لنكمل: ${FR(n,d)} = ${x(frs('؟',d*k))}`, X(n*k), [X(n+k),X(n*d),X(d*k-n)].filter(s=>s!==X(n*k)), [`ضُرب المقام في ${X(k)}، فنضرب البسط في ${X(k)} أيضًا.`, x(`${n} × ${k} = ${n*k}`)]); }});
K.simplify=(o={})=>W(o,{idea:['تبسيط الكسر يعني كتابته في أبسط صورة، أي لا يوجد عامل مشترك بين البسط والمقام غير ١.','نقسم البسط والمقام على القاسم المشترك الأكبر لهما.'],rule:'نقسم البسط والمقام على ق.م.أ',
 gen(){ const d=R(2,9), n=R(1,d-1), k=R(2,6); if(gcd(n,d)>1) return this.gen(); const N_=n*k, D_=d*k;
  return MC(`لنكتب ${FR(N_,D_)} في أبسط صورة.`, FR(n,d), [FR(N_/ (k>2&&N_%2===0&&D_%2===0?2:1),D_/(k>2&&N_%2===0&&D_%2===0?2:1)),FR(n+1,d),FR(d,n),FR(n,d+1)].filter(s=>s!==FR(n,d)&&s!==FR(N_,D_)), [`ق.م.أ للعددين ${X(N_)} و ${X(D_)} هو ${X(k)}.`, `${x(`${N_} ÷ ${k} = ${n}`)} و ${x(`${D_} ÷ ${k} = ${d}`)}`, FR(n,d)]); }});
K.fracCompare=(o={})=>W(o,{idea:['إذا تساوى المقامان فالكسر ذو البسط الأكبر هو الأكبر.','إذا تساوى البسطان فالكسر ذو المقام الأصغر هو الأكبر، لأن أجزاءه أكبر.','وإذا اختلفا نوحّد المقامات أولًا.'],rule:'نوحّد المقامات ← نقارن البسوط',
 gen(){ const O=['&gt;','&lt;','=']; let a,b,c,d;
  const t=o.like?0:R(0,2); if(t===0){ b=d=R(3,10); a=R(1,b-1); c=R(1,b-1); } else if(t===1){ a=c=R(1,3); b=R(a+1,9); d=R(a+1,9); } else { b=R(2,8); d=R(2,8); a=R(1,b-1); c=R(1,d-1); }
  const L=a*d, Rr=c*b, s=L>Rr?'&gt;':L<Rr?'&lt;':'=';
  return MC(`لنختر الرمز المناسب: ${FR(a,b)} ◯ ${FR(c,d)}`, x(s), O.filter(v=>v!==s).map(x), [t===0?'المقامان متساويان، فنقارن البسطين.':t===1?'البسطان متساويان، فالمقام الأصغر يعني أجزاء أكبر.':`نوحّد المقامات: ${FR(a*d,b*d)} و ${FR(c*b,b*d)}`, `${FR(a,b)} ${s} ${FR(c,d)}`], {order:O.map(x)}); }});
K.fracAdd=(o={})=>W(o,{idea:o.unlike?['لجمع كسرين أو طرحهما بمقامين مختلفين نوحّد المقامين أولًا باستعمال المضاعف المشترك الأصغر.','ثم نجمع البسطين أو نطرحهما ونبقي المقام الموحّد، ونبسّط الناتج.']:['لجمع كسرين متشابهين (لهما المقام نفسه) نجمع البسطين ونُبقي المقام كما هو.','وللطرح نطرح البسطين ونبقي المقام. ثم نبسّط الناتج إن أمكن.'],rule:o.unlike?'نوحّد المقامات ← نجمع أو نطرح البسوط':'نجمع البسطين · المقام يبقى',
 gen(){ const sub=(o.sub!=null?!!o.sub:Math.random()<.5);
  let a,b,c,d; if(o.unlike){ b=R(2,6); d=R(2,8); if(b===d) d=b+1; a=R(1,b-1); c=R(1,d-1); } else { b=d=R(3,12); a=R(1,b-1); c=R(1,b-1); }
  if(sub&&a*d<c*b){ [a,b,c,d]=[c,d,a,b]; }
  const den=lcm(b,d), num=sub?a*den/b-c*den/d:a*den/b+c*den/d, f=F(num,den);
  const ans=x(fh(f)), w=[x(fh(F(sub?a-c:a+c,b+d))),x(fh(F(num+1,den))),x(fh(F(sub?a*den/b+c*den/d:Math.abs(a*den/b-c*den/d),den)))].filter(s=>s!==ans);
  if(num===0) return this.gen();
  return MC(`لنوجد ناتج ${x(`${frs(a,b)} ${sub?'−':'+'} ${frs(c,d)}`)} في أبسط صورة.`, ans, w, [b===d?`المقامان متساويان، ف${sub?'نطرح':'نجمع'} البسطين: ${x(`${a} ${sub?'−':'+'} ${c} = ${num}`)}`:`نوحّد المقامات على ${X(den)}: ${x(`${frs(a*den/b,den)} ${sub?'−':'+'} ${frs(c*den/d,den)}`)}`, `${FR(num,den)}${f.d!==den||f.n!==num?` = ${ans}`:''}`]); }});
K.mixedNum=(o={})=>W(o,{idea:['الكسر غير الفعلي بسطه أكبر من مقامه أو يساويه، مثل ⁷⁄٣.','العدد الكسري يتكون من عدد كلي وكسر، مثل ٢ ⅓.','للتحويل من كسر غير فعلي إلى عدد كسري نقسم البسط على المقام: الناتج هو العدد الكلي، والباقي بسط الكسر.'],rule:'⁷⁄٣ = ٢ ⅓ لأن ٧ ÷ ٣ = ٢ والباقي ١',
 gen(){ const d=R(2,9), w=R(1,6), n=R(1,d-1), im=w*d+n;
  if(Math.random()<.5) return MC(`لنكتب ${FR(im,d)} على صورة عدد كسري.`, mixed(w,n,d), [mixed(w+1,n,d),mixed(w,n+1>=d?n-1||1:n+1,d),mixed(n,w,d)].filter(s=>s!==mixed(w,n,d)), [x(`${im} ÷ ${d} = ${w}`)+` والباقي ${X(n)}`, mixed(w,n,d)]);
  return MC(`لنكتب ${mixed(w,n,d)} على صورة كسر غير فعلي.`, FR(im,d), [FR(w+n,d),FR(w*n+d,d),FR(im+1,d)], [x(`${w} × ${d} + ${n} = ${im}`), FR(im,d)]); }});
K.fracRound=(o={})=>W(o,{idea:['نقرّب الكسر إلى ٠ أو ½ أو ١ بمقارنة بسطه بمقامه.','إذا كان البسط أصغر كثيرًا من نصف المقام نقرّبه إلى ٠، وإذا كان قريبًا من نصف المقام نقرّبه إلى ½، وإذا كان قريبًا من المقام نقرّبه إلى ١.'],rule:'نقارن البسط بنصف المقام',
 gen(){ const d=R(6,12); const t=R(0,2); const n=t===0?R(1,Math.max(1,Math.floor(d/5))):t===1?Math.round(d/2)+pick([0,0,-1,1]):d-R(0,1); const v=n/d; const r=v<.25?0:v<.75?1:2;
  const O=['0','½','1']; if(n<1||n>d) return this.gen();
  return MC(`لنقرّب الكسر ${FR(n,d)} إلى ٠ أو ½ أو ١.`, x(O[r]), O.filter((_,i)=>i!==r).map(x), [`نصف المقام ${X(d/2)}، والبسط ${X(n)}.`, `${FR(n,d)} أقرب إلى ${x(O[r])}.`], {order:O.map(x)}); }});
K.fracMul=(o={})=>W(o,{idea:['لضرب كسرين نضرب البسط في البسط، والمقام في المقام، ثم نبسّط.','ولضرب كسر في عدد كلي نكتب العدد الكلي على صورة كسر مقامه ١.','وللأعداد الكسرية نحوّلها أولًا إلى كسور غير فعلية.'],rule:'(أ ÷ ب) × (جـ ÷ د) = (أ × جـ) ÷ (ب × د)',
 gen(){ let a,b,c,d; if(o.mixed){ const w=R(1,3); b=R(2,5); a=w*b+R(1,b-1); d=R(2,5); c=R(1,d-1)+ (Math.random()<.5?d:0); } else { b=R(2,9); a=R(1,b-1); d=R(2,9); c=R(1,d-1); }
  const f=F(a*c,b*d), sh=v=>v.n>v.d&&v.d>1?mixed(Math.floor(v.n/v.d),v.n%v.d,v.d):x(fh(v)); const ans=sh(f);
  return MC(`لنوجد ناتج ${x(`${frs(a,b)} × ${frs(c,d)}`)} في أبسط صورة.`, ans, [sh(F(a+c,b+d)),sh(F(a*d,b*c)),sh(F(a*c+1,b*d))].filter(s=>s!==ans), [`نضرب البسطين: ${x(`${a} × ${c} = ${a*c}`)}، والمقامين: ${x(`${b} × ${d} = ${b*d}`)}`, `${FR(a*c,b*d)} = ${ans}`]); }});
K.fracDiv=(o={})=>W(o,{idea:['لقسمة كسر على كسر نضرب الكسر الأول في مقلوب الكسر الثاني.','مقلوب الكسر نبدّل فيه البسط والمقام، فمقلوب ⅔ هو ³⁄٢.'],rule:'أ ÷ ب = أ × مقلوب ب',
 gen(){ const b=R(2,9), a=R(1,b-1), d=R(2,9), c=R(1,d-1); const f=F(a*d,b*c); const sh=v=>v.n>v.d&&v.d>1?mixed(Math.floor(v.n/v.d),v.n%v.d,v.d):x(fh(v)); const ans=sh(f);
  return MC(`لنوجد ناتج ${x(`${frs(a,b)} ÷ ${frs(c,d)}`)} في أبسط صورة.`, ans, [sh(F(a*c,b*d)),sh(F(b*c,a*d)),sh(F(a*d+1,b*c))].filter(s=>s!==ans), [`نضرب في المقلوب: ${x(`${frs(a,b)} × ${frs(d,c)}`)}`, `${FR(a*d,b*c)} = ${ans}`]); }});
K.fracOf=(o={})=>W(o,{idea:['لإيجاد كسر من عدد نقسم العدد على المقام ثم نضرب الناتج في البسط.','مثلًا: ¾ من ١٢ ⟸ ١٢ ÷ ٤ = ٣ ، ٣ × ٣ = ٩.'],rule:'(العدد ÷ المقام) × البسط',
 gen(){ const d=R(2,8), n=R(1,d-1), k=R(2,10), t=d*k;
  return MC(`لنوجد ${FR(n,d)} من ${X(t)}.`, X(n*k), [X(k),X(t-n*k),X(n*k+n)].filter(s=>s!==X(n*k)), [x(`${t} ÷ ${d} = ${k}`), x(`${k} × ${n} = ${n*k}`)]); }});

/* ---------- decimals ---------- */
const DS=v=>x(String(+v.toFixed(4)));
K.decModel=(o={})=>W(o,{idea:['الكسر العشري طريقة أخرى لكتابة الكسور التي مقامها ١٠ أو ١٠٠ أو ١٠٠٠.','الجزء من عشرة يُكتب ٠٫١، والجزء من مئة يُكتب ٠٫٠١.','في الشبكة المئوية: كل مربع صغير = ٠٫٠١، وكل صف = ٠٫١.'],rule:'¹⁄١٠ = ٠٫١ · ¹⁄١٠٠ = ٠٫٠١',
 gen(){ const n=R(1,99); if(Math.random()<.5) return MC(`ما الكسر العشري الذي يمثل الجزء المظلل؟${gridFrac(n)}`, DS(n/100), [DS(n/10>9.9?n/1000:n/10),DS((100-n)/100),DS(n/1000)].filter(s=>s!==DS(n/100)), [`المظلل ${X(n)} مربعًا من ${X(100)}.`, `${FR(n,100)} = ${DS(n/100)}`]);
  const t=R(1,9); return MC(`لنكتب ${FR(t,10)} على صورة كسر عشري.`, DS(t/10), [DS(t/100),DS(t),DS(t/10+1)], ['المقام ١٠، فالرقم في منزلة الأجزاء من عشرة.', DS(t/10)]); }});
K.decPlace=(o={})=>W(o,{idea:['المنازل على يمين الفاصلة العشرية: الأجزاء من عشرة، ثم الأجزاء من مئة، ثم الأجزاء من ألف.','قيمة الرقم = الرقم × قيمة منزلته، ففي ٣٫٤٧ قيمة الرقم ٧ هي ٠٫٠٧.'],rule:'٠٫١ ← ٠٫٠١ ← ٠٫٠٠١',
 gen(){ const dp=o.dp??3, w=R(0,99), f=R(10**(dp-1),10**dp-1), s=`${w}.${String(f).padStart(dp,'0')}`; const fs=s.split('.')[1], i=R(0,fs.length-1), dg=+fs[i];
  if(!dg||s.split(fs[i]).length>2) return this.gen(); /*uniqdig*/ const nm=['الأجزاء من عشرة','الأجزاء من مئة','الأجزاء من ألف'];
  return MC(`ما قيمة الرقم ${X(dg)} في العدد ${x(s)}؟`, DS(dg/10**(i+1)), [DS(dg/10**(i+2)),DS(dg/10**i),X(dg)].filter(v=>v!==DS(dg/10**(i+1))), [`الرقم ${X(dg)} في منزلة ${nm[i]}.`, DS(dg/10**(i+1))]); }});
K.decRound=(o={})=>W(o,{idea:['نقرّب الكسر العشري بالطريقة نفسها للأعداد الكلية: ننظر إلى الرقم على يمين منزلة التقريب.','إذا كان ٥ أو أكثر نزيد رقم المنزلة ١، وإلا نُبقيه، ونحذف ما على يمينه.'],rule:'٥ فأكثر ← نزيد',
 gen(){ const p=pick(o.to??[0,1,2]), v=R(100,99999)/1000; const r=+(Math.round(Math.round(v*1000)/10**(3-p))/10**p).toFixed(p); /* v has 3 decimals: round on whole thousandths, because 80.865*100 is 8086.4999… */ const nm=['أقرب عدد كلي','أقرب جزء من عشرة','أقرب جزء من مئة'][p];
  const alt=+(Math.floor(v*10**p)/10**p).toFixed(p), alt2=+(Math.ceil(v*10**p)/10**p).toFixed(p);
  if(+v.toFixed(p+2)===r) return this.gen();
  return MC(`لنقرّب ${x(String(v))} إلى ${nm}.`, x(r.toFixed(p)), [x((r===alt?alt2:alt).toFixed(p)),x(v.toFixed(Math.min(3,p+1))),x((r+10**-p*2).toFixed(p))].filter(s=>s!==x(r.toFixed(p))), [`ننظر إلى الرقم على يمين منزلة التقريب.`, x(r.toFixed(p))]); }});
K.decAdd=(o={})=>W(o,{idea:['لجمع الكسور العشرية أو طرحها نرتّبها رأسيًا بحيث تكون الفواصل العشرية فوق بعضها.','يمكن إضافة أصفار على اليمين لتتساوى المنازل، ثم نجمع أو نطرح كالأعداد الكلية ونضع الفاصلة في مكانها.'],rule:'الفاصلة تحت الفاصلة',
 gen(){ const p1=R(1,2), p2=R(1,2), a=R(10,999)/10**p1, b=R(10,999)/10**p2, sub=o.sub??Math.random()<.5; let A=a,B=b; if(sub&&B>A) [A,B]=[B,A];
  const r=+(sub?A-B:A+B).toFixed(3), w=[+(sub?A+B:Math.abs(A-B)).toFixed(3), +(r+.1).toFixed(3), +(r*10).toFixed(3)];
  return MC(`لنوجد ناتج ${x(`${A} ${sub?'−':'+'} ${B}`)}.`, DS(r), w.map(DS).filter(s=>s!==DS(r)), ['نرتّب الأعداد بحيث تكون الفواصل فوق بعضها.', x(`${A} ${sub?'−':'+'} ${B} = ${r}`)]); }});
K.decMul=(o={})=>W(o,{idea:['نضرب الكسور العشرية كأنها أعداد كلية، ثم نعدّ المنازل العشرية في العددين.','نضع الفاصلة في الناتج بحيث يكون عدد منازله العشرية = مجموع منازل العددين.'],rule:'منازل الناتج = مجموع منازل العاملين',
 gen(){ const a=R(11,99)/10, b=o.whole?R(2,9):R(2,9)/(o.dec2?10:1)+(o.dec2?0:R(1,9)/10), r=+(a*b).toFixed(3);
  const w=[+(r*10).toFixed(3),+(r/10).toFixed(4),+(r+a).toFixed(3)];
  return MC(`لنوجد ناتج ${x(`${a} × ${+b.toFixed(2)}`)}.`, DS(r), w.map(DS).filter(s=>s!==DS(r)), ['نضرب دون الفاصلة، ثم نعدّ المنازل العشرية.', x(`${a} × ${+b.toFixed(2)} = ${r}`)]); }});
K.decDiv=(o={})=>W(o,{idea:['لقسمة كسر عشري على عدد كلي نقسم كالمعتاد، ونضع الفاصلة في الناتج فوق فاصلة المقسوم.','للقسمة على كسر عشري نضرب المقسوم والمقسوم عليه في ١٠ أو ١٠٠ ليصبح المقسوم عليه عددًا كليًا.'],rule:'نحوّل المقسوم عليه إلى عدد كلي ← نقسم',
 gen(){ if(o.byDec){ const b=R(2,9)/10, q=R(2,40); const a=+(b*q).toFixed(2); return MC(`لنوجد ناتج ${x(`${a} ÷ ${b}`)}.`, X(q), [DS(q/10),X(q*10),X(q+1)], [`نضرب العددين في ${X(10)}: ${x(`${+(a*10).toFixed(1)} ÷ ${Math.round(b*10)}`)}`, `= ${X(q)}`]); }
  const b=R(2,9), q=R(11,99)/10, a=+(b*q).toFixed(2); return MC(`لنوجد ناتج ${x(`${a} ÷ ${b}`)}.`, DS(q), [DS(q*10),DS(q/10),DS(+(q+.1).toFixed(2))], ['نقسم كالأعداد الكلية ونضع الفاصلة فوق فاصلة المقسوم.', x(`${a} ÷ ${b} = ${q}`)]); }});
K.decFrac=(o={})=>W(o,{idea:['لكتابة كسر عشري على صورة كسر اعتيادي: نقرؤه ونكتبه بمقام ١٠ أو ١٠٠ أو ١٠٠٠ ثم نبسّط.','ولكتابة كسر اعتيادي على صورة كسر عشري: نقسم البسط على المقام، أو نحوّل المقام إلى ١٠ أو ١٠٠.'],rule:'٠٫٢٥ = ²⁵⁄١٠٠ = ¼',
 gen(){ const P=[[1,2],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,10],[3,10],[7,10],[1,20],[3,20],[1,25],[6,25],[1,8],[3,8]]; const [n,d]=pick(P), v=n/d;
  if(Math.random()<.5) return MC(`لنكتب ${DS(v)} على صورة كسر اعتيادي في أبسط صورة.`, FR(n,d), [FR(n,d*2),FR(Math.round(v*100),10),FR(d,n)].filter(s=>s!==FR(n,d)), [`${DS(v)} = ${FR(Math.round(v*1000)/(v*100%1?1:10),v*100%1?1000:100)}`, `نبسّط: ${FR(n,d)}`]);
  return MC(`لنكتب ${FR(n,d)} على صورة كسر عشري.`, DS(v), [DS(n/10),DS(d/100),DS(+(v+.1).toFixed(3))].filter(s=>s!==DS(v)), [x(`${n} ÷ ${d} = ${v}`)]); }});

/* ---------- measurement ---------- */
K.money=(o={})=>W(o,{idea:['العملة في المملكة الريال، ومن أوراقه: ١ و٥ و١٠ و٥٠ و١٠٠ ريال.','لعدّ النقود نبدأ بالورقة ذات القيمة الأكبر، ثم نعدّ تصاعديًا.'],rule:'نبدأ بالأكبر ← نعدّ تصاعديًا',
 gen(){ const den=(o.den??[1,5,10,50]).slice().sort((a,b)=>b-a); const cnt=den.map(()=>R(0,3)); if(!sum(cnt)) cnt[den.length-1]=2; const tot=sum(den.map((d,i)=>d*cnt[i]));
  const list=den.map((d,i)=>cnt[i]?`${cnt[i]===1?'ورقة واحدة':cnt[i]===2?'ورقتان':X(cnt[i])+' أوراق'} من فئة ${X(d)} ${d===1?'ريال':d<=10?'ريالات':d===100?'ريال':'ريالًا'}`:'').filter(Boolean).join('، و');
  return MC(`مع لمى ${list}. كم ريالًا معها؟`, X(tot), [X(tot+den[den.length-1]),X(sum(cnt)),X(tot-1)].filter(s=>s!==X(tot)), [den.map((d,i)=>cnt[i]?x(`${cnt[i]} × ${d} = ${cnt[i]*d}`):'').filter(Boolean).join(' · '), `المجموع ${X(tot)} ريالًا.`]); }});
K.clock=(o={})=>W(o,{idea:['في الساعة عقربان: القصير للساعات، والطويل للدقائق.','عندما يشير العقرب الطويل إلى ١٢ تكون الساعة كاملة، وعندما يشير إلى ٦ يكون نصف ساعة، وإلى ٣ ربع ساعة.','كل رقم على الساعة يمثل ٥ دقائق للعقرب الطويل.'],rule:'القصير ← الساعة · الطويل ← الدقائق (كل رقم = ٥ دقائق)',
 gen(){ const step=o.step??60, h=R(1,12), m=step>=60?0:R(0,60/step-1)*step;
  const w=[[h,(m+step)%60],[h%12+1,m],[(m/5)||12,h*5%60]].map(([a,b])=>tm(a,b));
  return MC(`كم الوقت الذي تشير إليه الساعة؟${clockSVG(h,m)}`, tm(h,m), w.filter(s=>s!==tm(h,m)), [`العقرب القصير عند ${X(h)}${m?' بعده بقليل':''}.`, `العقرب الطويل عند ${X(m/5||12)}، أي ${X(m)} دقيقة.`, `الوقت ${tm(h,m)}`]); }});
K.elapsed=(o={})=>W(o,{idea:['الزمن المنقضي هو المدة بين وقت البداية ووقت النهاية.','نعدّ الساعات الكاملة أولًا ثم الدقائق، أو نطرح وقت البداية من وقت النهاية.','الساعة = ٦٠ دقيقة.'],rule:'النهاية − البداية',
 gen(){ const h=R(7,15), m=R(0,11)*5, dh=R(0,3), dm=R(1,11)*5; let eh=h+dh, em=m+dm; if(em>=60){ em-=60; eh++; }
  const HH=h=>h===1?'ساعة واحدة':h===2?'ساعتان':`${X(h)} ساعات`, MM=m=>`${X(m)} ${m<=10?'دقائق':'دقيقة'}`, DU=(h,m)=>(h?HH(h)+' و':'')+MM(m); const ans=DU(dh,dm);
  return MC(`بدأت الحصة الساعة ${tm(h,m)} وانتهت الساعة ${tm(eh,em)}. كم استغرقت؟`, ans, [DU(dh+1,dm),DU(dh,(dm+10)%60||5),DU(dh,60-dm===dm?dm+5:60-dm)].filter(s=>s!==ans), [`من ${tm(h,m)} إلى ${tm(eh,em)}.`, `المدة ${ans}`]); }});
const UNITS={len:[['مم',1],['سم',10],['م',1000],['كم',1000000]],mass:[['جم',1],['كجم',1000]],cap:[['مل',1],['لتر',1000]],time:[['ثانية',1],['دقيقة',60],['ساعة',3600],['يوم',86400]]};
K.convert=(o={})=>W(o,{idea:['في النظام المتري: ١ سم = ١٠ مم ، ١ م = ١٠٠ سم ، ١ كم = ١٠٠٠ م.','١ كجم = ١٠٠٠ جم ، ١ لتر = ١٠٠٠ مل. وفي الزمن: ١ ساعة = ٦٠ دقيقة.','من الوحدة الكبيرة إلى الصغيرة نضرب، ومن الصغيرة إلى الكبيرة نقسم.'],rule:'كبيرة ← صغيرة: نضرب · صغيرة ← كبيرة: نقسم',
 gen(){ const kind=pick(o.kinds??['len','mass','cap']), U=UNITS[kind]; const i=R(1,U.length-1), j=R(0,i-1); const f=U[i][1]/U[j][1]; const big=Math.random()<.5, k=R(2,9);
  const TP={'ثانية':['ثانيتان','ثوانٍ'],'دقيقة':['دقيقتان','دقائق'],'ساعة':['ساعتان','ساعات'],'يوم':['يومان','أيام']}, nm=(n,u)=>TP[u]?(n===2?TP[u][0]:X(n)+' '+TP[u][1]):X(n)+' '+u;
  if(big) return MC(`${nm(k,U[i][0])} = ؟ ${U[j][0]}`, XF(k*f), [XF(k*f/10),XF(k*f*10),XF(k+f)].filter(s=>s!==XF(k*f)), [`${X(1)} ${U[i][0]} = ${XF(f)} ${U[j][0]}`, `نضرب: ${x(`${k} × ${fmt(f)} = ${fmt(k*f)}`)}`]);
  return MC(`${XF(k*f)} ${U[j][0]} = ؟ ${U[i][0]}`, X(k), [XF(k*10),XF(k*f*f),X(k+1)].filter(s=>s!==X(k)), [`${X(1)} ${U[i][0]} = ${XF(f)} ${U[j][0]}`, `نقسم: ${x(`${fmt(k*f)} ÷ ${fmt(f)} = ${k}`)}`]); }});
K.chooseUnit=(o={})=>W(o,{idea:['نختار الوحدة المناسبة حسب حجم الشيء الذي نقيسه.','الأطوال الصغيرة بالسنتمتر، والكبيرة بالمتر، والمسافات بين المدن بالكيلومتر.','الأشياء الخفيفة بالجرام، والثقيلة بالكيلوجرام. والسوائل القليلة بالمللتر، والكثيرة باللتر.'],rule:'صغير ← وحدة صغيرة · كبير ← وحدة كبيرة',
 gen(){ const Q=[['طول قلم','سم',['كم','م','جم']],['طول ملعب كرة قدم','م',['سم','مم','لتر']],['المسافة بين الرياض وجدة','كم',['سم','م','مل']],['كتلة تفاحة','جم',['كجم','لتر','م']],['كتلة حقيبة سفر','كجم',['جم','مل','سم']],['سعة ملعقة دواء','مل',['لتر','كجم','م']],['سعة خزان ماء','لتر',['مل','جم','سم']],['سُمك قطعة نقود','مم',['م','كم','لتر']]];
  const q=pick(Q); return MC(`ما الوحدة المناسبة لقياس ${q[0]}؟`, q[1], q[2], [`${q[0]} ${['سم','مم','جم','مل'].includes(q[1])?'صغير نسبيًا':'كبير نسبيًا'}.`, `الوحدة المناسبة: ${q[1]}.`]); }});
K.perimeter=(o={})=>W(o,{idea:['المحيط هو طول الحدّ الخارجي للشكل، ونحسبه بجمع أطوال أضلاعه.','محيط المستطيل = ٢ × (الطول + العرض)، ومحيط المربع = ٤ × طول الضلع.'],rule:'المحيط = مجموع أطوال الأضلاع',
 gen(){ const t=R(0,2), u=o.unit??'سم';
  if(t===0){ const l=R(3,15), w=R(2,l-1), p=2*(l+w); return MC(`ما محيط مستطيل طوله ${X(l)} ${u} وعرضه ${X(w)} ${u}؟${rectSVG(l,w,x(l+' '+u),x(w+' '+u))}`, x(`${p} ${u}`), [x(`${l*w} ${u}`),x(`${l+w} ${u}`),x(`${p+2} ${u}`)], [x(`2 × (${l} + ${w}) = ${p}`), `المحيط ${x(p+' '+u)}`]); }
  if(t===1){ const s=R(2,15), p=4*s; return MC(`ما محيط مربع طول ضلعه ${X(s)} ${u}؟`, x(`${p} ${u}`), [x(`${s*s} ${u}`),x(`${2*s} ${u}`),x(`${p+4} ${u}`)], [x(`4 × ${s} = ${p}`)]); }
  const n=R(3,6), sides=Array.from({length:n},()=>R(2,12)), p=sum(sides); return MC(`مضلع أطوال أضلاعه ${x(sides.join('، '))} ${u}. ما محيطه؟`, x(`${p} ${u}`), [x(`${p-sides[0]} ${u}`),x(`${p+1} ${u}`),x(`${sides.reduce((a,b)=>a*b,1)>999?p*2:sides.reduce((a,b)=>a*b,1)} ${u}`)], ['نجمع أطوال الأضلاع.', x(sides.join(' + ')+' = '+p)]); }});
K.area=(o={})=>W(o,{idea:['المساحة هي عدد الوحدات المربعة التي تغطي الشكل، وتقاس بالوحدات المربعة مثل سم².','مساحة المستطيل = الطول × العرض، ومساحة المربع = طول الضلع × نفسه.'],rule:'مساحة المستطيل = الطول × العرض',
 gen(){ const u=o.unit??'سم';
  if(o.count&&Math.random()<.5){ const w=R(2,7), h=R(2,5); return MC(`كم وحدة مربعة تغطي الشكل؟${sqGrid(w,h)}`, X(w*h), [X(2*(w+h)),X(w+h),X(w*h+w)], [`${X(h)} صفوف في كل منها ${X(w)} وحدات.`, x(`${h} × ${w} = ${w*h}`)]); }
  const sqr=Math.random()<.3, l=R(3,15), w=sqr?l:R(2,12);
  return MC(`ما مساحة ${sqr?`مربع طول ضلعه ${X(l)} ${u}`:`مستطيل طوله ${X(l)} ${u} وعرضه ${X(w)} ${u}`}؟`, x(`${l*w} ${u}²`), [x(`${2*(l+w)} ${u}²`),x(`${l+w} ${u}²`),x(`${l*w+l} ${u}²`)], [sqr?'مساحة المربع = الضلع × الضلع.':'مساحة المستطيل = الطول × العرض.', x(`${l} × ${w} = ${l*w}`)]); }});
K.areaTri=(o={})=>W(o,{idea:['مساحة متوازي الأضلاع = القاعدة × الارتفاع.','مساحة المثلث = ½ × القاعدة × الارتفاع، لأن المثلث نصف متوازي أضلاع.','مساحة شبه المنحرف = ½ × (مجموع القاعدتين) × الارتفاع.','الارتفاع دائمًا عمودي على القاعدة.'],rule:'متوازي الأضلاع: ق × ع · المثلث: ½ ق × ع',
 gen(){ const sh=pick(o.shapes??['tri','par']), u='سم', b=R(3,16), h=R(2,12);
  if(sh==='par') return MC(`ما مساحة متوازي أضلاع قاعدته ${X(b)} ${u} وارتفاعه ${X(h)} ${u}؟`, x(`${b*h} ${u}²`), [x(`${b*h/2} ${u}²`),x(`${2*(b+h)} ${u}²`),x(`${b+h} ${u}²`)], [x(`${b} × ${h} = ${b*h}`)]);
  if(sh==='trap'){ const b2=R(2,b+4); if(b2===b||(b+b2)*h%2) return this.gen(); const A=(b+b2)*h/2; return MC(`ما مساحة شبه منحرف قاعدتاه ${X(b)} و ${X(b2)} ${u} وارتفاعه ${X(h)} ${u}؟`, x(`${A} ${u}²`), [x(`${(b+b2)*h} ${u}²`),x(`${b*b2*h/2} ${u}²`),x(`${A+h} ${u}²`)], [x(`½ × (${b} + ${b2}) × ${h} = ${A}`)]); }
  if(b*h%2) return this.gen(); return MC(`ما مساحة مثلث قاعدته ${X(b)} ${u} وارتفاعه ${X(h)} ${u}؟`, x(`${b*h/2} ${u}²`), [x(`${b*h} ${u}²`),x(`${b+h} ${u}²`),x(`${b*h/2+b} ${u}²`)], [x(`½ × ${b} × ${h} = ${b*h/2}`)]); }});
K.circle=(o={})=>W(o,{idea:['محيط الدائرة = ط × القطر = ٢ × ط × نصف القطر، حيث ط ≈ ٣٫١٤.','مساحة الدائرة = ط × نق².','القطر = ٢ × نصف القطر.'],rule:'المحيط = ٢ ط نق · المساحة = ط نق²',
 gen(){ const r=R(1,10), area=(o.area!=null?!!o.area:Math.random()<.5), v=+(area?3.14*r*r:2*3.14*r).toFixed(2);
  const w=area?[+(2*3.14*r).toFixed(2),+(3.14*r).toFixed(2),+(3.14*2*r*2*r).toFixed(2)]:[+(3.14*r).toFixed(2),+(3.14*r*r).toFixed(2),+(2*r+3.14).toFixed(2)];
  return MC(`دائرة نصف قطرها ${X(r)} سم. ما ${area?'مساحتها':'محيطها'} تقريبًا؟ (ط ≈ ٣٫١٤)`, x(`${v} سم${area?'²':''}`), w.filter(q=>q!==v).map(q=>x(`${q} سم${area?'²':''}`)), [area?x(`3.14 × ${r}² = ${v}`):x(`2 × 3.14 × ${r} = ${v}`)]); }});
K.volume=(o={})=>W(o,{idea:['الحجم هو مقدار ما يشغله المجسم من فراغ، ويقاس بالوحدات المكعبة مثل سم³.','حجم المنشور الرباعي (متوازي المستطيلات) = الطول × العرض × الارتفاع.','وحجم الأسطوانة = ط × نق² × الارتفاع.'],rule:'الحجم = مساحة القاعدة × الارتفاع',
 gen(){ if(o.cyl&&(o.cyl==="only"||Math.random()<.5)){ const r=R(1,6), h=R(2,10), v=+(3.14*r*r*h).toFixed(2); return MC(`ما حجم أسطوانة نصف قطرها ${X(r)} سم وارتفاعها ${X(h)} سم؟ (ط ≈ ٣٫١٤)`, x(`${v} سم³`), [x(`${+(2*3.14*r*h).toFixed(2)} سم³`),x(`${+(3.14*r*h).toFixed(2)} سم³`),x(`${+(3.14*r*r).toFixed(2)} سم³`)], [x(`3.14 × ${r}² × ${h} = ${v}`)]); }
  const l=R(2,10), w=R(2,8), h=R(2,9), v=l*w*h; return MC(`ما حجم منشور رباعي أبعاده ${X(l)} سم و ${X(w)} سم و ${X(h)} سم؟`, x(`${v} سم³`), [x(`${l+w+h} سم³`),x(`${2*(l*w+l*h+w*h)} سم³`),x(`${l*w} سم³`)], ['الحجم = الطول × العرض × الارتفاع.', x(`${l} × ${w} × ${h} = ${v}`)]); }});
K.surface=(o={})=>W(o,{idea:['مساحة السطح هي مجموع مساحات جميع أوجه المجسم.','للمنشور الرباعي ٦ أوجه، كل وجهين متقابلين متطابقان: م = ٢(ط ع + ط ف + ع ف).','ومساحة سطح الأسطوانة = ٢ ط نق² + ٢ ط نق ع.'],rule:'مساحة السطح = مجموع مساحات الأوجه',
 gen(){ if(o.cyl&&(o.cyl==="only"||Math.random()<.5)){ const r=R(1,5), h=R(2,9), v=+(2*3.14*r*r+2*3.14*r*h).toFixed(2); return MC(`ما مساحة سطح أسطوانة نصف قطرها ${X(r)} سم وارتفاعها ${X(h)} سم؟ (ط ≈ ٣٫١٤)`, x(`${v} سم²`), [x(`${+(3.14*r*r*h).toFixed(2)} سم²`),x(`${+(2*3.14*r*h).toFixed(2)} سم²`),x(`${+(3.14*r*r+2*3.14*r*h).toFixed(2)} سم²`)], [x(`2 × 3.14 × ${r}² + 2 × 3.14 × ${r} × ${h} = ${v}`)]); }
  const l=R(2,10), w=R(2,8), h=R(2,9), s=2*(l*w+l*h+w*h); return MC(`ما مساحة سطح منشور رباعي أبعاده ${X(l)} و ${X(w)} و ${X(h)} سم؟`, x(`${s} سم²`), [x(`${l*w*h} سم²`),x(`${l*w+l*h+w*h} سم²`),x(`${s+2*l} سم²`)], [x(`2 × (${l}×${w} + ${l}×${h} + ${w}×${h})`), `= ${x(s+' سم²')}`]); }});

/* ---------- geometry ---------- */
const SOLIDS=[['المكعب',6,12,8],['متوازي المستطيلات',6,12,8],['الهرم الرباعي',5,8,5],['الهرم الثلاثي',4,6,4],['المنشور الثلاثي',5,9,6]];
K.solids=(o={})=>W(o,{idea:['المجسمات أشكال ثلاثية الأبعاد، مثل المكعب والأسطوانة والمخروط والكرة والهرم.','للمجسم أوجه (سطوح مستوية)، وأحرف (حيث يلتقي وجهان)، ورؤوس (حيث تلتقي الأحرف).'],rule:'أوجه · أحرف · رؤوس',
 gen(){ if(o.simple||Math.random()<.35){ const Q=[['كرة القدم','الكرة'],['علبة المناديل','متوازي المستطيلات'],['مكعب النرد','المكعب'],['علبة المشروب الغازي','الأسطوانة'],['قمع المثلجات','المخروط'],['الأهرامات','الهرم']]; const q=pick(Q);
   return MC(`أي مجسم يشبه شكل ${q[0]}؟`, q[1], Q.map(z=>z[1]).filter(z=>z!==q[1]).slice(0,3), [`${q[0]} على شكل ${q[1]}.`]); }
  const s=pick(SOLIDS), k=R(1,3), nm=['','الأوجه','الأحرف','الرؤوس'][k];
  return MC(`كم عدد ${nm} في ${s[0]}؟`, X(s[k]), [1,2,3].filter(i=>s[i]!==s[k]).map(i=>X(s[i])).concat([X(s[k]+1),X(s[k]-1)]), [`في ${s[0]}: ${X(s[1])} أوجه، ${X(s[2])} حرفًا، ${X(s[3])} رؤوس.`]); }});
K.plane=(o={})=>W(o,{idea:['الأشكال المستوية أشكال ثنائية الأبعاد، مثل المثلث والمربع والمستطيل والدائرة.','نسمّي المضلع حسب عدد أضلاعه: المثلث ٣، الرباعي ٤، الخماسي ٥، السداسي ٦، الثماني ٨.','عدد رؤوس المضلع يساوي عدد أضلاعه.'],rule:'عدد الأضلاع = عدد الرؤوس',
 gen(){ const P=[[3,'مثلث'],[4,'شكل رباعي'],[5,'شكل خماسي'],[6,'شكل سداسي'],[8,'شكل ثماني']]; const p=pick(P);
  if(Math.random()<.5) return MC(`ما اسم المضلع المرسوم؟${polySVG(p[0])}`, p[1], P.filter(z=>z!==p).map(z=>z[1]).slice(0,3), [`نعدّ أضلاعه: ${X(p[0])}.`, `إذن هو ${p[1]}.`]);
  return MC(`كم ضلعًا ورأسًا في ${p[1]}؟`, `${X(p[0])} أضلاع و ${X(p[0])} رؤوس`, [`${X(p[0])} أضلاع و ${X(p[0]+1)} رؤوس`,`${X(p[0]+1)} أضلاع و ${X(p[0]+1)} رؤوس`,`${X(p[0]-1)} أضلاع و ${X(p[0])} رؤوس`], ['عدد الرؤوس = عدد الأضلاع.']); }});
K.angleType=(o={})=>W(o,{idea:['تُصنّف الزوايا حسب قياسها: الحادة أقل من ٩٠°، والقائمة ٩٠° تمامًا، والمنفرجة بين ٩٠° و ١٨٠°، والمستقيمة ١٨٠°.','نقيس الزاوية بالمنقلة، ونضع مركزها على رأس الزاوية.'],rule:'حادة < ٩٠° = قائمة < منفرجة < ١٨٠° = مستقيمة',
 gen(){ const T=['حادة','قائمة','منفرجة','مستقيمة'], k=R(0,3), a=[R(10,85),90,R(95,175),180][k];
  return MC(`ما نوع الزاوية التي قياسها ${x(a+'°')}؟`, T[k], T.filter((_,i)=>i!==k), [`${x(a+'°')} ${['أقل من ٩٠°','تساوي ٩٠°','بين ٩٠° و ١٨٠°','تساوي ١٨٠°'][k]}.`, `إذن الزاوية ${T[k]}.`], {order:T}); }});
K.angleSum=(o={})=>W(o,{idea:['مجموع قياسات زوايا المثلث = ١٨٠°.','مجموع قياسات زوايا الشكل الرباعي = ٣٦٠°.','لإيجاد زاوية مجهولة نطرح مجموع الزوايا المعلومة من المجموع الكلي.'],rule:'المثلث ١٨٠° · الرباعي ٣٦٠°',
 gen(){ const quad=o.quad!=null?!!o.quad:Math.random()<.4;
  if(quad){ const a=R(50,120), b=R(50,120), c=R(50,120), d=360-a-b-c; if(d<30||d>170) return this.gen(); return MC(`في شكل رباعي ثلاث زوايا قياساتها ${x(`${a}° ، ${b}° ، ${c}°`)}. ما قياس الزاوية الرابعة؟`, x(d+'°'), [x((180-a-b-c+360)%360+'°'),x((d+10)+'°'),x((360-a-b)+'°')].filter(s=>s!==x(d+'°')), [x(`360° − (${a}° + ${b}° + ${c}°) = ${d}°`)]); }
  const a=R(20,100), b=R(20,150-a), c=180-a-b; return MC(`في مثلث زاويتان قياساهما ${x(a+'°')} و ${x(b+'°')}. ما قياس الزاوية الثالثة؟`, x(c+'°'), [x((360-a-b)+'°'),x((90-a>0?90-a:c+10)+'°'),x((c+10)+'°')].filter(s=>s!==x(c+'°')), [x(`180° − (${a}° + ${b}°) = ${c}°`)]); }});
K.angleRel=(o={})=>W(o,{idea:['الزاويتان المتتامتان مجموعهما ٩٠°، والمتكاملتان مجموعهما ١٨٠°.','الزاويتان المتقابلتان بالرأس متطابقتان.','الزاويتان المتجاورتان لهما رأس مشترك وضلع مشترك.'],rule:'متتامتان ٩٠° · متكاملتان ١٨٠° · متقابلتان بالرأس متطابقتان',
 gen(){ const t=R(0,2), a=R(15,80);
  if(t===0) return MC(`ما قياس الزاوية المتممة لزاوية قياسها ${x(a+'°')}؟`, x((90-a)+'°'), [x((180-a)+'°'),x(a+'°'),x((90+a)+'°')], [x(`90° − ${a}° = ${90-a}°`)]);
  if(t===1){ const b=R(20,170); return MC(`ما قياس الزاوية المكملة لزاوية قياسها ${x(b+'°')}؟`, x((180-b)+'°'), [x(Math.abs(90-b)+'°'),x(b+'°'),x((360-b)+'°')].filter(s=>s!==x((180-b)+'°')), [x(`180° − ${b}° = ${180-b}°`)]); }
  const b=R(20,170); return MC(`زاويتان متقابلتان بالرأس، قياس إحداهما ${x(b+'°')}. ما قياس الأخرى؟`, x(b+'°'), [x((180-b)+'°'),x(Math.abs(90-b)+'°'),x((360-b)+'°')].filter(s=>s!==x(b+'°')), ['الزاويتان المتقابلتان بالرأس متطابقتان.', x(b+'°')]); }});
K.triClass=(o={})=>W(o,{idea:['يُصنّف المثلث حسب أضلاعه: متطابق الأضلاع (كلها متساوية)، متطابق الضلعين (ضلعان متساويان)، مختلف الأضلاع.','ويُصنّف حسب زواياه: حاد الزوايا، قائم الزاوية (فيه زاوية ٩٠°)، منفرج الزاوية (فيه زاوية أكبر من ٩٠°).'],rule:'بالأضلاع: متطابق · متطابق الضلعين · مختلف · بالزوايا: حاد · قائم · منفرج',
 gen(){ if(Math.random()<.5){ const T=['متطابق الأضلاع','متطابق الضلعين','مختلف الأضلاع'], k=R(0,2), a=R(3,9); const s=k===0?[a,a,a]:k===1?[a,a,a+R(1,3)]:[a,a+1,a+R(2,3)]; return MC(`مثلث أطوال أضلاعه ${x(shuffle(s).join('، '))} سم. ما نوعه حسب أضلاعه؟`, T[k], T.filter((_,i)=>i!==k), [['الأضلاع الثلاثة متساوية.','ضلعان فقط متساويان.','لا يوجد ضلعان متساويان.'][k]], {order:T}); }
  const T=['حاد الزوايا','قائم الزاوية','منفرج الزاوية'], k=R(0,2), big=[R(65,85),90,R(100,140)][k], b=R(25,Math.min(80,175-big)), c=180-big-b; if(k===0&&(c>=90||b>=90)) return this.gen();
  return MC(`مثلث قياسات زواياه ${x(shuffle([big,b,c]).map(v=>v+'°').join('، '))}. ما نوعه حسب زواياه؟`, T[k], T.filter((_,i)=>i!==k), [`أكبر زاوية ${x(big+'°')}.`, `إذن المثلث ${T[k]}.`], {order:T}); }});
K.quads=(o={})=>W(o,{idea:['الشكل الرباعي مضلع له ٤ أضلاع.','متوازي الأضلاع: كل ضلعين متقابلين متوازيان ومتطابقان. والمستطيل متوازي أضلاع زواياه قوائم.','المعين متوازي أضلاع أضلاعه متطابقة، والمربع مستطيل ومعين معًا. وشبه المنحرف له ضلعان متوازيان فقط.'],rule:'متوازي الأضلاع ← مستطيل / معين ← مربع',
 gen(){ const Q=[['له زوجان من الأضلاع المتوازية وأربع زوايا قائمة وأضلاع متطابقة','المربع'],['له زوجان من الأضلاع المتوازية وأربع زوايا قائمة، والأضلاع غير متطابقة كلها','المستطيل'],['أضلاعه الأربعة متطابقة وزواياه ليست قوائم','المعين'],['له زوج واحد فقط من الأضلاع المتوازية','شبه المنحرف'],['كل ضلعين متقابلين متوازيان، ولا زوايا قائمة فيه، وأضلاعه غير متطابقة كلها','متوازي الأضلاع']];
  const q=pick(Q); return MC(`أي شكل رباعي ${q[0]}؟`, q[1], Q.map(z=>z[1]).filter(z=>z!==q[1]).slice(0,3), [`هذه صفات ${q[1]}.`]); }});
K.lines=(o={})=>W(o,{idea:['المستقيمان المتوازيان لا يتقاطعان أبدًا، والمسافة بينهما ثابتة.','المستقيمان المتقاطعان يلتقيان في نقطة واحدة.','المستقيمان المتعامدان يتقاطعان مكوّنين زوايا قائمة.'],rule:'متوازيان ∥ · متقاطعان · متعامدان ⊥',
 gen(){ const Q=[['خطّا سكة القطار','متوازيان'],['ضلعا زاوية الكتاب عند الركن','متعامدان'],['عقربا الساعة عند الساعة ٢:٠٠','متقاطعان'],['الحافتان العلوية والسفلية للسبورة','متوازيان'],['الخط الأفقي والخط الرأسي في علامة +','متعامدان']]; const q=pick(Q), O=['متوازيان','متقاطعان','متعامدان'];
  return MC(`كيف يبدو ${q[0]}؟`, q[1], O.filter(v=>v!==q[1]), [{'متوازيان':'لا يلتقيان أبدًا.','متعامدان':'يلتقيان بزاوية قائمة.','متقاطعان':'يلتقيان بزاوية غير قائمة.'}[q[1]]], {order:O}); }});
K.symmetry=(o={})=>W(o,{idea:['يكون للشكل خط تماثل إذا أمكن طيّه على هذا الخط فينطبق نصفاه تمامًا.','بعض الأشكال لها أكثر من خط تماثل، فالمربع له ٤ خطوط، والمستطيل خطان.','التماثل الدوراني: الشكل ينطبق على نفسه عند تدويره أقل من دورة كاملة.'],rule:'طيّ ← انطباق تام',
 gen(){ const Q=[['المربع',4],['المستطيل',2],['المثلث المتطابق الأضلاع',3],['الدائرة','عدد لا نهائي'],['متوازي الأضلاع (غير المستطيل والمعين)',0],['السداسي المنتظم',6],['الخماسي المنتظم',5]]; const q=pick(Q);
  const ans=typeof q[1]==='number'?X(q[1]):q[1]; const ws=[0,1,2,3,4,5,6,'عدد لا نهائي'].filter(v=>v!==q[1]).map(v=>typeof v==='number'?X(v):v);
  return MC(`كم خط تماثل في ${q[0]}؟`, ans, shuffle(ws).slice(0,3), [`${q[0]} له ${ans} ${q[1]===0?'(لا يوجد)':''} من خطوط التماثل.`]); }});
K.coord=(o={})=>W(o,{idea:['المستوى الإحداثي يتكون من محور أفقي (س) ومحور رأسي (ص) يتقاطعان في نقطة الأصل (٠، ٠).','الزوج المرتب (س، ص): نتحرك أفقيًا بمقدار س أولًا، ثم رأسيًا بمقدار ص.'],rule:'(س، ص): أفقيًا ثم رأسيًا',
 gen(){ const neg=o.neg, a=R(neg?-5:0,5), b=R(neg?-5:0,5); return MC(`ما الزوج المرتب الذي يمثل النقطة أ؟${gridSVG([{x:a,y:b,label:'أ'}])}`, pt(a,b), [pt(b,a),pt(a+1,b),pt(a,b-1)].filter(s=>s!==pt(a,b)), [`النقطة على بعد ${X(a)} أفقيًا و ${X(b)} رأسيًا.`, pt(a,b)]); }});
K.transform=(o={})=>W(o,{idea:['الانسحاب: تحريك الشكل دون تدوير أو قلب، فنضيف مقدار الحركة إلى الإحداثيات.','الانعكاس حول محور س يغيّر إشارة ص، وحول محور ص يغيّر إشارة س.','الدوران ٩٠° حول نقطة الأصل عكس عقارب الساعة يحوّل (س، ص) إلى (−ص، س). والدوران ١٨٠° يحوّلها إلى (−س، −ص).'],rule:'انسحاب: نضيف · انعكاس: نغيّر إشارة · دوران: نبدّل',
 gen(){ const a=R(-5,5)||2, b=R(-5,5)||3, t=pick(o.types??['tr','rx','ry','r90','r180']);
  if(t==='tr'){ const h=R(-4,4)||1, k=R(-4,4)||-2; return MC(`انسحبت النقطة ${pt(a,b)} ${X(Math.abs(h))} وحدات ${h>0?'يمينًا':'يسارًا'} و ${X(Math.abs(k))} وحدات ${k>0?'إلى أعلى':'إلى أسفل'}. ما صورتها؟`, pt(a+h,b+k), [pt(a-h,b-k),pt(a+k,b+h),pt(a+h,b-k)].filter(s=>s!==pt(a+h,b+k)), [x(`(${N(a)} + ${P(h)}, ${N(b)} + ${P(k)})`), pt(a+h,b+k)]); }
  if(t==='rx') return MC(`ما صورة النقطة ${pt(a,b)} بالانعكاس حول محور س؟`, pt(a,-b), [pt(-a,b),pt(-a,-b),pt(b,a)], ['الانعكاس حول محور س: نغيّر إشارة ص.', pt(a,-b)]);
  if(t==='ry') return MC(`ما صورة النقطة ${pt(a,b)} بالانعكاس حول محور ص؟`, pt(-a,b), [pt(a,-b),pt(-a,-b),pt(b,a)], ['الانعكاس حول محور ص: نغيّر إشارة س.', pt(-a,b)]);
  if(t==='r90') return MC(`ما صورة النقطة ${pt(a,b)} بالدوران ٩٠° حول نقطة الأصل عكس عقارب الساعة؟`, pt(-b,a), [pt(b,-a),pt(-a,-b),pt(a,-b)].filter(s=>s!==pt(-b,a)), ['(س، ص) ← (−ص، س)', pt(-b,a)]);
  return MC(`ما صورة النقطة ${pt(a,b)} بالدوران ١٨٠° حول نقطة الأصل؟`, pt(-a,-b), [pt(-b,a),pt(a,-b),pt(-a,b)], ['(س، ص) ← (−س، −ص)', pt(-a,-b)]); }});

/* ---------- data, statistics, probability ---------- */
const mkData=(k=4,lo=2,hi=12)=>{ const it=shuffle(ITEMS.slice()).slice(0,k); return {labels:it.map(i=>i[0]),emo:it.map(i=>i[1]),vals:shuffle(Array.from({length:hi-lo+1},(_,i)=>lo+i)).slice(0,k)}; };
K.dataRead=(o={})=>W(o,{idea:['نجمع البيانات وننظمها في جدول إشارات أو جدول تكراري.','التمثيل بالصور يستعمل رمزًا لكل عدد من الأشياء، والتمثيل بالأعمدة يستعمل أعمدة أطوالها تمثل الأعداد.','نقرأ التمثيل لنعرف الأكثر والأقل والفرق والمجموع.'],rule:'نقرأ العنوان والمفتاح ← نقارن',
 gen(){ const d=mkData(R(3,4)); const kind=o.kind??pick(['table','bar','pic']);
  const fig=kind==='bar'?barChart(d.labels,d.vals):kind==='pic'?table(['الفاكهة','العدد'],d.labels.map((l,i)=>[l,emoRow(d.emo[i],d.vals[i])])):table(['الفاكهة المفضلة','عدد الطلاب'],d.labels.map((l,i)=>[l,X(d.vals[i])]));
  const t=R(0,2), mx=Math.max(...d.vals), mn=Math.min(...d.vals);
  if(t===0&&d.vals.filter(v=>v===mx).length===1){ const i=d.vals.indexOf(mx); return MC(`أي فاكهة اختارها أكبر عدد من الطلاب؟${fig}`, d.labels[i], d.labels.filter((_,j)=>j!==i), [`أكبر عدد هو ${X(mx)}.`, `الفاكهة: ${d.labels[i]}.`]); }
  if(t===1){ const [i,j]=shuffle([0,1,2].slice(0,d.vals.length)).slice(0,2); const df=Math.abs(d.vals[i]-d.vals[j]); return MC(`كم يزيد عدد من اختار ${d.labels[d.vals[i]>=d.vals[j]?i:j]} على من اختار ${d.labels[d.vals[i]>=d.vals[j]?j:i]}؟${fig}`, X(df), [X(d.vals[i]+d.vals[j]),X(df+1),X(Math.max(d.vals[i],d.vals[j]))].filter(s=>s!==X(df)), [x(`${Math.max(d.vals[i],d.vals[j])} − ${Math.min(d.vals[i],d.vals[j])} = ${df}`)]); }
  const s=sum(d.vals); return MC(`كم طالبًا شارك في الاستطلاع كله؟${fig}`, X(s), [X(s-mn),X(s+1),X(mx)].filter(z=>z!==X(s)), ['نجمع الأعداد كلها.', x(d.vals.join(' + ')+' = '+s)]); }});
K.stats=(o={})=>W(o,{idea:['المتوسط الحسابي = مجموع القيم ÷ عددها.','الوسيط هو القيمة الوسطى بعد ترتيب القيم، وإذا كان عددها زوجيًا نأخذ متوسط القيمتين الوسطيين.','المنوال هو القيمة الأكثر تكرارًا، والمدى = أكبر قيمة − أصغر قيمة.'],rule:'المتوسط · الوسيط · المنوال · المدى',
 gen(){ const kinds=o.kinds??['mean','median','mode','range'], k=pick(kinds); let v=Array.from({length:pick([5,7])},()=>R(2,20));
  if(k==='mean'){ const n=v.length, m=R(5,15); v=v.slice(0,n-1); const last=m*n-sum(v); if(last<1||last>30) return this.gen(); v.push(last); }
  if(k==='mode'){ v[1]=v[0]; v[2]=v[0]; }
  const s=v.slice().sort((a,b)=>a-b), mean=sum(v)/v.length, med=s[(s.length-1)/2], cnt={}; v.forEach(z=>cnt[z]=(cnt[z]||0)+1); const mode=+Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0], rg=s[s.length-1]-s[0];
  const nm={mean:'المتوسط الحسابي',median:'الوسيط',mode:'المنوال',range:'المدى'}[k], val={mean,median:med,mode,range:rg}[k];
  if(k==='mode'&&Object.values(cnt).filter(c=>c===cnt[mode]).length>1) return this.gen();
  const others=[mean,med,mode,rg,s[0],s[s.length-1]].filter(z=>z!==val&&Number.isInteger(z));
  return MC(`ما ${nm} للبيانات: ${x(v.join('، '))}؟`, X(val), [...new Set(others)].slice(0,3).map(X), [k==='mean'?`المجموع ${X(sum(v))} ÷ ${X(v.length)} = ${X(mean)}`:k==='median'?`نرتّب: ${x(s.join('، '))}، والقيمة الوسطى ${X(med)}`:k==='mode'?`القيمة ${X(mode)} تكررت ${X(cnt[mode])} مرات.`:x(`${s[s.length-1]} − ${s[0]} = ${rg}`)]); }});
K.probWords=(o={})=>W(o,{idea:['الحدث الأكيد يحدث دائمًا، والحدث المستحيل لا يحدث أبدًا.','بعض الأحداث محتملة: قد تحدث وقد لا تحدث، وقد يكون حدث أكثر إمكانية من آخر.'],rule:'أكيد · محتمل · مستحيل',
 gen(){ const r=R(0,6), b=R(1,6), y=R(0,1)?0:R(1,5); const O=['أكيد','محتمل','مستحيل'];
  const Q=[[`في كيس ${X(b+3)} كرات حمراء فقط. سحبت هيا كرة دون أن تنظر. ما إمكانية أن تكون حمراء؟`,0],[`في كيس ${X(b+3)} كرات حمراء فقط. ما إمكانية سحب كرة زرقاء؟`,2],[`في كيس ${X(b)} كرات حمراء و ${X(b+1)} كرات زرقاء. ما إمكانية سحب كرة زرقاء؟`,1],['رمي مكعب أرقام (١ إلى ٦). ما إمكانية ظهور العدد ٧؟',2],['رمي مكعب أرقام (١ إلى ٦). ما إمكانية ظهور عدد أصغر من ٧؟',0],['رمي مكعب أرقام (١ إلى ٦). ما إمكانية ظهور العدد ٤؟',1]];
  const q=pick(Q); return MC(q[0], O[q[1]], O.filter((_,i)=>i!==q[1]), [['كل النواتج تحقق الحدث.','بعض النواتج تحققه وبعضها لا.','لا يوجد ناتج يحقق الحدث.'][q[1]], `الحدث ${O[q[1]]}.`], {order:O}); }});
K.prob=(o={})=>W(o,{idea:['احتمال حدث = عدد النواتج التي تحقق الحدث ÷ عدد النواتج الممكنة كلها.','الاحتمال عدد بين ٠ و ١: الصفر للحدث المستحيل، والواحد للحدث الأكيد.','يمكن كتابة الاحتمال كسرًا أو كسرًا عشريًا أو نسبة مئوية.'],rule:'ح(حدث) = النواتج المرغوبة ÷ النواتج كلها',
 gen(){ if(Math.random()<.4){ const k=pick([['عدد زوجي',3],['عدد أكبر من ٤',2],['العدد ٥',1],['عدد أولي',3],['عدد أقل من ٣',2]]); const f=F(k[1],6); return MC(`عند رمي مكعب أرقام مرقّم من ١ إلى ٦، ما احتمال ظهور ${k[0]}؟`, x(fh(f)), [x(fh(F(k[1],5))),x(fh(F(6-k[1]||1,6))),x(fh(F(1,k[1]+1))),x(fh(F(k[1]+1,6)))].filter(s=>s!==x(fh(f))), [`النواتج الممكنة ${X(6)}، والمرغوبة ${X(k[1])}.`, `ح = ${x(fh(f))}`]); }
  const r=R(1,8), b=R(1,8), g=R(0,5), t=r+b+g, f=F(r,t); return MC(`في كيس ${X(r)} كرات حمراء و ${X(b)} زرقاء${g?` و ${X(g)} خضراء`:''}. ما احتمال سحب كرة حمراء؟`, x(fh(f)), [x(fh(F(r,b+g||1))),x(fh(F(t-r,t))),x(fh(F(1,t))),x(fh(F(r,t+1))),x(fh(F(r+1,t+1)))].filter(s=>s!==x(fh(f))), [`عدد الكرات كلها ${X(t)}، والحمراء ${X(r)}.`, `ح(حمراء) = ${FR(r,t)}${f.d!==t?' = '+x(fh(f)):''}`]); }});
K.outcomes=(o={})=>W(o,{idea:['فضاء العينة هو مجموعة كل النواتج الممكنة لتجربة.','يمكن إيجاد النواتج برسم شجرة احتمالات أو جدول.','مبدأ العد الأساسي: إذا كان لحدث م من النواتج ولحدث آخر ن من النواتج، فعدد النواتج معًا = م × ن.'],rule:'عدد النواتج = م × ن',
 gen(){ const A=pick([['قمصان',R(2,5)],['قطعة نقود',2],['مكعب أرقام',6],['أنواع خبز',R(2,4)]]), B=pick([['بناطيل',R(2,4)],['قطعة نقود',2],['أنواع عصير',R(2,5)],['ألوان',R(2,4)]]); if(A[0]===B[0]) return this.gen();
  const n=A[1]*B[1]; const d=w=>w[0]==='قطعة نقود'?'رمي قطعة نقود (وجهان)':w[0]==='مكعب أرقام'?'رمي مكعب أرقام (٦ أوجه)':`اختيار من ${X(w[1])} ${w[0]}`;
  return MC(`كم ناتجًا ممكنًا عند ${d(A)} ثم ${d(B)}؟`, X(n), [X(A[1]+B[1]),X(n+A[1]),X(Math.max(A[1],B[1]))].filter(s=>s!==X(n)), ['نستعمل مبدأ العد الأساسي.', x(`${A[1]} × ${B[1]} = ${n}`)]); }});

/* ---------- ratio, rate, percent ---------- */
K.ratio=(o={})=>W(o,{idea:['النسبة مقارنة بين كميتين بالقسمة، وتُكتب ٣ : ٤ أو ٣ إلى ٤ أو ¾.','نبسّط النسبة بقسمة حدّيها على القاسم المشترك الأكبر.','المعدل نسبة بين كميتين من نوعين مختلفين، ومعدل الوحدة مقامه ١، مثل ٦٠ كم في الساعة.'],rule:'أ : ب = (أ ÷ ق.م.أ) : (ب ÷ ق.م.أ)',
 gen(){ if(Math.random()<.5){ const g=R(2,6), a=R(1,6), b=R(1,7); if(gcd(a,b)>1||a===b) return this.gen(); return MC(`في صف يحب الرسم منه ${X(a*g)}، ويحب القراءة ${X(b*g)}. لنكتب نسبة محبي الرسم إلى محبي القراءة في أبسط صورة.`, x(`${a} : ${b}`), [x(`${b} : ${a}`),x(`${a*g} : ${b*g+1}`),x(`${a} : ${a+b}`)], [`ق.م.أ للعددين ${X(a*g)} و ${X(b*g)} هو ${X(g)}.`, x(`${a*g} : ${b*g} = ${a} : ${b}`)]); }
  const u=R(2,15), h=R(2,8); return MC(`قطعت سيارة ${X(u*h*10)} كم في ${X(h)} ساعات بسرعة ثابتة. ما معدل الوحدة (كم في الساعة)؟`, X(u*10), [X(u*h*10+h),X(u*10*2),X(u)], [x(`${u*h*10} ÷ ${h} = ${u*10}`), `${X(u*10)} كم لكل ساعة`]); }});
K.proportion=(o={})=>W(o,{idea:['التناسب مساواة بين نسبتين، مثل ²⁄٣ = ⁴⁄٦.','في التناسب تكون نواتج الضرب التبادلي متساوية: أ × د = ب × جـ.','لحل تناسب فيه مجهول نضرب تبادليًا ثم نقسم.'],rule:'أ ÷ ب = جـ ÷ د ⟹ أ × د = ب × جـ',
 gen(){ const a=R(1,9), b=R(2,12), k=R(2,6); if(a===b) return this.gen();
  if(o.table&&Math.random()<.5){ return MC(`لنكمل جدول النسب:${table(['الكعك','2','4','6'].map(String),[['السكر (كوب)',X(a),X(2*a),'؟']])}`, X(3*a), [X(2*a+1),X(4*a),X(a+6)], ['كل مرة يزيد الكعك ٢ يزيد السكر بالمقدار نفسه.', x(`3 × ${a} = ${3*a}`)]); }
  return MC(`لنحلّ التناسب: ${x(`${frs(a,b)} = ${frs('س',b*k)}`)}`, x(`س = ${a*k}`), [x(`س = ${a+b*k-b}`),x(`س = ${b*k/a|0||1}`),x(`س = ${a*k+1}`)].filter(s=>s!==x(`س = ${a*k}`)), [`الضرب التبادلي: ${x(`${b} × س = ${a} × ${b*k}`)}`, x(`س = ${a*b*k} ÷ ${b} = ${a*k}`)]); }});
K.percent=(o={})=>W(o,{idea:['النسبة المئوية نسبة تقارن عددًا بـ ١٠٠، فـ ٣٥٪ تعني ³⁵⁄١٠٠.','لإيجاد نسبة مئوية من عدد نحوّلها إلى كسر أو كسر عشري ثم نضرب: ٢٠٪ من ٥٠ = ٠٫٢ × ٥٠ = ١٠.','١٠٪ من عدد = العدد ÷ ١٠ ، و ٥٠٪ منه = نصفه.'],rule:'ن٪ من ع = (ن ÷ ١٠٠) × ع',
 gen(){ const t=pick(o.types??['of','frac','dec']);
  if(t==='of'){ const p=pick([10,20,25,30,40,50,60,75,5,15]), n=pick([20,40,60,80,100,120,200,300,400]); const v=p*n/100; if(!Number.isInteger(v)) return this.gen(); return MC(`لنوجد ${x(p+'%')} من ${X(n)}.`, X(v), [X(v*10),X(n-v),X(p+n>v?v+5:v+1)].filter(s=>s!==X(v)), [`${x(p+'%')} = ${DS(p/100)}`, x(`${p/100} × ${n} = ${v}`)]); }
  if(t==='frac'){ const P=[[50,1,2],[25,1,4],[75,3,4],[20,1,5],[40,2,5],[10,1,10],[30,3,10],[60,3,5],[80,4,5]]; const [p,n,d]=pick(P); if(Math.random()<.5) return MC(`لنكتب ${x(p+'%')} على صورة كسر اعتيادي في أبسط صورة.`, FR(n,d), [FR(p,10),FR(n,d*10),FR(d,n)], [`${x(p+'%')} = ${FR(p,100)}`, `نبسّط: ${FR(n,d)}`]); return MC(`لنكتب ${FR(n,d)} على صورة نسبة مئوية.`, x(p+'%'), [x(n*10+'%'),x(d*10+'%'),x((p+5)+'%')].filter(s=>s!==x(p+'%')), [`نحوّل المقام إلى ١٠٠: ${FR(p,100)}`, x(p+'%')]); }
  if(t==='est'){ const p=pick([10,20,25,50]), n=R(30,190)+R(1,9)/10*0; const rn=Math.round(n/10)*10; const v=p*rn/100; return MC(`لنقدّر ${x(p+'%')} من ${X(n)}.`, X(v), [X(v*2),X(v/2),X(v+10)].filter(s=>s!==X(v)), [`نقرّب ${X(n)} إلى ${X(rn)}.`, x(`${p}% × ${rn} = ${v}`)]); }
  const p=R(1,99); return MC(`لنكتب ${x(p+'%')} على صورة كسر عشري.`, DS(p/100), [DS(p/10),DS(p/1000),X(p)], [`${x(p+'%')} = ${FR(p,100)} = ${DS(p/100)}`]); }});
K.percentApp=(o={})=>W(o,{idea:['في الخصم: السعر الجديد = السعر الأصلي − (نسبة الخصم × السعر الأصلي).','في الضريبة أو الزيادة: السعر الجديد = السعر الأصلي + (النسبة × السعر).','ونستعمل التناسب المئوي: الجزء ÷ الكل = ن ÷ ١٠٠.'],rule:'الجزء ÷ الكل = ن ÷ ١٠٠',
 gen(){ const t=R(0,2), pr=pick([40,60,80,100,120,150,200,250,300]), p=pick([10,15,20,25,30,50]);
  if(t===0){ const v=pr*(100-p)/100; if(!Number.isInteger(v)) return this.gen(); return MC(`فستان سعره ${X(pr)} ريالًا، وعليه خصم ${x(p+'%')}. كم سعره بعد الخصم؟`, X(v), [X(pr*p/100),X(pr+pr*p/100),X(pr-p)], [`الخصم: ${x(`${p}% × ${pr} = ${pr*p/100}`)}`, x(`${pr} − ${pr*p/100} = ${v}`)]); }
  if(t===1){ const v=pr*(100+p)/100; if(!Number.isInteger(v)) return this.gen(); return MC(`سعر حقيبة ${X(pr)} ريالًا، وأضيفت ضريبة ${x(p+'%')}. كم السعر النهائي؟`, X(v), [X(pr*p/100),X(pr-pr*p/100),X(pr+p)], [`الضريبة: ${x(`${p}% × ${pr} = ${pr*p/100}`)}`, x(`${pr} + ${pr*p/100} = ${v}`)]); }
  const whole=pick([20,40,50,80,200]), part=whole*p/100; if(!Number.isInteger(part)) return this.gen(); return MC(`${X(part)} من ${X(whole)} تمثل أي نسبة مئوية؟`, x(p+'%'), [x(part+'%'),x((100-p)+'%'),x(p*2+'%')], [`${x(`${frs(part,whole)} = ${frs('ن',100)}`)}`, x(`ن = ${p}`)]); }});

/* ---------- number line: lo..hi, n ticks (equal parts), labels on chosen ticks, optional point and hops ---------- */
K.nline=(lo,hi,o={})=>{ const n=o.n??(hi-lo), W=320, L=18, sc=v=>L+(v-lo)/(hi-lo)*(W-2*L), lb=o.lab??(v=>Number.isInteger(v)?v:''), f=v=>+v.toFixed(4); let g=`<line x1="8" y1="40" x2="${W-8}" y2="40" stroke="var(--text)" stroke-width="2"/>`;
  for(let i=0;i<=n;i++){ const v=f(lo+(hi-lo)*i/n), xx=sc(v), t=lb(v,i); g+=`<line x1="${xx}" y1="33" x2="${xx}" y2="47" stroke="var(--text)" stroke-width="1.5"/>${t!==''&&t!=null?`<text x="${xx}" y="66" font-size="13" text-anchor="middle" fill="var(--text)">${t}</text>`:''}`; }
  (o.hops||[]).forEach(([a,b])=>{ const x1=sc(a), x2=sc(b), m=(x1+x2)/2; g+=`<path d="M${x1} 36 Q${m} ${36-Math.min(28,Math.abs(x2-x1)/1.4+8)} ${x2} 36" fill="none" stroke="var(--accent)" stroke-width="2"/><circle cx="${x2}" cy="37" r="2.5" fill="var(--accent)"/>`; });
  if(o.pt!=null){ const xx=sc(o.pt); g+=`<circle cx="${xx}" cy="40" r="6" fill="var(--accent)"/><text x="${xx}" y="22" font-size="14" font-weight="700" text-anchor="middle" fill="var(--accent)">${o.ptl??'أ'}</text>`; }
  return `<svg class="kfig" viewBox="0 0 ${W} 76" width="${W}" style="max-width:100%;direction:ltr">${g}</svg>`; };
/* ---------- shared figures for statistics ---------- */
K.hist=(labels,vals)=>{ const mx=Math.max(...vals), H=120, bw=56; let g='';
  vals.forEach((v,i)=>{ const h=v/mx*H, xx=10+i*bw; g+=`<rect x="${xx}" y="${H-h+10}" width="${bw}" height="${h}" fill="var(--accent)" stroke="var(--surface)" stroke-width="2"/><text x="${xx+bw/2}" y="${H-h+3}" font-size="18" font-weight="600" text-anchor="middle">${v}</text><text x="${xx+bw/2}" y="${H+30}" font-size="14" text-anchor="middle">${labels[i]}</text>`; });
  const w=20+vals.length*bw; return `<svg class="kfig" viewBox="0 -16 ${w} ${H+54}" width="${w}" height="${H+54}" role="img" aria-label="مدرج تكراري"><line x1="6" y1="${H+10}" x2="${w}" y2="${H+10}" stroke="var(--text-3)"/>${g}</svg>`; };
K.pie=parts=>{ let a0=-Math.PI/2, g=''; const C=['var(--accent)','#e9a23b','#5bb07a','#c76b9e'];
  parts.forEach((p,i)=>{ const a1=a0+p.v/100*2*Math.PI, lg=p.v>50?1:0, x0=70+60*Math.cos(a0), y0=70+60*Math.sin(a0), x1=70+60*Math.cos(a1), y1=70+60*Math.sin(a1), am=(a0+a1)/2;
   g+=`<path d="M70,70 L${x0.toFixed(1)},${y0.toFixed(1)} A60,60 0 ${lg} 1 ${x1.toFixed(1)},${y1.toFixed(1)} Z" fill="${C[i]}" stroke="var(--surface)" stroke-width="2"/><text x="${(70+38*Math.cos(am)).toFixed(1)}" y="${(74+38*Math.sin(am)).toFixed(1)}" font-size="12" text-anchor="middle" fill="#fff">${p.v}%</text>`; a0=a1; });
  const key=parts.map((p,i)=>`<span style="display:inline-block;width:10px;height:10px;background:${C[i]};border-radius:2px;margin-inline:4px"></span>${p.l}`).join(' &nbsp; ');
  return `<svg class="kfig" viewBox="0 0 140 140" width="140" height="140" role="img" aria-label="تمثيل بالقطاعات الدائرية">${g}</svg><div style="font-size:14px">${key}</div>`; };
K.box=(mn,q1,md,q3,mx,lo,hi)=>{ const W=300, sc=v=>14+(v-lo)/(hi-lo)*(W-28); let g=`<line x1="${sc(mn)}" y1="40" x2="${sc(q1)}" y2="40" stroke="var(--text)" stroke-width="2"/><line x1="${sc(q3)}" y1="40" x2="${sc(mx)}" y2="40" stroke="var(--text)" stroke-width="2"/><rect x="${sc(q1)}" y="22" width="${sc(q3)-sc(q1)}" height="36" fill="var(--accent-tint)" stroke="var(--accent)" stroke-width="2"/><line x1="${sc(md)}" y1="22" x2="${sc(md)}" y2="58" stroke="var(--accent)" stroke-width="3"/>`;
  [mn,mx].forEach(v=>g+=`<line x1="${sc(v)}" y1="32" x2="${sc(v)}" y2="48" stroke="var(--text)" stroke-width="2"/>`);
  for(let v=lo;v<=hi;v+=(hi-lo)/10) g+=`<line x1="${sc(v)}" y1="74" x2="${sc(v)}" y2="80" stroke="var(--text-3)"/><text x="${sc(v)}" y="94" font-size="11" text-anchor="middle">${+v.toFixed(1)}</text>`;
  return `<svg class="kfig" viewBox="0 0 ${W} 100" width="${W}" height="100" role="img" aria-label="التمثيل بالصندوق وطرفيه"><line x1="10" y1="77" x2="${W-10}" y2="77" stroke="var(--text-3)"/>${g}</svg>`; };
}
