/* اللغة الإنجليزية · الصف الثالث المتوسط · الفصل الدراسي الأول (Super Goal 3، الوحدات ١ إلى ٦)
   عناوين الوحدات على ترتيب كتاب وزارة التعليم ١٤٤٧، والشرح والأمثلة والأسئلة مكتوبة خصيصًا لسهالات. */
{
const {E,A,Q,S,F,rnd,mix,IRR,AR}=window.ENG;
grade('enm3');
chapter(1,E('Lifestyles'),'أنماط الحياة');
chapter(2,E('Life Stories'),'قصص الحياة');
chapter(3,E('When Are You Traveling?'),'متى ستسافر؟');
chapter(4,E('What Do I Need to Buy?'),'ماذا أحتاج أن أشتري؟');
chapter(5,E('Since When?'),'منذ متى؟');
chapter(6,E('Do You Know Where It Is?'),'هل تعرف أين هو؟');

const PP={go:'gone',eat:'eaten',see:'seen',have:'had',make:'made',take:'taken',write:'written',buy:'bought',drink:'drunk',swim:'swum',fly:'flown',break:'broken',speak:'spoken',know:'known',give:'given',do:'done',be:'been',meet:'met',read:'read',win:'won',lose:'lost',ride:'ridden',teach:'taught',find:'found',live:'lived',work:'worked',study:'studied',visit:'visited',play:'played'};
const gPP=()=>{ const v=rnd(Object.keys(PP)), c=PP[v], w=mix([IRR[v]||v+'ed',v+'ed',v+'en',v]).filter(x=>x!==c);
  return Q(`ما التصريف الثالث (اسم المفعول) للفعل {${v}}${AR[v]?' ('+AR[v]+')':''}؟`,c,w,[IRR[v]&&IRR[v]!==c?`ماضي {${v}} هو {${IRR[v]}}، لكن التصريف الثالث مختلف: {${c}}.`:`التصريف الثالث هنا {${c}}.`,`نستعمله مع {have / has}: {I have ${c}…}`]); };
const gForSince=()=>{ const it=rnd([['2015','since'],['three years','for'],['last summer','since'],['a long time','for'],['Monday','since'],['two hours','for'],['I was ten','since'],['ten minutes','for'],['January','since'],['a week','for']]), s=rnd(['I have lived here','She has worked there','We have known them','He has studied English','They have been friends']);
  return Q(F(`${s} ___ ${it[0]}.`),it[1],[it[1]==='for'?'since':'for','ago','from'],[it[1]==='for'?`{${it[0]}} مدة زمنية، فنستعمل {for}.`:`{${it[0]}} نقطة بداية في الزمن، فنستعمل {since}.`]); };
const gHasHave=()=>{ const sg=Math.random()<.5, s=sg?rnd(['She','He','My father','Reem']):rnd(['I','We','They','You']), v=rnd(['visited Makkah','finished the project','seen that movie','eaten sushi','been to Egypt','written the email']), c=sg?'has':'have';
  return Q(F(`${s} ___ ${v}.`),c,[sg?'have':'has','is','did'],[`المضارع التام: {have / has} + التصريف الثالث.`,sg?`مع {${s}} نستعمل {has}.`:`مع {${s}} نستعمل {have}.`]); };
const gQuant=()=>{ const it=rnd([['friends',1],['money',0],['time',0],['apples',1],['milk',0],['books',1],['homework',0],['people',1],['sugar',0],['questions',1]]), t=rnd(['few','much']);
  if(t==='few') return Q(F(`There are only a ___ ${it[1]?it[0]:'cars'} in the street.`),'few',['little','much','lot'],['الاسم بعد الفراغ جمع معدود.','مع المعدود نقول {a few} قليل من.']);
  return Q(F(`How ___ ${it[0]} ${it[1]?'are':'is'} there?`),it[1]?'many':'much',[it[1]?'much':'many','lot','few'],[it[1]?`{${it[0]}} معدود، فنسأل بـ {How many}.`:`{${it[0]}} غير معدود، فنسأل بـ {How much}.`]); };

/* ===== الوحدة ١ ===== */
A(1,'المضارع البسيط والمضارع المستمر',{
 idea:['المضارع البسيط للعادات والحقائق: {She usually walks to work.}','المضارع المستمر لما يحدث الآن أو هذه الفترة: {She is taking the bus this week.}','كلمات البسيط: {usually, every day, often}. وكلمات المستمر: {now, at the moment, this week, these days}.'],
 rule:'عادة ← الفعل (+{s}) · الآن ← {am / is / are} + {ing}',
 gen:S([
  [F('My brother ___ basketball every Friday.'),'plays',['is playing','play','playing'],['{every Friday} عادة، فنستعمل المضارع البسيط.']],
  [F('Be quiet! The baby ___.'),'is sleeping',['sleeps','sleep','slept'],['{Be quiet!} يدل على الآن.']],
  [F('These days, I ___ a lot of exercise.'),'am doing',['do','does','did'],['{These days} فترة مؤقتة الآن، فنستعمل المستمر.']],
  [F('People in Japan ___ a lot of fish.'),'eat',['are eating','eats','eating'],['حقيقة عامة عن نمط حياة، فنستعمل البسيط.']],
  [F('Where’s Dad? He ___ in the garden.'),'is working',['works','work','worked'],['السؤال عن الآن.']]
 ])});
A(1,'أفعال الحالة',{
 idea:['بعض الأفعال تصف حالة أو شعورًا لا حركة، ولا تأتي عادة في المضارع المستمر.','منها: {like, love, hate, want, need, know, understand, believe, own, prefer}.','نقول: {I know the answer.} ولا نقول {I am knowing}، ونقول: {She wants a new phone.}'],
 rule:'{know / want / like / need} ← المضارع البسيط حتى مع {now}',
 gen:S([
  [F('I ___ the answer now.'),'know',['am knowing','knowing','knows'],['{know} فعل حالة، فلا يأتي مع {ing}.']],
  [F('She ___ a glass of water.'),'wants',['is wanting','want','wanting'],['{want} فعل حالة.']],
  ['أي جملة صحيحة؟','Do you understand the lesson?',['Are you understanding the lesson?','Do you understanding the lesson?','Are you understand the lesson?'],['{understand} فعل حالة، فنسأل بـ {Do}.']],
  [F('They ___ a big farm.'),'own',['are owning','owns','owning'],['{own} يملك، فعل حالة.']],
  ['أي فعل من أفعال الحالة؟','believe',['run','write','cook'],['{believe} يصف حالة في الذهن.']]
 ])});
A(1,'مفردات نمط الحياة',{
 idea:['{healthy} صحي، {stressful} مرهق، {routine} روتين، {balance} توازن، {habit} عادة.','{work out} يتمرّن، {stay up late} يسهر، {eat out} يأكل خارج البيت.','نسأل: {How do you stay healthy?} كيف تحافظ على صحتك؟'],
 rule:'{healthy} · {habit} · {work out} · {stay up late}',
 gen:S([
  ['ما معنى {stay up late}؟','يسهر',['يستيقظ مبكرًا','ينام مبكرًا','يتأخر عن العمل'],['{stay up late} يبقى مستيقظًا إلى وقت متأخر.']],
  ['ما معنى {habit}؟','عادة',['هواية','رغبة','مكان'],['{habit} عادة نكررها.']],
  ['ما معنى {stressful}؟','مُرهق ومسبب للضغط',['مريح','ممتع','سهل'],['{stress} ضغط، و{stressful} مسبب للضغط.']],
  ['أي عادة صحية؟','I work out three times a week.',['I stay up late every night.','I never drink water.','I eat fast food every day.'],['{work out} يتمرّن.']]
 ])});

/* ===== الوحدة ٢ ===== */
A(2,'الماضي البسيط والماضي المستمر',{
 idea:['الماضي المستمر يصف حدثًا كان مستمرًا في لحظة من الماضي: {I was reading at nine o’clock.}','يتكون من {was / were} + الفعل مع {ing}.','نجمع بينه وبين الماضي البسيط: الحدث الطويل بالمستمر، والقصير الذي قطعه بالبسيط: {I was walking when it started to rain.}'],
 rule:'{was / were} + {ing} ← حدث طويل · ماضٍ بسيط ← حدث قصير',
 gen:S([
  [F('She ___ TV when the phone rang.'),'was watching',['watched','is watching','were watching'],['المشاهدة حدث طويل، والرنين قطعها.','{She} ← {was watching}.']],
  [F('They were playing football when it ___ to rain.'),'started',['was starting','starts','start'],['بدء المطر حدث قصير، فنستعمل الماضي البسيط.']],
  [F('What ___ you doing at 8 p.m. yesterday?'),'were',['was','did','are'],['{you} ← {were}.']],
  [F('I ___ dinner when my friend arrived.'),'was cooking',['cooked','am cooking','were cooking'],['الطبخ كان مستمرًا، و{I} ← {was}.']]
 ])});
A(2,`${E('when')} و ${E('while')}`,{
 idea:['{while} تعني «بينما» ويأتي بعدها غالبًا الماضي المستمر: {While I was studying, my brother called.}','{when} تعني «عندما» ويأتي بعدها غالبًا الماضي البسيط: {I was studying when my brother called.}','ونستعمل {while} لحدثين طويلين معًا: {While Mom was cooking, Dad was reading.}'],
 rule:'{while} + ماضٍ مستمر · {when} + ماضٍ بسيط',
 gen:S([
  [F('___ we were driving, we saw an accident.'),'While',['When','So','Because'],['بعد الفراغ ماضٍ مستمر {were driving}.']],
  [F('He was sleeping ___ the alarm rang.'),'when',['while','during','so'],['بعد الفراغ ماضٍ بسيط {rang}.']],
  [F('___ I was reading, my sister was drawing.'),'While',['When','Then','So'],['حدثان طويلان في الوقت نفسه.']],
  ['ما معنى {while}؟','بينما',['عندما','لذلك','بعد'],['{while} بينما.']]
 ])});
A(2,'سرد قصة الحياة',{
 idea:['نستعمل الماضي البسيط لسرد سيرة شخص: {He was born in 1990. He grew up in Taif.}','كلمات الترتيب: {first} أولًا، {then} ثم، {after that} بعد ذلك، {later} لاحقًا، {finally} أخيرًا.','{be born} يولد، {grow up} ينشأ، {graduate} يتخرج، {get married} يتزوج.'],
 rule:'{first} ← {then} ← {after that} ← {finally}',
 gen:S([
  ['ما معنى {grow up}؟','ينشأ ويكبر',['يتخرج','يولد','يتقاعد'],['{grow up} يكبر وينشأ في مكان.']],
  [F('Ibn Battuta ___ born in Morocco.'),'was',['is','were','did'],['{be born} في الماضي: {was born}.']],
  ['أي كلمة تأتي في نهاية القصة؟','Finally',['First','Then','Next'],['{Finally} أخيرًا.']],
  ['ما ماضي الفعل {grow}؟','grew',['growed','grown','grows'],['{grow} شاذ: {grew}.']],
  ['ما معنى {graduate}؟','يتخرج',['يتعلم','يدرّس','يُعيَّن'],['{graduate from university} يتخرج من الجامعة.']]
 ])});

/* ===== الوحدة ٣ ===== */
A(3,'طرق التعبير عن المستقبل',{
 idea:['{will} للقرار السريع وقت الكلام، أو للتوقع: {I’ll help you.}، {It will be hot tomorrow.}','{be going to} للخطة التي قررناها من قبل، أو لتوقع له دليل: {I’m going to visit Abha.}، {Look at the clouds. It’s going to rain.}','المضارع المستمر لموعد مرتّب: {We are flying to Dubai on Sunday.}'],
 rule:'قرار فوري ← {will} · خطة ← {going to} · موعد مرتّب ← {am/is/are + ing}',
 gen:S([
  [F('The phone is ringing. I ___ answer it.'),'will',['am going to','am answering','answer'],['قرار اتخذناه الآن، فنستعمل {will}.']],
  [F('We bought the tickets. We ___ travel next month.'),'are going to',['will','travel','are travel'],['خطة مقررة مسبقًا.']],
  [F('Look at those dark clouds! It ___ rain.'),'is going to',['will','rains','is raining to'],['توقع عليه دليل نراه.']],
  [F('When ___ you traveling? On Thursday.'),'are',['do','will','is'],['المضارع المستمر لموعد مرتّب: {When are you traveling?}']],
  ['ما اختصار {I will}؟','I’ll',['I’d','Ill','I’m'],['{I will} ← {I’ll}.']]
 ])});
A(3,'مفردات السفر',{
 idea:['{book a flight} يحجز رحلة، {check in} يسجّل الوصول، {boarding pass} بطاقة صعود الطائرة، {gate} البوابة.','{departure} المغادرة، {arrival} الوصول، {delay} تأخير، {round trip} ذهاب وعودة، {one-way} ذهاب فقط.','{itinerary} برنامج الرحلة، {destination} الوجهة.'],
 rule:'{departure ↔ arrival} · {boarding pass} · {gate} · {delay}',
 gen:S([
  ['ما معنى {departure}؟','المغادرة',['الوصول','الحجز','التأخير'],['{departure} مغادرة، وعكسها {arrival}.']],
  ['ما معنى {destination}؟','الوجهة المقصودة',['المطار','التذكرة','الحقيبة'],['{destination} المكان الذي نسافر إليه.']],
  ['ماذا نحتاج لصعود الطائرة؟','a boarding pass',['a gate','a delay','a receipt'],['{boarding pass} بطاقة صعود الطائرة.']],
  ['تذكرة ذهاب وعودة بالإنجليزي:','round trip',['one-way','return gate','double ticket'],['{round trip} ذهاب وعودة.']],
  ['ما معنى {The flight is delayed.}؟','الرحلة متأخرة',['الرحلة ملغاة','الرحلة ممتلئة','الرحلة وصلت'],['{delayed} متأخر.']]
 ])});

/* ===== الوحدة ٤ ===== */
A(4,'عبارات الكمية',{
 idea:['مع المعدود الجمع: {many} كثير، {a few} قليل، {How many}. ومع غير المعدود: {much} كثير، {a little} قليل، {How much}.','{a lot of} و{lots of} تصلح للنوعين: {a lot of eggs}، {a lot of milk}.','{too many} و{too much} أكثر من اللازم: {too many people}، {too much sugar}.'],
 rule:'معدود ← {many / a few} · غير معدود ← {much / a little} · الاثنان ← {a lot of}',
 gen:S([
  [F('We need a ___ milk for the cake.'),'little',['few','many','lot'],['{milk} غير معدود، و«قليل» = {a little}.']],
  [F('There are too ___ cars on the road.'),'many',['much','little','few of'],['{cars} معدود، فنقول {too many}.']],
  [F('Don’t put too ___ salt in the soup.'),'much',['many','few','lots'],['{salt} غير معدود.']],
  ['أي عبارة تصلح مع المعدود وغير المعدود؟','a lot of',['many','much','a few'],['{a lot of} للنوعين.']]
 ],[gQuant],.6)});
A(4,'قائمة التسوق',{
 idea:['نكتب قائمة: {shopping list}، ونقول: {We need some flour and a dozen eggs.}','وحدات: {a kilo of} كيلو، {a dozen} دزينة (١٢)، {a can of} علبة معدنية، {a jar of} برطمان، {a carton of} كرتون.','نسأل البائع: {How much does it cost?} كم سعره؟'],
 rule:'{a kilo of} · {a dozen} · {a can of} · {a jar of} · {a carton of}',
 gen:S([
  ['كم عدد {a dozen}؟','١٢',['١٠','٦','٢٠'],['{a dozen} اثنا عشر.']],
  ['أي عبارة صحيحة؟','a jar of honey',['a dozen of honey','a slice of honey','a loaf of honey'],['العسل يكون في برطمان: {a jar of honey}.']],
  ['ماذا نقول للعصير المعبّأ في علبة ورقية؟','a carton of juice',['a can of juice paper','a kilo of juice','a jar juice'],['{carton} علبة ورقية.']],
  ['ما معنى {How much does it cost?}؟','كم سعره؟',['كم وزنه؟','كم عدده؟','متى يصل؟'],['{cost} يكلّف.']],
  [F('I need a ___ of tomatoes.'),'kilo',['dozen of','jar','carton'],['الطماطم توزن: {a kilo of tomatoes}.']]
 ])});

/* ===== الوحدة ٥ ===== */
A(5,'المضارع التام',{
 idea:['المضارع التام يربط الماضي بالحاضر: حدث بدأ في الماضي وما زال، أو تجربة في حياتنا.','يتكون من {have / has} + التصريف الثالث للفعل: {I have lived here for five years.}','للسؤال: {Have you ever been to Egypt?}، وللنفي: {She hasn’t finished yet.}'],
 rule:'{have / has} + التصريف الثالث',
 gen:S([],[gHasHave,gPP])});
A(5,`${E('for')} و ${E('since')}`,{
 idea:['{for} مع المدة الزمنية: {for two years}، {for a long time}.','{since} مع نقطة بداية: {since 2018}، {since Monday}، {since I was a child}.','ونسأل عن المدة بـ {How long}: {How long have you known her? Since 2020.}'],
 rule:'{for} ← مدة · {since} ← نقطة بداية · {How long …?}',
 gen:S([['ما الجواب المناسب لـ {Since when have you lived here?}','Since 2019.',['For 2019.','Two years ago since.','In 2019 for.'],['{Since when} منذ متى، ونجيب بنقطة بداية.']]],[gForSince],.85)});

/* ===== الوحدة ٦ ===== */
A(6,'الأسئلة غير المباشرة',{
 idea:['السؤال غير المباشر أكثر أدبًا، ويبدأ بعبارة مثل: {Do you know …?}، {Can you tell me …?}','بعد العبارة يأتي الفاعل ثم الفعل كترتيب الجملة العادية: {Where is the bank?} ← {Do you know where the bank is?}','ونحذف {do / does / did}: {What time does it open?} ← {Can you tell me what time it opens?}'],
 rule:'{Do you know} + أداة الاستفهام + الفاعل + الفعل',
 gen:S([
  ['أي سؤال غير مباشر صحيح؟','Do you know where the museum is?',['Do you know where is the museum?','Do you know where does the museum is?','Do you know the museum where is?'],['بعد أداة الاستفهام: الفاعل {the museum} ثم الفعل {is}.']],
  ['حوّل {What time is it?} إلى سؤال غير مباشر:','Can you tell me what time it is?',['Can you tell me what time is it?','Can you tell me it is what time?','Can you tell what time me is it?'],['الفاعل {it} ثم الفعل {is}.']],
  ['أي سؤال صحيح؟','Do you know when the train leaves?',['Do you know when does the train leave?','Do you know when the train does leave?','Do you know when leaves the train?'],['نحذف {does} ونضيف {s} للفعل: {leaves}.']],
  ['حوّل {Where did she go?} إلى سؤال غير مباشر:','Do you know where she went?',['Do you know where did she go?','Do you know where she did go?','Do you know where she go?'],['نحذف {did} ونضع الفعل في الماضي: {went}.']],
  ['إذا كان السؤال بنعم أو لا، ماذا نضيف؟','if',['that','what','so'],['{Is it open?} ← {Do you know if it is open?}']]
 ])});
A(6,'السؤال عن الاتجاهات',{
 idea:['نسأل: {Excuse me, can you tell me how to get to the station?}','نجيب: {Go straight.} امشِ مستقيمًا، {Turn left / right.} انعطف يسارًا أو يمينًا، {It’s on the corner.} عند الزاوية.','{across from} مقابل، {next to} بجانب، {between} بين، {block} شارع واحد بين تقاطعين.'],
 rule:'{go straight} · {turn left / right} · {across from} · {on the corner}',
 gen:S([
  ['ما معنى {across from the bank}؟','مقابل البنك',['خلف البنك','داخل البنك','بعيدًا عن البنك'],['{across from} مقابل.']],
  ['ما معنى {Turn right at the traffic light.}؟','انعطف يمينًا عند الإشارة',['انعطف يسارًا عند الإشارة','قف عند الإشارة','امشِ مستقيمًا بعد الإشارة'],['{turn right} انعطف يمينًا.']],
  ['ما معنى {Go straight for two blocks.}؟','امشِ مستقيمًا مسافة شارعين',['انعطف مرتين','توقف بعد شارعين','ارجع للخلف'],['{go straight} امشِ مستقيمًا، و{block} المسافة بين تقاطعين.']],
  ['كيف نبدأ سؤال الغريب بأدب؟','Excuse me, …',['Hey you, …','Give me …','Tell me now …'],['{Excuse me} لو سمحت.']]
 ])});
}
