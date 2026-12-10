/* اللغة الإنجليزية · الصف الأول الثانوي · الفصل الدراسي الأول (Mega Goal 1، الوحدات ١ إلى ٦)
   عناوين الوحدات وقواعدها على ترتيب كتاب وزارة التعليم ١٤٤٧، والشرح والأمثلة والأسئلة مكتوبة خصيصًا لسهالات. */
{
const {E,A,Q,S,F,rnd,mix,gIrr}=window.ENG;
grade('ens1');
chapter(1,E('Big Changes'),'تغيّرات كبيرة');
chapter(2,E('Careers'),'المهن');
chapter(3,E('What Will Be, Will Be'),'ما سيكون سيكون');
chapter(4,E('The Art of Advertising'),'فن الإعلان');
chapter(5,E('Did You Hurt Yourself?'),'هل جرحت نفسك؟');
chapter(6,E('Take My Advice'),'خذ بنصيحتي');

const PASS=[['They make cars in Japan.','Cars are made in Japan.',['Cars made in Japan.','Cars are make in Japan.','Cars were making in Japan.']],['Someone stole my bike.','My bike was stolen.',['My bike stolen.','My bike was stole.','My bike is stolen by.']],['People speak Arabic in Egypt.','Arabic is spoken in Egypt.',['Arabic speaks in Egypt.','Arabic is speak in Egypt.','Arabic was spoken by Egypt.']],['They built the bridge in 1990.','The bridge was built in 1990.',['The bridge is built in 1990.','The bridge was build in 1990.','The bridge built in 1990.']],['The company sells phones online.','Phones are sold online.',['Phones sold online.','Phones are sell online.','Phones is sold online.']],['They showed the ad on TV.','The ad was shown on TV.',['The ad was showed on TV.','The ad is shown on TV yesterday.','The ad shown on TV.']]];
const gPass=()=>{ const [a,c,w]=rnd(PASS); return Q('حوّل الجملة إلى المبني للمجهول:<br>'+E(a),c,w,['المبني للمجهول: {am / is / are / was / were} + التصريف الثالث.','المفعول يصبح فاعلًا، ونختار زمن فعل الكينونة حسب زمن الجملة الأصلية.']); };
const SN=[['I like coffee.','So do I.','Neither do I.'],['I’m tired.','So am I.','Neither am I.'],['I can’t swim.','Neither can I.','So can I.'],['I didn’t see it.','Neither did I.','So did I.'],['I went to Abha.','So did I.','Neither did I.'],['I haven’t finished.','Neither have I.','So have I.'],['I’m not hungry.','Neither am I.','So am I.'],['I will help.','So will I.','Neither will I.']];
const gSN=()=>{ const [a,c,w]=rnd(SN); const aux=c.split(' ')[1]; return Q(`نوافق المتحدث: {${a}}`,c,[w,`So I ${aux}.`,`Neither I ${aux}.`],[/n’t|not/.test(a)?'الجملة منفية، فنوافق بـ {Neither}.':'الجملة مثبتة، فنوافق بـ {So}.','بعدها الفعل المساعد المناسب ثم الفاعل.']); };

/* ===== الوحدة ١ ===== */
A(1,'الماضي البسيط والمضارع التام',{
 idea:['الماضي البسيط لحدث انتهى في وقت محدد: {The first smartphone appeared in 2007.}','المضارع التام لحدث له أثر الآن أو وقته غير محدد: {Smartphones have changed our lives.}','مع {yesterday, in 2010, ago} نستعمل الماضي البسيط، ومع {ever, never, already, yet, since, for} نستعمل غالبًا المضارع التام.'],
 rule:'وقت محدد ← ماضٍ بسيط · أثر الآن أو وقت غير محدد ← {have / has} + التصريف الثالث',
 gen:S([
  [F('The internet ___ the way we communicate.'),'has changed',['changed yesterday','is change','have changed'],['أثر مستمر حتى الآن، والفاعل مفرد: {has changed}.']],
  [F('Man first ___ on the moon in 1969.'),'walked',['has walked','walks','have walked'],['{in 1969} وقت محدد، فنستعمل الماضي البسيط.']],
  [F('I ___ never ___ to Japan.'),'have / been',['did / go','was / be','has / went'],['{never} تجربة في الحياة: {I have never been}.']],
  [F('She ___ her homework two hours ago.'),'finished',['has finished','finishes','have finished'],['{ago} مع الماضي البسيط.']],
  ['أي جملة صحيحة؟','We have lived here since 2015.',['We lived here since 2015.','We have lived here in 2015.','We live here since 2015.'],['{since} مع المضارع التام.']]
 ])});
A(1,'الماضي المستمر مع when',{
 idea:['الماضي المستمر {was / were + ing} لحدث كان مستمرًا في الماضي.','نجمعه مع الماضي البسيط بعد {when} لحدث قصير قطعه: {I was sleeping when the earthquake happened.}','و{while} مع حدثين مستمرين: {While I was reading, my brother was playing.}'],
 rule:'حدث طويل ← {was / were + ing} · {when} + حدث قصير ← ماضٍ بسيط',
 gen:S([
  [F('They ___ dinner when the lights went out.'),'were having',['had','are having','was having'],['حدث مستمر قطعه انقطاع الكهرباء، والفاعل جمع.']],
  [F('I was driving when I ___ the accident.'),'saw',['was seeing','see','have seen'],['الحدث القصير بالماضي البسيط.']],
  [F('What ___ you doing at ten last night?'),'were',['was','did','are'],['{you} ← {were}.']],
  [F('While she ___, the phone rang.'),'was studying',['studied','studies','has studied'],['بعد {while} حدث طويل بالماضي المستمر.']]
 ])});

/* ===== الوحدة ٢ ===== */
A(2,'المضارع التام المستمر',{
 idea:['المضارع التام المستمر {have / has been + ing} لنشاط بدأ في الماضي وما زال مستمرًا، ونركز فيه على المدة: {I have been working here for three years.}','المضارع التام البسيط يركز على النتيجة أو العدد: {I have written three reports.}','نسأل عن المدة: {How long have you been studying English?}'],
 rule:'المدة ← {have / has been + ing} · النتيجة والعدد ← {have / has} + التصريف الثالث',
 gen:S([
  [F('She ___ as a nurse since 2019.'),'has been working',['have been working','is working','worked since'],['نشاط مستمر منذ ٢٠١٩، والفاعل مفرد.']],
  [F('I ___ three emails this morning.'),'have written',['have been writing','am writing','has written'],['ذكرنا العدد (ثلاث رسائل)، فنستعمل التام البسيط.']],
  [F('How long ___ you been waiting?'),'have',['has','did','are'],['{you} ← {have been}.']],
  [F('They ___ football all afternoon. They’re tired.'),'have been playing',['have played twice','played since','are play'],['نشاط مستمر لمدة طويلة ونرى أثره (التعب).']]
 ])});
A(2,'الصفة وحرف الجر والفعل مع ing',{
 idea:['بعض الصفات يأتي بعدها حرف جر ثابت، ثم الفعل مع {ing}: {She’s good at solving problems.}','{interested in}، {good at}، {afraid of}، {tired of}، {excited about}، {responsible for}، {famous for}.','بعد حرف الجر يأتي الفعل دائمًا مع {ing}: {I’m interested in becoming a pilot.}'],
 rule:'الصفة + حرف الجر + الفعل {ing}',
 gen:S([
  [F('He’s interested ___ studying medicine.'),'in',['at','on','of'],['{interested in}.']],
  [F('I’m afraid ___ flying.'),'of',['from','in','at'],['{afraid of}.']],
  [F('She’s good at ___ people.'),'helping',['help','to help','helps'],['بعد حرف الجر الفعل مع {ing}.']],
  [F('A manager is responsible ___ leading a team.'),'for',['of','to','about'],['{responsible for}.']],
  [F('We’re excited ___ starting our new jobs.'),'about',['for','with','on'],['{excited about}.']]
 ])});

/* ===== الوحدة ٣ ===== */
A(3,`${E('will')} و ${E('be going to')}`,{
 idea:['{will} للتنبؤ برأي شخصي أو قرار فوري: {I think robots will do many jobs.}','{be going to} للخطة المقررة أو تنبؤ له دليل الآن: {Look at the sky. It’s going to rain.}','المضارع المستمر لموعد مرتّب: {I’m meeting the manager at ten.}'],
 rule:'رأي أو قرار فوري ← {will} · خطة أو دليل ← {going to} · موعد ← {ing}',
 gen:S([
  [F('I think people ___ live on Mars one day.'),'will',['are going','are living','live'],['تنبؤ برأي شخصي.']],
  [F('Watch out! You ___ fall!'),'are going to',['will','fall','are falling to'],['خطر نراه الآن.']],
  [F('A: I’m thirsty. B: I ___ get you some water.'),'’ll',['’m going to','get','am getting'],['قرار فوري وقت الكلام: {I’ll}.']],
  [F('We ___ our cousins this weekend. We booked the tickets.'),'are visiting',['will visit maybe','visit','visited'],['موعد مرتّب.']]
 ])});
A(3,'المستقبل المستمر',{
 idea:['المستقبل المستمر {will be + ing} لحدث سيكون مستمرًا في لحظة محددة في المستقبل.','{This time tomorrow, I will be flying to London.}','ونستعمله للسؤال المهذب عن خطط الآخرين: {Will you be using the car tonight?}'],
 rule:'{will be} + الفعل {ing} ← لحظة في المستقبل',
 gen:S([
  [F('At 9 a.m. tomorrow, I ___ my exam.'),'will be taking',['will take yesterday','am take','took'],['حدث مستمر في لحظة مستقبلية.']],
  [F('Don’t call at 8. We ___ dinner.'),'will be having',['had','have had','were having'],['سنكون في منتصف العشاء.']],
  ['ما معنى {This time next week, she will be relaxing on the beach.}؟','في مثل هذا الوقت الأسبوع القادم ستكون تسترخي على الشاطئ',['استرخت على الشاطئ الأسبوع الماضي','تسترخي الآن على الشاطئ','لن تذهب إلى الشاطئ'],['{will be relaxing} مستقبل مستمر.']],
  ['أي سؤال مهذب عن الخطط؟','Will you be coming to the meeting?',['You come to the meeting?','Will you coming to the meeting?','Are you will come?'],['{Will you be + ing}.']]
 ])});

/* ===== الوحدة ٤ ===== */
A(4,'المبني للمجهول',{
 idea:['نستعمل المبني للمجهول عندما يكون الفاعل غير معروف أو غير مهم، ونركز على الحدث: {This product is made in Saudi Arabia.}','يتكون من فعل الكينونة + التصريف الثالث: مضارع {is / are made}، ماضٍ {was / were made}.','إذا أردنا ذكر الفاعل نضيف {by}: {The ad was designed by a young artist.}'],
 rule:'{am / is / are / was / were} + التصريف الثالث · {by} + الفاعل',
 gen:S([
  [F('This ad ___ by millions of people last year.'),'was watched',['watched','is watch','were watched'],['ماضٍ ومفرد: {was watched}.']],
  [F('Many phones ___ in China.'),'are produced',['produce','is produced','are produce'],['جمع ومضارع: {are produced}.']]
 ],[gPass],.7)});
A(4,`المقارنة و ${E('look / sound / taste like')}`,{
 idea:['أفعال الحواس يأتي بعدها صفة: {It looks nice.}، {It tastes delicious.}','ومع الاسم نضيف {like}: {It looks like a sports car.}، {It sounds like a great idea.}','وللمقارنة: {This phone is lighter than that one.}، {It’s the best product on the market.}، {as good as}.'],
 rule:'فعل الحاسة + صفة · فعل الحاسة + {like} + اسم',
 gen:S([
  [F('This perfume smells ___ roses.'),'like',['as','than','to'],['بعده اسم {roses}، فنضيف {like}.']],
  [F('Your plan sounds ___.'),'great',['like great','greatly','as great'],['بعد فعل الحاسة صفة مباشرة.']],
  [F('This brand is ___ than the old one.'),'more popular',['most popular','popularer','the more popular'],['مقارنة بين شيئين، صفة طويلة.']],
  [F('The new model is as fast ___ the old one.'),'as',['than','like','so'],['{as fast as}.']],
  [F('It tastes ___ chocolate.'),'like',['as','such','so'],['بعده اسم.']]
 ])});

/* ===== الوحدة ٥ ===== */
A(5,`الموافقة بـ ${E('so')} و ${E('neither')}`,{
 idea:['نوافق على جملة مثبتة بـ {So} + الفعل المساعد + الفاعل: {I love football. So do I.}','ونوافق على جملة منفية بـ {Neither}: {I can’t cook. Neither can I.}','نستعمل الفعل المساعد نفسه، أو {do / does / did} إذا كان الفعل عاديًا.'],
 rule:'مثبت ← {So} + مساعد + فاعل · منفي ← {Neither} + مساعد + فاعل',
 gen:S([],[gSN])});
A(5,'الحوادث والإسعافات',{
 idea:['{hurt} يؤذي، {cut} يجرح، {burn} يحرق، {break} يكسر، {fall down} يسقط، {slip} ينزلق.','{bandage} ضمادة، {first aid} إسعافات أولية، {emergency} طوارئ، {injury} إصابة.','نسأل: {Did you hurt yourself?} ونربط السبب بالنتيجة: {I slipped because the floor was wet.}'],
 rule:'{hurt / cut / burn yourself} · {first aid} · {because} سبب · {so} نتيجة',
 gen:S([
  ['ما معنى {first aid}؟','الإسعافات الأولية',['أول مساعدة مالية','الطوارئ','غرفة العمليات'],['{first aid} إسعافات أولية.']],
  [F('She cut ___ while cooking.'),'herself',['her','hers','himself'],['جرحت نفسها: {herself}.']],
  [F('The floor was wet, ___ he slipped.'),'so',['because','but','although'],['الانزلاق نتيجة.']],
  ['ما معنى {injury}؟','إصابة',['مرض','علاج','حادث سير'],['{injury} إصابة في الجسم.']],
  [F('I burned my hand ___ the pan was hot.'),'because',['so','and','or'],['حرارة القدر سبب.']]
 ])});

/* ===== الوحدة ٦ ===== */
A(6,'أفعال النصيحة',{
 idea:['{should} و{ought to} للنصيحة: {You should see a doctor.}، {You ought to rest.}','{had better} نصيحة قوية فيها تحذير: {You’d better leave now, or you’ll miss the bus.}','{might / could} لاقتراح ألطف: {You could try some tea with honey.}'],
 rule:'{should / ought to} · {had better} تحذير · {could / might} اقتراح',
 gen:S([
  [F('You ___ better take an umbrella. It’s going to rain.'),'had',['have','should','would'],['{had better} نصيحة قوية.']],
  [F('You ought ___ drink more water.'),'to',['–','for','that'],['{ought to}.']],
  ['أي جملة صحيحة؟','You’d better not be late.',['You’d better to not be late.','You’d not better be late.','You had better don’t be late.'],['النفي: {had better not} + الفعل.']],
  [F('If you have a cold, you ___ try hot soup.'),'could',['must not','could to','had'],['اقتراح لطيف.']],
  ['ما معنى {You ought to apologize.}؟','ينبغي أن تعتذر',['يجب ألّا تعتذر','اعتذرت','لن تعتذر'],['{ought to} ينبغي.']]
 ])});
A(6,'الأفعال المركبة',{
 idea:['الفعل المركب فعل مع حرف يغيّر معناه: {look after} يعتني بـ، {give up} يستسلم أو يقلع عن، {take up} يبدأ هواية.','{cut down on} يقلل من، {get over} يتعافى من، {look up} يبحث عن معلومة.','مثال: {You should cut down on sugar.}'],
 rule:'{give up} · {look after} · {cut down on} · {get over}',
 gen:S([
  ['ما معنى {give up smoking}؟','الإقلاع عن التدخين',['البدء بالتدخين','التدخين كثيرًا','بيع السجائر'],['{give up} يقلع عن.']],
  ['ما معنى {look after}؟','يعتني بـ',['يبحث عن','ينظر خلف','يتبع'],['{look after the baby} يعتني بالطفل.']],
  [F('It took him two weeks to get ___ the flu.'),'over',['up','off','on'],['{get over} يتعافى.']],
  [F('Doctors advise us to cut down ___ fast food.'),'on',['in','to','at'],['{cut down on} يقلل من.']],
  ['ما معنى {take up swimming}؟','يبدأ ممارسة السباحة',['يترك السباحة','يشاهد السباحة','يعلّم السباحة'],['{take up} يبدأ هواية.']]
 ])});
}
