/* اللغة الإنجليزية · الصف الثاني المتوسط · الفصل الدراسي الأول (Super Goal 2، الوحدات ١ إلى ٥)
   عناوين الوحدات على ترتيب كتاب وزارة التعليم ١٤٤٧، والشرح والأمثلة والأسئلة مكتوبة خصيصًا لسهالات. الصياغة تخاطب الجميع. */
{
const {E,A,Q,S,F,rnd,SUBJ3,SUBJP,ING,S3,AR}=window.ENG;
grade('enm2');
chapter(1,E('Are You Here on Vacation?'),'هل أنت هنا في إجازة؟');
chapter(2,E('What Are They Making?'),'ماذا يصنعون؟');
chapter(3,E('Who’s Who'),'من هو من؟');
chapter(4,E('Favorite Pastimes'),'الهوايات المفضلة');
chapter(5,E('Is There Any Ice Cream?'),'هل يوجد آيس كريم؟');

/* ---------- generators ---------- */
const PLACES=['from Riyadh','at school now','in the library','happy today','on vacation','at home','in Jeddah this week','very tired','in the park'];
const gBe=()=>{ const r=Math.random(), [s,b]=r<.2?['I','am']:r<.6?rnd(SUBJ3):rnd(SUBJP), p=rnd(PLACES);
  return Q(F(`${s} ___ ${p}.`),b,['am','is','are'].filter(x=>x!==b).concat(['be']),
   [`الفاعل هو {${s}}.`, b==='am'?'مع {I} نستعمل دائمًا {am}.':b==='is'?'الفاعل مفرد (هو أو هي أو شيء واحد)، فنستعمل {is}.':'الفاعل جمع أو {you}، فنستعمل {are}.', `الجملة: {${s} ${b} ${p}.}`]); };
const gBeQ=()=>{ const [s,b]=Math.random()<.5?rnd(SUBJ3):rnd(SUBJP), p=rnd(PLACES), B=b[0].toUpperCase()+b.slice(1), ss=s==='I'?s:s.replace(/^(He|She|It|They|We|You|My|The)\b/,m=>m.toLowerCase());
  return Q('كيف نحوّل الجملة إلى سؤال؟<br>'+E(`${s} ${b} ${p}.`),`${B} ${ss} ${p}?`,[`${ss[0].toUpperCase()+ss.slice(1)} ${b} ${p}?`,`Do ${ss} ${b} ${p}?`,`${B} ${ss} ${b} ${p}?`],
   ['في السؤال بـ {am/is/are} نقدّم الفعل على الفاعل.',`نبدأ بـ {${B}} ثم الفاعل {${ss}}، ولا نستعمل {do}.`,`السؤال: {${B} ${ss} ${p}?}`]); };
const VERBS=[['make','a cake'],['write','a story'],['read','a book'],['play','football'],['cook','dinner'],['swim','in the pool'],['run','in the park'],['watch','TV'],['draw','a picture'],['study','English'],['sit','on the sofa'],['ride','a bike'],['clean','the room'],['shop','at the mall'],['plan','a trip']];
const gIng=()=>{ const [v]=rnd(VERBS), c=ING(v), w=[v+'ing',v+v.slice(-1)+'ing',v.replace(/e$/,'')+'ing',v+'eing'].filter(x=>x!==c);
  const rule=/ie$/.test(v)?'':/[^aeiou]e$/.test(v)?`الفعل {${v}} ينتهي بحرف {e} صامت، فنحذفه ثم نضيف {ing}.`:c.length===v.length+4?`الفعل {${v}} قصير وينتهي بساكن قبله حرف علة واحد، فنضاعف الحرف الأخير ثم نضيف {ing}.`:`الفعل {${v}} نضيف له {ing} مباشرة.`;
  return Q(`ما صيغة {-ing} الصحيحة للفعل {${v}}؟`,c,w,[rule,`النتيجة: {${c}}`]); };
const gProg=()=>{ const r=Math.random(), [s,b]=r<.15?['I','am']:r<.6?rnd(SUBJ3):rnd(SUBJP), [v,o]=rnd(VERBS), c=`${b} ${ING(v)}`;
  return Q(F(`Look! ${s} ___ ${o}.`,`نكمل بالمضارع المستمر (الفعل بين القوسين {${v}}):`),c,[`${b==='is'?'are':'is'} ${ING(v)}`,`${b} ${v}`,b==='is'?S3(v):ING(v)],
   ['كلمة {Look!} تدل على أن الحدث يحدث الآن، فنستعمل المضارع المستمر.',`نختار فعل الكينونة المناسب للفاعل {${s}}: {${b}}.`,`ثم الفعل مع {ing}: {${ING(v)}}.`,`الجملة: {${s} ${c} ${o}.}`]); };
const S3V=[['watch','TV every evening'],['play','football on Fridays'],['go','to school by bus'],['study','English every day'],['fix','cars'],['wash','the dishes after dinner'],['have','breakfast at seven'],['read','the news every morning'],['teach','math'],['fly','planes'],['do','homework after school'],['live','in Dammam'],['carry','a big bag'],['finish','work at four']];
const gS3=()=>{ const [s]=rnd(SUBJ3), [v,o]=rnd(S3V), c=S3(v), w=[v,v+'s',ING(v),v+'es'].filter(x=>x!==c);
  const why=/(s|sh|ch|x|z|o)$/.test(v)?`الفعل {${v}} ينتهي بـ {${v.match(/(sh|ch|s|x|z|o)$/)[0]}}، فنضيف {es}.`:/[^aeiou]y$/.test(v)?`الفعل {${v}} ينتهي بـ {y} قبلها حرف ساكن، فنحذف {y} ونضيف {ies}.`:v==='have'?'الفعل {have} شاذ: مع المفرد الغائب يصبح {has}.':`نضيف {s} مباشرة.`;
  return Q(F(`${s} ___ ${o}.`,`نكمل بالمضارع البسيط (الفعل {${v}}):`),c,w,[`الفاعل {${s}} مفرد غائب، فنضيف للفعل {s} أو {es}.`,why,`الجملة: {${s} ${c} ${o}.}`]); };
const gDo=()=>{ const sing=Math.random()<.5, [s]=sing?rnd(SUBJ3):rnd(SUBJP), [v,o]=rnd(S3V), aux=sing?'Does':'Do', ss=/^(He|She|It|They|We|You|My|The)\b/.test(s)?s[0].toLowerCase()+s.slice(1):s;
  return Q(F(`___ ${ss} ${v} ${o}?`,'نختار الكلمة المناسبة لبداية السؤال:'),aux,[sing?'Do':'Does','Is','Are'],
   [`الفعل {${v}} فعل عادي وليس {am/is/are}، فنسأل بـ {Do} أو {Does}.`,sing?`الفاعل {${ss}} مفرد غائب، فنستعمل {Does}، ويبقى الفعل بلا {s}.`:`الفاعل {${ss}} جمع أو {you}، فنستعمل {Do}.`,`السؤال: {${aux} ${ss} ${v} ${o}?}`]); };

/* ===== الوحدة ١ ===== */
A(1,`فعل الكينونة ${E('am / is / are')}`,{
 idea:['في الإنجليزي لا تكتمل جملة مثل «أنا طالب» من غير فعل، فنضيف فعل الكينونة: {I am a student.}','نستعمل {am} مع {I}، و{is} مع المفرد مثل {he, she, it, Ali}، و{are} مع الجمع ومع {you}.','للنفي نضيف {not} بعد الفعل: {She is not tired.}، وللسؤال نقدّم الفعل على الفاعل: {Are you here on vacation?}'],
 rule:'{I} ← {am} · {he, she, it} ← {is} · {you, we, they} ← {are}',
 gen:S([
  [F('We ___ students at the same school.'),'are',['is','am','be'],['الفاعل {We} جمع.','مع الجمع نستعمل {are}.']],
  [F('My brother ___ twelve years old.'),'is',['are','am','do'],['الفاعل {My brother} مفرد.','مع المفرد نستعمل {is}.']],
  ['أي جملة صحيحة في النفي؟','They aren’t at home.',['They not at home.','They don’t at home.','They isn’t at home.'],['في النفي نضع {not} بعد فعل الكينونة.','{are not} تختصر إلى {aren’t}.']],
  ['ما الجواب القصير المناسب للسؤال: {Is she your sister?}','Yes, she is.',['Yes, she does.','Yes, she’s.','Yes, she are.'],['السؤال بدأ بـ {Is}، فالجواب القصير يستعمل {is}.','في الجواب القصير المثبت لا نختصر: {Yes, she is.}']],
  [F('I ___ from Saudi Arabia.'),'am',['is','are','be'],['مع {I} نستعمل {am} دائمًا.']]
 ],[gBe,gBeQ],.6)});
A(1,'أدوات الاستفهام',{
 idea:['أدوات الاستفهام تأتي في أول السؤال، وكل أداة تسأل عن شيء محدد.','{What} ماذا أو ما (شيء)، {Where} أين (مكان)، {When} متى (وقت)، {Who} من (شخص)، {Why} لماذا (سبب)، {How} كيف (طريقة أو حال).','بعد الأداة يأتي فعل الكينونة ثم الفاعل: {Where are you from?}'],
 rule:'{Who} شخص · {Where} مكان · {When} وقت · {Why} سبب · {How} طريقة',
 gen:S([
  [F('___ is your English teacher? Mr. Saad.'),'Who',['Where','When','What'],['الجواب اسم شخص: {Mr. Saad}.','نسأل عن الشخص بـ {Who}.']],
  [F('___ are you from? I’m from Abha.'),'Where',['Who','Why','When'],['الجواب مكان: {Abha}.','نسأل عن المكان بـ {Where}.']],
  [F('___ is the next flight? At nine o’clock.'),'When',['Where','Who','How'],['الجواب وقت: {at nine o’clock}.','نسأل عن الوقت بـ {When}.']],
  [F('___ are you tired? Because I played football.'),'Why',['What','How','Where'],['الجواب يبدأ بـ {Because}، أي سبب.','نسأل عن السبب بـ {Why}.']],
  [F('___ is your name? It’s Reem.'),'What',['Who','How','When'],['نسأل عن الاسم بـ {What}: {What is your name?}']],
  [F('___ are you today? I’m fine, thanks.'),'How',['What','Who','Where'],['الجواب عن الحال: {I’m fine}.','نسأل عن الحال بـ {How}.']],
  [F('___ long is your vacation? Two weeks.'),'How',['What','When','Who'],['نسأل عن المدة بـ {How long}.']],
  ['ما ترتيب الكلمات الصحيح للسؤال عن مكان الفندق؟','Where is the hotel?',['Where the hotel is?','The hotel where is?','Is where the hotel?'],['نبدأ بأداة الاستفهام {Where}.','ثم فعل الكينونة {is} ثم الفاعل {the hotel}.']]
 ])});
A(1,'حروف الجر للمكان',{
 idea:['حروف الجر للمكان تخبرنا أين يوجد الشيء.','{in} داخل، {on} فوق ملامس، {under} تحت، {next to} بجانب، {between} بين شيئين، {behind} خلف، {in front of} أمام.','مثال: {The bag is under the table.} الحقيبة تحت الطاولة.'],
 rule:'{in} داخل · {on} على · {under} تحت · {next to} بجانب · {between} بين · {behind} خلف · {in front of} أمام',
 gen:S([
  [F('The keys are ___ the bag. I can’t see them.'),'in',['on','between','next to'],['المفاتيح لا تُرى لأنها داخل الحقيبة.','داخل = {in}.']],
  [F('The bank is ___ the hotel and the mall.'),'between',['next','under','on'],['هناك مكانان: الفندق والمجمع.','بين شيئين = {between}.']],
  [F('The cat is sleeping ___ the bed.'),'under',['between','in front','at'],['تحت السرير = {under the bed}.']],
  ['ما معنى {in front of the school}؟','أمام المدرسة',['خلف المدرسة','داخل المدرسة','بجانب المدرسة'],['{in front of} تعني أمام.','عكسها {behind} خلف.']],
  [F('The picture is ___ the wall.'),'on',['in','under','between'],['الصورة معلّقة ملامسة للجدار.','نقول {on the wall}.']],
  [F('The café is ___ to the museum.'),'next',['between','in','behind'],['التعبير الكامل {next to} بجانب.']],
  ['أي كلمة تعني «خلف»؟','behind',['beside','below','before'],['خلف = {behind}، مثل {behind the door}.']]
 ])});
A(1,'مفردات السفر والإجازة',{
 idea:['في الإجازة نحتاج كلمات للسفر: {passport} جواز سفر، {ticket} تذكرة، {flight} رحلة طيران، {hotel} فندق، {luggage} أمتعة.','لنسأل شخصًا عن رحلته نقول: {Are you here on vacation?} أو {How long are you here for?}','وللجواب: {I’m here on business.} للعمل، أو {I’m here with my family.} مع العائلة.'],
 rule:'{passport} جواز · {ticket} تذكرة · {flight} رحلة · {luggage} أمتعة · {tourist} سائح',
 gen:S([
  ['ما معنى {passport}؟','جواز سفر',['تذكرة','حقيبة','مطار'],['{passport} وثيقة نحملها عند السفر بين الدول.']],
  ['ما الكلمة الإنجليزية لـ «تذكرة»؟','ticket',['tourist','travel','trip'],['تذكرة = {ticket}، مثل {a plane ticket}.']],
  ['شخص يزور مدينة للنزهة والتعرّف عليها، ماذا نسميه؟','tourist',['pilot','guide','driver'],['السائح = {tourist}.','المرشد السياحي {tour guide}.']],
  [F('Our ___ leaves at ten. Let’s go to the airport.'),'flight',['hotel','passport','luggage'],['الشيء الذي يغادر من المطار هو رحلة الطيران.','رحلة طيران = {flight}.']],
  ['ما الرد المناسب على {Are you here on vacation?}','No, I’m here on business.',['No, I’m at vacation.','Yes, I’m on business.','I’m fine, thanks.'],['السؤال: هل أنت هنا في إجازة؟','الجواب المنطقي: لا، أنا هنا للعمل.']],
  ['ما معنى {luggage}؟','الأمتعة والحقائب',['المطار','الخريطة','الفندق'],['{luggage} الحقائب التي نأخذها في السفر.']]
 ])});

/* ===== الوحدة ٢ ===== */
A(2,'المضارع المستمر',{
 idea:['المضارع المستمر يصف شيئًا يحدث الآن، في هذه اللحظة.','يتكون من فعل الكينونة {am/is/are} مع الفعل مضافًا إليه {ing}: {They are making a cake.}','كلمات تدلّنا عليه: {now} الآن، {right now}، {at the moment}، {Look!}، {Listen!}'],
 rule:'الفاعل ← {am / is / are} ← الفعل + {ing}',
 gen:S([
  [F('Listen! The baby ___.'),'is crying',['cries','are crying','cry'],['{Listen!} تدل على أن الحدث يحدث الآن.','الفاعل مفرد، فنستعمل {is} مع {crying}.']],
  ['أي جملة تصف شيئًا يحدث الآن؟','She is reading a book now.',['She reads a book every day.','She read a book.','She reading a book now.'],['كلمة {now} تدل على الآن.','نحتاج {is} و{reading} معًا.']],
  [F('I ___ my homework at the moment.'),'am doing',['is doing','doing','do'],['مع {I} نستعمل {am}.','{at the moment} تعني الآن.']]
 ],[gProg],.7)});
A(2,`إضافة ${E('ing')} للفعل`,{
 idea:['أغلب الأفعال نضيف لها {ing} مباشرة: {play ← playing}، {read ← reading}.','إذا انتهى الفعل بحرف {e} صامت نحذفه: {make ← making}، {write ← writing}.','إذا كان الفعل قصيرًا ينتهي بحرف ساكن قبله حرف علة واحد، نضاعف الحرف الأخير: {swim ← swimming}، {sit ← sitting}. وإذا انتهى بـ {ie} نحوّلها إلى {y}: {lie ← lying}.'],
 rule:'{play ← playing} · {make ← making} · {run ← running} · {lie ← lying}',
 gen:S([],[gIng])});
A(2,'النفي والسؤال في المضارع المستمر',{
 idea:['للنفي نضع {not} بعد {am/is/are}: {He isn’t sleeping.}','للسؤال نقدّم {am/is/are} على الفاعل: {Are they playing?}','ومع أداة استفهام: {What are they making?} ماذا يصنعون؟'],
 rule:'نفي: {is not + ing} · سؤال: {Is + الفاعل + ing?}',
 gen:S([
  ['أي سؤال صحيح؟','What are they making?',['What they are making?','What do they making?','What are they make?'],['أداة الاستفهام أولًا، ثم {are}، ثم الفاعل، ثم الفعل مع {ing}.']],
  ['أي جملة نفي صحيحة؟','He isn’t watching TV.',['He doesn’t watching TV.','He not watching TV.','He isn’t watch TV.'],['النفي في المضارع المستمر بـ {isn’t} والفعل يبقى مع {ing}.']],
  ['ما الجواب القصير لـ {Are you studying?} بالنفي؟','No, I’m not.',['No, I don’t.','No, I amn’t.','No, I isn’t.'],['مع {I} نقول {I’m not}.','لا نختصر {am not} إلى كلمة واحدة.']],
  [F('___ Sara cooking dinner?'),'Is',['Are','Does','Do'],['{Sara} مفرد، والسؤال في المضارع المستمر.','نبدأ بـ {Is}.']],
  [F('Where ___ you going?'),'are',['is','do','am'],['الفاعل {you} يأخذ {are}.']]
 ])});
A(2,'صيغة الأمر',{
 idea:['نستعمل صيغة الأمر لنعطي تعليمات أو نطلب شيئًا، وتبدأ بالفعل مباشرة بلا فاعل: {Open your books.}','للنهي نضيف {Don’t} قبل الفعل: {Don’t touch the oven.}','نضيف {please} لنكون مهذبين: {Please sit down.}'],
 rule:'أمر: الفعل ← بقية الجملة · نهي: {Don’t} ← الفعل',
 gen:S([
  ['أي جملة أمر صحيحة لخطوات وصفة؟','Mix the eggs and the sugar.',['You mixing the eggs.','Mixes the eggs.','To mix the eggs.'],['الأمر يبدأ بالفعل في صيغته الأصلية.','{Mix ...}']],
  [F('___ run in the classroom.'),'Don’t',['Not','No','Doesn’t'],['نريد نهيًا: لا تجرِ.','النهي يبدأ بـ {Don’t}.']],
  ['ما معنى {Turn off the lights, please.}؟','أطفئ الأنوار من فضلك',['شغّل الأنوار من فضلك','الأنوار مطفأة','لا تطفئ الأنوار'],['{turn off} أطفأ، و{turn on} شغّل.']],
  [F('___ the water before you add the rice.'),'Boil',['Boils','Boiling','To boiling'],['تعليمات الطبخ تأتي بصيغة الأمر.','الفعل في صيغته الأصلية {Boil}.']],
  ['أي جملة نهي مهذبة؟','Please don’t be late.',['Please not be late.','Please doesn’t late.','Don’t please late.'],['{Please} ثم {don’t} ثم الفعل {be}.']]
 ])});

/* ===== الوحدة ٣ ===== */
A(3,'المضارع البسيط',{
 idea:['المضارع البسيط يصف عادة أو حقيقة ثابتة: {I go to school every day.}','مع المفرد الغائب {he, she, it} نضيف للفعل {s}: {She works in a hospital.}','الأفعال المنتهية بـ {s, sh, ch, x, o} نضيف لها {es}: {watches, goes}، والمنتهية بـ {y} بعد ساكن تصبح {ies}: {studies}.'],
 rule:'{I / you / we / they} ← الفعل كما هو · {he / she / it} ← الفعل + {s / es}',
 gen:S([
  ['أي جملة تصف عادة؟','He drinks milk every morning.',['He is drinking milk now.','He drink milk every morning.','He drinking milk.'],['{every morning} تدل على عادة.','الفاعل {He} يأخذ الفعل مع {s}.']],
  [F('My parents ___ in Riyadh.'),'live',['lives','living','is live'],['{My parents} جمع، فلا نضيف {s}.']],
  ['ما معنى {She’s a pilot. She flies planes.}؟','هي قائدة طائرة، تقود الطائرات',['هي مضيفة، تخدم الركاب','هي تسافر كثيرًا','هي تحب الطائرات'],['{pilot} قائد الطائرة.','{flies} من الفعل {fly} مع المفرد الغائب.']]
 ],[gS3],.7)});
A(3,`السؤال بـ ${E('do / does')}`,{
 idea:['لنسأل في المضارع البسيط نستعمل {Do} أو {Does} في أول السؤال.','{Does} مع {he, she, it}، و{Do} مع البقية. وبعد {does} يرجع الفعل لأصله بلا {s}: {Does he work here?}','مع أداة استفهام: {What does your father do?} ماذا يعمل والدك؟ وللنفي: {He doesn’t like coffee.}'],
 rule:'{Do + I/you/we/they} ← الفعل · {Does + he/she/it} ← الفعل بلا {s}',
 gen:S([
  ['أي سؤال صحيح؟','Where does she work?',['Where does she works?','Where she works?','Where do she work?'],['مع {she} نستعمل {does}.','بعد {does} الفعل بلا {s}: {work}.']],
  ['أي جملة نفي صحيحة؟','He doesn’t play tennis.',['He don’t play tennis.','He doesn’t plays tennis.','He not plays tennis.'],['مع {He} النفي بـ {doesn’t}.','والفعل يبقى بلا {s}.']],
  ['ما معنى {What does your mother do?}','ما وظيفة والدتك؟',['ماذا تفعل والدتك الآن؟','أين تعمل والدتك؟','ماذا تحب والدتك؟'],['هذا السؤال المعتاد عن الوظيفة.','الجواب مثل {She’s a doctor.}']],
  ['ما الجواب القصير لـ {Do you speak English?}','Yes, I do.',['Yes, I am.','Yes, I speak.','Yes, I does.'],['السؤال بـ {Do}، فالجواب بـ {do}.']]
 ],[gDo],.5)});
A(3,`${E('want to')} مع الفعل`,{
 idea:['نعبّر عن رغبتنا في فعل شيء بـ {want to} ثم الفعل في صيغته الأصلية: {I want to be a doctor.}','مع {he, she, it} تصبح {wants to}: {She wants to study art.}','للسؤال: {What do you want to be?} ماذا تريد أن تكون؟'],
 rule:'{want / wants} ← {to} ← الفعل الأصلي',
 gen:S([
  [F('Khalid wants ___ an engineer.'),'to be',['be','being','to is'],['بعد {want} نضع {to} ثم الفعل الأصلي.']],
  [F('They ___ to visit the museum.'),'want',['wants','wanting','are want'],['{They} جمع، فالفعل بلا {s}.']],
  ['أي سؤال صحيح؟','What does he want to do?',['What does he wants to do?','What he want to do?','What do he want do?'],['{does} مع {he}، والفعل بعده {want} بلا {s}.','ثم {to do}.']],
  [F('My sister ___ to learn Chinese.'),'wants',['want','is want','wanting'],['{My sister} مفرد غائب، فنقول {wants}.']],
  ['ما معنى {I want to be a vet.}؟','أريد أن أكون طبيبًا بيطريًا',['أنا طبيب بيطري','أريد زيارة الطبيب','أحب الحيوانات'],['{vet} طبيب الحيوانات.']]
 ])});
A(3,`ضمائر الوصل ${E('who / which / that')}`,{
 idea:['ضمائر الوصل تربط جملتين، مثل «الذي» و«التي» في العربي.','{who} للأشخاص: {She’s the girl who won the prize.}، و{which} للأشياء والحيوانات: {This is the book which I like.}','{that} تصلح للأشخاص والأشياء معًا: {the man that lives here}، {the car that is red}.'],
 rule:'{who} أشخاص · {which} أشياء · {that} الاثنان',
 gen:S([
  [F('A chef is a person ___ cooks in a restaurant.'),'who',['which','where','what'],['{a person} إنسان.','للأشخاص نستعمل {who}.']],
  [F('This is the phone ___ my father bought.'),'which',['who','where','when'],['{the phone} شيء.','للأشياء نستعمل {which}.']],
  ['أي ضمير يصلح للأشخاص والأشياء معًا؟','that',['who','which','whose'],['{that} يصلح للاثنين.']],
  [F('I have a friend ___ speaks three languages.'),'who',['which','what','how'],['الصديق شخص، فنستعمل {who}.']],
  [F('A camel is an animal ___ can live in the desert.'),'which',['who','where','when'],['الحيوانات تأخذ {which} أو {that}.']]
 ])});

/* ===== الوحدة ٤ ===== */
const FREQ=[['always','دائمًا','١٠٠٪'],['usually','عادةً','٩٠٪'],['often','غالبًا','٧٠٪'],['sometimes','أحيانًا','٥٠٪'],['rarely','نادرًا','١٠٪'],['never','أبدًا','٠٪']];
const gFreqW=()=>{ const [e,a]=rnd(FREQ); return Q(`ما معنى {${e}}؟`,a,FREQ.filter(f=>f[0]!==e).map(f=>f[1]).sort(()=>Math.random()-.5),[`{${e}} تعني ${a}.`]); };
const gFreqPos=()=>{ const [f]=rnd(FREQ), [s]=rnd(SUBJ3), [v,o]=rnd(S3V.slice(0,9)), c=`${s} ${f} ${S3(v)} ${o}.`;
  return Q(`أين نضع {${f}} في الجملة؟`,c,[`${s} ${S3(v)} ${f} ${o}.`,`${s} ${f} ${v} ${o}.`,`${s} ${S3(v)} ${o} ${f}.`],
   ['ظرف التكرار يأتي قبل الفعل العادي.',`الفعل هنا {${S3(v)}}، فنضع {${f}} قبله.`,`الجملة: {${c}}`]); };
A(4,'ظروف التكرار',{
 idea:['ظروف التكرار تخبرنا كم مرة نفعل الشيء: {always} دائمًا، {usually} عادةً، {often} غالبًا، {sometimes} أحيانًا، {rarely} نادرًا، {never} أبدًا.','تأتي قبل الفعل العادي: {I often play chess.}','وتأتي بعد فعل الكينونة: {She is always happy.}'],
 rule:'{always} ← {usually} ← {often} ← {sometimes} ← {rarely} ← {never}',
 gen:S([
  ['أين نضع {always} في جملة فيها {is}؟','He is always on time.',['He always is on time.','Always he is on time.','He is on time always is.'],['مع فعل الكينونة يأتي الظرف بعده.']],
  ['أي ظرف يعني أننا لا نفعل الشيء أبدًا؟','never',['rarely','sometimes','often'],['{never} = أبدًا (٠٪).']],
  [F('I ___ eat fast food. Only once a month.'),'rarely',['always','usually','often'],['مرة في الشهر قليلة جدًا.','نادرًا = {rarely}.']]
 ],[gFreqW,gFreqPos],.6)});
A(4,`السؤال بـ ${E('How often')}`,{
 idea:['نسأل عن عدد مرات فعل الشيء بـ {How often}: {How often do you swim?}','نجيب بتعبيرات مثل: {once a week} مرة في الأسبوع، {twice a month} مرتين في الشهر، {three times a year} ثلاث مرات في السنة.','ويمكن أن نجيب بكلمة {every}: {every day} كل يوم، {every weekend} كل عطلة أسبوعية.'],
 rule:'{once} مرة · {twice} مرتان · {three times} ثلاث مرات ← {a day / a week / a month}',
 gen:S([
  [F('___ do you visit your grandparents? Every Friday.'),'How often',['How many','How much','When often'],['الجواب {Every Friday} يخبرنا بعدد المرات.','نسأل بـ {How often}.']],
  ['ما معنى {twice a week}؟','مرتين في الأسبوع',['مرة في الأسبوع','كل أسبوعين','ثلاث مرات في الأسبوع'],['{twice} مرتان، و{a week} في الأسبوع.']],
  ['كيف نقول «مرة في الشهر»؟','once a month',['one a month','once month','one time month'],['مرة واحدة = {once}.','في الشهر = {a month}.']],
  ['ما الجواب المناسب لـ {How often does he play football?}','Three times a week.',['At the stadium.','With his friends.','Yes, he does.'],['{How often} تسأل عن عدد المرات.','الجواب المناسب عدد مرات.']],
  ['أي تعبير يعني تكرارًا أكثر؟','every day',['once a week','twice a month','once a year'],['كل يوم يعني سبع مرات في الأسبوع.','وهو أكثر من الخيارات الأخرى.']]
 ])});
A(4,`المهارات بـ ${E('know how to')}`,{
 idea:['نتحدث عن المهارات التي نعرفها بـ {know how to} ثم الفعل: {I know how to swim.} أعرف كيف أسبح.','مع {he, she, it}: {She knows how to ride a horse.}','للسؤال والنفي: {Do you know how to cook?} و{He doesn’t know how to drive.}'],
 rule:'{know / knows} ← {how to} ← الفعل الأصلي',
 gen:S([
  [F('Do you know ___ play the guitar?'),'how to',['how','to how','how can'],['التعبير الكامل {know how to} ثم الفعل.']],
  [F('My brother ___ how to fix computers.'),'knows',['know','knowing','is know'],['{My brother} مفرد غائب، فنضيف {s}: {knows}.']],
  ['أي جملة نفي صحيحة؟','She doesn’t know how to swim.',['She doesn’t knows how to swim.','She don’t know how to swim.','She not know how swim.'],['{doesn’t} مع {She}، ثم {know} بلا {s}.']],
  ['ما معنى {I know how to make bread.}؟','أعرف كيف أصنع الخبز',['أريد أن أصنع الخبز','أصنع الخبز كل يوم','أحب الخبز'],['{know how to} تعني أعرف كيف.']]
 ])});
A(4,'المصدر والفعل مع ing بعد الأفعال',{
 idea:['بعض الأفعال يأتي بعدها الفعل مع {ing}: {enjoy}، {finish}، {love}، {like}، {hate}. مثال: {I enjoy reading.}','وبعض الأفعال يأتي بعدها {to} مع الفعل: {want}، {need}، {hope}، {decide}. مثال: {I want to travel.}','الأفعال {like}، {love}، {hate} تقبل الطريقتين: {I like swimming.} أو {I like to swim.}'],
 rule:`{enjoy / finish} ← الفعل + {ing} · {want / need / hope} ← {to} + الفعل`,
 gen:S([
  [F('She enjoys ___ pictures.'),'drawing',['to draw','draw','draws'],['بعد {enjoy} يأتي الفعل مع {ing}.']],
  [F('We need ___ more water.'),'to drink',['drinking','drink','drinks'],['بعد {need} يأتي {to} مع الفعل.']],
  [F('Have you finished ___ your homework?'),'doing',['to do','do','did'],['بعد {finish} يأتي الفعل مع {ing}.']],
  [F('They hope ___ the match.'),'to win',['winning','win','wins'],['بعد {hope} يأتي {to} مع الفعل.']],
  ['أي جملة صحيحة؟','I like playing tennis.',['I like play tennis.','I enjoy to play tennis.','I want playing tennis.'],['{like} يقبل {playing} أو {to play}.','{enjoy} لا يقبل {to}، و{want} لا يقبل {ing}.']],
  ['ما هوايتك؟ أي جواب صحيح؟','My favorite pastime is hiking.',['My favorite pastime is hike.','My favorite pastime hiking.','My favorite pastime is to hiking.'],['الهواية اسم، والفعل مع {ing} يعمل عمل الاسم: {hiking}.']]
 ])});

/* ===== الوحدة ٥ ===== */
const CNT=[['apple',1],['egg',1],['banana',1],['sandwich',1],['orange',1],['tomato',1],['water',0],['rice',0],['milk',0],['bread',0],['cheese',0],['sugar',0],['juice',0],['money',0],['cookie',1],['onion',1]];
const gCnt=()=>{ const [w,c]=rnd(CNT); return Q(`هل الاسم {${w}} معدود أم غير معدود؟`,c?'معدود':'غير معدود',[c?'غير معدود':'معدود'],[c?`نستطيع أن نعدّه: {one ${w}, two ${w}${/(ch|o)$/.test(w)?'es':'s'}}، فهو معدود.`:`لا نعدّه مباشرة، بل نقيسه: {some ${w}}، فهو غير معدود.`]); };
const gSomeAny=()=>{ const [w,c]=rnd(CNT), pl=c?w+(/(ch|o)$/.test(w)?'es':'s'):w, t=rnd(['pos','neg','q']), be=c?'are':'is';
  const s=t==='pos'?`There ${be} ___ ${pl} in the kitchen.`:t==='neg'?`There ${be}n’t ___ ${pl} in the fridge.`:`${be==='are'?'Are':'Is'} there ___ ${pl}?`, a=t==='pos'?'some':'any';
  return Q(F(s),a,[a==='some'?'any':'some','a',c?'much':'many'],[t==='pos'?'الجملة مثبتة، فنستعمل {some}.':t==='neg'?'الجملة منفية، فنستعمل {any}.':'الجملة سؤال، فنستعمل {any}.']); };
A(5,'الأسماء المعدودة وغير المعدودة',{
 idea:['الاسم المعدود نستطيع أن نعدّه، وله مفرد وجمع: {an apple, three apples}.','الاسم غير المعدود لا نعدّه مباشرة، وليس له جمع: {water, rice, milk, bread}.','مع المعدود المفرد نستعمل {a} أو {an}: {a banana, an egg}، ولا نستعمل {a} مع غير المعدود.'],
 rule:'معدود: {an egg ← two eggs} · غير معدود: {some water}',
 gen:S([
  ['أي عبارة صحيحة؟','some bread',['a bread','two breads','an bread'],['{bread} غير معدود.','نقول {some bread} أو {a loaf of bread}.']],
  [F('I’d like ___ orange, please.'),'an',['a','some','any'],['{orange} يبدأ بصوت حرف علة.','فنستعمل {an}.']],
  ['أي اسم غير معدود؟','sugar',['cup','potato','carrot'],['نقيس السكر ولا نعدّه، فهو غير معدود.']]
 ],[gCnt],.6)});
A(5,`${E('some')} و ${E('any')}`,{
 idea:['نستعمل {some} في الجمل المثبتة: {There is some ice cream.}','ونستعمل {any} في النفي والسؤال: {Is there any ice cream?}، {There aren’t any eggs.}','وعندما نعرض شيئًا أو نطلبه بأدب نستعمل {some} في السؤال: {Would you like some tea?}'],
 rule:'مثبت ← {some} · منفي وسؤال ← {any} · عرض وطلب ← {some}',
 gen:S([
  [F('Would you like ___ juice?'),'some',['any','a','many'],['هذا عرض مهذب.','في العرض نستعمل {some} حتى في السؤال.']],
  ['ما الجواب المناسب لـ {Is there any milk?}','No, there isn’t any.',['No, there isn’t some.','No, there aren’t any.','No, it isn’t any.'],['{milk} غير معدود، فنقول {there isn’t}.','وفي النفي {any}.']]
 ],[gSomeAny],.7)});
A(5,`${E('How much / How many')} وعبارات الكمية`,{
 idea:['نسأل عن عدد الأشياء المعدودة بـ {How many}: {How many eggs do we need?}','ونسأل عن كمية غير المعدود بـ {How much}: {How much sugar is there?}','ولنعدّ غير المعدود نستعمل وعاءه أو قطعه: {a bottle of water}، {a glass of milk}، {a slice of cheese}، {a loaf of bread}، {a bowl of rice}.'],
 rule:'معدود ← {How many} · غير معدود ← {How much} · {a bottle of / a slice of / a loaf of}',
 gen:S([
  [F('How ___ apples are there?'),'many',['much','any','some'],['{apples} معدود.','نسأل بـ {How many}.']],
  [F('How ___ water do you drink every day?'),'much',['many','some','long'],['{water} غير معدود.','نسأل بـ {How much}.']],
  ['أي عبارة صحيحة؟','a bottle of water',['a slice of water','a loaf of water','a bottle water'],['الماء يكون في زجاجة: {a bottle of water}.']],
  ['ماذا نقول عن قطعة من الجبن؟','a slice of cheese',['a loaf of cheese','a glass of cheese','a cheese slice of'],['شريحة = {slice}.','{a slice of cheese}']],
  [F('Can I have a ___ of tea, please?'),'cup',['loaf','slice','bar'],['الشاي في كوب: {a cup of tea}.']],
  [F('How ___ money do you have?'),'much',['many','lot','any'],['{money} غير معدود في الإنجليزي.','نسأل بـ {How much}.']]
 ])});
A(5,`${E('too')} و ${E('enough')}`,{
 idea:['{too} قبل الصفة تعني «أكثر من اللازم»: {The soup is too hot.} الحساء حار أكثر مما ينبغي.','{enough} بعد الصفة تعني «بما يكفي»: {He is tall enough.}، وقبل الاسم: {We have enough chairs.}','والنفي {not ... enough} يعني «لا يكفي»: {The bag isn’t big enough.}'],
 rule:'{too} ← الصفة · الصفة ← {enough} · {enough} ← الاسم',
 gen:S([
  [F('I can’t drink this tea. It’s ___ hot.'),'too',['enough','very enough','so much'],['لا نستطيع الشرب لأن الحرارة زائدة عن اللازم.','نستعمل {too hot}.']],
  [F('She isn’t old ___ to drive.'),'enough',['too','very','much'],['{enough} تأتي بعد الصفة {old}.']],
  ['أي جملة صحيحة؟','We don’t have enough time.',['We don’t have enough of time.','We don’t have too time.','We don’t have time too.'],['{enough} تأتي قبل الاسم: {enough time}.']],
  ['ما معنى {The box is too heavy to carry.}؟','الصندوق ثقيل جدًا ولا نستطيع حمله',['الصندوق خفيف ويمكن حمله','الصندوق ثقيل قليلًا','نحمل الصندوق بسهولة'],['{too heavy} أثقل من اللازم.','لذلك لا نستطيع حمله.']],
  [F('Is the room big ___ for ten people?'),'enough',['too','so','much'],['{big enough} كبيرة بما يكفي.']]
 ])});
/* shared with other grades */
Object.assign(window.ENG,{gBe,gBeQ,gIng,gProg,gS3,gDo,gFreqW,gFreqPos,gCnt,gSomeAny,VERBS,S3V,FREQ,CNT});
}
