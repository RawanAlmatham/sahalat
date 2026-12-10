/* اللغة الإنجليزية · الصف الثاني الثانوي · الفصل الدراسي الثاني (Mega Goal 2، الوحدات ٧ إلى ١٢)
   عناوين الوحدات وقواعدها على ترتيب كتاب وزارة التعليم ١٤٤٧، والشرح والأمثلة والأسئلة مكتوبة خصيصًا لسهالات. */
{
const {E,A,Q,S,F,rnd,mix}=window.ENG;
grade('ens2b');
chapter(7,E('There’s No Place Like Home'),'لا مكان مثل البيت');
chapter(8,E('The Sporting Life'),'الحياة الرياضية');
chapter(9,E('Laugh Out Loud'),'اضحك بصوت عالٍ');
chapter(10,E('You Are What You Eat'),'أنت ما تأكله');
chapter(11,E('Amazing Animals'),'حيوانات مذهلة');
chapter(12,E('What Would You Do?'),'ماذا كنت ستفعل؟');

const ORDER=[['a beautiful old wooden house','a wooden old beautiful house','an old beautiful wooden house'],['a big new white car','a white new big car','a new white big car'],['a lovely small round table','a round small lovely table','a small lovely round table'],['a nice long blue scarf','a blue long nice scarf','a long nice blue scarf'],['an expensive modern Italian sofa','an Italian modern expensive sofa','a modern expensive Italian sofa'],['a cozy little brick cottage','a brick little cozy cottage','a little cozy brick cottage']];
const gOrd=()=>{ const [c,...w]=rnd(ORDER); return Q('أي ترتيب للصفات صحيح؟',c,w,['الترتيب: الرأي ← الحجم ← العمر ← الشكل ← اللون ← الأصل ← المادة ← الاسم.',`الصحيح: {${c}}`]); };

/* ===== الوحدة ٧ ===== */
A(7,'ترتيب الصفات',{
 idea:['إذا وصفنا الاسم بأكثر من صفة نرتبها هكذا: رأي، حجم، عمر، شكل، لون، أصل، مادة، ثم الاسم.','{a lovely big old round red Turkish wooden table}، لكننا في الواقع نستعمل صفتين أو ثلاثًا فقط.','مثال: {a spacious new apartment}، {a small white stone house}.'],
 rule:'رأي ← حجم ← عمر ← شكل ← لون ← أصل ← مادة ← الاسم',
 gen:S([],[gOrd])});
A(7,`${E('too')} و ${E('enough')}`,{
 idea:['{too} + صفة: أكثر من اللازم: {The apartment is too expensive.}','صفة + {enough}: بما يكفي، و{enough} + اسم: {The room isn’t big enough.}، {We don’t have enough space.}','ونضيف {to} + فعل أو {for} + شخص: {It’s too small for a family of five.}'],
 rule:'{too} + صفة · صفة + {enough} · {enough} + اسم',
 gen:S([
  [F('The kitchen is ___ small to cook in.'),'too',['enough','very enough','so'],['أصغر من اللازم.']],
  [F('Is the garden big ___ for a pool?'),'enough',['too','so','much'],['صفة + {enough}.']],
  [F('There aren’t ___ bedrooms for everyone.'),'enough',['too','too many enough','so'],['{enough} + اسم.']],
  ['أي جملة صحيحة؟','The house is too far from my school.',['The house is enough far from my school.','The house is far too enough.','The house too is far.'],['{too far}.']]
 ])});

/* ===== الوحدة ٨ ===== */
A(8,'الفعل مع ing فاعلًا',{
 idea:['يمكن أن يكون الفعل مع {ing} فاعلًا في أول الجملة: {Swimming is good exercise.}','الفعل بعده مفرد: {Running every day keeps you fit.}','{Winning isn’t everything.} الفوز ليس كل شيء.'],
 rule:'الفعل {ing} + فعل مفرد',
 gen:S([
  [F('___ is my favorite sport.'),'Cycling',['Cycle','To cycling','Cycles'],['الفاعل فعل مع {ing}.']],
  [F('Playing team sports ___ you make friends.'),'helps',['help','helping','are helping'],['الفاعل {Playing} مفرد.']],
  [F('___ enough water is important for athletes.'),'Drinking',['Drink','Drinks','Drank'],['الفاعل فعل مع {ing}.']],
  ['أي جملة صحيحة؟','Watching football is fun.',['Watch football is fun.','Watching football are fun.','Watched football is fun.'],['{Watching} فاعل مفرد.']]
 ])});
A(8,'المضارع التام والتفضيل والمدة',{
 idea:['نجمع صفة التفضيل مع المضارع التام لنتحدث عن التجربة: {It’s the best match I’ve ever seen.}','ونسأل عن المدة بـ {How long}: {How long have you been training?}','{have been + ing} للنشاط المستمر، و{have + pp} للنتيجة: {She has won three medals.}'],
 rule:'{the best … I’ve ever + pp} · {How long have you been + ing?}',
 gen:S([
  [F('That was the most exciting game I have ever ___.'),'watched',['watch','watching','was watched'],['{have ever} + التصريف الثالث.']],
  [F('How long ___ she been playing tennis?'),'has',['have','did','is'],['{she} ← {has}.']],
  [F('He ___ five gold medals so far.'),'has won',['has been winning','wins','won so'],['عدد الميداليات نتيجة: تام بسيط.']],
  [F('They ___ for the Olympics since January.'),'have been training',['trained','train','are train'],['نشاط مستمر منذ يناير.']]
 ])});

/* ===== الوحدة ٩ ===== */
A(9,`المقارنة المزدوجة ${E('the … the …')}`,{
 idea:['نربط تغيّرين معًا: {The more you laugh, the happier you feel.} كلما ضحكت أكثر شعرت بسعادة أكبر.','الصيغة: {the} + مقارنة + جملة، {the} + مقارنة + جملة.','{The sooner, the better.} كلما كان أسرع كان أفضل.'],
 rule:'{The} + مقارنة … ، {the} + مقارنة …',
 gen:S([
  [F('The more you practice, ___ you get.'),'the better',['better','the best','more better'],['{the} + مقارنة.']],
  [F('The ___ the joke, the louder they laughed.'),'funnier',['funniest','more funny','funny'],['مقارنة من {funny}: {funnier}.']],
  ['ما معنى {The older he gets, the wiser he becomes.}؟','كلما كبر في السن ازداد حكمة',['هو كبير وحكيم','كان حكيمًا في صغره','لا يزداد حكمة'],['{the … the …} كلما… ازداد.']],
  [F('The less you sleep, the ___ you feel.'),'worse',['bad','worst','badder'],['مقارنة {bad} = {worse}.']]
 ])});
A(9,`${E('so … that')} و ${E('such … that')}`,{
 idea:['{so} + صفة + {that}: {The movie was so funny that we cried.}','{such} + (صفة) + اسم + {that}: {It was such a funny movie that we cried.}','مع الجمع وغير المعدود: {such funny jokes}، {such good advice}.'],
 rule:'{so} + صفة + {that} · {such (a)} + صفة + اسم + {that}',
 gen:S([
  [F('He was ___ tired that he fell asleep.'),'so',['such','such a','too'],['بعده صفة فقط.']],
  [F('It was ___ boring lecture that I left.'),'such a',['so','such','so a'],['بعده صفة + اسم مفرد.']],
  [F('They told ___ funny stories that everyone laughed.'),'such',['so','such a','so much'],['اسم جمع: {such} بلا {a}.']],
  [F('The test was so hard ___ nobody finished it.'),'that',['than','what','as'],['{so … that}.']]
 ])});

/* ===== الوحدة ١٠ ===== */
A(10,'الأفعال المركبة المنفصلة وغير المنفصلة',{
 idea:['بعض الأفعال المركبة يمكن أن نفصلها بالمفعول: {Turn off the oven.} أو {Turn the oven off.}','إذا كان المفعول ضميرًا يجب أن يأتي في الوسط: {Turn it off.} (ولا نقول {Turn off it}).','وبعضها لا ينفصل: {look after the baby}، {get on the bus}، {run out of milk}.'],
 rule:'منفصل: {turn it off} · غير منفصل: {look after it}',
 gen:S([
  ['أي جملة صحيحة؟','Please pick it up.',['Please pick up it.','Please it pick up.','Please pick it.'],['الضمير يأتي بين الفعل والحرف.']],
  ['ما معنى {We’ve run out of sugar.}؟','نفد السكر',['اشترينا سكرًا','لدينا سكر كثير','ركضنا لشراء السكر'],['{run out of} نفد.']],
  [F('Can you look ___ my cat while I’m away?'),'after',['for','up','on'],['{look after} يعتني.']],
  ['أي جملة صحيحة؟','Try it on before you buy it.',['Try on it before you buy it.','Try it before on you buy.','Try on before it you buy.'],['{try on} منفصل مع الضمير: {try it on}.']]
 ])});
A(10,'عبارات الكمية والعرض',{
 idea:['{plenty of} كثير وكافٍ، {a great deal of} كثير (غير معدود)، {a large number of} عدد كبير (معدود)، {hardly any} تقريبًا لا شيء.','نعرض الطعام: {Would you like some more rice?}، ونقبل: {Yes, please. Just a little.}، ونرفض: {No, thanks. I’m full.}','كلمات الترتيب في الوصفات: {first, then, next, after that, finally}.'],
 rule:'{a great deal of} + غير معدود · {a large number of} + معدود · {Would you like …?}',
 gen:S([
  [F('This dish contains a great deal of ___.'),'sugar',['eggs','apples','potatoes'],['{a great deal of} مع غير المعدود.']],
  [F('A large number of ___ eat fast food.'),'teenagers',['bread','rice','water'],['{a large number of} مع المعدود الجمع.']],
  ['كيف نرفض بأدب زيادة الطعام؟','No, thanks. I’m full.',['No. I don’t like it.','Stop it.','I want nothing more you.'],['{I’m full} شبعت.']],
  ['ما معنى {There’s hardly any milk left.}؟','لم يبقَ حليب تقريبًا',['بقي حليب كثير','الحليب صعب','لا نشرب الحليب'],['{hardly any} تقريبًا لا شيء.']]
 ])});

/* ===== الوحدة ١١ ===== */
A(11,'المبني للمجهول مع الأفعال الناقصة والتقارير',{
 idea:['مع الأفعال الناقصة: {can / must / should / might} + {be} + التصريف الثالث: {Endangered animals must be protected.}','مع أفعال النقل: {It is said that…}، {It is believed that…}: {It is believed that dolphins are very intelligent.}','أو: {Dolphins are believed to be very intelligent.}'],
 rule:'فعل ناقص + {be} + pp · {It is said / believed that …}',
 gen:S([
  [F('Wild animals should not ___ as pets.'),'be kept',['keep','be keep','kept'],['فعل ناقص + {be} + التصريف الثالث.']],
  [F('It ___ that elephants never forget.'),'is said',['says','is saying','said is'],['{It is said that}.']],
  [F('Bees are known ___ very important for plants.'),'to be',['being','be','are'],['{are known to be}.']],
  [F('This species can ___ only in Africa.'),'be found',['find','be find','found'],['{can be found}.']]
 ])});
A(11,`${E('both / either / neither')}`,{
 idea:['{both … and} كلاهما: {Both lions and tigers are big cats.}','{either … or} إما … أو: {You can see either eagles or hawks here.}','{neither … nor} لا … ولا: {Neither penguins nor ostriches can fly.}'],
 rule:'{both … and} · {either … or} · {neither … nor}',
 gen:S([
  [F('___ the whale nor the dolphin is a fish.'),'Neither',['Either','Both','None'],['{neither … nor}.']],
  [F('Both cats ___ dogs make good pets.'),'and',['or','nor','but'],['{both … and}.']],
  [F('We can visit either the zoo ___ the aquarium.'),'or',['nor','and','but'],['{either … or}.']],
  ['ما معنى {Neither of them can swim.}؟','لا أحد منهما يستطيع السباحة',['كلاهما يستطيع السباحة','أحدهما يستطيع السباحة','قد يستطيعان'],['{neither} لا أحد من الاثنين.']]
 ])});

/* ===== الوحدة ١٢ ===== */
A(12,'الشرط التخيلي في الحاضر والماضي',{
 idea:['الحاضر التخيّلي: {If I found a wallet, I would return it.}','الماضي التخيّلي: {If I had found the wallet, I would have returned it.}','والشرط الضمني بلا {if}: {I would never lie.} (أي: في أي موقف)، و{as if} كأن: {He acts as if he were the boss.}'],
 rule:'{If} + ماضٍ ← {would} · {If} + {had pp} ← {would have pp} · {as if}',
 gen:S([
  [F('If you ___ a mistake, would you admit it?'),'made',['make','had made','will make'],['حاضر تخيلي: ماضٍ بسيط بعد {if}.']],
  [F('If he had known the truth, he ___ differently.'),'would have acted',['would act','will act','acted'],['ماضٍ تخيلي.']],
  [F('She talks as if she ___ everything.'),'knew',['knows will','knowing','had know'],['بعد {as if} لشيء غير حقيقي: الماضي.']],
  ['ما معنى {What would you do in my place?}؟','ماذا كنت ستفعل لو كنت مكاني؟',['ماذا فعلت في مكاني؟','أين مكانك؟','ماذا ستفعل غدًا؟'],['{would} للتخيّل.']]
 ])});
A(12,'المستقبل التام و was going to',{
 idea:['المستقبل التام {will have + pp} لحدث سيكتمل قبل وقت في المستقبل: {By 2030, I will have graduated.}','المستقبل المستمر {will be + ing} لحدث مستمر وقتها: {This time next year, I’ll be studying abroad.}','{was / were going to} لخطة في الماضي لم تحدث: {I was going to call you, but I forgot.}'],
 rule:'{will have} + pp · {will be} + {ing} · {was going to}',
 gen:S([
  [F('By next June, she ___ her degree.'),'will have finished',['will finish yesterday','has finished','finishes'],['{By next June} سيكتمل قبله.']],
  [F('I ___ going to buy it, but it was sold out.'),'was',['am','will','had'],['خطة ماضية لم تحدث.']],
  [F('At 8 p.m. tomorrow, we ___ dinner.'),'will be having',['will have had','had','have'],['حدث مستمر في وقت مستقبلي.']],
  ['ما معنى {We were going to travel, but we changed our minds.}؟','كنا ننوي السفر لكن غيّرنا رأينا',['سافرنا ثم رجعنا','سنسافر قريبًا','لم نفكر في السفر'],['{were going to} نية ماضية لم تتم.']]
 ])});
}
