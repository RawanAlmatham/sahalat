/* اللغة الإنجليزية · الصف الثالث الثانوي · الفصل الدراسي الأول (Mega Goal 3، الوحدات ١ إلى ٦)
   عناوين الوحدات وقواعدها على ترتيب كتاب وزارة التعليم ١٤٤٧، والشرح والأمثلة والأسئلة مكتوبة خصيصًا لسهالات. */
{
const {E,A,Q,S,F,rnd,mix}=window.ENG;
grade('ens3');
chapter(1,E('Two Is Better Than One'),'اثنان خير من واحد');
chapter(2,E('Influential People'),'أشخاص مؤثرون');
chapter(3,E('What Will They Think of Next?'),'ماذا سيخترعون بعد؟');
chapter(4,E('The World of TV'),'عالم التلفاز');
chapter(5,E('Do You Really Need It?'),'هل تحتاجه حقًا؟');
chapter(6,E('The Gender Divide'),'الفروق بين الجنسين');

/* ===== الوحدة ١ ===== */
A(1,`${E('another / other / others')}`,{
 idea:['{another} واحد آخر (مع المفرد): {Can I have another cup?}','{other} آخرون أو أخرى (مع الجمع أو قبل اسم): {other people}، و{the other} الآخر من اثنين.','{others} تأتي وحدها بلا اسم: {Some birds migrate; others stay.}'],
 rule:'{another} + مفرد · {other} + جمع · {others} وحدها',
 gen:S([
  [F('Some animals hunt alone; ___ hunt in groups.'),'others',['other','another','the another'],['بلا اسم بعدها: {others}.']],
  [F('Would you like ___ piece of cake?'),'another',['other','others','the others'],['مفرد: {another}.']],
  [F('I have two brothers. One is a doctor, and ___ is a teacher.'),'the other',['another','other','others'],['الثاني من اثنين: {the other}.']],
  [F('Bees help ___ plants grow.'),'other',['another','others','an other'],['قبل اسم جمع: {other}.']]
 ])});
A(1,'التوكيد بـ do والصفات المتدرجة',{
 idea:['نؤكد الفعل بإضافة {do / does / did} قبله: {I do like this painting!}، {She did call you.}','الصفات المتدرجة تقبل {very}: {very big}. أما غير المتدرجة فهي قصوى بطبيعتها: {enormous, freezing, exhausted, perfect}.','مع غير المتدرجة نستعمل {absolutely} أو {completely}: {absolutely exhausted}.'],
 rule:'{do / does / did} + فعل للتوكيد · {very} + متدرجة · {absolutely} + قصوى',
 gen:S([
  [F('It was ___ freezing outside.'),'absolutely',['very','a bit','fairly'],['{freezing} صفة قصوى.']],
  [F('I ___ finish my homework! Look.'),'did',['do','was','have'],['توكيد في الماضي: {did finish}.']],
  [F('The museum is ___ big.'),'very',['absolutely','completely','totally enormous'],['{big} متدرجة.']],
  ['أي صفة غير متدرجة؟','exhausted',['tired','cold','hungry'],['{exhausted} = متعب جدًا أصلًا.']]
 ])});

/* ===== الوحدة ٢ ===== */
A(2,`${E('used to')} و ${E('be used to')} و ${E('would')}`,{
 idea:['{used to} + فعل أصلي: عادة ماضية انتهت: {He used to work in a bank.}','{be / get used to} + اسم أو {ing}: معتاد على: {She is used to speaking in public.}','{would} لفعل متكرر في الماضي: {He would practice every morning.}'],
 rule:'{used to} + فعل · {be used to} + {ing} · {would} + فعل متكرر',
 gen:S([
  [F('Famous people are used to ___ photographed.'),'being',['be','been','being to'],['{be used to} + {ing}.']],
  [F('He ___ live in a small village before he became famous.'),'used to',['is used to','would be','use'],['عادة أو حالة ماضية.']],
  [F('She’s getting used to ___ early.'),'waking up',['wake up','woke up','to wake'],['{get used to} + {ing}.']],
  ['ما معنى {I’m not used to the cold.}؟','لست معتادًا على البرد',['كنت أحب البرد','لا أستعمل البرد','لم أعد أشعر بالبرد'],['{be used to} معتاد على.']]
 ])});
A(2,'المضارع التام والماضي البسيط',{
 idea:['الماضي البسيط لإنجاز في وقت محدد أو لشخص توفي: {Ibn Sina wrote many books.}','المضارع التام لإنجازات حتى الآن لشخص ما زال حيًا: {She has written three books so far.}','{has gone} ذهب ولم يرجع، و{has been} ذهب ورجع.'],
 rule:'وقت محدد أو انتهى ← ماضٍ · حتى الآن ← {have / has} + pp',
 gen:S([
  [F('Ibn al-Haytham ___ important discoveries in optics.'),'made',['has made','makes','have made'],['شخص من الماضي.']],
  [F('She ___ five awards so far.'),'has won',['won','wins','win'],['{so far} حتى الآن.']],
  [F('He isn’t here. He ___ to Jeddah.'),'has gone',['has been','went yesterday at','goes'],['ذهب ولم يرجع.']],
  [F('I ___ to Paris twice. I loved it.'),'have been',['have gone','went twice to','am'],['تجربة ذهاب ورجوع.']]
 ])});

/* ===== الوحدة ٣ ===== */
A(3,'المستقبل التام والمستقبل التام المستمر',{
 idea:['المستقبل التام {will have + pp}: حدث سيكتمل قبل وقت في المستقبل: {By 2100, scientists will have found a cure.}','المستقبل التام المستمر {will have been + ing}: مدة نشاط حتى وقت في المستقبل: {By June, I will have been studying English for ten years.}','كلمات تدلنا: {by, by the time, by then}.'],
 rule:'{will have} + pp · {will have been} + {ing} ← {by …}',
 gen:S([
  [F('By 2050, robots ___ many jobs.'),'will have replaced',['will replace by','have replaced','replaced'],['سيكتمل قبل ٢٠٥٠.']],
  [F('By next month, we ___ here for a year.'),'will have been living',['will live','lived','have lived'],['مدة حتى وقت مستقبلي.']],
  [F('By the time you arrive, I ___ dinner.'),'will have cooked',['cook','cooked','am cooking'],['سيكتمل الطبخ قبل وصولك.']],
  ['ما معنى {By then, they will have finished the project.}؟','بحلول ذلك الوقت سيكونون قد أنهوا المشروع',['أنهوا المشروع أمس','سيبدؤون المشروع وقتها','لن ينهوا المشروع'],['{will have finished} مستقبل تام.']]
 ])});
A(3,'جمل الزمن في المستقبل',{
 idea:['بعد {when, as soon as, before, after, until} نستعمل المضارع لا {will}، حتى لو كان المعنى مستقبلًا.','{When the new phone comes out, I will buy it.}','{I’ll call you as soon as I arrive.}'],
 rule:'{when / as soon as / before / until} + مضارع ، {will} + فعل',
 gen:S([
  [F('I’ll tell you as soon as I ___ the results.'),'get',['will get','got','would get'],['بعد {as soon as} المضارع.']],
  [F('When scientists ___ a solution, they will publish it.'),'find',['will find','found','finding'],['بعد {when} المضارع.']],
  [F('We won’t leave until the rain ___.'),'stops',['will stop','stopped','stopping'],['بعد {until} المضارع.']],
  ['أي جملة صحيحة؟','Before you go, I’ll give you the key.',['Before you will go, I’ll give you the key.','Before you go, I give you the key will.','Before you went, I’ll give you the key.'],['بعد {Before} المضارع.']]
 ])});

/* ===== الوحدة ٤ ===== */
A(4,`أدوات الربط المزدوجة و ${E('and / but / so / yet')}`,{
 idea:['{both … and}، {either … or}، {neither … nor}: {Neither the news nor the weather report was on.}','أدوات تربط جملتين مستقلتين: {and} و، {but} لكن، {or} أو، {so} لذلك، {yet} ومع ذلك.','{The show was long, yet it was interesting.}'],
 rule:'{both … and} · {either … or} · {neither … nor} · {yet} = {but}',
 gen:S([
  [F('The documentary was old, ___ it was still popular.'),'yet',['so','or','because'],['تعارض: {yet} ومع ذلك.']],
  [F('I was tired, ___ I went to bed early.'),'so',['yet','but','or'],['نتيجة.']],
  [F('You can watch ___ the match or the movie.'),'either',['neither','both','nor'],['{either … or}.']],
  [F('___ my brother and my sister like cartoons.'),'Both',['Either','Neither','Not'],['{both … and}.']]
 ])});
A(4,`${E('I’d rather')} و ${E('I’d prefer')}`,{
 idea:['{I’d rather} + فعل أصلي: {I’d rather watch a documentary.}، و{I’d rather … than …}.','{I’d prefer} + {to} + فعل: {I’d prefer to stay home.}','و{prefer A to B} للتفضيل العام: {I prefer dramas to comedies.}'],
 rule:'{I’d rather} + فعل · {I’d prefer to} + فعل · {prefer A to B}',
 gen:S([
  [F('I’d prefer ___ the news online.'),'to read',['read','reading','than read'],['{I’d prefer to}.']],
  [F('I’d rather ___ a quiz show.'),'watch',['to watch','watching','watched'],['{I’d rather} + فعل أصلي.']],
  [F('She prefers documentaries ___ reality shows.'),'to',['than','from','over to'],['{prefer A to B}.']],
  [F('We’d rather go out ___ stay at home.'),'than',['to','that','then'],['{rather … than}.']]
 ])});

/* ===== الوحدة ٥ ===== */
A(5,'جمل السبب والغرض',{
 idea:['السبب: {because} + جملة، {because of} + اسم، {since / as} + جملة، {now that} بما أن الآن.','الغرض: {to / in order to} + فعل، {so that} + جملة: {I saved money so that I could buy a laptop.}','{I didn’t buy it because of the price.}'],
 rule:'{because} + جملة · {because of} + اسم · {in order to} + فعل · {so that} + جملة',
 gen:S([
  [F('We stayed home ___ the storm.'),'because of',['because','so that','in order to'],['بعده اسم.']],
  [F('She works hard ___ she can buy a car.'),'so that',['in order to','because of','to'],['بعده جملة كاملة للغرض.']],
  [F('He went to the shop ___ buy some bread.'),'to',['so that','because','for'],['غرض + فعل أصلي.']],
  [F('___ I have a job, I can pay for my own things.'),'Now that',['Because of','In order to','So that'],['بما أنني الآن…']]
 ])});
A(5,'الشرط مع unless و in case',{
 idea:['{unless} = إلّا إذا: {Don’t buy it unless you really need it.}','{in case} = تحسّبًا لـ: {Take some cash in case the card doesn’t work.}','{even if} حتى لو، {only if} فقط إذا: {I won’t buy it, even if it’s on sale.}'],
 rule:'{unless} إلّا إذا · {in case} تحسّبًا · {even if} حتى لو',
 gen:S([
  [F('You won’t save money ___ you stop spending.'),'unless',['if','in case','even'],['إلّا إذا توقفت.']],
  [F('Keep the receipt ___ you want to return it.'),'in case',['unless','even if','so'],['تحسّبًا.']],
  [F('I wouldn’t buy that phone ___ it were free.'),'even if',['unless','in case','only'],['حتى لو.']],
  ['ما معنى {Unless you hurry, you’ll miss the sale.}؟','إن لم تسرع فستفوتك التخفيضات',['إذا أسرعت فستفوتك','أسرع لأن التخفيضات انتهت','لن تفوتك أبدًا'],['{unless} = {if … not}.']]
 ])});

/* ===== الوحدة ٦ ===== */
A(6,'أفعال يتغير معناها مع ing و to',{
 idea:['{stop doing} يتوقف عن الفعل، و{stop to do} يتوقف لكي يفعل: {He stopped to drink water.}','{remember doing} يتذكر شيئًا فعله، و{remember to do} يتذكر أن يفعله: {Remember to lock the door.}','{try doing} يجرّب، و{try to do} يحاول بجهد. ومثلها {forget} و{regret}.'],
 rule:'{stop / remember / forget / try} + {ing} ≠ + {to}',
 gen:S([
  [F('I stopped ___ sugar last year. Now I feel better.'),'eating',['to eat','eat','ate'],['توقفت عن الأكل.']],
  [F('Please remember ___ the lights before you leave.'),'to turn off',['turning off','turn off','turned off'],['تذكّر أن تفعل.']],
  [F('I remember ___ this place as a child.'),'visiting',['to visit','visit','visited'],['أتذكر شيئًا فعلته.']],
  [F('On the way home, she stopped ___ some bread.'),'to buy',['buying','buy','bought'],['توقفت لكي تشتري.']]
 ])});
A(6,'المصدر والـ ing بالمبني للمجهول',{
 idea:['المصدر المبني للمجهول {to be + pp}: {Everyone wants to be treated fairly.}','والـ {ing} المبني للمجهول {being + pp}: {Nobody likes being judged.}','ونستعمل الصفة + حرف الجر + {ing}: {She’s capable of leading the team.}'],
 rule:'{to be} + pp · {being} + pp',
 gen:S([
  [F('Children enjoy ___ stories.'),'being told',['to be told','being tell','tell'],['{enjoy} + {being} + pp.']],
  [F('Everyone deserves ___ with respect.'),'to be treated',['being treated','to treat','treated'],['{deserve} + {to be} + pp.']],
  [F('He hates ___ what to do.'),'being told',['to tell','telling','be told'],['يكره أن يُقال له.']],
  [F('She is interested ___ working in engineering.'),'in',['on','at','for'],['{interested in}.']]
 ])});
}
