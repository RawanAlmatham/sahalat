/* اللغة الإنجليزية · الصف الثاني الثانوي · الفصل الدراسي الأول (Mega Goal 2، الوحدات ١ إلى ٦)
   عناوين الوحدات وقواعدها على ترتيب كتاب وزارة التعليم ١٤٤٧، والشرح والأمثلة والأسئلة مكتوبة خصيصًا لسهالات. */
{
const {E,A,Q,S,F,rnd,mix}=window.ENG;
grade('ens2');
chapter(1,E('Connected by Technology'),'متصلون بالتقنية');
chapter(2,E('Crime Doesn’t Pay'),'الجريمة لا تفيد');
chapter(3,E('Far and Away'),'بعيدًا جدًا');
chapter(4,E('TV Around the World'),'التلفاز حول العالم');
chapter(5,E('Working 9 to 5'),'العمل من التاسعة إلى الخامسة');
chapter(6,E('Going Green'),'نحو البيئة الخضراء');

const PART=[['bored','boring'],['interested','interesting'],['excited','exciting'],['tired','tiring'],['surprised','surprising'],['confused','confusing'],['amazed','amazing'],['annoyed','annoying'],['frightened','frightening'],['disappointed','disappointing']];
const gPart=()=>{ const [ed,ing]=rnd(PART), person=Math.random()<.5;
  return person?Q(F(`I was ___ by the news.`.replace('news',rnd(['news','long lecture','results','new app']))),ed,[ing,ed.replace(/ed$/,''),ing+'ly'],['نصف شعور الشخص بصيغة {ed}.'])
   :Q(F(`The movie was really ___.`.replace('movie',rnd(['movie','game','lesson','trip']))),ing,[ed,ing.replace(/ing$/,'s'),ed+'ly'],['نصف الشيء الذي يسبب الشعور بصيغة {ing}.']); };

/* ===== الوحدة ١ ===== */
A(1,'الأفعال المساعدة في الردود والتأكيد',{
 idea:['نستعمل الفعل المساعد {do / have / be / can / will} لنرد باختصار أو نطلب توضيحًا: {A: I’ve lost my phone. B: Have you?}','للتأكد: {You haven’t charged it, have you?}','ونرد بالمساعد المناسب لزمن الجملة: {A: She called me. B: Did she? When?}'],
 rule:'الرد القصير يستعمل الفعل المساعد نفسه: {is ← Is it?} · {called ← Did she?}',
 gen:S([
  [F('A: I can fix computers. B: ___ you? That’s great!'),'Can',['Do','Are','Did'],['الجملة فيها {can}.']],
  [F('A: He works from home. B: ___ he?'),'Does',['Is','Do','Has'],['فعل عادي مضارع مع {he}: {Does he?}']],
  [F('A: We’ve met before. B: ___ we? I don’t remember.'),'Have',['Did','Do','Are'],['{We’ve} = {We have}.']],
  [F('A: The battery was dead. B: Oh, ___ it?'),'was',['did','is','has'],['الجملة فيها {was}.']]
 ])});
A(1,'الصفات بصيغة ed و ing',{
 idea:['الصفة المنتهية بـ {ed} تصف شعور الشخص: {I’m bored.} أشعر بالملل.','والمنتهية بـ {ing} تصف الشيء الذي يسبب الشعور: {The lecture is boring.} المحاضرة مملة.','{I’m interested in this app because it’s interesting.}'],
 rule:'شعور الشخص ← {-ed} · سبب الشعور ← {-ing}',
 gen:S([],[gPart])});
A(1,`${E('have / get something done')} و ${E('needs to be done')}`,{
 idea:['{I had my phone repaired.} أصلحه شخص آخر لي.','{get} أكثر استعمالًا في الكلام: {I need to get my screen replaced.}','{The software needs to be updated.} البرنامج يحتاج إلى تحديث.'],
 rule:'{have / get} + الشيء + التصريف الثالث',
 gen:S([
  [F('I got my laptop ___ last week.'),'fixed',['fix','fixing','to fix'],['التصريف الثالث بعد الشيء.']],
  [F('The password needs to be ___.'),'changed',['change','changing','changes'],['{needs to be} + التصريف الثالث.']],
  ['أي جملة تعني أن شخصًا آخر ركّب الإنترنت لنا؟','We had the internet installed.',['We installed the internet.','We had installed the internet.','We have install the internet.'],['{had + الشيء + التصريف الثالث}.']]
 ])});

/* ===== الوحدة ٢ ===== */
A(2,'المبني للمجهول في الأزمنة المختلفة',{
 idea:['المضارع: {is / are + pp}، الماضي: {was / were + pp}، المضارع التام: {has / have been + pp}.','المستمر: {is being + pp}، والمستقبل: {will be + pp}.','{The thief was caught last night.}، {The case is being investigated.}، {He will be sent to court.}'],
 rule:'فعل الكينونة بزمنه + التصريف الثالث',
 gen:S([
  [F('The bank ___ yesterday.'),'was robbed',['robbed','has robbed','is rob'],['ماضٍ: {was robbed}.']],
  [F('The suspects ___ by the police right now.'),'are being questioned',['are questioning','were questioned','have questioned'],['{right now} مضارع مستمر مبني للمجهول.']],
  [F('Two men ___ arrested so far.'),'have been',['has been','were being','are'],['{so far} مضارع تام، والفاعل جمع.']],
  [F('The criminal ___ sentenced next week.'),'will be',['is being','was','has been'],['{next week} مستقبل.']]
 ])});
A(2,'الماضي التام المستمر',{
 idea:['الماضي التام المستمر {had been + ing} لنشاط استمر مدة قبل حدث آخر في الماضي.','{The police had been watching the house for weeks before they arrested him.}','ونرى به سبب نتيجة في الماضي: {He was tired because he had been running.}'],
 rule:'{had been} + الفعل {ing} ← مدة قبل حدث ماضٍ',
 gen:S([
  [F('She ___ for an hour when the bus finally came.'),'had been waiting',['has been waiting','was wait','waits'],['انتظار مستمر قبل وصول الحافلة.']],
  [F('His eyes were red because he ___.'),'had been crying',['has cried','cries','was cry'],['سبب لحالة في الماضي.']],
  [F('They had been ___ the suspect for months.'),'following',['followed','follow','follows'],['{had been} + {ing}.']],
  ['ما معنى {I had been working there for two years before I quit.}؟','عملت هناك سنتين ثم تركت العمل',['سأعمل سنتين','ما زلت أعمل','عملت هناك بعد أن تركت'],['المدة قبل حدث ماضٍ.']]
 ])});

/* ===== الوحدة ٣ ===== */
A(3,'ظروف الدرجة وظروف الجملة',{
 idea:['ظروف الدرجة تقوّي الصفة أو تضعفها: {extremely} جدًا جدًا، {really}، {quite} إلى حد ما، {fairly}، {a bit} قليلًا.','ظروف الجملة تعبّر عن رأينا في الجملة كلها، وتأتي في أولها غالبًا: {Fortunately} لحسن الحظ، {Unfortunately}، {Surprisingly}، {Hopefully}.','{Unfortunately, our flight was cancelled.}'],
 rule:'{extremely} ← {very} ← {quite} ← {a bit} · {Fortunately, …}',
 gen:S([
  [F('___, the hotel had a free room, so we stayed there.'),'Fortunately',['Unfortunately','Hardly','Rarely'],['أمر جيد = {Fortunately}.']],
  [F('___, it rained every day of our vacation.'),'Unfortunately',['Fortunately','Hopefully','Luckily'],['أمر سيئ.']],
  ['أي ظرف أقوى؟','extremely',['quite','a bit','fairly'],['{extremely} أعلى درجة.']],
  ['ما معنى {Hopefully, we’ll arrive before dark.}؟','نأمل أن نصل قبل الظلام',['وصلنا قبل الظلام','لن نصل قبل الظلام','يجب أن نصل'],['{Hopefully} نأمل.']]
 ])});
A(3,'طلبات الفندق والسفر',{
 idea:['نطلب بأدب: {Could I have a room with a view, please?}، {Would it be possible to check out late?}','نرفض بأدب: {I’m afraid that’s not possible.} للأسف هذا غير ممكن.','مفردات: {reservation} حجز، {suite} جناح، {single / double room}، {room service} خدمة الغرف، {check in / check out}.'],
 rule:'{Could I …?} · {Would it be possible to …?} · {I’m afraid …}',
 gen:S([
  ['أي طلب أكثر أدبًا؟','Would it be possible to change my room?',['Change my room.','I want change room now.','You change my room.'],['{Would it be possible to …?} أسلوب مهذب.']],
  ['ما معنى {I’m afraid we’re fully booked.}؟','للأسف لا توجد غرف متاحة',['أنا خائف من الحجز','الغرف متاحة','حجزنا كاملًا لك'],['{I’m afraid} للأسف، و{fully booked} ممتلئ.']],
  ['ما معنى {room service}؟','خدمة توصيل الطعام للغرفة',['تنظيف الغرفة فقط','مكتب الاستقبال','حجز الغرفة'],['{room service} خدمة الغرف.']],
  [F('I’d like to make a ___ for two nights.'),'reservation',['receipt','review','refund'],['{reservation} حجز.']]
 ])});

/* ===== الوحدة ٤ ===== */
A(4,'المفعول المباشر وغير المباشر',{
 idea:['بعض الأفعال لها مفعولان: شخص وشيء: {She gave me a gift.}','إذا جاء الشيء أولًا نضع {to} أو {for} قبل الشخص: {She gave a gift to me.}','{to} مع {give, send, show, tell, lend}، و{for} مع {buy, make, get, cook}: {He bought flowers for his mother.}'],
 rule:'فعل + شخص + شيء · فعل + شيء + {to / for} + شخص',
 gen:S([
  [F('Can you send the link ___ me?'),'to',['for','at','with'],['{send … to}.']],
  [F('My father made a cake ___ us.'),'for',['to','at','by'],['{make … for}.']],
  ['أي جملة صحيحة؟','He showed us the photos.',['He showed to us the photos.','He showed the photos us.','He showed for us the photos.'],['الشخص أولًا بلا حرف جر، أو الشيء أولًا مع {to}.']],
  [F('I bought a new phone ___ my sister.'),'for',['to','with','at'],['{buy … for}.']]
 ])});
A(4,'أدوات التعريف والتنكير',{
 idea:['{a / an} لشيء غير محدد نذكره لأول مرة: {I watched a documentary.}','{the} لشيء محدد أو معروف أو ذكرناه من قبل: {The documentary was about whales.}','لا نستعمل أداة مع الجمع والغير معدود بمعنى عام: {I like documentaries.}، {Music is relaxing.}'],
 rule:'أول مرة ← {a / an} · محدد ← {the} · عام ← بلا أداة',
 gen:S([
  [F('I saw ___ interesting show last night.'),'an',['a','the','–'],['أول مرة نذكره، و{interesting} تبدأ بحرف علة.']],
  [F('___ show was about life in the desert.'),'The',['A','An','–'],['ذكرناه من قبل.']],
  [F('___ news is on at nine.'),'The',['A','An','Some a'],['نشرة الأخبار المعروفة.']],
  [F('Children usually love ___ cartoons.'),'–',['the','a','an'],['حديث عام عن الرسوم المتحركة.']]
 ])});

/* ===== الوحدة ٥ ===== */
A(5,'صيغة الطلب بعد بعض الأفعال',{
 idea:['بعد أفعال وعبارات مثل {suggest, recommend, insist, It’s important that, It’s essential that} يأتي الفاعل ثم الفعل الأصلي بلا {s}.','{The manager suggested that he take a break.}، {It’s essential that everyone be on time.}','وللنفي نضع {not} قبل الفعل: {I recommend that she not sign the contract.}'],
 rule:'{suggest / insist / essential} + {that} + فاعل + فعل أصلي',
 gen:S([
  [F('The doctor recommended that he ___ more.'),'rest',['rests','rested','to rest'],['بعد {recommended that} الفعل الأصلي.']],
  [F('It’s important that she ___ the report today.'),'finish',['finishes','finished','will finish'],['{It’s important that} + فعل أصلي.']],
  [F('My boss insisted that I ___ the meeting.'),'attend',['attended','attends','attending'],['بعد {insisted that} الفعل الأصلي.']],
  [F('It’s essential that you ___ late.'),'not be',['don’t be','aren’t','not are'],['النفي: {not} + الفعل الأصلي.']]
 ])});
A(5,`${E('I’d like you to')} والطلبات في العمل`,{
 idea:['نطلب من شخص فعل شيء: {I’d like you to call the client.}، {I want you to send the file.}','الترتيب: {want / would like} + الشخص + {to} + الفعل.','وطلبات مهذبة: {Could you do me a favor?}، {Would you mind helping me?} (بعد {mind} الفعل مع {ing}).'],
 rule:'{I’d like / I want} + شخص + {to} + فعل · {Would you mind} + {ing}',
 gen:S([
  [F('I’d like you ___ this letter.'),'to type',['type','typing','typed'],['{would like + شخص + to}.']],
  [F('Would you mind ___ the door?'),'closing',['to close','close','closed'],['بعد {mind} الفعل مع {ing}.']],
  ['أي جملة صحيحة؟','She wants me to work late.',['She wants that I work late.','She wants me work late.','She wants me working late.'],['{want + me + to work}.']],
  ['ما معنى {Could you do me a favor?}؟','هل تقدم لي خدمة؟',['هل تحب عملك؟','هل أنت متفرغ؟','هل لديك وظيفة؟'],['{favor} معروف أو خدمة.']]
 ])});

/* ===== الوحدة ٦ ===== */
A(6,'المصدر و ing بعد الأفعال',{
 idea:['أفعال بعدها {ing}: {avoid, enjoy, finish, keep, mind, suggest, consider}: {We should avoid wasting water.}','أفعال بعدها {to}: {decide, hope, plan, promise, refuse, agree, learn}: {They decided to recycle more.}','وأفعال تقبل الاثنين بالمعنى نفسه: {like, love, start, begin}.'],
 rule:'{avoid / enjoy / keep} + {ing} · {decide / hope / plan} + {to}',
 gen:S([
  [F('We should avoid ___ plastic bags.'),'using',['to use','use','used'],['{avoid} + {ing}.']],
  [F('The city plans ___ more trees.'),'to plant',['planting','plant','planted'],['{plan} + {to}.']],
  [F('Keep ___ the lights off when you leave.'),'turning',['to turn','turn','turned'],['{keep} + {ing}.']],
  [F('They refused ___ the old factory.'),'to close',['closing','close','closed'],['{refuse} + {to}.']],
  [F('Have you considered ___ a bike to work?'),'riding',['to ride','ride','rode'],['{consider} + {ing}.']]
 ])});
A(6,'البيئة والاقتراحات',{
 idea:['{recycle} يعيد التدوير، {pollution} التلوث، {waste} يهدر أو نفايات، {renewable energy} طاقة متجددة، {carbon footprint} البصمة الكربونية.','نقترح: {Why don’t we …?}، {How about + ing?}، {We could …}.','ونفضّل بـ {I’d rather} + الفعل الأصلي: {I’d rather walk than drive.}'],
 rule:'{Why don’t we …?} · {How about + ing?} · {I’d rather … than …}',
 gen:S([
  ['ما معنى {renewable energy}؟','الطاقة المتجددة',['الطاقة النووية','الكهرباء الغالية','توفير الطاقة'],['{renewable} متجدد، مثل الشمس والرياح.']],
  [F('How about ___ our old clothes?'),'donating',['donate','to donate','donated'],['{How about} + {ing}.']],
  [F('I’d rather take the bus ___ drive.'),'than',['to','that','then'],['{I’d rather A than B}.']],
  ['ما معنى {pollution}؟','التلوث',['الحلول','السكان','الطاقة'],['{pollution} تلوث.']]
 ])});
}
