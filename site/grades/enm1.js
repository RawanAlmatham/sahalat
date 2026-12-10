/* اللغة الإنجليزية · الصف الأول المتوسط · الفصل الدراسي الأول (Super Goal 1، الوحدات ١ إلى ٨)
   عناوين الوحدات على ترتيب كتاب وزارة التعليم ١٤٤٧، والشرح والأمثلة والأسئلة مكتوبة خصيصًا لسهالات. */
{
const {E,A,Q,S,F,rnd,mix,gBe,gBeQ,gProg,gIng}=window.ENG;
grade('enm1');
chapter(1,E('Good Morning'),'صباح الخير');
chapter(2,E('What Day Is Today?'),'ما اليوم؟');
chapter(3,E('What’s That?'),'ما ذلك؟');
chapter(4,E('Around the World'),'حول العالم');
chapter(5,E('Families, Families'),'العائلات');
chapter(6,E('Is There a View?'),'هل يوجد منظر؟');
chapter(7,E('Where Do You Live?'),'أين تسكن؟');
chapter(8,E('What Are You Doing?'),'ماذا تفعل؟');

const DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], DAR=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
const gDay=()=>{ const i=Math.floor(Math.random()*7); return Math.random()<.5
  ? Q(`ما اليوم الذي يأتي بعد {${DAYS[i]}}؟`,DAYS[(i+1)%7],[DAYS[(i+2)%7],DAYS[(i+6)%7],DAYS[(i+3)%7]],[`{${DAYS[i]}} يوم ${DAR[i]}.`,`بعده ${DAR[(i+1)%7]}: {${DAYS[(i+1)%7]}}.`])
  : Q(`ما اسم يوم ${DAR[i]} بالإنجليزي؟`,DAYS[i],mix(DAYS.filter(d=>d!==DAYS[i])).slice(0,3),[`${DAR[i]} = {${DAYS[i]}}.`,'أيام الأسبوع في الإنجليزي تبدأ دائمًا بحرف كبير.']); };
const gMon=()=>{ const i=Math.floor(Math.random()*12); return Q(`ما الشهر الذي يأتي بعد {${MON[i]}}؟`,MON[(i+1)%12],[MON[(i+2)%12],MON[(i+11)%12],MON[(i+6)%12]],[`ترتيب الشهور: {${MON[i]}} ثم {${MON[(i+1)%12]}}.`]); };
const ORD=[['first','1st'],['second','2nd'],['third','3rd'],['fourth','4th'],['fifth','5th'],['sixth','6th'],['seventh','7th'],['eighth','8th'],['ninth','9th'],['tenth','10th'],['twelfth','12th'],['twentieth','20th']];
const ORDAR=['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع','العاشر','الثاني عشر','العشرون'];
const gOrd=()=>{ const i=Math.floor(Math.random()*ORD.length); return Q(`كيف نكتب العدد الترتيبي «${ORDAR[i]}» بالإنجليزي؟`,ORD[i][0],mix(ORD.filter((_,k)=>k!==i).map(o=>o[0])).slice(0,2).concat([['one','two','three','four','five','six','seven','eight','nine','ten','twelve','twenty'][i]]),[`العدد الترتيبي يدل على الترتيب لا على الكمية.`,`${ORDAR[i]} = {${ORD[i][0]}}، ونختصره {${ORD[i][1]}}.`]); };
const NOUNS=[['book','books'],['box','boxes'],['watch','watches'],['baby','babies'],['bus','buses'],['pen','pens'],['dish','dishes'],['city','cities'],['key','keys'],['child','children'],['man','men'],['woman','women'],['tooth','teeth'],['foot','feet'],['potato','potatoes'],['knife','knives']];
const gPl=()=>{ const [s,p]=rnd(NOUNS), w=[s+'s',s+'es',s.replace(/y$/,'ies'),s+'ies'].filter(x=>x!==p&&x!==s);
  const why=/^(child|man|woman|tooth|foot)$/.test(s)?`{${s}} جمعه شاذ ونحفظه: {${p}}.`:s==='knife'?'{knife} ينتهي بـ {fe}، فتصبح {ves}.':/[^aeiou]y$/.test(s)?`{${s}} ينتهي بـ {y} بعد ساكن، فنحذفها ونضيف {ies}.`:/(s|x|ch|sh|o)$/.test(s)?`{${s}} ينتهي بـ {s, x, ch, sh, o}، فنضيف {es}.`:'نضيف {s} مباشرة.';
  return Q(`ما جمع {${s}}؟`,p,mix(w).slice(0,3),[why]); };
const gAn=()=>{ const w=rnd(['apple','egg','orange','umbrella','eraser','hour','ice cream','book','car','pen','university','window','uncle','animal','house']), an=/^(apple|egg|orange|umbrella|eraser|hour|ice cream|uncle|animal)$/.test(w);
  return Q(F(`This is ___ ${w}.`),an?'an':'a',[an?'a':'an','the two'],[an?(w==='hour'?'{hour} تبدأ بحرف {h} لا يُنطق، فصوتها الأول حرف علة: {an hour}.':`{${w}} تبدأ بصوت حرف علة، فنستعمل {an}.`):(w==='university'?'{university} تبدأ بصوت {you}، وهو ليس صوت حرف علة: {a university}.':`{${w}} تبدأ بصوت ساكن، فنستعمل {a}.`)]); };
const C=[['Saudi Arabia','Saudi','السعودية'],['Egypt','Egyptian','مصر'],['Japan','Japanese','اليابان'],['China','Chinese','الصين'],['Brazil','Brazilian','البرازيل'],['the UK','British','بريطانيا'],['the USA','American','أمريكا'],['France','French','فرنسا'],['Spain','Spanish','إسبانيا'],['Turkey','Turkish','تركيا'],['Mexico','Mexican','المكسيك'],['Korea','Korean','كوريا'],['Italy','Italian','إيطاليا']];
const gNat=()=>{ const [c,n,a]=rnd(C); return Q(F(`Kenji is from Japan. He’s Japanese. Lucas is from ${c}. He’s ___.`.replace('Lucas is from the','Lucas is from the')),n,mix(C.filter(x=>x[1]!==n).map(x=>x[1])).slice(0,3),[`${a} = {${c}}.`,`والجنسية منها {${n}}.`]); };
const gHas=()=>{ const sg=Math.random()<.55, s=sg?rnd(['He','She','My uncle','Noura','Our teacher']):rnd(['I','We','They','You','My cousins']), o=rnd(['two brothers','a big family','three sisters','a new bike','a cat','blue eyes']), c=sg?'has':'have';
  return Q(F(`${s} ___ ${o}.`),c,[sg?'have':'has','is','are'],[sg?`الفاعل {${s}} مفرد غائب، فنستعمل {has}.`:`مع {${s}} نستعمل {have}.`,`{have/has} تعني يملك أو عنده.`]); };
const gThereIs=()=>{ const it=rnd([['a sofa','is'],['two beds','are'],['a big window','is'],['some chairs','are'],['a lamp','is'],['three rooms','are'],['a garden','is'],['many books','are']]), pl=rnd(['in the living room','in my bedroom','in the house','next to the door']);
  return Q(F(`There ___ ${it[0]} ${pl}.`),it[1],[it[1]==='is'?'are':'is','am','be'],[`الاسم بعد الفراغ {${it[0]}}.`,it[1]==='is'?'مفرد، فنقول {There is}.':'جمع، فنقول {There are}.']); };
const SPV=[['live','in a flat'],['go','to school by bus'],['like','pizza'],['play','football'],['eat','dates'],['speak','Arabic']];
const gSP=()=>{ const s=rnd(['I','You','We','They','My friends']), [v,o]=rnd(SPV); return Q(F(`${s} ___ ${o}.`),v,[v+(/(o|sh|ch|s|x)$/.test(v)?'es':'s'),v+'ing','are '+v],[`مع {${s}} يبقى الفعل في المضارع البسيط كما هو بلا {s}.`,`الجملة: {${s} ${v} ${o}.}`]); };

/* ===== الوحدة ١ ===== */
A(1,'التحية والتعارف',{
 idea:['نحيّي الناس حسب الوقت: {Good morning} صباح الخير، {Good afternoon} مساء الخير بعد الظهر، {Good evening} مساء الخير ليلًا.','نعرّف بأنفسنا: {My name is Sara.} أو {I’m Sara.}، ونسأل: {What’s your name?}','وعند التعارف نقول: {Nice to meet you.} تشرفت بمعرفتك، فيرد الآخر: {Nice to meet you, too.}'],
 rule:'{Hello / Hi} · {Good morning} · {What’s your name?} ← {My name is …}',
 gen:S([
  ['الوقت الساعة الثامنة صباحًا. ماذا نقول؟','Good morning.',['Good evening.','Good night.','Goodbye.'],['في الصباح نقول {Good morning}.']],
  ['ما الرد المناسب على {Nice to meet you.}؟','Nice to meet you, too.',['I’m fine, thanks.','Good night.','Yes, I am.'],['نرد بالعبارة نفسها ونضيف {too} أيضًا.']],
  ['ما الرد المناسب على {How are you?}؟','I’m fine, thank you.',['My name is Ali.','I’m twelve.','Nice to meet you.'],['{How are you?} سؤال عن الحال.','الجواب: {I’m fine, thank you.}']],
  ['ماذا نقول عند الوداع؟','Goodbye. See you later.',['Good morning.','Nice to meet you.','How are you?'],['{Goodbye} مع السلامة، و{See you later} أراك لاحقًا.']],
  ['ما معنى {Good night}؟','تصبح على خير',['مساء الخير','صباح الخير','أهلًا'],['{Good night} نقولها قبل النوم أو عند الوداع ليلًا.']]
 ])});
A(1,`الضمائر وفعل الكينونة ${E('am / is / are')}`,{
 idea:['ضمائر الفاعل: {I} أنا، {you} أنت أو أنتم، {he} هو، {she} هي، {it} لغير العاقل، {we} نحن، {they} هم.','بعد كل ضمير فعل الكينونة المناسب: {I am}، {he is}، {they are}.','ونختصرها في الكلام: {I’m}، {you’re}، {he’s}، {she’s}، {we’re}، {they’re}.'],
 rule:'{I’m} · {he’s / she’s / it’s} · {you’re / we’re / they’re}',
 gen:S([
  ['ما اختصار {they are}؟','they’re',['their','there','they’s'],['نحذف {a} ونضع الفاصلة العليا: {they’re}.']],
  ['أي ضمير نستعمله للحديث عن قطة؟','it',['he','she','they'],['للحيوان والشيء المفرد نستعمل {it}.']],
  ['أي ضمير يعني «نحن»؟','we',['they','you','us'],['نحن = {we}.']]
 ],[gBe],.6)});

/* ===== الوحدة ٢ ===== */
A(2,'أيام الأسبوع',{
 idea:['أيام الأسبوع: {Sunday} الأحد، {Monday} الاثنين، {Tuesday} الثلاثاء، {Wednesday} الأربعاء، {Thursday} الخميس، {Friday} الجمعة، {Saturday} السبت.','نسأل عن اليوم: {What day is today?} فنجيب: {It’s Monday.}','أسماء الأيام في الإنجليزي تبدأ دائمًا بحرف كبير.'],
 rule:'{What day is today?} ← {It’s …day.}',
 gen:S([],[gDay])});
A(2,'الشهور والأعداد الترتيبية',{
 idea:['الشهور الميلادية: {January, February, March, April, May, June, July, August, September, October, November, December}.','الأعداد الترتيبية تدل على الترتيب: {first} الأول، {second} الثاني، {third} الثالث، ثم نضيف {th}: {fourth, fifth, tenth}.','نكتب التاريخ هكذا: {March 5th}، ونقول: {It’s the fifth of March.}'],
 rule:'{1st first} · {2nd second} · {3rd third} · {4th fourth}',
 gen:S([['ما ترتيب شهر {June} في السنة؟','السادس',['الخامس','السابع','الرابع'],['{January} الأول ... {June} السادس.']]],[gMon,gOrd],.9)});
A(2,`حروف الجر للوقت ${E('on / in / at')}`,{
 idea:['{on} مع الأيام والتواريخ: {on Monday}، {on May 3rd}.','{in} مع الشهور والسنوات والفصول: {in June}، {in 2025}، {in winter}.','{at} مع الساعة: {at seven o’clock}، و{at night}.'],
 rule:'{on} يوم · {in} شهر وسنة · {at} ساعة',
 gen:S([
  [F('My birthday is ___ October.'),'in',['on','at','to'],['{October} شهر، فنستعمل {in}.']],
  [F('We have English ___ Sunday.'),'on',['in','at','by'],['{Sunday} يوم، فنستعمل {on}.']],
  [F('The class starts ___ eight o’clock.'),'at',['on','in','for'],['الساعة تأخذ {at}.']],
  [F('It’s cold ___ winter.'),'in',['on','at','by'],['الفصول تأخذ {in}.']],
  [F('The party is ___ July 15th.'),'on',['in','at','of'],['التاريخ بيوم محدد يأخذ {on}.']]
 ])});

/* ===== الوحدة ٣ ===== */
A(3,`${E('this / that / these / those')}`,{
 idea:['{this} هذا أو هذه (مفرد قريب)، {that} ذلك أو تلك (مفرد بعيد).','{these} هؤلاء أو هذه (جمع قريب)، {those} أولئك أو تلك (جمع بعيد).','نسأل: {What’s this?} فنجيب: {It’s a pen.}، ونسأل: {What are these?} فنجيب: {They’re keys.}'],
 rule:'قريب: {this} مفرد · {these} جمع · بعيد: {that} مفرد · {those} جمع',
 gen:S([
  [F('___ is my bag here.'),'This',['These','Those','They'],['مفرد قريب ({here} هنا).']],
  [F('Look at ___ birds in the sky!'),'those',['this','that','these'],['الطيور جمع وبعيدة في السماء.']],
  [F('What are ___? They’re my new shoes.'),'these',['this','that','it'],['الجواب {They’re} جمع، والحذاء قريب.']],
  [F('Is ___ your car over there?'),'that',['this','these','those'],['{over there} بعيد، و{car} مفرد.']],
  ['ما الجواب المناسب لـ {What’s this?}؟','It’s an eraser.',['They’re erasers.','Yes, it is.','This an eraser.'],['السؤال عن مفرد، فالجواب {It’s …}.']]
 ])});
A(3,`أداتا النكرة ${E('a / an')}`,{
 idea:['نستعمل {a} أو {an} مع الاسم المفرد المعدود.','{a} قبل الكلمة التي تبدأ بصوت ساكن: {a book}، {a car}.','{an} قبل الكلمة التي تبدأ بصوت حرف علة {a, e, i, o, u}: {an apple}، {an egg}. والمهم الصوت لا الحرف: {an hour}، {a university}.'],
 rule:'صوت ساكن ← {a} · صوت حرف علة ← {an}',
 gen:S([],[gAn])});
A(3,'جمع الأسماء',{
 idea:['أغلب الأسماء نضيف لها {s}: {pen ← pens}.','إذا انتهى الاسم بـ {s, x, ch, sh, o} نضيف {es}: {box ← boxes}. وإذا انتهى بـ {y} بعد ساكن: {city ← cities}.','وبعض الأسماء جمعها شاذ: {man ← men}، {child ← children}، {tooth ← teeth}، {foot ← feet}.'],
 rule:'{+s} · {+es} · {y ← ies} · شاذ: {child ← children}',
 gen:S([],[gPl])});

/* ===== الوحدة ٤ ===== */
A(4,'الدول والجنسيات',{
 idea:['لكل دولة اسم ولشعبها جنسية: {Saudi Arabia ← Saudi}، {Egypt ← Egyptian}، {Japan ← Japanese}.','نسأل: {Where are you from?} فنجيب: {I’m from Saudi Arabia. I’m Saudi.}','أسماء الدول والجنسيات واللغات تبدأ بحرف كبير.'],
 rule:'{Where are you from?} ← {I’m from …}',
 gen:S([['ما الجواب المناسب لـ {Where is she from?}','She’s from Brazil.',['She’s Brazil.','She from Brazilian.','She is fine.'],['نجيب عن المكان بـ {from} واسم الدولة.']]],[gNat],.8)});
A(4,'صفات الملكية',{
 idea:['صفات الملكية تأتي قبل الاسم: {my} لي، {your} لك، {his} له، {her} لها، {its} لغير العاقل، {our} لنا، {their} لهم.','مثال: {This is my brother. His name is Fahad.}','انتبهوا: {its} للملكية بلا فاصلة، و{it’s} اختصار {it is}.'],
 rule:'{I ← my} · {he ← his} · {she ← her} · {we ← our} · {they ← their}',
 gen:S([
  [F('This is Mona. ___ father is a pilot.'),'Her',['His','She','Its'],['منى أنثى، والملكية قبل {father}.','نستعمل {Her}.']],
  [F('I’m Saleh. ___ name is Saleh.'),'My',['I','Me','Mine'],['قبل الاسم {name} نستعمل {My}.']],
  [F('We love ___ school.'),'our',['we','us','their'],['{We} ← {our}.']],
  [F('The cat is eating ___ food.'),'its',['it’s','his','it'],['ملكية لغير العاقل = {its} بلا فاصلة.']],
  [F('They are my cousins. ___ house is big.'),'Their',['There','They’re','Them'],['ملكية {they} = {Their}.']]
 ])});

/* ===== الوحدة ٥ ===== */
A(5,'أفراد العائلة',{
 idea:['{father} الأب، {mother} الأم، {brother} الأخ، {sister} الأخت، {grandfather} الجد، {grandmother} الجدة.','{uncle} العم أو الخال، {aunt} العمة أو الخالة، {cousin} ابن العم أو الخال وبنتهما.','{parents} الوالدان، و{grandparents} الجد والجدة.'],
 rule:'{father / mother} · {brother / sister} · {uncle / aunt} · {cousin}',
 gen:S([
  ['ما معنى {aunt}؟','العمة أو الخالة',['الجدة','الأخت','ابنة العم'],['{aunt} أخت الأب أو أخت الأم.']],
  ['ابن عمك بالإنجليزي:','cousin',['uncle','nephew','brother'],['ابن العم أو الخال وبنتهما = {cousin}.']],
  ['والد أبيك هو:','grandfather',['uncle','father-in-law','grandson'],['الجد = {grandfather}.']],
  ['ما معنى {parents}؟','الوالدان',['الأقارب','الأجداد','الإخوة'],['{parents} الأب والأم.']],
  ['أي كلمة تعني الأخ؟','brother',['mother','other','sister'],['الأخ = {brother}، والأخت = {sister}.']]
 ])});
A(5,`${E('have / has')} وملكية الاسم بـ ${E('’s')}`,{
 idea:['{have} و{has} تعنيان «عنده»: {I have two sisters.}، و{She has a brother.}','{has} مع {he, she, it}، و{have} مع البقية.','لنقول «أخ علي» نضيف {’s} للاسم: {Ali’s brother}. ونسأل عن العدد: {How many brothers do you have?}'],
 rule:'{I / you / we / they} ← {have} · {he / she / it} ← {has} · {Ali’s bag}',
 gen:S([
  ['كيف نقول «سيارة أبي»؟','my father’s car',['my father car','car my father’s','my car father’s'],['المالك أولًا مع {’s}، ثم الشيء: {my father’s car}.']],
  [F('How many sisters ___ you have?'),'do',['does','are','is'],['مع {you} نسأل بـ {do}.']]
 ],[gHas],.7)});

/* ===== الوحدة ٦ ===== */
A(6,`${E('There is / There are')}`,{
 idea:['نستعمل {There is} لنقول إن شيئًا مفردًا موجود: {There is a lamp in my room.}','و{There are} للجمع: {There are two windows.}','للسؤال: {Is there a view?} هل يوجد منظر؟ ونجيب: {Yes, there is.} أو {No, there isn’t.}'],
 rule:'مفرد ← {There is} · جمع ← {There are} · {Is there …?}',
 gen:S([['ما الجواب القصير لـ {Are there any chairs?} بالإثبات؟','Yes, there are.',['Yes, there is.','Yes, they are.','Yes, it is.'],['السؤال بـ {Are there}، فالجواب {Yes, there are.}']]],[gThereIs],.8)});
A(6,'غرف البيت وأثاثه',{
 idea:['غرف البيت: {kitchen} المطبخ، {bedroom} غرفة النوم، {bathroom} دورة المياه، {living room} غرفة الجلوس، {dining room} غرفة الطعام.','الأثاث: {bed} سرير، {sofa} كنبة، {table} طاولة، {lamp} مصباح، {closet} خزانة ملابس.','{view} منظر نراه من النافذة: {a view of the sea}.'],
 rule:'{kitchen} · {bedroom} · {living room} · {bed} · {sofa} · {lamp}',
 gen:S([
  ['أين نطبخ الطعام؟','kitchen',['bedroom','garage','balcony'],['المطبخ = {kitchen}.']],
  ['ما معنى {closet}؟','خزانة ملابس',['مصباح','سرير','كرسي'],['{closet} مكان نعلّق فيه الملابس.']],
  ['ما معنى {a view of the sea}؟','منظر على البحر',['زيارة للبحر','شاطئ البحر','صورة البحر'],['{view} منظر.']],
  ['أي كلمة تعني غرفة الجلوس؟','living room',['dining room','bathroom','classroom'],['غرفة الجلوس = {living room}.']],
  ['ماذا نضع على الطاولة بجانب السرير لنقرأ ليلًا؟','lamp',['oven','sink','carpet'],['المصباح = {lamp}.']]
 ])});

/* ===== الوحدة ٧ ===== */
A(7,'المضارع البسيط',{
 idea:['المضارع البسيط يصف أشياء نفعلها دائمًا أو حقائق: {I live in Riyadh.}','مع {I, you, we, they} يبقى الفعل كما هو: {We go to school by bus.}','للسؤال: {Where do you live?}، وللنفي: {I don’t live in a house. I live in an apartment.}'],
 rule:'{I / you / we / they} ← الفعل · سؤال: {Do you …?} · نفي: {don’t}',
 gen:S([
  ['ما الجواب المناسب لـ {Where do you live?}','I live in Jeddah.',['I’m live in Jeddah.','I living in Jeddah.','Yes, I do.'],['نستعمل الفعل {live} كما هو مع {I}.']],
  ['أي جملة نفي صحيحة؟','They don’t like fish.',['They doesn’t like fish.','They not like fish.','They don’t likes fish.'],['مع {They} النفي بـ {don’t}، والفعل بلا {s}.']]
 ],[gSP],.6)});
A(7,'العنوان والأرقام الكبيرة',{
 idea:['نسأل عن العنوان: {What’s your address?} وعن رقم الهاتف: {What’s your phone number?}','الأعداد: {twenty} عشرون، {thirty} ثلاثون، {forty} أربعون، {fifty} خمسون، {a hundred} مئة.','{apartment} شقة، {street} شارع، {city} مدينة، {neighborhood} حي.'],
 rule:'{twenty} · {thirty} · {forty} · {fifty} · {a hundred}',
 gen:S([
  ['كيف نكتب العدد ٤٠ بالإنجليزي؟','forty',['fourty','fourteen','four'],['انتبهوا: {forty} بلا {u}، و{fourteen} أربعة عشر.']],
  ['ما معنى {neighborhood}؟','الحي',['الجيران','المدينة','الشارع'],['{neighborhood} الحي الذي نسكن فيه، و{neighbor} الجار.']],
  ['كيف نكتب العدد ١٥ بالإنجليزي؟','fifteen',['fifty','fiveteen','fifth'],['{fifteen} خمسة عشر، و{fifty} خمسون.']],
  ['أي سؤال نسأل به عن العنوان؟','What’s your address?',['Where are you?','How old are you?','What’s your name?'],['العنوان = {address}.']],
  ['ما معنى {apartment}؟','شقة',['بيت كبير','عمارة','غرفة'],['{apartment} شقة داخل عمارة.']]
 ])});

/* ===== الوحدة ٨ ===== */
A(8,'المضارع المستمر',{
 idea:['نستعمل المضارع المستمر لشيء يحدث الآن: {What are you doing? I’m reading.}','يتكون من {am / is / are} مع الفعل مضافًا إليه {ing}.','الفعل المنتهي بـ {e} نحذف منه {e}: {write ← writing}، والقصير مثل {swim} نضاعف آخره: {swimming}.'],
 rule:'{am / is / are} + الفعل + {ing}',
 gen:S([['ما معنى {What are you doing?}؟','ماذا تفعل الآن؟',['ماذا تعمل في وظيفتك؟','ماذا فعلت؟','ماذا تحب أن تفعل؟'],['المضارع المستمر يسأل عن الآن.']]],[gProg,gIng],.85)});
/* shared with other grades */
Object.assign(window.ENG,{gDay,gMon,gOrd,gAn,gPl,gNat,gHas,gThereIs,gSP,DAYS,MON});
}
