/* اللغة الإنجليزية · الصف الثاني المتوسط · الفصل الدراسي الثاني (Super Goal 2، الوحدات ٦ إلى ١١)
   عناوين الوحدات على ترتيب كتاب وزارة التعليم ١٤٤٧، والشرح والأمثلة والأسئلة مكتوبة خصيصًا لسهالات. الصياغة تخاطب الجميع. */
{
const {E,A,Q,S,F,rnd,mix,SUBJ3,SUBJP,ED,IRR,AR}=window.ENG;
grade('enm2b');
chapter(6,E('What Was It Like?'),'كيف كان؟');
chapter(7,E('What Happened?'),'ماذا حدث؟');
chapter(8,E('What’s Wrong?'),'ما المشكلة؟');
chapter(9,E('Let’s Go Out'),'لنخرج معًا');
chapter(10,E('It’s a Bargain!'),'إنها صفقة رابحة!');
chapter(11,E('There’s No Comparison'),'لا مجال للمقارنة');

/* ---------- generators ---------- */
const PASTW=['yesterday','last week','last night','two days ago','last summer','this morning'];
const gWas=()=>{ const sg=Math.random()<.55, [s]=sg?(Math.random()<.2?['I']:rnd(SUBJ3)):rnd(SUBJP), b=sg?'was':'were', p=rnd(['at the beach','very tired','in Makkah','at the museum','late for school','happy']), t=rnd(PASTW);
  return Q(F(`${s} ___ ${p} ${t}.`),b,[sg?'were':'was','is','are'],[`الكلمة {${t}} تدل على الماضي.`,sg?`الفاعل {${s}} مفرد (أو {I})، فنستعمل {was}.`:`الفاعل {${s}} جمع أو {you}، فنستعمل {were}.`,`الجملة: {${s} ${b} ${p} ${t}.}`]); };
const REG=['play','watch','visit','clean','help','cook','study','walk','open','listen','call','carry','try','stop','plan','travel','arrive','dance','smile','finish','stay','jump','wash','shop','live','like'];
const gEd=()=>{ const v=rnd(REG), c=ED(v), w=mix([v+'ed',v+v.slice(-1)+'ed',v.replace(/y$/,'ied'),v+'d',v.replace(/e$/,'')+'ied']).filter(x=>x!==c&&x!==v);
  const why=/e$/.test(v)?`الفعل {${v}} ينتهي بـ {e}، فنضيف {d} فقط.`:/[^aeiou]y$/.test(v)?`الفعل {${v}} ينتهي بـ {y} قبلها ساكن، فنحذف {y} ونضيف {ied}.`:c.length===v.length+3&&v!=='travel'?`الفعل {${v}} قصير وينتهي بساكن قبله حرف علة، فنضاعف الحرف الأخير ثم نضيف {ed}.`:`نضيف {ed} مباشرة.`;
  return Q(`ما الماضي البسيط من الفعل المنتظم {${v}}${AR[v]?' ('+AR[v]+')':''}؟`,c,w,[why,`النتيجة: {${c}}`]); };
const IRV=Object.keys(IRR).filter(v=>!['read','do','say'].includes(v));
const gIrr=()=>{ const v=rnd(IRV), c=IRR[v], w=mix([v+'ed',v+'d',IRR[rnd(IRV.filter(x=>x!==v))],v]).filter(x=>x!==c&&x!==v+'ded');
  return Q(`ما الماضي من الفعل الشاذ {${v}}${AR[v]?' ('+AR[v]+')':''}؟`,c,w,[`{${v}} فعل شاذ، فلا نضيف له {ed}.`,`ماضيه {${c}}، ويُحفظ حفظًا.`]); };
const gThere=()=>{ const items=[['a car','was'],['two cats','were'],['some water','was'],['many people','were'],['an accident','was'],['three boys','were'],['a big storm','was'],['some books','were'],['a lot of noise','was']], [it,b]=rnd(items), pl=rnd(['on the road','in the street','at the party','in the room','last night']);
  return Q(F(`There ___ ${it} ${pl}.`),b,[b==='was'?'were':'was','is','are'],[`ننظر إلى الاسم بعد الفراغ: {${it}}.`,b==='was'?'الاسم مفرد أو غير معدود، فنستعمل {There was}.':'الاسم جمع، فنستعمل {There were}.']); };
const ADJ=[['tall','taller','tallest'],['big','bigger','biggest'],['hot','hotter','hottest'],['cheap','cheaper','cheapest'],['fast','faster','fastest'],['old','older','oldest'],['small','smaller','smallest'],['easy','easier','easiest'],['happy','happier','happiest'],['heavy','heavier','heaviest'],['nice','nicer','nicest'],['large','larger','largest'],['expensive','more expensive','most expensive'],['beautiful','more beautiful','most beautiful'],['interesting','more interesting','most interesting'],['comfortable','more comfortable','most comfortable'],['good','better','best'],['bad','worse','worst'],['far','farther','farthest']];
const why1=([a,b])=>/^more/.test(b)?`الصفة {${a}} طويلة، فنضع قبلها {more} للمقارنة، و{the most} للتفضيل.`:a==='good'||a==='bad'||a==='far'?`الصفة {${a}} شاذة ونحفظها: {${b}}.`:/y$/.test(a)?`الصفة {${a}} تنتهي بـ {y}، فنحوّلها إلى {i} ثم نضيف {er / est}.`:/e$/.test(a)?`الصفة {${a}} تنتهي بـ {e}، فنضيف {r / st} فقط.`:b.length===a.length+3?`الصفة {${a}} قصيرة تنتهي بساكن قبله حرف علة، فنضاعف الحرف الأخير.`:`الصفة {${a}} قصيرة، فنضيف {er} أو {est}.`;
const gCmp=()=>{ const r=rnd(ADJ), [a,b,c]=r, w=[/^more/.test(b)?a+'er':'more '+a,c,a];
  return Q(`ما صيغة المقارنة من الصفة {${a}}؟`,b,w,[why1(r),`المقارنة: {${b} than}`]); };
const gSup=()=>{ const r=rnd(ADJ), [a,b,c]=r, w=[b,/^most/.test(c)?a+'est':'most '+a,a];
  return Q(`ما صيغة التفضيل العليا من الصفة {${a}}؟`,c,w,[why1(r),`ونضع قبلها {the}: {the ${c}}`]); };
const PAIRS=[['A plane','a car','fast'],['Riyadh','Abha','big'],['A watch','a phone','cheap'],['My grandfather','my father','old'],['A sofa','a chair','comfortable'],['Science','history','interesting'],['July','March','hot'],['An elephant','a horse','heavy']];
const gThan=()=>{ const [x,y,a]=rnd(PAIRS), r=ADJ.find(q=>q[0]===a), b=r[1];
  return Q(F(`${x} is ___ ${y}.`,`نكمل بصيغة المقارنة (الصفة {${a}}):`),`${b} than`,[`${r[2]} than`,`${a} than`,/^more/.test(b)?`${a}er than`:`more ${b} than`],[why1(r),`بعد صفة المقارنة نضع {than}.`,`الجملة: {${x} is ${b} than ${y}.}`]); };

/* ===== الوحدة ٦ ===== */
A(6,`الماضي من فعل الكينونة ${E('was / were')}`,{
 idea:['ماضي {am} و{is} هو {was}، وماضي {are} هو {were}.','{I, he, she, it} ← {was}، و{you, we, they} ← {were}: {We were at the beach yesterday.}','للنفي: {wasn’t} و{weren’t}، وللسؤال نقدّم الفعل: {What was it like?} كيف كان؟'],
 rule:'{am / is} ← {was} · {are} ← {were}',
 gen:S([
  ['ما معنى {What was the trip like?}؟','كيف كانت الرحلة؟',['ماذا أحببت في الرحلة؟','متى كانت الرحلة؟','هل تحب الرحلات؟'],['{What was it like?} نسأل بها عن وصف شيء في الماضي.']],
  ['ما الجواب القصير لـ {Were they at home?} بالنفي؟','No, they weren’t.',['No, they wasn’t.','No, they didn’t.','No, they aren’t.'],['السؤال بـ {Were}، والفاعل {they}.','الجواب: {No, they weren’t.}']],
  [F('___ the movie good? Yes, it was great!'),'Was',['Were','Is','Did'],['الجواب {it was}، والفاعل مفرد في الماضي.','نسأل بـ {Was}.']]
 ],[gWas],.6)});
A(6,'الماضي البسيط للأفعال المنتظمة',{
 idea:['نستعمل الماضي البسيط لحدث انتهى في الماضي: {I visited my uncle last week.}','الأفعال المنتظمة نضيف لها {ed}: {play ← played}. وإذا انتهى الفعل بـ {e} نضيف {d}: {live ← lived}.','إذا انتهى بـ {y} قبلها ساكن تصبح {ied}: {study ← studied}. وإذا كان قصيرًا ينتهي بساكن قبله حرف علة نضاعف: {stop ← stopped}.'],
 rule:'{play ← played} · {live ← lived} · {study ← studied} · {stop ← stopped}',
 gen:S([
  ['أي جملة في الماضي البسيط؟','We watched a movie last night.',['We watch a movie every night.','We are watching a movie.','We watching a movie last night.'],['{last night} تدل على الماضي.','الفعل {watched} مع {ed}.']],
  [F('She ___ (cook) dinner yesterday.'),'cooked',['cooks','cooking','cookd'],['{yesterday} تدل على الماضي.','نضيف {ed}: {cooked}.']]
 ],[gEd],.75)});
A(6,'الماضي البسيط للأفعال الشاذة',{
 idea:['بعض الأفعال لا نضيف لها {ed}، بل يتغير شكلها في الماضي، ونسميها الأفعال الشاذة.','أمثلة: {go ← went}، {eat ← ate}، {see ← saw}، {buy ← bought}، {have ← had}، {take ← took}.','في النفي والسؤال نستعمل {didn’t} و{Did} ويرجع الفعل لأصله: {Did you go?} {I didn’t go.}'],
 rule:'{go ← went} · {see ← saw} · نفي: {didn’t} ← الفعل الأصلي',
 gen:S([
  ['أي سؤال صحيح؟','Did you see the match?',['Did you saw the match?','Do you saw the match?','Saw you the match?'],['في السؤال بالماضي نستعمل {Did}.','وبعدها الفعل في أصله: {see}.']],
  ['أي جملة نفي صحيحة؟','He didn’t buy a new car.',['He didn’t bought a new car.','He not bought a new car.','He doesn’t bought a new car.'],['{didn’t} ثم الفعل الأصلي {buy}.']],
  [F('We ___ to Taif last summer.'),'went',['go','goed','gone'],['{last summer} ماضٍ.','ماضي {go} هو {went}.']]
 ],[gIrr],.75)});
A(6,'أدوات التوكيد مع الصفات',{
 idea:['نقوّي معنى الصفة بكلمات قبلها مثل: {very} جدًا، {really} حقًّا، {so} للغاية، {extremely} بشدة.','مثال: {The food was really delicious.} كان الطعام لذيذًا حقًّا.','وبعض الصفات قوية بنفسها، فلا نضع قبلها {very}: {amazing} مذهل، {terrible} فظيع، {awful} سيئ جدًا، {fantastic} رائع.'],
 rule:'{very / really / so / extremely} ← الصفة',
 gen:S([
  ['أي جملة تقوّي معنى الصفة؟','The museum was really interesting.',['The museum was interesting really very.','The museum really was interest.','The museum was interest very.'],['أداة التوكيد تأتي قبل الصفة: {really interesting}.']],
  ['ما معنى {The weather was extremely hot.}؟','كان الطقس حارًا بشدة',['كان الطقس معتدلًا','كان الطقس باردًا جدًا','كان الطقس حارًا قليلًا'],['{extremely} تعني بشدة.']],
  ['أي صفة قوية بنفسها، فلا نضع قبلها {very}؟','amazing',['good','nice','big'],['{amazing} تعني مذهلًا أصلًا.','نقول {really amazing} بدل {very amazing}.']],
  ['ما عكس {fantastic}؟','terrible',['wonderful','amazing','great'],['{fantastic} رائع، وعكسها {terrible} فظيع.']],
  [F('I’m ___ tired. I need to sleep.'),'so',['too much','enough','a'],['{so tired} متعب للغاية.']]
 ])});

/* ===== الوحدة ٧ ===== */
A(7,`${E('There was / There were')}`,{
 idea:['نستعمل {There was} و{There were} لنقول إن شيئًا كان موجودًا في الماضي.','{There was} مع المفرد وغير المعدود: {There was an accident.}، و{There were} مع الجمع: {There were many cars.}','للسؤال: {Was there a problem?}، وللنفي: {There weren’t any people.}'],
 rule:'مفرد أو غير معدود ← {There was} · جمع ← {There were}',
 gen:S([
  ['أي سؤال صحيح؟','Were there any students in the class?',['Was there any students in the class?','There were any students in the class?','Did there any students?'],['{students} جمع، فنستعمل {Were there}.','وفي السؤال {any}.']],
  ['ما معنى {There was a fire in the building.}؟','كان هناك حريق في المبنى',['يوجد حريق في المبنى الآن','لم يكن هناك حريق','سيحدث حريق'],['{There was} تعني كان هناك.']]
 ],[gThere],.7)});
A(7,`الظرف ${E('ago')}`,{
 idea:['{ago} تعني «منذ» أو «قبل»، وتأتي بعد المدة الزمنية.','{two days ago} قبل يومين، {an hour ago} قبل ساعة، {five years ago} قبل خمس سنوات.','نستعملها مع الماضي البسيط: {I moved here three years ago.}، وللسؤال: {How long ago did it happen?}'],
 rule:'المدة ← {ago} · {two weeks ago} قبل أسبوعين',
 gen:S([
  ['أين نضع {ago}؟','I saw him ten minutes ago.',['I saw him ago ten minutes.','I saw him before ten minutes ago.','Ago I saw him ten minutes.'],['{ago} تأتي بعد المدة: {ten minutes ago}.']],
  ['ما معنى {a month ago}؟','قبل شهر',['بعد شهر','كل شهر','منذ شهور كثيرة'],['{a month} شهر، و{ago} قبل.']],
  [F('The accident happened two hours ___.'),'ago',['before ago','later','since'],['المدة {two hours} يأتي بعدها {ago}.']],
  ['أي زمن نستعمل مع {ago}؟','الماضي البسيط',['المضارع البسيط','المضارع المستمر','المستقبل'],['{ago} تدل على وقت انتهى.','لذلك نستعمل الماضي البسيط: {I called her an hour ago.}']],
  ['كيف نقول «قبل أسبوع»؟','a week ago',['ago a week','a week before ago','one week later'],['{a week ago}']]
 ])});
A(7,'ضمائر النكرة',{
 idea:['ضمائر النكرة تتحدث عن شخص أو شيء غير محدد.','{someone / somebody} شخص ما، {something} شيء ما، {no one / nobody} لا أحد، {nothing} لا شيء.','في النفي والسؤال: {anyone} أي أحد، {anything} أي شيء: {Did you see anything?} {I didn’t hear anything.}'],
 rule:'مثبت ← {someone / something} · نفي وسؤال ← {anyone / anything} · {no one / nothing}',
 gen:S([
  [F('There’s ___ at the door. Can you open it?'),'someone',['anyone','no one','anything'],['الجملة مثبتة وتتحدث عن شخص.','نستعمل {someone}.']],
  [F('I didn’t eat ___ for breakfast.'),'anything',['something','nothing','someone'],['الجملة منفية بـ {didn’t}.','نستعمل {anything}.']],
  [F('The room was empty. There was ___ there.'),'no one',['anyone','someone','everyone'],['الغرفة فارغة، أي لا أحد فيها.','نقول {no one} والفعل مثبت.']],
  [F('Is there ___ in the box?'),'anything',['something','nothing','no one'],['في السؤال نستعمل {anything}.']],
  ['ما معنى {Nothing happened.}؟','لم يحدث شيء',['حدث شيء ما','حدث كل شيء','حدث شيء سيئ'],['{Nothing} لا شيء.']],
  ['أي جملة صحيحة؟','I didn’t see anyone.',['I didn’t see no one.','I didn’t see someone nothing.','I saw anyone.'],['لا نجمع نفيين في جملة واحدة.','مع {didn’t} نستعمل {anyone}.']]
 ])});
A(7,`الربط بـ ${E('because')} و ${E('so')}`,{
 idea:['{because} تعني «لأن» وتأتي قبل السبب: {I was late because there was traffic.}','{so} تعني «لذلك» وتأتي قبل النتيجة: {There was traffic, so I was late.}','لنعرف أيّهما نستعمل، نسأل: هل الجزء التالي سبب أم نتيجة؟'],
 rule:'النتيجة ← {because} ← السبب · السبب ← {so} ← النتيجة',
 gen:S([
  [F('I stayed home ___ I was sick.'),'because',['so','but','and'],['{I was sick} هو السبب.','قبل السبب نضع {because}.']],
  [F('It was raining, ___ we took an umbrella.'),'so',['because','but','or'],['{we took an umbrella} نتيجة المطر.','قبل النتيجة نضع {so}.']],
  [F('She was happy ___ she passed the test.'),'because',['so','or','but'],['نجاحها في الاختبار هو سبب سعادتها.']],
  [F('The shop was closed, ___ we went home.'),'so',['because','or','that'],['العودة للبيت نتيجة إغلاق المحل.']],
  ['ما معنى {so} في {I was hungry, so I ate a sandwich.}؟','لذلك',['لأن','لكن','أو'],['{so} تربط السبب بالنتيجة: كنت جائعًا لذلك أكلت.']]
 ])});

/* ===== الوحدة ٨ ===== */
A(8,`النصيحة بـ ${E('should / shouldn’t')}`,{
 idea:['نعطي النصيحة بـ {should} ثم الفعل الأصلي: {You should see a doctor.} ينبغي أن تراجع الطبيب.','وننصح بعدم فعل شيء بـ {shouldn’t}: {You shouldn’t eat too much sugar.}','{should} لا تتغير مع أي فاعل: {He should rest.}، ونسأل بها: {What should I do?}. ومن كلمات المرض: {headache} صداع، {toothache} ألم أسنان، {a cold} زكام، {a fever} حمّى.'],
 rule:'{should / shouldn’t} ← الفعل الأصلي',
 gen:S([
  [F('You have a toothache. You ___ see a dentist.'),'should',['shouldn’t','should to','are should'],['ألم الأسنان يحتاج زيارة طبيب الأسنان.','ننصح بـ {should}.']],
  [F('He ___ stay up late. He has a test tomorrow.'),'shouldn’t',['should','doesn’t should','not should'],['السهر قبل الاختبار ليس جيدًا.','ننصح بعدم فعله بـ {shouldn’t}.']],
  ['أي جملة صحيحة؟','She should drink more water.',['She shoulds drink more water.','She should to drink more water.','She should drinks more water.'],['{should} لا تأخذ {s}، وبعدها الفعل الأصلي بلا {to}.']],
  ['ما معنى {What’s wrong?}؟','ما المشكلة؟ ما بك؟',['ما الخطأ في الإجابة؟','أين ذهبت؟','ماذا تريد؟'],['نسأل بها عن حال شخص يبدو متعبًا أو حزينًا.']],
  ['ما معنى {I have a headache.}؟','عندي صداع',['عندي ألم في البطن','عندي زكام','عندي ألم في الظهر'],['{head} رأس، و{ache} ألم.','{headache} صداع.']],
  ['شخص عنده حمّى، ما النصيحة المناسبة؟','You should rest and see a doctor.',['You should play football.','You shouldn’t rest.','You should eat ice cream.'],['الحمّى تحتاج راحة وزيارة طبيب.']]
 ])});
A(8,`جمل ${E('when')}`,{
 idea:['{when} تعني «عندما»، وتربط حدثين: {When I’m tired, I go to bed early.}','إذا بدأت الجملة بـ {when} نضع فاصلة بين الجزأين.','ويمكن أن تأتي في الوسط بلا فاصلة: {I go to bed early when I’m tired.}'],
 rule:'{When} + الحدث الأول ، الحدث الثاني · الحدث الثاني + {when} + الحدث الأول',
 gen:S([
  ['أي جملة صحيحة الترتيب والفاصلة؟','When it rains, we stay inside.',['When it rains we, stay inside.','We stay inside, when, it rains.','When, it rains we stay inside.'],['تبدأ الجملة بـ {When}، والفاصلة بعد الجزء الأول.']],
  ['ما معنى {When I have a cold, I drink hot tea.}؟','عندما أصاب بالزكام، أشرب شايًا ساخنًا',['أشرب الشاي فأصاب بالزكام','لا أشرب الشاي عندما أكون مريضًا','أحب الشاي الساخن دائمًا'],['{When} عندما.','{have a cold} أصاب بالزكام.']],
  [F('___ I finish my homework, I play video games.'),'When',['Because','So','Why'],['الحدث الأول إنهاء الواجب، ثم اللعب.','الربط بالوقت يكون بـ {When}.']],
  [F('She feels happy ___ she helps people.'),'when',['so','what','who'],['{when} عندما.']]
 ])});
const PR=[['I','me','my','mine'],['you','you','your','yours'],['he','him','his','his'],['she','her','her','hers'],['we','us','our','ours'],['they','them','their','theirs']];
const gObj=()=>{ const [s,o]=rnd(PR.filter(p=>p[0]!=='you'));
  return Q(`ما ضمير المفعول المقابل لـ {${s}}؟`,o,mix(PR.map(p=>p[1]).filter(x=>x!==o)).concat([s]).slice(0,3),[`ضمير الفاعل {${s}} يصبح بعد الفعل أو حرف الجر {${o}}.`,`مثال: {Can you help ${o}?}`]); };
A(8,'ضمائر الفاعل والمفعول',{
 idea:['ضمير الفاعل يأتي قبل الفعل: {She called.}','ضمير المفعول يأتي بعد الفعل أو بعد حرف الجر: {I called her.}، {This gift is for him.}','{I ← me}، {he ← him}، {she ← her}، {we ← us}، {they ← them}، و{you} و{it} لا تتغيران.'],
 rule:'{I / he / she / we / they} ← {me / him / her / us / them}',
 gen:S([
  [F('My grandmother is sick. Let’s visit ___.'),'her',['she','hers','him'],['جدتي أنثى، والضمير بعد الفعل {visit}.','ضمير المفعول للأنثى {her}.']],
  [F('___ are my best friends.'),'They',['Them','Their','Theirs'],['الضمير قبل الفعل، أي فاعل.','{They}']],
  [F('Can you come with ___? We’re going to the park.'),'us',['we','our','ours'],['بعد حرف الجر {with} نستعمل ضمير المفعول.','{we ← us}']]
 ],[gObj],.5)});
A(8,'صفات الملكية وضمائر الملكية',{
 idea:['صفة الملكية تأتي قبل الاسم: {This is my bag.} هذه حقيبتي.','ضمير الملكية يأتي وحده بلا اسم بعده: {This bag is mine.} هذه الحقيبة لي.','{my ← mine}، {your ← yours}، {his ← his}، {her ← hers}، {our ← ours}، {their ← theirs}. وللسؤال: {Whose book is this?} لمن هذا الكتاب؟'],
 rule:'قبل الاسم ← {my / your / her} · وحده ← {mine / yours / hers}',
 gen:S([
  [F('Is this pen ___? No, it isn’t mine.'),'yours',['your','you','yours pen'],['لا يأتي اسم بعد الفراغ.','نستعمل ضمير الملكية {yours}.']],
  [F('This is ___ house. We live here.'),'our',['ours','us','we'],['يأتي بعد الفراغ اسم {house}.','نستعمل صفة الملكية {our}.']],
  [F('That phone isn’t Sara’s. ___ is black.'),'Hers',['Her','She','His'],['المقصود {Her phone}، ولا يأتي اسم بعده.','نستعمل {Hers}.']],
  ['أي سؤال نسأل به عن المالك؟','Whose bag is this?',['Who bag is this?','Who’s bag is this?','Whom bag is this?'],['لمن = {Whose}.','{Who’s} اختصار {Who is} وليست للملكية.']],
  [F('The students opened ___ books.'),'their',['theirs','them','they'],['بعد الفراغ اسم {books}.','صفة الملكية للجمع {their}.']],
  [F('Khalid lost ___ keys.'),'his',['he','him','her'],['خالد مذكر، والملكية قبل الاسم {keys}.','نستعمل {his}.']]
 ])});

/* ===== الوحدة ٩ ===== */
A(9,'الدعوة والاقتراح',{
 idea:['نقترح فعل شيء معًا بـ {Let’s} ثم الفعل: {Let’s go to the park.}','ونسأل بأدب: {Would you like to come to my party?} هل تحب أن تأتي؟، أو {How about going to the mall?} ما رأيك أن نذهب؟','بعد {Would you like} يأتي {to} مع الفعل، وبعد {How about} يأتي الفعل مع {ing}.'],
 rule:'{Let’s} ← الفعل · {Would you like to} ← الفعل · {How about} ← الفعل + {ing}',
 gen:S([
  [F('Let’s ___ a movie tonight.'),'watch',['to watch','watching','watches'],['بعد {Let’s} الفعل الأصلي مباشرة.']],
  [F('How about ___ pizza for dinner?'),'having',['have','to have','has'],['بعد {How about} الفعل مع {ing}.']],
  [F('Would you like ___ with us?'),'to come',['come','coming','comes'],['بعد {Would you like} نضع {to} ثم الفعل.']],
  ['ما معنى {Let’s go out.}؟','لنخرج معًا',['لا تخرج','هل خرجت؟','خرجنا أمس'],['{Let’s} تعني هيا بنا أو لنفعل.']],
  ['أي جملة دعوة مهذبة؟','Would you like to have lunch with me?',['You want lunch with me.','Do lunch with me.','Would you like have lunch with me?'],['{Would you like to} أكثر أدبًا.','ولا ننسى {to} قبل الفعل.']]
 ])});
A(9,'قبول الدعوة ورفضها',{
 idea:['لقبول الدعوة نقول: {Sure!}، {I’d love to.} يسعدني ذلك، {That sounds great.} تبدو فكرة رائعة.','لرفضها بأدب نعتذر ونذكر السبب: {Sorry, I can’t. I have to study.}','أو: {I’d love to, but I’m busy.} أودّ ذلك لكنني مشغول.'],
 rule:'قبول: {I’d love to} · رفض: {Sorry, I can’t} + السبب',
 gen:S([
  ['صديق يدعوك للعشاء وتريد القبول، ماذا تقول؟','I’d love to. Thanks!',['Sorry, I can’t.','No, I don’t.','I’d love, but no.'],['{I’d love to} تعني يسعدني ذلك.']],
  ['أي رد يرفض الدعوة بأدب؟','Sorry, I can’t. I have a test tomorrow.',['No.','I don’t like you.','Sure, I’d love to.'],['الرفض المهذب: اعتذار ثم السبب.']],
  ['ما معنى {That sounds great!}؟','تبدو فكرة رائعة',['الصوت عالٍ','لم أسمع جيدًا','هذا صعب'],['{sounds} هنا تعني «يبدو».']],
  [F('I’d love to, ___ I’m busy on Thursday.'),'but',['so','because','and'],['نريد القبول لكن هناك مانع.','نربط بـ {but} لكن.']],
  [F('A: Would you like to play tennis? B: ___ What time?'),'Sure!',['Sorry, I can’t.','No, thanks.','I’m busy.'],['الرد يسأل عن الوقت، إذن قبل الدعوة.']]
 ])});
A(9,'المضارع المستمر للخطط القادمة',{
 idea:['نستعمل المضارع المستمر أيضًا لخطة مرتّبة في المستقبل القريب: {We are visiting our cousins on Friday.}','تدلّنا على المستقبل كلمات مثل: {tonight}، {tomorrow}، {this weekend}، {next week}، {on Saturday}.','للسؤال عن خطط شخص: {What are you doing this weekend?} ماذا ستفعل في عطلة الأسبوع؟'],
 rule:'{am / is / are} + الفعل + {ing} ← {tomorrow / next week}',
 gen:S([
  ['ما معنى {What are you doing tomorrow?}؟','ماذا ستفعل غدًا؟',['ماذا تفعل الآن؟','ماذا فعلت أمس؟','ماذا تفعل كل يوم؟'],['كلمة {tomorrow} تجعل المضارع المستمر للمستقبل.']],
  [F('We ___ to Abha next week.'),'are traveling',['travels','traveled','is traveling'],['{next week} خطة مستقبلية.','{We} ← {are traveling}.']],
  [F('She ___ her grandparents on Friday.'),'is visiting',['are visiting','visiting','visit'],['خطة مرتبة ليوم الجمعة.','{She} ← {is visiting}.']],
  ['أي جملة تتحدث عن خطة قادمة؟','I’m meeting my friends tonight.',['I meet my friends every day.','I met my friends yesterday.','I’m meeting my friends right now.'],['{tonight} الليلة، وقت قادم.']],
  [F('Are you ___ anything this weekend?'),'doing',['do','did','does'],['سؤال المضارع المستمر يحتاج الفعل مع {ing}.']]
 ])});

/* ===== الوحدة ١٠ ===== */
A(10,`السؤال عن السعر و ${E('this / these')}`,{
 idea:['نسأل عن سعر شيء واحد: {How much is this shirt?}، وعن أكثر من شيء: {How much are these shoes?}','{this} هذا القريب، {that} ذلك البعيد، و{these} هؤلاء القريبة، {those} أولئك البعيدة.','{It’s a bargain!} تعني أنها صفقة رابحة وسعرها رخيص، و{It’s too expensive.} غالية جدًا.'],
 rule:'مفرد ← {How much is this / that} · جمع ← {How much are these / those}',
 gen:S([
  [F('How much ___ these sunglasses?'),'are',['is','do','does'],['{these sunglasses} جمع.','نستعمل {are}.']],
  [F('I like ___ jacket over there.'),'that',['this','these','those'],['{over there} هناك، أي بعيد.','{jacket} مفرد بعيد: {that}.']],
  [F('___ apples here are fresh.'),'These',['This','That','Those'],['{here} هنا، أي قريب.','{apples} جمع قريب: {These}.']],
  ['ما معنى {It’s a bargain!}؟','إنها صفقة رابحة',['إنها غالية جدًا','إنها مكسورة','إنها ليست للبيع'],['{bargain} شيء نشتريه بسعر أقل من قيمته.']],
  ['أي سؤال صحيح عن السعر؟','How much is this watch?',['How many is this watch?','How much this watch is?','How much are this watch?'],['السعر يسأل عنه بـ {How much}.','والمفرد يأخذ {is}.']],
  [F('Can I try on ___ shoes over there?'),'those',['these','that','this'],['{shoes} جمع، و{over there} بعيد.','نستعمل {those}.']]
 ])});
A(10,'صفات المقارنة',{
 idea:['نقارن بين شيئين بصفة المقارنة ثم {than}: {This bag is cheaper than that one.}','الصفة القصيرة نضيف لها {er}: {cheap ← cheaper}، {big ← bigger}، {easy ← easier}.','الصفة الطويلة نضع قبلها {more}: {expensive ← more expensive}. وبعض الصفات شاذة: {good ← better}، {bad ← worse}.'],
 rule:'قصيرة + {er} ← {than} · {more} + طويلة ← {than} · {good ← better}',
 gen:S([],[gCmp,gThan],1)});
A(10,`${E('one / ones')} بدل تكرار الاسم`,{
 idea:['حتى لا نكرر الاسم نستعمل {one} للمفرد و{ones} للجمع.','{I don’t like the red shirt. I like the blue one.} أي القميص الأزرق.','{These shoes are too small. Do you have bigger ones?} أي أحذية أكبر.'],
 rule:'مفرد ← {one} · جمع ← {ones}',
 gen:S([
  [F('This phone is old. I want a new ___.'),'one',['ones','it','them'],['{phone} مفرد.','بدل تكرار {phone} نقول {one}.']],
  [F('I don’t want the black shoes. I want the white ___.'),'ones',['one','it','that'],['{shoes} جمع.','نقول {ones}.']],
  ['ماذا تعني {one} في {Which cake do you want? The big one.}؟','الكعكة',['رقم واحد','شخص واحد','الطلب الأول'],['{one} حلّت محل كلمة {cake}.']],
  [F('These apples are better than those ___.'),'ones',['one','it','that'],['{apples} جمع، فنستعمل {ones}.']],
  [F('Can I see that watch? The gold ___.'),'one',['ones','them','its'],['{watch} مفرد، فنستعمل {one}.']]
 ])});

/* ===== الوحدة ١١ ===== */
A(11,'صفات التفضيل العليا',{
 idea:['نستعمل صفة التفضيل العليا لنقارن شيئًا بمجموعة كاملة: {Riyadh is the biggest city in Saudi Arabia.}','الصفة القصيرة نضيف لها {est} مع {the}: {the tallest}، {the happiest}.','الصفة الطويلة نضع قبلها {the most}: {the most beautiful}. والشاذة: {good ← the best}، {bad ← the worst}.'],
 rule:'{the} + قصيرة + {est} · {the most} + طويلة · {the best / the worst}',
 gen:S([
  [F('The cheetah is ___ animal on land.'),'the fastest',['faster','the faster','the most fast'],['نقارن الفهد بكل حيوانات اليابسة.','نستعمل {the fastest}.']],
  [F('This is ___ day of my life!'),'the best',['the goodest','better','the most good'],['{good} صفة شاذة.','التفضيل العليا منها {the best}.']]
 ],[gSup],.7)});
A(11,`المساواة بـ ${E('as ... as')}`,{
 idea:['نقول إن شيئين متساويان بـ {as} + الصفة + {as}: {My brother is as tall as my father.}','وللنفي {not as ... as} تعني «ليس بقدر»: {The bus is not as fast as the train.} أي القطار أسرع.','الصفة بين {as} و{as} تبقى في أصلها بلا {er}.'],
 rule:'{as} + الصفة + {as} · {not as} + الصفة + {as}',
 gen:S([
  [F('Sara is as ___ as her sister.'),'tall',['taller','tallest','more tall'],['بين {as ... as} تبقى الصفة في أصلها.']],
  ['ما معنى {Jeddah isn’t as cold as Abha.}؟','أبها أبرد من جدة',['جدة أبرد من أبها','جدة وأبها متساويتان في البرودة','جدة باردة جدًا'],['{not as cold as} تعني ليست باردة بقدر.','إذن أبها أبرد.']],
  ['أي جملة صحيحة؟','This test is as easy as the last one.',['This test is as easier as the last one.','This test is easy as the last one.','This test is as easy than the last one.'],['التركيب: {as easy as}.']],
  [F('My phone is not ___ expensive as yours.'),'as',['so than','more','than'],['{not as ... as}، فنضع {as} قبل الصفة.']],
  ['أي جملة تعني أن الاثنين متساويان؟','Ali is as old as Omar.',['Ali is older than Omar.','Ali is the oldest.','Ali isn’t as old as Omar.'],['{as old as} في العمر نفسه.']]
 ])});
A(11,'المقارنة والتفضيل معًا',{
 idea:['نستعمل المقارنة {-er than} بين شيئين، والتفضيل العليا {the -est} بين ثلاثة أشياء أو أكثر.','{A car is faster than a bike. A plane is the fastest.}','كلمات تدلّنا: {than} ← مقارنة، و{in the class / of all / in the world} ← تفضيل عليا.'],
 rule:'شيئان ← {-er than / more than} · مجموعة ← {the -est / the most}',
 gen:S([
  [F('Mount Everest is ___ mountain in the world.'),'the highest',['higher than','high','the higher'],['{in the world} مقارنة بالجميع.','نستعمل التفضيل العليا {the highest}.']],
  [F('Gold is ___ than silver.'),'more expensive',['most expensive','expensiver','the most expensive'],['كلمة {than} تعني مقارنة بين شيئين.','{expensive} طويلة، فنقول {more expensive}.']],
  [F('Noura is ___ student in the class.'),'the smartest',['smarter','smarter than','the most smart'],['{in the class} مقارنة بكل الطلاب.','{the smartest}']],
  [F('Today is ___ than yesterday.'),'worse',['bad','badder','the worst'],['{than} مقارنة بين يومين.','المقارنة من {bad} شاذة: {worse}.']]
 ],[gThan,gSup],.4)});
/* shared with other grades */
Object.assign(window.ENG,{gWas,gEd,gIrr,gThere,gCmp,gSup,gThan,gObj,ADJ,PAIRS,PR});
}
