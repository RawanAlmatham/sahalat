/* تدريب مسابقة كاوست للرياضيات (KMC 2026-2027) لثلاث فئات.
   المعلومات من academy.kaust.edu.sa (تُحقّق منها 2026-11-30). كل الأسئلة مكتوبة خصيصًا للموقع ومولّدة بأرقام جديدة كل مرة.
   الصياغة محايدة: لا تخاطب البنين أو البنات وحدهم. */
{
const KS='مسابقة كاوست للرياضيات';
const OFF='https://academy.kaust.edu.sa/ar/programs/kaust-mathematics-competition-ar/';
const UP='https://academy.kaust.edu.sa/wp-content/uploads/';
const TR=[
 {id:'k1',t:'السادس الابتدائي والأول المتوسط',lv:1,nq:24,res:[['2026/10/KMC-G6-7-Practice-Set-1.pdf','نموذج تدريبي ١'],['2026/10/KMC-G6-7-Practice-Set-1-Solutions.pdf','حلول النموذج ١'],['2026/10/KMC-G6-7-Practice-Set-2.pdf','نموذج تدريبي ٢'],['2026/10/KMC-G6-7-Practice-Set-2-Solution.pdf','حلول النموذج ٢'],['2026/10/KMC-G6-7-Sample-Exam.pdf','اختبار تجريبي'],['2026/10/KMC-G6-7-Sample-Exam-Solutions.pdf','حلول الاختبار التجريبي']]},
 {id:'k2',t:'الثاني والثالث المتوسط',lv:2,nq:24,res:[['2025/10/KMC_problems_A_Junior_ar.pdf','نموذج أسئلة المرحلة الأولى'],['2025/10/KMC_problems_A_Junior_ar_solutions.pdf','الحلول'],['2026/03/KMC_sampleA_Round-2-Sample-Questions-Arabic.pdf','نموذج المرحلة النهائية'],['2026/03/KMC_sampleA_Round-2-Sample-Solutions-Arabic.pdf','حلول المرحلة النهائية']]},
 {id:'k3',t:'الأول والثاني الثانوي',lv:3,nq:30,res:[['2025/10/KMC_problems_B_Senior_ar.pdf','نموذج أسئلة المرحلة الأولى'],['2025/10/KMC_problems_B_Senior_ar_solutions.pdf','الحلول'],['2026/03/KMC_sampleB_Round-2-Sample-Questions-Arabic.pdf','نموذج المرحلة النهائية'],['2026/03/KMC_SampleB_Round-2-Answers-Arabic.pdf','حلول المرحلة النهائية']]}];
STAGES.push(KS);
const MOCK_MIN=120;
function extra(G){ const T=TR.find(t=>t.id===G.id);
  return `<div class="kmc"><p><b>المرحلة الأولى:</b> السبت ٢٣ يناير ٢٠٢٧، اختبار حضوري من ${D(T.nq)} سؤالًا اختيار من متعدد في ساعتين، بدون آلة حاسبة، والأسئلة بالعربية والإنجليزية.<br><b>المرحلة النهائية:</b> ٢ إلى ٤ أبريل ٢٠٢٧ في كاوست بثول، ويتأهل لها ٢٥٠ طالبًا وطالبة، وأسئلتها برهانية مكتوبة في ٤ ساعات.<br><b>آخر موعد للتسجيل:</b> ١٢ ديسمبر ٢٠٢٦، والرسوم ١٠٠ ريال.</p>
  <div class="row"><a class="btn primary" href="#mock-${G.id}">اختبار تجريبي كامل · ${D(T.nq)} سؤالًا · ساعتان</a><a class="btn" href="${OFF}" target="_blank" rel="noopener">الصفحة الرسمية والتسجيل</a></div>
  <p class="note">نماذج كاوست الرسمية: ${T.res.map(([u,n])=>`<a href="${UP+u}" target="_blank" rel="noopener">${n}</a>`).join(' · ')} · <a href="https://academy.kaust.edu.sa/ar/kmc-video-solutions-ar/" target="_blank" rel="noopener">حلول بالفيديو</a></p>
  <p class="note">التمارين هنا مكتوبة خصيصًا لهذا الموقع للتدرّب على أسلوب المسابقة، وليست من أسئلة كاوست. المواعيد من الصفحة الرسمية بتاريخ ٣٠ نوفمبر ٢٠٢٦، فراجعوها قبل الاختبار.</p></div>`; }
TR.forEach(T=>{ BASE.push([T.id,T.t,KS,'المرحلة الأولى · '+D(T.nq)+' سؤالًا · ساعتان']);
  GRADES.push({id:T.id,base:T.id,term:1,tn:'تدريب المرحلة الأولى',t:'مسابقة كاوست · '+T.t,st:KS,book:'الجبر والهندسة والعد ونظرية الأعداد',chip:'التدريب',extra}); });
const css=document.createElement('style');
css.textContent=`.kmc{margin-top:14px;display:grid;gap:10px}.kmc p{margin:0;line-height:1.9}.kmc .note a{color:var(--accent-link)}
.mockq .opts button.sel{border-color:var(--accent);background:var(--accent-tint)}.mockgrid{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}
.mockgrid button{min-width:38px;padding:6px 8px;border-radius:10px}.mockgrid button.ans{background:var(--accent-tint)}.mockgrid button.cur{outline:2px solid var(--accent)}
.timer{font-variant-numeric:tabular-nums;font-weight:650}.kfig2{display:block;margin:10px 0}`;
document.head.appendChild(css);

/* ---------- helpers ---------- */
const X=n=>x(N(n));
const fact=n=>{ const f=[]; for(let p=2;p*p<=n;p++){ let a=0; while(n%p===0){n/=p;a++} if(a) f.push([p,a]); } if(n>1) f.push([n,1]); return f; };
const fstr=f=>f.map(([p,a])=>a>1?pw(p,a):''+p).join(' × ');
const ndiv=n=>{ let c=0; for(let d=1;d<=n;d++) if(n%d===0) c++; return c; };
const C2=n=>n*(n-1)/2;
const nCk=(n,k)=>{ let r=1; for(let i=1;i<=k;i++) r=r*(n-k+i)/i; return Math.round(r); };
const FR=(a,b)=>x(fh(F(a,b)));
const modpow=(a,n,m)=>{ let r=1%m; a%=m; for(let i=0;i<n;i++) r=r*a%m; return r; };
const cyc=(a,m)=>{ const s=[]; let v=a%m; while(!s.includes(v)){ s.push(v); v=v*a%m; } return s; };
const OB=['أقلام','كتب','ملصقات','كرات'];
function circSq(){ return `<svg class="kfig2" viewBox="0 0 130 130" width="130" height="130" role="img" aria-label="دائرة داخل مربع"><rect x="5" y="5" width="120" height="120" fill="var(--accent-tint)" stroke="var(--accent)" stroke-width="3"/><circle cx="65" cy="65" r="60" fill="var(--surface)" stroke="var(--accent)" stroke-width="3"/></svg>`; }
function sqCirc(){ return `<svg class="kfig2" viewBox="0 0 130 130" width="130" height="130" role="img" aria-label="مربع داخل دائرة"><circle cx="65" cy="65" r="60" fill="var(--accent-tint)" stroke="var(--accent)" stroke-width="3"/><polygon points="65,5 125,65 65,125 5,65" fill="var(--surface)" stroke="var(--accent)" stroke-width="3"/></svg>`; }

/* ---------- lessons (shared across tracks, harder with lv) ---------- */
const LES=[];
const les=(ch,t,o)=>LES.push({ch,t,...o});

/* Number theory */
les(4,'عدد القواسم',{idea:['نحلّل العدد إلى عوامله الأولية، مثل ٧٢ = ٢³ × ٣².','كل قاسم يأخذ من العامل ٢ أسًّا من ٠ إلى ٣ (٤ اختيارات)، ومن العامل ٣ أسًّا من ٠ إلى ٢ (٣ اختيارات)، فعدد القواسم ٤ × ٣ = ١٢.','القاسم الزوجي يحتوي على ٢ مرة واحدة على الأقل، والقاسم المربع الكامل كل أسّه زوجي.'],
 rule:`إذا كان ن = ${pw('أ','م')} × ${pw('ب','ك')} فعدد قواسمه = (م + ١)(ك + ١)`,
 gen(lv){ let n; do{ n=lv===1?R(12,100):lv===2?R(60,600):pick([2,4,8,16,32])*pick([1,3,9,27])*pick([1,5,25,7]); }while(fact(n).length<2||(lv===3&&n<200));
  const f=fact(n), tot=ndiv(n), typ=lv===1?'all':pick(lv===2?['all','all','even']:['all','even','sq']);
  const base=[`نحلّل: ${x(n+' = '+fstr(f))}`];
  if(typ==='all'){ return MC(`كم عدد القواسم الموجبة للعدد ${X(n)}؟`, X(tot), [X(tot-1),X(tot+1),X(f.reduce((s,[,a])=>s+a,0)+1),X(tot*2)],
    base.concat([`نضيف ١ إلى كل أسّ ونضرب: ${x(f.map(([,a])=>'('+a+' + 1)').join(' × ')+' = '+tot)}`])); }
  if(typ==='even'){ if(n%2) n*=2; const f2=fact(n), h=ndiv(n/2), all=ndiv(n);
   return MC(`كم عدد القواسم الموجبة <b>الزوجية</b> للعدد ${X(n)}؟`, X(h), [X(all),X(all-h),X(h+1),X(h-1)],
    [`نحلّل: ${x(n+' = '+fstr(f2))}`,`كل قاسم زوجي = ٢ × قاسم للعدد ${X(n/2)}، فعددها يساوي عدد قواسم ${X(n/2)}.`,`${x((n/2)+' = '+fstr(fact(n/2)))} وعدد قواسمه ${X(h)}`]); }
  let sq=1; f.forEach(([,a])=>{ sq*=Math.floor(a/2)+1; });
  return MC(`كم قاسمًا موجبًا للعدد ${X(n)} يكون مربعًا كاملًا؟`, X(sq), [X(tot),X(sq+1),X(sq*2),X(Math.max(1,sq-1))],
   base.concat(['القاسم المربع الكامل كل أسّ فيه زوجي.',`لكل عامل نعدّ الأسس الزوجية الممكنة: ${f.map(([p,a])=>`${p}: ${Math.floor(a/2)+1}`).join('، ')}`,`نضرب: ${X(sq)}`])); }});
les(4,'العدّ بالاستبعاد',{idea:['لعدّ الأعداد التي لا تقبل القسمة على أ ولا على ب، نعدّ الكل ثم نطرح مضاعفات أ ومضاعفات ب.','مضاعفات أ × ب طُرحت مرتين، فنعيد إضافتها مرة.','عدد مضاعفات أ من ١ إلى ن هو الجزء الصحيح من ن ÷ أ.'],
 rule:'العدد = الكل − (مضاعفات أ) − (مضاعفات ب) + (مضاعفات أ×ب)',
 gen(lv){ const [a,b]=pick(lv===1?[[2,3],[2,5],[3,5]]:[[2,3],[3,5],[2,7],[3,4],[4,5],[5,6]]); const ab=a*b/gcd(a,b);
  if(lv>=2&&Math.random()<.5){ const m=R(15,lv===2?40:90); let k=0,v=0; while(k<m){ v++; if(v%a&&v%b) k++; }
   const per=ab-Math.floor(ab/a)-Math.floor(ab/b)+1;
   return MC(`نكتب الأعداد الموجبة التي لا تقبل القسمة على ${X(a)} ولا على ${X(b)} بالترتيب. ما العدد الذي ترتيبه ${X(m)}؟`, X(v), [X(v+1),X(v-1),X(v+2),X(m*2)],
    [`في كل ${X(ab)} عددًا متتاليًا يوجد ${X(per)} أعداد لا تقبل القسمة على ${X(a)} ولا على ${X(b)}.`,`${x(`${m} = ${per} × ${Math.floor((m-1)/per)} + ${m-per*Math.floor((m-1)/per)}`)}، فنتجاوز ${X(Math.floor((m-1)/per)*ab)} ثم نعدّ ${X(m-per*Math.floor((m-1)/per))} أعداد بعده.`,`العدد المطلوب ${X(v)}`]); }
  const n=lv===1?R(3,10)*10:R(10,50)*10+R(0,9); const na=Math.floor(n/a), nb=Math.floor(n/b), nab=Math.floor(n/ab), r=n-na-nb+nab;
  return MC(`كم عددًا من ${X(1)} إلى ${X(n)} لا يقبل القسمة على ${X(a)} ولا على ${X(b)}؟`, X(r), [X(n-na-nb),X(n-na-nb+2*nab),X(na+nb-nab),X(r+1)],
   [`مضاعفات ${X(a)}: ${X(na)}، ومضاعفات ${X(b)}: ${X(nb)}، ومضاعفات ${X(ab)}: ${X(nab)}`,x(`${n} − ${na} − ${nb} + ${nab} = ${r}`)]); }});
les(4,'آحاد القوى والبواقي',{idea:['آحاد قوى أي عدد تتكرر في دورة، مثلًا آحاد قوى ٧: ٧، ٩، ٣، ١، ثم تعود.','لمعرفة آحاد ٧^٥٠ نقسم ٥٠ على طول الدورة ٤ والباقي ٢، فالآحاد هو الثاني في الدورة: ٩.','وبالطريقة نفسها نجد باقي قسمة قوة على أي عدد.'],
 rule:'نجد الدورة، ثم نقسم الأس على طولها ونأخذ الباقي',
 gen(lv){ const m=lv===3&&Math.random()<.6?pick([3,7,9,11,13]):10; let a; do{ a=m===10?R(2,9):R(2,12); }while(a%m===0); const n=R(lv===1?10:20,lv===1?60:2026);
  const c=cyc(a,m), r=modpow(a,n,m), k=n%c.length;
  const wrong=c.filter(v=>v!==r).map(X).concat([X((r+1)%m),X((r+2)%m)]);
  const q=m===10?`ما رقم الآحاد في العدد ${x(pw(a,n))}؟`:`ما باقي قسمة ${x(pw(a,n))} على ${X(m)}؟`;
  return MC(q, X(r), wrong, [`${m===10?'آحاد':'بواقي'} القوى المتتالية للعدد ${X(a)}: ${x(c.join('، '))}، وطول الدورة ${X(c.length)}`,
   `${x(`${n} ÷ ${c.length}`)} باقيه ${X(k)}`, k===0?`الباقي صفر، فنأخذ آخر عنصر في الدورة: ${X(r)}`:`نأخذ العنصر رقم ${X(k)} في الدورة: ${X(r)}`]); }});

/* Combinatorics */
les(3,'مبدأ العد',{idea:['إذا كان لدينا م طريقة لخطوة أولى ثم ك طريقة لخطوة ثانية، فعدد الطرق كلها م × ك.','نبدأ بالخانة التي عليها شرط، مثل خانة الآحاد في الأعداد الزوجية.','إذا كان الصفر بين الأرقام فلا يصح أن يكون في خانة أكبر منزلة.'],
 rule:'عدد الطرق = حاصل ضرب عدد الاختيارات في كل خطوة',
 gen(lv){ if(lv===1&&Math.random()<.5){ const a=R(3,6),b=R(2,5),c=R(2,4); return MC(`عند سلمان ${X(a)} قمصان و${X(b)} بناطيل و${X(c)} أحذية. كم طريقة مختلفة يختار بها قميصًا وبنطالًا وحذاءً؟`, X(a*b*c), [X(a+b+c),X(a*b+c),X(a*b),X(a*b*c*2)], [x(`${a} × ${b} × ${c} = ${a*b*c}`)]); }
  const k=lv===1?R(4,5):R(5,7), S=Array.from({length:k},(_,i)=>i); const ev=S.filter(d=>d%2===0), evNZ=ev.filter(d=>d);
  const tot=(k-1)*(k-2)+evNZ.length*(k-2)*(k-2);
  let bf=0; for(let n=100;n<1000;n++){ const s=String(n).split('').map(Number); if(new Set(s).size===3&&s.every(d=>d<k)&&n%2===0) bf++; }
  return MC(`كم عددًا زوجيًا من ثلاثة أرقام مختلفة يمكن تكوينه من الأرقام ${x(S.join('، '))}؟`, X(bf), [X(k*(k-1)*(k-2)),X(ev.length*(k-1)*(k-2)),X(evNZ.length*(k-1)*(k-2)),X(bf+ (k-2))],
   ['نبدأ بخانة الآحاد لأن عليها شرط الزوجية.',`إذا كان الآحاد ٠: المئات ${X(k-1)} اختيارات والعشرات ${X(k-2)}، أي ${X((k-1)*(k-2))}`,
    `إذا كان الآحاد ${x(evNZ.join(' أو '))}: المئات ${X(k-2)} (بدون الصفر والآحاد) والعشرات ${X(k-2)}، أي ${x(`${evNZ.length} × ${k-2} × ${k-2} = ${evNZ.length*(k-2)*(k-2)}`)}`,
    `المجموع ${X(tot)}`]); }});
les(3,'المصافحات والاختيار',{idea:['إذا صافح كل شخص كل الآخرين مرة واحدة، فكل مصافحة تجمع شخصين، وعددها ن(ن − ١) ÷ ٢.','اختيار ك أشخاص من ن بدون ترتيب نكتبه ق(ن، ك).','عدد أقطار المضلع ذي ن ضلعًا = ن(ن − ٣) ÷ ٢.'],
 rule:'ق(ن، ٢) = ن(ن − ١) ÷ ٢',
 gen(lv){ const t=lv===1?pick(['hs','diag']):lv===2?pick(['hs','diag','com']):pick(['com','two','diag']);
  if(t==='hs'){ const n=R(5,lv===1?12:25); return MC(`في اجتماع صافح كل شخص كل الآخرين مرة واحدة فقط، وكان عدد الحاضرين ${X(n)}. كم مصافحة حدثت؟`, X(C2(n)), [X(n*(n-1)),X(n*n/2|0),X(C2(n+1)),X(n)], [`كل شخص يصافح ${X(n-1)}، فيكون ${x(`${n} × ${n-1}`)}، لكن كل مصافحة حُسبت مرتين.`, x(`${n} × ${n-1} ÷ 2 = ${C2(n)}`)]); }
  if(t==='diag'){ const n=R(5,lv===1?10:20); return MC(`كم قطرًا للمضلع الذي عدد أضلاعه ${X(n)}؟`, X(n*(n-3)/2), [X(C2(n)),X(n*(n-3)),X(n*(n-2)/2|0),X(n-3)], ['من كل رأس نرسم أقطارًا إلى كل الرؤوس ما عدا نفسه والرأسين المجاورين.',`من كل رأس ${X(n-3)} أقطار، وكل قطر حُسب مرتين: ${x(`${n} × ${n-3} ÷ 2 = ${n*(n-3)/2}`)}`]); }
  if(t==='com'){ const n=R(6,lv===2?10:14), k=pick([2,3,3,4].filter(v=>v<n-1)); const r=nCk(n,k); return MC(`بكم طريقة نختار لجنة من ${X(k)} أعضاء من بين ${X(n)} طلاب؟`, X(r), [X(r*k),X(nCk(n,k-1)),X(n*k),X(r+n)], [`الترتيب لا يهم، فنحسب ق(${N(n)}، ${N(k)})`, x(`${Array.from({length:k},(_,i)=>n-i).join(' × ')} ÷ ${Array.from({length:k},(_,i)=>k-i).join(' × ')} = ${r}`)]); }
  const a=R(4,8), b=R(4,8), r=C2(a)*C2(b); return MC(`في نادٍ ${X(a)} طلاب من فريق الرياضيات و${X(b)} من فريق العلوم. بكم طريقة نختار اثنين من كل فريق؟`, X(r), [X(C2(a)+C2(b)),X(nCk(a+b,4)),X(a*b),X(r*2)], [`من فريق الرياضيات: ق(${N(a)}، ٢) = ${X(C2(a))}`,`من فريق العلوم: ق(${N(b)}، ٢) = ${X(C2(b))}`,x(`${C2(a)} × ${C2(b)} = ${r}`)]); }});
les(3,'الاحتمال',{idea:['الاحتمال = عدد النواتج المطلوبة ÷ عدد النواتج الممكنة.','عند رمي حجري نرد يوجد ٦ × ٦ = ٣٦ ناتجًا متساوي الفرص.','عند سحب كرتين دون إرجاع يقل عدد الكرات في السحبة الثانية.'],
 rule:'ل(حادثة) = عدد النواتج المطلوبة ÷ عدد النواتج الممكنة',
 gen(lv){ const t=lv===1?pick(['bag','dice']):lv===2?pick(['bag','dice','two']):pick(['dice','two','two']);
  if(t==='bag'){ const r=R(2,9),b=R(2,9),g=R(1,6), T=r+b+g; return MC(`في كيس ${X(r)} كرات حمراء و${X(b)} زرقاء و${X(g)} خضراء. سُحبت كرة عشوائيًا. ما احتمال ألا تكون زرقاء؟`, FR(r+g,T), [FR(b,T),FR(r,T),FR(r+g,b),FR(g,T)], [`عدد الكرات ${X(T)}، وغير الزرقاء ${x(`${r} + ${g} = ${r+g}`)}`,`الاحتمال ${x(`${frs(r+g,T)} = ${fh(F(r+g,T))}`)}`]); }
  if(t==='dice'){ const s=R(3,11); let c=0; const pr=[]; for(let i=1;i<=6;i++) for(let j=1;j<=6;j++) if(i+j===s){ c++; pr.push(`(${i}، ${j})`); }
   return MC(`رُمي حجرا نرد. ما احتمال أن يكون مجموع العددين الظاهرين ${X(s)}؟`, FR(c,36), [FR(c,12),FR(c+1,36),FR(1,s),FR(c,6)], [`عدد النواتج ${x('6 × 6 = 36')}`,`النواتج المطلوبة: ${x(pr.join(' '))}، وعددها ${X(c)}`,`الاحتمال ${x(`${frs(c,36)} = ${fh(F(c,36))}`)}`]); }
  const r=R(3,7), b=R(2,6), T=r+b; return MC(`في صندوق ${X(r)} كرات حمراء و${X(b)} بيضاء. سُحبت كرتان معًا عشوائيًا. ما احتمال أن تكونا من اللون نفسه؟`, FR(C2(r)+C2(b),C2(T)), [FR(r*r+b*b,T*T),FR(C2(r),C2(T)),FR(r*b,C2(T)),FR(2,T)], [`عدد طرق سحب كرتين: ق(${N(T)}، ٢) = ${X(C2(T))}`,`حمراوان: ${X(C2(r))}، وبيضاوان: ${X(C2(b))}، والمجموع ${X(C2(r)+C2(b))}`,`الاحتمال ${x(`${frs(C2(r)+C2(b),C2(T))} = ${fh(F(C2(r)+C2(b),C2(T)))}`)}`]); }});

/* Algebra */
les(1,'مسائل العمل والسرعة',{idea:['إذا أنجز عامل العمل في ٦ ساعات، فهو ينجز ١/٦ العمل في الساعة.','عند العمل معًا نجمع ما ينجزه كل واحد في الساعة.','عدد العمال × عدد الأيام ثابت لنفس العمل (تناسب عكسي).'],
 rule:'معدل العمل معًا = مجموع المعدلات، والزمن = ١ ÷ المعدل',
 gen(lv){ if(lv===1&&Math.random()<.5){ let w,d,w2; do{ w=R(2,8); d=R(3,15); w2=R(2,12); }while(w2===w||(w*d)%w2); const r=w*d/w2;
   return MC(`يبني ${X(w)} عمال سورًا في ${X(d)} يومًا. في كم يومًا يبنيه ${X(w2)} عمال بالسرعة نفسها؟`, X(r), [X(d*w2/w|0||1),X(d+w-w2),X(r+1),X(w*d)], [`العمل كله = ${x(`${w} × ${d} = ${w*d}`)} يوم عمل`,x(`${w*d} ÷ ${w2} = ${r}`)]); }
  let a,b,c=0,t,g=0; for(;;){ if(++g>500){ a=2;b=3;c=0;t=72;break; } a=R(2,lv===1?6:9); b=R(a+1,lv===1?12:15); c=lv===3&&Math.random()<.5?R(b+1,20):0; const num=60*a*b*(c||1), den=c?(b*c+a*c-a*b):(a+b); if(den>0&&num%den===0){ t=num/den; break; } }
  if(c) return MC(`يملأ الصنبور الأول حوضًا في ${X(a)} ساعات، والثاني في ${X(b)} ساعة، ويفرغه مصرف في ${X(c)} ساعة. إذا فُتحت الثلاثة معًا والحوض فارغ، فبعد كم دقيقة يمتلئ؟`, X(t), [X(60*a*b/(a+b)|0),X(t+60),X(Math.round(t/60)),X(60*(a+b-c))],
   [`في الساعة: ${x(`${frs(1,a)} + ${frs(1,b)} − ${frs(1,c)} = ${fh(F(b*c+a*c-a*b,a*b*c))}`)} من الحوض`,`الزمن ${x(fh(F(a*b*c,b*c+a*c-a*b)))} ساعة = ${X(t)} دقيقة`]);
  return MC(`يملأ صنبور حوضًا في ${X(a)} ساعات، ويملؤه صنبور آخر في ${X(b)} ساعة. في كم دقيقة يملآنه معًا؟`, X(t), [X(30*(a+b)),X(60*(b-a)),X(t+10),X(60*a)],
   [`في الساعة: ${x(`${frs(1,a)} + ${frs(1,b)} = ${fh(F(a+b,a*b))}`)} من الحوض`,`الزمن ${x(fh(F(a*b,a+b)))} ساعة`,`نحوّل إلى دقائق: ${x(`${fh(F(a*b,a+b))} × 60 = ${t}`)}`]); }});
les(1,'المتتابعات الحسابية',{idea:['في المتتابعة الحسابية نضيف العدد نفسه (الأساس د) كل مرة.','الحد رقم ن = الحد الأول + (ن − ١) × د.','مجموع ن حدًا = ن × (الحد الأول + الحد الأخير) ÷ ٢، وهي فكرة جاوس في جمع ١ إلى ١٠٠.'],
 rule:'ح<sub>ن</sub> = أ + (ن − ١)د ، ج<sub>ن</sub> = ن(أ + ح<sub>ن</sub>) ÷ ٢',
 gen(lv){ const a=R(1,15), d=R(2,lv===1?6:12), n=R(lv===1?10:15,lv===1?30:60), tn=a+(n-1)*d, t=lv===1?pick(['term','sumN']):pick(['term','sum','mult']);
  if(t==='term') return MC(`ما الحد رقم ${X(n)} في المتتابعة ${x(`${a}، ${a+d}، ${a+2*d}، ${a+3*d}، ...`)}؟`, X(tn), [X(a+n*d),X(n*d),X(tn-d),X(a*n)], [`الأساس ${x(`${a+d} − ${a} = ${d}`)}`,x(`${a} + (${n} − 1) × ${d} = ${tn}`)]);
  if(t==='sumN'){ const m=R(10,40); return MC(`ما مجموع الأعداد من ${X(1)} إلى ${X(m)}؟`, X(m*(m+1)/2), [X(m*m/2|0),X(m*(m-1)/2),X(m*(m+1)),X(m*(m+1)/2+m)], [`نجمع الأول مع الأخير: ${x(`1 + ${m} = ${m+1}`)}، وعندنا ${X(m)} عددًا`,x(`${m} × ${m+1} ÷ 2 = ${m*(m+1)/2}`)]); }
  if(t==='sum'){ const s=n*(a+tn)/2; return MC(`ما مجموع أول ${X(n)} حدًا من المتتابعة ${x(`${a}، ${a+d}، ${a+2*d}، ...`)}؟`, X(s), [X(n*tn),X(n*(a+tn)),X(s-tn),X(s+a)], [`الحد الأخير ${x(`${a} + ${n-1} × ${d} = ${tn}`)}`,x(`${n} × (${a} + ${tn}) ÷ 2 = ${s}`)]); }
  const k=R(6,lv===2?13:19), lo=R(50,150), hi=R(lo+100,lo+400), f=Math.ceil(lo/k)*k, l=Math.floor(hi/k)*k, c=(l-f)/k+1, s=c*(f+l)/2;
  return MC(`ما مجموع مضاعفات ${X(k)} الواقعة بين ${X(lo)} و${X(hi)}؟`, X(s), [X(s+l),X(s-f),X(c*(lo+hi)/2|0),X(c*l)], [`أول مضاعف ${X(f)} وآخر مضاعف ${X(l)}`,`عددها ${x(`(${l} − ${f}) ÷ ${k} + 1 = ${c}`)}`,x(`${c} × (${f} + ${l}) ÷ 2 = ${s}`)]); }});
les(1,'المتطابقات الجبرية',{idea:['(أ + ب)² = أ² + ٢أب + ب²، فإذا عرفنا أ + ب و أب نعرف أ² + ب² دون إيجاد أ و ب.','وبالطريقة نفسها: (س + ١/س)² = س² + ٢ + ١/س².','وفي المسائل اللفظية نسمّي المجهول ونكوّن معادلة.'],
 rule:'أ² + ب² = (أ + ب)² − ٢أب',
 gen(lv){ if(lv===1){ const a=R(2,9), b=R(1,20), r=R(2,15), c=a*r+b; return MC(`عدد إذا ضربناه في ${X(a)} ثم أضفنا ${X(b)} يصبح الناتج ${X(c)}. ما العدد؟`, X(r), [X((c+b)/a|0),X(c-b),X(r+1),X(c/a|0)], [`نسمّي العدد س: ${x(`${a}س + ${b} = ${c}`)}`,x(`${a}س = ${c-b}`),x(`س = ${r}`)]); }
  if(lv===2||Math.random()<.4){ let p,q; do{ p=R(-6,9); q=R(-6,9); }while(!p||!q||p===q); const s=p+q, m=p*q, r=s*s-2*m;
   return MC(`إذا كان ${x(`أ + ب = ${N(s)}`)} و ${x(`أب = ${N(m)}`)}، فما قيمة ${x('أ² + ب²')}؟`, X(r), [X(s*s),X(s*s+2*m),X(s*s-m),X(r+2)], [`${x('(أ + ب)² = أ² + 2أب + ب²')}`,x(`أ² + ب² = ${P(s)}² − 2 × ${P(m)} = ${s*s} − ${2*m} = ${r}`)]); }
  const k=R(2,6), two=k*k-2, three=k*k*k-3*k;
  if(Math.random()<.5) return MC(`إذا كان ${x(`س + ${frs(1,'س')} = ${k}`)}، فما قيمة ${x(`س² + ${frs(1,'س²')}`)}؟`, X(two), [X(k*k),X(k*k+2),X(2*k),X(two-1)], [`نربّع الطرفين: ${x(`س² + 2 + ${frs(1,'س²')} = ${k*k}`)}`,`إذن القيمة ${X(two)}`]);
  return MC(`إذا كان ${x(`س + ${frs(1,'س')} = ${k}`)}، فما قيمة ${x(`س³ + ${frs(1,'س³')}`)}؟`, X(three), [X(k*k*k),X(k*k*k-k),X(three+3),X(k*two)], [`${x(`(س + ${frs(1,'س')})³ = س³ + ${frs(1,'س³')} + 3(س + ${frs(1,'س')})`)}`,x(`${k}³ − 3 × ${k} = ${k*k*k} − ${3*k} = ${three}`)]); }});

/* Geometry */
les(2,'الزوايا والمضلعات',{idea:['مجموع زوايا المثلث ١٨٠°، وزاويتا القاعدة في المثلث المتطابق الضلعين متساويتان.','مجموع الزوايا الداخلية لمضلع عدد أضلاعه ن = (ن − ٢) × ١٨٠°.','مجموع الزوايا الخارجية لأي مضلع ٣٦٠°، فالزاوية الخارجية للمضلع المنتظم = ٣٦٠° ÷ ن.'],
 rule:'مجموع الزوايا الداخلية = (ن − ٢) × ١٨٠° ، الخارجية للمنتظم = ٣٦٠° ÷ ن',
 gen(lv){ const ns=[5,6,8,9,10,12,15,18,20,24,30,36];
  if(lv===1&&Math.random()<.5){ const v=R(10,80)*2; return MC(`مثلث متطابق الضلعين قياس زاوية رأسه ${x(v+'°')}. ما قياس كل زاوية من زاويتي القاعدة؟`, x((180-v)/2+'°'), [x(180-v+'°'),x(v/2+'°'),x((180-v)/2+10+'°'),x(90-v+'°')], [`مجموع زاويتي القاعدة ${x(`180° − ${v}° = ${180-v}°`)}`,`وهما متساويتان: ${x(`${180-v}° ÷ 2 = ${(180-v)/2}°`)}`]); }
  const n=pick(lv===1?[5,6,8,9,10,12]:ns), int=180-360/n;
  if(lv===1||Math.random()<.5) return MC(`ما قياس الزاوية الداخلية للمضلع المنتظم الذي عدد أضلاعه ${X(n)}؟`, x(int+'°'), [x(360/n+'°'),x((n-2)*180+'°'),x(int+10+'°'),x(180/n+'°')], [`مجموع الزوايا الداخلية ${x(`(${n} − 2) × 180° = ${(n-2)*180}°`)}`,x(`${(n-2)*180}° ÷ ${n} = ${int}°`)]);
  if(lv===3&&Math.random()<.5){ const d=n*(n-3)/2; return MC(`مضلع منتظم قياس زاويته الداخلية ${x(int+'°')}. كم قطرًا له؟`, X(d), [X(n),X(C2(n)),X(n*(n-3)),X(d+n)], [`الزاوية الخارجية ${x(`180° − ${int}° = ${360/n}°`)}`,`عدد الأضلاع ${x(`360° ÷ ${360/n}° = ${n}`)}`,`عدد الأقطار ${x(`${n} × ${n-3} ÷ 2 = ${d}`)}`]); }
  return MC(`مضلع منتظم قياس زاويته الداخلية ${x(int+'°')}. كم عدد أضلاعه؟`, X(n), [X(n+2),X(n-1),X(Math.round(360/int*2)),X(n*2)], [`الزاوية الخارجية ${x(`180° − ${int}° = ${360/n}°`)}`,`عدد الأضلاع ${x(`360° ÷ ${360/n}° = ${n}`)}`]); }});
les(2,'المساحات المظللة',{idea:['المساحة المظللة = مساحة الشكل الكبير − مساحة الجزء غير المظلل.','الدائرة المرسومة داخل مربع قطرها يساوي طول ضلع المربع.','المربع المرسوم داخل دائرة قطره يساوي قطر الدائرة، ومساحة المربع = (القطر)² ÷ ٢.'],
 rule:'مساحة الدائرة = π نق² ، مساحة المربع = ل² = (قطره)² ÷ ٢',
 gen(lv){ if(lv===1&&Math.random()<.5){ const w=R(6,15), h=R(4,10), a=R(2,w-2), b=R(2,h-1); return MC(`مستطيل طوله ${X(w)} سم وعرضه ${X(h)} سم، قُصّ من أحد أركانه مستطيل صغير بُعداه ${X(a)} سم و${X(b)} سم. ما مساحة الجزء الباقي بالسنتيمتر المربع؟`, X(w*h-a*b), [X(w*h),X(w*h-a-b),X(2*(w+h)),X(w*h-a*b+a)], [`مساحة المستطيل الكبير ${x(`${w} × ${h} = ${w*h}`)}`,`مساحة الجزء المقصوص ${x(`${a} × ${b} = ${a*b}`)}`,x(`${w*h} − ${a*b} = ${w*h-a*b}`)]); }
  if(lv===3&&Math.random()<.5){ const r=R(2,10); return MC(`رُسم مربع رؤوسه على دائرة نصف قطرها ${X(r)} سم.${sqCirc()}ما مساحة المنطقة المظللة (داخل الدائرة وخارج المربع)؟`, x(`${r*r}π − ${2*r*r}`), [x(`${r*r}π − ${r*r}`),x(`${r*r}π − ${4*r*r}`),x(`${2*r*r}π − ${2*r*r}`),x(`${4*r*r} − ${r*r}π`)], [`مساحة الدائرة ${x(`π × ${r}² = ${r*r}π`)}`,`قطر المربع = قطر الدائرة = ${X(2*r)}، فمساحته ${x(`${2*r}² ÷ 2 = ${2*r*r}`)}`,`المساحة المظللة ${x(`${r*r}π − ${2*r*r}`)}`]); }
  const s=R(2,10)*2, r=s/2; return MC(`رُسمت دائرة داخل مربع طول ضلعه ${X(s)} سم بحيث تمس أضلاعه الأربعة.${circSq()}ما مساحة المنطقة المظللة (داخل المربع وخارج الدائرة)؟`, x(`${s*s} − ${r*r}π`), [x(`${s*s} − ${s*s}π`),x(`${s*s} − ${s}π`),x(`${r*r}π − ${s*s}`),x(`${4*s} − ${r*r}π`)], [`مساحة المربع ${x(`${s}² = ${s*s}`)}`,`قطر الدائرة = ${X(s)}، فنصف قطرها ${X(r)} ومساحتها ${x(`${r*r}π`)}`,`المساحة المظللة ${x(`${s*s} − ${r*r}π`)}`]); }});
les(2,'فيثاغورس والمسافات',{idea:['في المثلث القائم: مربع الوتر = مجموع مربعي الضلعين الآخرين.','أشهر الثلاثيات: (٣، ٤، ٥) و(٥، ١٢، ١٣) و(٨، ١٥، ١٧) ومضاعفاتها.','قطر متوازي المستطيلات (الصندوق) = √(الطول² + العرض² + الارتفاع²).'],
 rule:`ج² = أ² + ب²`,
 gen(lv){ if(lv===1){ const a=R(3,15); if(Math.random()<.5) return MC(`مربع مساحته ${X(a*a)} سم². ما محيطه بالسنتيمتر؟`, X(4*a), [X(a),X(2*a),X(a*a/2|0),X(4*a+4)], [`طول الضلع ${x(`√${a*a} = ${a}`)}`,`المحيط ${x(`4 × ${a} = ${4*a}`)}`]);
   const w=R(2,12), h=R(2,12); return MC(`مستطيل محيطه ${X(2*(w+h))} سم وطوله ${X(Math.max(w,h))} سم. ما مساحته؟`, X(w*h), [X(2*(w+h)),X(Math.max(w,h)*(w+h)),X(w*h+w),X(w+h)], [`نصف المحيط ${X(w+h)}، فالعرض ${x(`${w+h} − ${Math.max(w,h)} = ${Math.min(w,h)}`)}`,`المساحة ${x(`${w} × ${h} = ${w*h}`)}`]); }
  if(lv===3&&Math.random()<.5){ const [a,b,c,d]=pick([[1,2,2,3],[2,3,6,7],[1,4,8,9],[2,6,9,11],[4,4,7,9],[2,10,11,15]]), k=R(1,3);
   return MC(`صندوق أبعاده ${X(a*k)} و${X(b*k)} و${X(c*k)} سم. ما طول قطره (من ركن إلى الركن المقابل)؟`, X(d*k), [X((a+b+c)*k),X(d*k+1),X(Math.round(Math.sqrt((b*b+c*c))*k)),X((d+1)*k)], [x(`√(${a*k}² + ${b*k}² + ${c*k}²) = √${d*d*k*k} = ${d*k}`)]); }
  const [a,b,c]=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]]), k=R(1,lv===2?4:6);
  if(Math.random()<.5) return MC(`سلّم طوله ${X(c*k)} م يستند إلى جدار، وأسفله يبعد ${X(a*k)} م عن الجدار. على أي ارتفاع يلمس الجدار؟`, X(b*k), [X((c-a)*k),X(c*k),X((b+1)*k),X((a+c)*k)], [x(`ارتفاع² = ${c*k}² − ${a*k}² = ${c*c*k*k} − ${a*a*k*k} = ${b*b*k*k}`),`الارتفاع ${x(`√${b*b*k*k} = ${b*k}`)} م`]);
  return MC(`ما المسافة بين النقطتين ${pt(1,2)} و ${pt(1+a*k,2+b*k)}؟`, X(c*k), [X((a+b)*k),X((c+1)*k),X(b*k),X(c*k*c*k)], [`الفرق الأفقي ${X(a*k)} والرأسي ${X(b*k)}`,x(`√(${a*k}² + ${b*k}²) = √${c*c*k*k} = ${c*k}`)]); }});

/* register per track */
TR.forEach(T=>{ grade(T.id);
  chapter(1,'الجبر','مسائل لفظية وأنماط ومتطابقات'); chapter(2,'الهندسة','زوايا ومساحات ومسافات'); chapter(3,'العد والاحتمال','طرق العد والاختيار والاحتمال'); chapter(4,'نظرية الأعداد','القواسم والبواقي');
  LES.slice().sort((p,q)=>p.ch-q.ch).forEach(o=>{ const lv=T.lv; add(o.ch,o.t,{idea:o.idea,rule:o.rule,gen(){ return o.gen(lv); }}); });
});

/* ---------- timed mock exam ---------- */
let mockTimer=null;
function mock(g){
  clearInterval(mockTimer);
  const T=TR.find(t=>t.id===g), ls=shuffle(lsOf(g).slice()), qs=qSet(ls,T.nq).map(x=>({l:x.l,q:x.q,a:null}));
  for(let i=0;qs.length<T.nq;i++){ const l=ls[i%ls.length]; qs.push({l,q:l.gen(),a:null}); }
  const end=Date.now()+MOCK_MIN*60000; let i=0, done=false;
  main.innerHTML=`<div class="stack"><section class="panel"><div class="sec mockq" id="mb"><span class="eyebrow">${gradeOf(g).t}</span><h2 class="lt">اختبار تجريبي كامل</h2>
   <p class="note">مثل المرحلة الأولى: ${D(T.nq)} سؤالًا في ساعتين وبدون آلة حاسبة. لا يظهر التصحيح إلا بعد التسليم، ويمكن الرجوع لأي سؤال قبل التسليم.</p>
   <div class="row"><span class="chip timer" id="tmr"></span><span class="chip" id="cnt"></span></div><div style="height:12px"></div><div class="qa"></div>
   <div class="row"><button type="button" id="mp">السابق</button><button type="button" class="primary" id="mn">التالي</button><button type="button" id="mf">تسليم الاختبار</button></div><div class="mockgrid" id="mg"></div></div></section></div>`;
  const box=document.getElementById('mb');
  const tick=()=>{ const s=Math.max(0,Math.round((end-Date.now())/1000)); const el=document.getElementById('tmr'); if(!el){ clearInterval(mockTimer); return; }
    el.textContent=D(`الوقت المتبقي ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`); if(s<=0&&!done) finish(); };
  const grid=()=>{ box.querySelector('#mg').innerHTML=qs.map((o,k)=>`<button type="button" data-k="${k}" class="${o.a!=null?'ans':''} ${k===i?'cur':''}">${D(k+1)}</button>`).join('');
    box.querySelector('#cnt').textContent=D(`أُجيب ${qs.filter(o=>o.a!=null).length} من ${T.nq}`); };
  const show=()=>{ const o=qs[i]; box.querySelector('.qa').innerHTML=`<div class="q"><b>${D(i+1)}.</b> ${D(o.q.q)}</div><div class="opts">${o.q.opts.map((t,k)=>`<button type="button" data-k="${k}" class="${o.a===k?'sel':''}">${D(t)}</button>`).join('')}</div>`;
    box.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{ o.a=+b.dataset.k; show(); });
    box.querySelector('#mp').disabled=i===0; box.querySelector('#mn').disabled=i===T.nq-1; grid(); };
  box.querySelector('#mp').onclick=()=>{ if(i>0){i--;show()} };
  box.querySelector('#mn').onclick=()=>{ if(i<T.nq-1){i++;show()} };
  box.querySelector('#mg').onclick=e=>{ const b=e.target.closest('button'); if(b){ i=+b.dataset.k; show(); } };
  box.querySelector('#mf').onclick=()=>{ const left=qs.filter(o=>o.a==null).length; const btn=box.querySelector('#mf');
    if(left&&btn.dataset.sure!=='1'){ btn.dataset.sure='1'; btn.textContent=D(`باقي ${left} بدون إجابة، اضغطوا مرة أخرى للتسليم`); return; } finish(); };
  function finish(){ done=true; clearInterval(mockTimer);
    const sc=qs.filter(o=>o.a===o.q.ans).length, used=Math.min(MOCK_MIN*60,Math.round((Date.now()-(end-MOCK_MIN*60000))/1000));
    const byCh=chsOf(g).map(c=>{ const s=qs.filter(o=>o.l.ch===c.n); return {c,n:s.length,ok:s.filter(o=>o.a===o.q.ans).length}; });
    const weak=[...new Set(qs.filter(o=>o.a!==o.q.ans).map(o=>o.l))];
    box.innerHTML=`<span class="eyebrow">${gradeOf(g).t}</span><h2 class="lt">نتيجة الاختبار التجريبي</h2><div class="score">${D(sc)} / ${D(T.nq)}</div>
     <p>${D(`الوقت المستغرق ${Math.floor(used/60)} دقيقة`)}. ${sc>=T.nq*.8?'نتيجة ممتازة، استمروا على هذا المستوى.':sc>=T.nq*.5?'نتيجة جيدة، وراجعوا الدروس المقترحة.':'يُنصح بمراجعة الدروس التالية ثم إعادة الاختبار.'}</p>
     <ul>${byCh.map(o=>`<li>${o.c.t}: ${D(o.ok+' من '+o.n)}</li>`).join('')}</ul>
     ${weak.length?`<h3>دروس للمراجعة</h3><ul>${weak.map(l=>`<li><a href="#${l.id}">${l.t}</a></li>`).join('')}</ul>`:''}
     <h3>الحلول</h3>${qs.map((o,k)=>{ const ok=o.a===o.q.ans; return `<div class="fb ${ok?'ok':'no'}"><h4>${D(k+1)}. ${ok?'صحيح':o.a==null?'بدون إجابة':'خطأ'}</h4><div class="q">${D(o.q.q)}</div><p><b>الإجابة الصحيحة:</b> ${D(o.q.opts[o.q.ans])}${o.a!=null&&!ok?` · <b>إجابتك:</b> ${D(o.q.opts[o.a])}`:''}</p><ol>${o.q.why.filter(Boolean).map(w=>`<li>${D(w)}</li>`).join('')}</ol></div>`; }).join('')}
     <div class="row"><button type="button" class="primary" id="again">اختبار جديد</button><a class="btn" href="#g-${g}">صفحة التدريب</a></div>`;
    box.querySelector('#again').onclick=()=>mock(g); window.scrollTo(0,0); }
  show(); tick(); mockTimer=setInterval(tick,1000);
}
window.addEventListener('hashchange',()=>clearInterval(mockTimer));
(window.XROUTES=window.XROUTES||[]).push(h=>{ const m=/^mock-(k[123])$/.exec(h); if(!m) return false; setGrade(m[1]); mock(m[1]); return true; });
}
