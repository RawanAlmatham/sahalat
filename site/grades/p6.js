/* الصف السادس الابتدائي · الفصل الدراسي الأول (شرح وتمارين أصلية وفق ترتيب عناوين الدروس) */
grade('p6');
chapter(1,'الأنماط العددية والدوال','الجبر');
chapter(2,'الإحصاء والتمثيلات البيانية','الإحصاء');
chapter(3,'العمليات على الكسور العشرية','الكسور العشرية');
chapter(4,'الكسور الاعتيادية والكسور العشرية','الكسور');
chapter(5,'القياس: الطول والكتلة والسعة','القياس');
{
const X=K.X;
function dotSVG(vals){ const lo=Math.min(...vals), hi=Math.max(...vals), sx=34, w=40+(hi-lo)*sx; const cnt={}; let g='';
  vals.forEach(v=>{ cnt[v]=(cnt[v]||0)+1; const cx=20+(v-lo)*sx, cy=118-cnt[v]*16; g+=`<text x="${cx}" y="${cy}" font-size="15" text-anchor="middle" fill="var(--accent)">✕</text>`; });
  for(let v=lo;v<=hi;v++) g+=`<line x1="${20+(v-lo)*sx}" y1="122" x2="${20+(v-lo)*sx}" y2="128" stroke="var(--text-3)"/><text x="${20+(v-lo)*sx}" y="144" font-size="12" text-anchor="middle">${v}</text>`;
  return `<svg class="kfig" viewBox="0 0 ${w} 150" width="${w}" height="150" role="img" aria-label="تمثيل بالنقاط"><line x1="6" y1="125" x2="${w-6}" y2="125" stroke="var(--text-3)"/>${g}</svg>`; }

/* ===== ١ الأنماط العددية والدوال ===== */
add(1,'العوامل الأولية',K.prime({factorize:true}));
add(1,'القوى والأسس',K.powers({}));
add(1,'ترتيب العمليات',K.orderOps({pow:true}));
add(1,'المتغيرات والعبارات',K.evalExpr({}));
add(1,'الدوال',K.funcTable({}));
add(1,'المعادلات',K.eq({}));

/* ===== ٢ الإحصاء والتمثيلات البيانية ===== */
add(2,'التمثيل بالأعمدة وبالخطوط',K.dataRead({kind:'bar'}));
add(2,'التمثيل بالنقاط',K.L(['في التمثيل بالنقاط نرسم خط أعداد، ونضع علامة ✕ فوق القيمة كلما تكررت.','العمود الأعلى يبيّن القيمة الأكثر تكرارًا (المنوال).','نعدّ العلامات كلها لنعرف عدد البيانات.'],'كل ✕ = قيمة واحدة',
 function(){ const lo=R(2,6), v=Array.from({length:R(8,12)},()=>lo+R(0,5)); const fig=dotSVG(v), t=R(0,2), c={}; v.forEach(a=>c[a]=(c[a]||0)+1);
  if(t===0) return MC(`كم قيمة في التمثيل بالنقاط؟${fig}`, X(v.length), [X(v.length+1),X(v.length-1),X(Object.keys(c).length)].filter(s=>s!==X(v.length)), ['نعدّ العلامات ✕ كلها.', `العدد ${X(v.length)}.`]);
  const mx=Math.max(...Object.values(c)), modes=Object.keys(c).filter(k=>c[k]===mx);
  if(t===1&&modes.length===1) return MC(`ما القيمة الأكثر تكرارًا؟${fig}`, X(+modes[0]), Object.keys(c).filter(k=>k!==modes[0]).slice(0,3).map(k=>X(+k)), [`أعلى عمود من العلامات فوق ${X(+modes[0])}، وفيه ${X(mx)} علامات.`]);
  const k=pick(Object.keys(c)); return MC(`كم مرة تكررت القيمة ${X(+k)}؟${fig}`, X(c[k]), [X(c[k]+1),X(Math.max(0,c[k]-1)),X(+k)].filter(s=>s!==X(c[k])), [`نعدّ العلامات فوق ${X(+k)}: ${X(c[k])}.`]); }));
add(2,'المتوسط الحسابي',K.stats({kinds:['mean']}));
add(2,'الوسيط والمنوال والمدى',K.stats({kinds:['median','mode','range']}));

/* ===== ٣ العمليات على الكسور العشرية ===== */
add(3,'تمثيل الكسور العشرية',K.decPlace({}));
add(3,'مقارنة الكسور العشرية وترتيبها',K.order({dec:2,min:0,max:10}));
add(3,'تقريب الكسور العشرية',K.decRound({}));
add(3,'تقدير ناتج جمع الكسور العشرية وطرحها',K.L(['لتقدير ناتج جمع كسور عشرية أو طرحها نقرّب كل كسر إلى أقرب عدد كلي، ثم نجمع أو نطرح.','مثلًا: ١٢٫٧ + ٥٫٤ ≈ ١٣ + ٥ = ١٨.'],'نقرّب إلى أقرب عدد كلي ← نحسب',
 function(){ const r=v=>Math.round(v); let a,b; do{ a=R(20,299)/10; b=R(11,99)/10; }while(Math.abs(a*10%10-5)<1||Math.abs(b*10%10-5)<1); const p=Math.random()<.5; if(!p&&b>a) [a,b]=[b,a];
  const e=p?r(a)+r(b):r(a)-r(b); return MC(`ما التقدير المناسب لناتج ${x(`${a} ${p?'+':'−'} ${b}`)}؟`, X(e), [X(e+1),X(e-1),X(e+2)], [`نقرّب: ${x(String(a))} ≈ ${X(r(a))} و ${x(String(b))} ≈ ${X(r(b))}.`, x(`${r(a)} ${p?'+':'−'} ${r(b)} = ${e}`)]); }));
add(3,'جمع الكسور العشرية وطرحها',K.decAdd({}));
add(3,'ضرب الكسور العشرية في أعداد كلية',K.decMul({whole:true}));
add(3,'ضرب الكسور العشرية',K.decMul({}));
add(3,'قسمة الكسور العشرية على أعداد كلية',K.decDiv({}));
add(3,'القسمة على كسر عشري',K.decDiv({byDec:true}));

/* ===== ٤ الكسور الاعتيادية والكسور العشرية ===== */
add(4,'القاسم المشترك الأكبر',K.gcf({}));
add(4,'تبسيط الكسور الاعتيادية',K.simplify({}));
add(4,'الأعداد الكسرية والكسور غير الفعلية',K.mixedNum({}));
add(4,'المضاعف المشترك الأصغر',K.lcmK({}));
add(4,'مقارنة الكسور الاعتيادية وترتيبها',K.fracCompare({}));
add(4,'كتابة الكسور العشرية في صورة كسور اعتيادية',K.decFrac({}));
add(4,'كتابة الكسور الاعتيادية في صورة كسور عشرية',K.L(['لكتابة كسر اعتيادي في صورة كسر عشري نجعل مقامه ١٠ أو ١٠٠ أو ١٠٠٠ إن أمكن: ٣/٤ = ٧٥/١٠٠ = ٠٫٧٥.','أو نقسم البسط على المقام: ٣ ÷ ٨ = ٠٫٣٧٥.'],'البسط ÷ المقام',
 function(){ const d=pick([2,4,5,8,10,20,25,50]), n=R(1,d-1); if(gcd(n,d)>1) return this.gen(); const v=+(n/d).toFixed(3), s=String(v);
  return MC(`ما الصورة العشرية للكسر ${x(frs(n,d))}؟`, x(s), [x(String(+(d/n).toFixed(3))),x(`${n}.${d}`),x(String(+(v/10).toFixed(4)))].filter(w=>w!==x(s)), [`نقسم البسط على المقام: ${x(`${n} ÷ ${d} = ${s}`)}`]); }));

/* ===== ٥ القياس ===== */
add(5,'الطول في النظام المتري',K.convert({kinds:['len']}));
add(5,'الكتلة والسعة في النظام المتري',K.convert({kinds:['mass','cap']}));
add(5,'التحويل بين الوحدات في النظام المتري',K.convert({}));
}
