/* الصف الرابع الابتدائي · الفصل الدراسي الأول (شرح وتمارين أصلية وفق ترتيب عناوين الدروس) */
grade('p4');
chapter(1,'القيمة المنزلية','الأعداد');
chapter(2,'الجمع والطرح','العمليات');
chapter(3,'تنظيم البيانات وعرضها وتفسيرها','الإحصاء');
chapter(4,'الأنماط والجبر','الجبر');
chapter(5,'الضرب في عدد من رقم واحد','العمليات');
chapter(6,'الضرب في عدد من رقمين','العمليات');
{
const X=K.X, XF=K.XF;
const DAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس'];
function lineSVG(labels,vals){ const mx=Math.max(...vals), mn=0, H=120, sx=58; let g='', pts=vals.map((v,i)=>[30+i*sx, 10+H-(v-mn)/(mx-mn||1)*H]);
  g+=`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="var(--accent)" stroke-width="3"/>`;
  pts.forEach((p,i)=>{ g+=`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="var(--accent)"/><text x="${p[0]}" y="${p[1]-10}" font-size="18" font-weight="600" text-anchor="middle">${vals[i]}</text><text x="${p[0]}" y="${H+32}" font-size="14" text-anchor="middle">${labels[i]}</text>`; });
  const w=30+labels.length*sx; return `<svg class="kfig" viewBox="0 -16 ${w} ${H+54}" width="${w}" height="${H+54}" role="img" aria-label="تمثيل بالخطوط"><line x1="10" y1="${H+12}" x2="${w}" y2="${H+12}" stroke="var(--text-3)"/>${g}</svg>`; }
function pieSVG(parts){ let a0=-Math.PI/2, g=''; const C=['var(--accent)','#e9a23b','#5bb07a','#c76b9e'];
  parts.forEach((p,i)=>{ const a1=a0+p.v/100*2*Math.PI, lg=p.v>50?1:0, x0=70+60*Math.cos(a0), y0=70+60*Math.sin(a0), x1=70+60*Math.cos(a1), y1=70+60*Math.sin(a1), am=(a0+a1)/2;
   g+=`<path d="M70,70 L${x0.toFixed(1)},${y0.toFixed(1)} A60,60 0 ${lg} 1 ${x1.toFixed(1)},${y1.toFixed(1)} Z" fill="${C[i]}" stroke="var(--surface)" stroke-width="2"/><text x="${(70+38*Math.cos(am)).toFixed(1)}" y="${(74+38*Math.sin(am)).toFixed(1)}" font-size="12" text-anchor="middle" fill="#fff">${p.v}%</text>`; a0=a1; });
  const key=parts.map((p,i)=>`<span style="display:inline-block;width:10px;height:10px;background:${C[i]};border-radius:2px;margin-inline:4px"></span>${p.l}`).join(' &nbsp; ');
  return `<svg class="kfig" viewBox="0 0 140 140" width="140" height="140" role="img" aria-label="تمثيل بالقطاعات الدائرية">${g}</svg><div style="font-size:14px">${key}</div>`; }

/* ===== ١ القيمة المنزلية ===== */
add(1,'القيمة المنزلية ضمن مئات الألوف',K.placeValue({digits:6}));
add(1,'القيمة المنزلية ضمن الملايين',K.placeValue({digits:[7,9]}));
add(1,'المقارنة بين الأعداد',K.compare({min:10000,max:9999999}));
add(1,'ترتيب الأعداد',K.order({min:1000,max:999999}));
add(1,'تقريب الأعداد',K.round({to:[10,100,1000,10000],digits:[4,6]}));

/* ===== ٢ الجمع والطرح ===== */
add(2,'خصائص الجمع وقواعد الطرح',K.props({}));
add(2,'تقدير المجموع والفرق',K.estimate({ops:['+','−'],to:100,a:[150,9999],b:[150,999]}));
add(2,'الجمع',K.add({t0:[1000,9999],t1:[100,9999],story:true}));
add(2,'الطرح',K.sub({a:[1000,9999],b:[100,9999],story:true}));
add(2,'الطرح مع وجود الأصفار',K.sub({a:[1000,9999],b:[100,999],zeros:true}));

/* ===== ٣ تنظيم البيانات وعرضها وتفسيرها ===== */
add(3,'جمع البيانات وتنظيمها',K.dataRead({kind:'table'}));
add(3,'التمثيل بالأعمدة',K.dataRead({kind:'bar'}));
add(3,'التمثيل بالخطوط',K.L(['التمثيل بالخطوط يبيّن كيف تتغير قيمة مع الزمن، مثل درجة الحرارة خلال أيام الأسبوع.','نصل النقاط بخط؛ فإذا صعد الخط زادت القيمة، وإذا نزل نقصت.'],'خط صاعد ← زيادة · خط نازل ← نقص',
 function(){ const v=DAYS.map(()=>R(18,40)); const t=R(0,2), fig=lineSVG(DAYS,v);
  if(t===0){ const i=R(0,4); return MC(`يبيّن التمثيل درجات الحرارة خلال خمسة أيام. ما درجة الحرارة يوم ${DAYS[i]}؟${fig}`, x(v[i]+'°'), [...new Set(v.filter((_,j)=>j!==i))].concat([v[i]+1,v[i]-1]).filter(w=>w!==v[i]).slice(0,3).map(w=>x(w+'°')), [`نبحث عن النقطة فوق يوم ${DAYS[i]}.`, `القيمة ${X(v[i])}°.`]); }
  if(t===1){ const i=R(0,3), d=v[i+1]-v[i]; return MC(`كم تغيّرت درجة الحرارة من يوم ${DAYS[i]} إلى يوم ${DAYS[i+1]}؟${fig}`, d>0?`زادت ${X(d)}°`:d<0?`نقصت ${X(-d)}°`:'لم تتغير', [d>0?`نقصت ${X(d)}°`:`زادت ${X(Math.abs(d)||1)}°`, `زادت ${X(Math.abs(d)+2)}°`, d?'لم تتغير':`نقصت ${X(2)}°`], [`من ${X(v[i])}° إلى ${X(v[i+1])}°.`, d?`الفرق ${X(Math.abs(d))}°، ${d>0?'والخط صاعد':'والخط نازل'}.`:'القيمتان متساويتان.']); }
  const mx=Math.max(...v); if(v.filter(w=>w===mx).length>1) return this.gen(); const i=v.indexOf(mx);
  return MC(`في أي يوم كانت درجة الحرارة أعلى؟${fig}`, DAYS[i], DAYS.filter((_,j)=>j!==i).slice(0,3), [`أعلى نقطة في التمثيل قيمتها ${X(mx)}°.`, `اليوم: ${DAYS[i]}.`]); }));
add(3,'التمثيل بالقطاعات الدائرية',K.L(['التمثيل بالقطاعات الدائرية يبيّن كيف ينقسم الكل إلى أجزاء.','الدائرة كلها تمثل ١٠٠٪، ونصف الدائرة ٥٠٪، وربعها ٢٥٪.','القطاع الأكبر يمثل الجزء الأكبر.'],'الدائرة كلها = ١٠٠٪',
 function(){ const S=pick([[50,25,25],[50,30,20],[40,35,25],[60,25,15],[45,30,15,10]]), L=shuffle(['كرة القدم','السباحة','الرسم','القراءة']).slice(0,S.length), P=S.map((v,i)=>({v,l:L[i]})), t=R(0,1), fig=pieSVG(P);
  if(t===0) return MC(`أي نشاط اختاره أكبر عدد من الطلاب؟${fig}`, L[0], L.slice(1), [`أكبر قطاع يمثل ${X(S[0])}٪.`, `النشاط: ${L[0]}.`]);
  const n=pick([20,40,100,200]), i=R(0,S.length-1), k=n*S[i]/100; if(k%1) return this.gen();
  return MC(`إذا شارك في الاستطلاع ${X(n)} طالب، فكم طالبًا اختار ${L[i]}؟${fig}`, X(k), [X(S[i]),X(k+n/10),X(n-k)].filter(w=>w!==X(k)), [`نسبة ${L[i]} ${X(S[i])}٪ من ${X(n)}.`, x(`${n} × ${S[i]} ÷ 100 = ${k}`)]); }));
add(3,'الاحتمال',K.probWords({}));

/* ===== ٤ الأنماط والجبر ===== */
add(4,'العبارات والجمل العددية',K.evalExpr({ops:['+','−','×']}));
add(4,'تمثيل الجمل العددية وكتابتها',K.numSentence({}));
add(4,'اكتشاف قاعدة من جدول',K.funcTable({}));
add(4,'جداول الدوال: جداول الجمع والطرح',K.funcTable({ops:['+','−']}));
add(4,'جداول الدوال: جداول الضرب والقسمة',K.funcTable({ops:['×','÷']}));

/* ===== ٥ الضرب في عدد من رقم واحد ===== */
add(5,'القواسم والمضاعفات',K.factors({}));
add(5,'الضرب في مضاعفات ١٠ ، ١٠٠ ، ١٠٠٠',K.mulTen({}));
add(5,'تقدير نواتج الضرب',K.estimate({ops:['×'],to:10,a:[12,99],b:[2,9]}));
add(5,'ضرب عدد من رقمين في عدد من رقم واحد دون إعادة التجميع',K.mul({a:[11,44],b:[2,3],regroup:false}));
add(5,'ضرب عدد من رقمين في عدد من رقم واحد مع إعادة التجميع',K.mul({a:[12,99],b:[3,9],regroup:true,story:true}));
add(5,'ضرب عدد من ثلاثة أرقام في عدد من رقم واحد',K.mul({a:[100,999],b:[2,9],story:true}));

/* ===== ٦ الضرب في عدد من رقمين ===== */
add(6,'الضرب في مضاعفات العشرة',K.mulTen({two:true,minZ:0,maxZ:2}));
add(6,'تقدير نواتج الضرب',K.L(['لتقدير ناتج ضرب عددين من رقمين نقرّب كل عدد إلى أقرب عشرة.','ثم نضرب الأرقام غير الصفرية ونضيف الأصفار: ٤٨ × ٢٢ ≈ ٥٠ × ٢٠ = ١٠٠٠.'],'نقرّب العددين ← نضرب',
 function(){ let a,b; do{ a=R(12,98); b=R(12,98); }while(a%10===5||b%10===5); const ra=Math.round(a/10)*10, rb=Math.round(b/10)*10, e=ra*rb;
  return MC(`ما التقدير المناسب لناتج ${x(`${a} × ${b}`)}؟`, XF(e), [XF(e/10),XF(e+rb*10),XF(Math.abs(e-ra*10)||e*10)].filter(w=>w!==XF(e)), [`نقرّب: ${X(a)} ≈ ${X(ra)} و ${X(b)} ≈ ${X(rb)}.`, x(`${ra} × ${rb} = ${K.fmt(e)}`)]); }));
add(6,'ضرب عدد من رقمين في عدد من رقمين',K.mul({a:[12,99],b:[12,99],story:true}));
add(6,'ضرب عدد من ثلاثة أرقام في عدد من رقمين',K.mul({a:[100,999],b:[12,99]}));
}
