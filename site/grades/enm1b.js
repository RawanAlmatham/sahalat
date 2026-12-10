/* اللغة الإنجليزية · الصف الأول المتوسط · الفصل الدراسي الثاني (Super Goal 1، الوحدات ٩ إلى ١٦)
   عناوين الوحدات على ترتيب كتاب وزارة التعليم ١٤٤٧، والشرح والأمثلة والأسئلة مكتوبة خصيصًا لسهالات. */
{
const {E,A,Q,S,F,rnd,mix,gS3,gDo,gFreqW,gFreqPos,gWas,gEd,gIrr}=window.ENG;
grade('enm1b');
chapter(9,E('What Do You Do?'),'ما عملك؟');
chapter(10,E('What’s School Like?'),'كيف هي المدرسة؟');
chapter(11,E('What Time Do You Get Up?'),'متى تستيقظ؟');
chapter(12,E('What Can You Do There?'),'ماذا يمكنك أن تفعل هناك؟');
chapter(13,E('What Are You Going to Wear There?'),'ماذا ستلبس هناك؟');
chapter(14,E('Let’s Celebrate!'),'لنحتفل!');
chapter(15,E('Then and Now'),'الماضي والحاضر');
chapter(16,E('What Did You Do Last Week?'),'ماذا فعلت الأسبوع الماضي؟');

const JOBS=[['doctor','طبيب','works in a hospital'],['teacher','معلّم','teaches students'],['pilot','قائد طائرة','flies planes'],['chef','طاهٍ','cooks food in a restaurant'],['nurse','ممرض','helps sick people'],['photographer','مصوّر','takes pictures'],['engineer','مهندس','designs buildings and machines'],['farmer','مزارع','grows fruit and vegetables'],['lawyer','محامٍ','helps people with the law'],['firefighter','رجل إطفاء','puts out fires'],['mechanic','ميكانيكي','fixes cars'],['dentist','طبيب أسنان','takes care of teeth']];
const gJob=()=>{ const [j,a,d]=rnd(JOBS), o=mix(JOBS.filter(x=>x[0]!==j)).slice(0,3); return Math.random()<.5
  ? Q(`من هو الذي {${d}}؟`,j,o.map(x=>x[0]),[`الوظيفة: {${j}} ${a}.`])
  : Q(`ما معنى {${j}}؟`,a,o.map(x=>x[1]),[`{${j}} = ${a}، وهو الذي {${d}}.`]); };
const TIMES=[[7,0,'seven o’clock'],[7,30,'seven thirty'],[6,15,'six fifteen'],[8,45,'eight forty-five'],[9,30,'half past nine'],[10,15,'a quarter past ten'],[3,45,'a quarter to four'],[12,0,'twelve o’clock'],[5,30,'five thirty'],[11,15,'eleven fifteen']];
const gTime=()=>{ const [h,m,t]=rnd(TIMES), str=`${h}:${String(m).padStart(2,'0')}`, o=mix(TIMES.filter(x=>x[2]!==t)).slice(0,3).map(x=>x[2]);
  return Q(`كيف نقول الوقت {${str}} بالإنجليزي؟`,t,o,[m===0?'عندما تكون الدقائق صفرًا نقول {o’clock}.':m===30?'الدقائق ٣٠ نقول {thirty} أو {half past}.':m===15?'الدقائق ١٥ نقول {fifteen} أو {a quarter past}.':'الدقائق ٤٥ نقول {forty-five} أو {a quarter to} الساعة التالية.',`النتيجة: {${t}}`]); };
const PLC=[['library','we borrow books','مكتبة'],['pharmacy','we buy medicine','صيدلية'],['bank','we save money','بنك'],['supermarket','we buy food','سوق تموينات'],['post office','we send letters','مكتب بريد'],['museum','we see old things','متحف'],['mosque','we pray','مسجد'],['park','we play and walk','حديقة'],['zoo','we see animals','حديقة حيوان'],['stadium','we watch football matches','ملعب']];
const gPlace=()=>{ const [p,d,a]=rnd(PLC), o=mix(PLC.filter(x=>x[0]!==p)).slice(0,3).map(x=>x[0]); return Q(F(`At the ___, ${d}.`),p,o,[`{${d}}.`,`المكان: {${p}} ${a}.`]); };
const CAN=[['swim','يسبح'],['ride a bike','يركب دراجة'],['speak English','يتحدث الإنجليزية'],['cook','يطبخ'],['draw','يرسم'],['play the drums','يعزف الطبل']];
const gCan=()=>{ const s=rnd(['He','She','My brother','They','I','We']), [v]=rnd(CAN), t=rnd(['pos','neg','q']);
  if(t==='q') return Q(F(`___ ${s==='I'?'I':s[0].toLowerCase()+s.slice(1)} ${v}?`,'نكمل السؤال:'),'Can',['Does','Is','Do'],['نسأل عن القدرة بـ {Can} في أول السؤال، ثم الفاعل ثم الفعل.']);
  const c=t==='pos'?'can':'can’t'; return Q(F(`${s} ___ ${v}. ${t==='pos'?'It’s easy!':'It’s too hard.'}`),c,[t==='pos'?'cans':'doesn’t can',t==='pos'?'can to':'not can',t==='pos'?'is can':'can’t to'],['{can} لا تتغير مع أي فاعل، ولا نضع بعدها {to}.',`الجملة: {${s} ${c} ${v}.}`]); };
const GOING=[['wear a thobe','يلبس ثوبًا'],['visit my grandparents','أزور أجدادي'],['travel to Abha','أسافر إلى أبها'],['buy new sneakers','أشتري حذاءً رياضيًا'],['watch a match','أشاهد مباراة'],['study for the test','أذاكر للاختبار']];
const gGoing=()=>{ const r=Math.random(), [s,b]=r<.3?['I','am']:r<.65?[rnd(['He','She','My sister','Faisal']),'is']:[rnd(['We','They','You']),'are'], [v]=rnd(GOING), c=`${b} going to`;
  return Q(F(`${s} ___ ${v} tomorrow.`),c,[`${b} going`,`${b==='is'?'are':'is'} going to`,'going to'],['{tomorrow} مستقبل، فنستعمل {be going to}.',`مع {${s}} نستعمل {${b}}، ثم {going to} ثم الفعل.`]); };

/* ===== الوحدة ٩ ===== */
A(9,'الوظائف',{
 idea:['نسأل عن الوظيفة: {What do you do?} أو {What does he do?}','ونجيب: {I’m a teacher.}، {He’s a doctor. He works in a hospital.}','قبل اسم الوظيفة نضع {a} أو {an}: {an engineer}، {a nurse}.'],
 rule:'{What does she do?} ← {She’s a …} · {an engineer}',
 gen:S([['ما الجواب المناسب لـ {What does your father do?}','He’s an engineer.',['He’s fine.','He’s at home.','He does homework.'],['السؤال عن الوظيفة.']]],[gJob],.85)});
A(9,'المضارع البسيط مع المفرد الغائب',{
 idea:['مع {he, she, it} نضيف للفعل {s}: {She works in a bank.}','الأفعال المنتهية بـ {s, sh, ch, x, o} نضيف لها {es}: {he teaches}، {she goes}.','للسؤال {Does}، وللنفي {doesn’t}، ويرجع الفعل لأصله: {Does he work here? No, he doesn’t.}'],
 rule:'{he / she / it} + الفعل + {s} · {Does …?} · {doesn’t}',
 gen:S([],[gS3,gDo])});

/* ===== الوحدة ١٠ ===== */
A(10,'المواد الدراسية',{
 idea:['{math} الرياضيات، {science} العلوم، {English} الإنجليزي، {Arabic} العربي، {history} التاريخ، {art} التربية الفنية، {P.E.} التربية البدنية.','نسأل: {What’s your favorite subject?} ما مادتك المفضلة؟','ونصف المدرسة بصفات: {easy} سهل، {difficult} صعب، {interesting} ممتع، {boring} ممل.'],
 rule:'{What’s your favorite subject?} ← {My favorite subject is …}',
 gen:S([
  ['ما معنى {science}؟','العلوم',['الرياضيات','التاريخ','الجغرافيا'],['{science} مادة العلوم.']],
  ['ما عكس {easy}؟','difficult',['interesting','boring','favorite'],['{easy} سهل، وعكسه {difficult} صعب.']],
  ['ما معنى {boring}؟','ممل',['ممتع','صعب','مخيف'],['{boring} ممل، وعكسها {interesting}.']],
  ['أي سؤال نسأل به عن المادة المفضلة؟','What’s your favorite subject?',['What subject do you do?','Where is your subject?','How is subject?'],['{favorite} مفضل.']],
  ['مادة نرسم ونلوّن فيها:','art',['math','history','P.E.'],['التربية الفنية = {art}.']]
 ])});
A(10,'السؤال بأدوات الاستفهام في المضارع البسيط',{
 idea:['أداة الاستفهام ثم {do} أو {does} ثم الفاعل ثم الفعل: {What do you study on Monday?}','مع {he, she, it}: {When does she have math?}','ونسأل عن الرأي: {What’s school like?} كيف هي المدرسة؟ {It’s great!}'],
 rule:'أداة الاستفهام ← {do / does} ← الفاعل ← الفعل',
 gen:S([
  ['أي سؤال صحيح؟','When do you have art?',['When you have art?','When does you have art?','When do you has art?'],['{When} ثم {do} مع {you} ثم {have}.']],
  ['أي سؤال صحيح؟','What does he study?',['What does he studies?','What he studies?','What do he study?'],['مع {he}: {does} والفعل بلا {s}.']],
  ['ما معنى {What’s your school like?}','كيف هي مدرستك؟',['هل تحب مدرستك؟','أين مدرستك؟','ما اسم مدرستك؟'],['{What is … like?} سؤال عن الوصف.']],
  [F('Where ___ your sister go to school?'),'does',['do','is','are'],['{your sister} مفرد غائب، فنستعمل {does}.']]
 ])});

/* ===== الوحدة ١١ ===== */
A(11,'قراءة الساعة',{
 idea:['نسأل عن الوقت: {What time is it?} فنجيب: {It’s seven o’clock.}','{7:30} نقول {seven thirty} أو {half past seven}، و{7:15} نقول {seven fifteen} أو {a quarter past seven}.','{7:45} نقول {seven forty-five} أو {a quarter to eight}. و{a.m.} قبل الظهر، و{p.m.} بعد الظهر.'],
 rule:'{o’clock} · {half past} · {a quarter past} · {a quarter to}',
 gen:S([],[gTime])});
A(11,'الروتين اليومي وظروف التكرار',{
 idea:['الروتين اليومي: {get up} يستيقظ، {have breakfast} يفطر، {go to school} يذهب للمدرسة، {do homework} يحل الواجب، {go to bed} ينام.','نسأل: {What time do you get up?} فنجيب: {I get up at six.}','ونستعمل ظروف التكرار قبل الفعل: {I always have breakfast.}، {He never goes to bed late.}'],
 rule:'{always} ← {usually} ← {often} ← {sometimes} ← {never}',
 gen:S([['ما معنى {get up}؟','يستيقظ من النوم',['ينام','يجلس','يخرج'],['{get up} يقوم من النوم.']]],[gFreqW,gFreqPos],.85)});

/* ===== الوحدة ١٢ ===== */
A(12,'الأماكن في المدينة',{
 idea:['{library} مكتبة، {pharmacy} صيدلية، {bank} بنك، {supermarket} سوق تموينات، {museum} متحف، {stadium} ملعب، {mosque} مسجد.','نسأل: {What can you do at the museum?} فنجيب: {You can see old things.}','{downtown} وسط المدينة، و{mall} مجمع تجاري.'],
 rule:'{library} · {pharmacy} · {museum} · {stadium} · {mall}',
 gen:S([],[gPlace])});
A(12,`القدرة بـ ${E('can / can’t')}`,{
 idea:['{can} تعني يستطيع، و{can’t} لا يستطيع: {I can swim. I can’t fly.}','{can} لا تتغير مع أي فاعل، ونضع بعدها الفعل الأصلي بلا {to}: {She can cook.}','للسؤال نقدّم {can}: {Can you speak English? Yes, I can.}'],
 rule:'{can / can’t} ← الفعل الأصلي · {Can you …?}',
 gen:S([['ما الجواب القصير لـ {Can he drive?} بالنفي؟','No, he can’t.',['No, he doesn’t.','No, he isn’t.','No, he cans.'],['السؤال بـ {Can}، فالجواب {can’t}.']]],[gCan],.8)});

/* ===== الوحدة ١٣ ===== */
A(13,'الملابس',{
 idea:['{thobe} ثوب، {abaya} عباءة، {shirt} قميص، {pants} بنطال، {jacket} سترة، {sneakers} حذاء رياضي، {cap} قبعة، {scarf} وشاح.','نقول: {I’m wearing a jacket.} ألبس سترة.','بعض الملابس جمع دائمًا: {pants}، {jeans}، {shorts}، {sneakers}، فنقول: {These pants are new.}'],
 rule:'{wear} يلبس · {pants / jeans / shorts} جمع دائمًا',
 gen:S([
  ['ماذا نلبس في القدمين للرياضة؟','sneakers',['scarf','cap','jacket'],['الحذاء الرياضي = {sneakers}.']],
  ['ما معنى {jacket}؟','سترة',['قميص','حذاء','قبعة'],['{jacket} سترة نلبسها فوق الملابس.']],
  [F('These jeans ___ too long.'),'are',['is','am','be'],['{jeans} جمع دائمًا، فنستعمل {are}.']],
  ['في يوم بارد جدًا، ماذا نلبس؟','a warm coat and a scarf',['shorts and sandals','a swimsuit','a T-shirt only'],['البرد يحتاج معطفًا ووشاحًا.']],
  ['ما معنى {wear}؟','يلبس',['يغسل','يشتري','يخلع'],['{wear} يلبس، و{take off} يخلع.']]
 ])});
A(13,`المستقبل بـ ${E('be going to')}`,{
 idea:['نتحدث عن خططنا في المستقبل بـ {be going to} ثم الفعل: {I’m going to visit my uncle.}','{am / is / are} تتغير حسب الفاعل: {She is going to wear an abaya.}','للسؤال: {What are you going to wear?}، وللنفي: {We aren’t going to travel.}'],
 rule:'{am / is / are} ← {going to} ← الفعل الأصلي',
 gen:S([['أي سؤال صحيح؟','What are you going to do?',['What you are going to do?','What are you going do?','What do you going to do?'],['{What} ثم {are} ثم الفاعل ثم {going to} ثم الفعل.']]],[gGoing],.8)});

/* ===== الوحدة ١٤ ===== */
A(14,'المناسبات والاحتفالات',{
 idea:['{Eid} العيد، {National Day} اليوم الوطني، {Founding Day} يوم التأسيس، {birthday} يوم الميلاد، {wedding} حفل زواج.','نهنّئ: {Eid Mubarak!}، {Happy birthday!}، {Congratulations!} مبروك.','{celebrate} يحتفل، {fireworks} ألعاب نارية، {parade} موكب احتفالي، {gift} هدية.'],
 rule:'{celebrate} · {gift} · {fireworks} · {Congratulations!}',
 gen:S([
  ['ما معنى {celebrate}؟','يحتفل',['يهنّئ','يزور','يهدي'],['{celebrate} يحتفل.']],
  ['ماذا نقول لصديق نجح في الاختبار؟','Congratulations!',['Happy birthday!','Good night!','Excuse me!'],['{Congratulations} مبروك.']],
  ['ما معنى {fireworks}؟','ألعاب نارية',['حفلة','هدايا','أضواء الشارع'],['{fireworks} ألعاب نارية في السماء.']],
  ['في أي شهر ميلادي يأتي اليوم الوطني السعودي؟','September',['February','December','July'],['اليوم الوطني ٢٣ سبتمبر: {September}.']],
  ['ما معنى {gift}؟','هدية',['بطاقة','كعكة','ضيف'],['{gift} هدية، ومثلها {present}.']]
 ])});
A(14,`الاقتراح بـ ${E('Let’s')} والتواريخ`,{
 idea:['{Let’s} ثم الفعل الأصلي تعني «هيا بنا»: {Let’s celebrate!}، {Let’s buy a cake.}','وللنفي: {Let’s not go.}','نقول التاريخ: {When is your birthday? It’s on March 10th.}'],
 rule:'{Let’s} ← الفعل الأصلي · {on} + التاريخ',
 gen:S([
  [F('Let’s ___ a party for Grandma!'),'have',['having','to have','has'],['بعد {Let’s} الفعل الأصلي.']],
  [F('My birthday is ___ May 2nd.'),'on',['in','at','by'],['مع التاريخ الكامل نستعمل {on}.']],
  ['أي جملة صحيحة؟','Let’s go to the parade.',['Let’s going to the parade.','Let’s to go to the parade.','Lets goes to the parade.'],['{Let’s} + {go}.']],
  [F('National Day is ___ September.'),'in',['on','at','of'],['مع الشهر وحده نستعمل {in}.']]
 ])});

/* ===== الوحدة ١٥ ===== */
A(15,`الماضي من فعل الكينونة ${E('was / were')}`,{
 idea:['نصف الماضي بـ {was} مع {I, he, she, it} و{were} مع {you, we, they}.','{Then and now}: {Riyadh was small. Now it is big.}','للنفي {wasn’t} و{weren’t}، وللسؤال: {Were there cars fifty years ago?}'],
 rule:'{I / he / she / it} ← {was} · {you / we / they} ← {were}',
 gen:S([['أي جملة تقارن بين الماضي والحاضر؟','Life was simple then. Now it is busy.',['Life is simple then.','Life were simple then.','Life was busy now.'],['{then} للماضي مع {was}، و{now} للحاضر مع {is}.']]],[gWas],.8)});
A(15,'الماضي والحاضر: كلمات الوقت',{
 idea:['كلمات الماضي: {then} في ذلك الوقت، {in the past} في الماضي، {years ago} قبل سنوات.','كلمات الحاضر: {now} الآن، {today} اليوم، {these days} هذه الأيام.','{There was / There were} لما كان موجودًا: {There were no phones then.}'],
 rule:'ماضٍ: {then / ago / in the past} · حاضر: {now / today}',
 gen:S([
  [F('Fifty years ago, there ___ no computers.'),'were',['was','are','is'],['{computers} جمع، والزمن ماضٍ.']],
  [F('These days, people ___ phones everywhere.'),'use',['used','was using','uses'],['{These days} حاضر، و{people} جمع.']],
  ['ما معنى {in the past}؟','في الماضي',['في المستقبل','الآن','آخر مرة'],['{past} الماضي.']],
  [F('My grandfather’s house ___ very small.'),'was',['were','are','be'],['حديث عن الماضي، والفاعل مفرد.']]
 ])});

/* ===== الوحدة ١٦ ===== */
A(16,'الماضي البسيط: الأفعال المنتظمة',{
 idea:['نتحدث عما فعلناه في الماضي بإضافة {ed}: {I visited my aunt last week.}','{last week} الأسبوع الماضي، {yesterday} أمس، {last night} البارحة.','الفعل المنتهي بـ {e} نضيف له {d}: {dance ← danced}، والمنتهي بـ {y} بعد ساكن: {study ← studied}.'],
 rule:'الفعل + {ed} · {e ← ed} · {y ← ied}',
 gen:S([],[gEd])});
A(16,`الأفعال الشاذة و ${E('Did')}`,{
 idea:['بعض الأفعال يتغير شكلها في الماضي: {go ← went}، {eat ← ate}، {see ← saw}، {have ← had}.','نسأل بـ {Did} ثم الفعل الأصلي: {What did you do last week? I went to the beach.}','النفي بـ {didn’t}: {I didn’t watch TV.}'],
 rule:'{Did} + الفاعل + الفعل الأصلي · {didn’t} + الفعل الأصلي',
 gen:S([
  ['أي سؤال صحيح؟','What did you do yesterday?',['What did you did yesterday?','What you did yesterday?','What do you did yesterday?'],['{did} ثم الفعل الأصلي {do}.']],
  ['ما الجواب القصير لـ {Did she call you?} بالإثبات؟','Yes, she did.',['Yes, she called.','Yes, she does.','Yes, she was.'],['السؤال بـ {Did}، فالجواب {did}.']]
 ],[gIrr],.75)});
/* shared with other grades */
Object.assign(window.ENG,{gJob,gTime,gPlace,gCan,gGoing,JOBS,PLC});
}
