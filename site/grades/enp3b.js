/* اللغة الإنجليزية · الصف الثالث الابتدائي · الفصل الدراسي الثاني (We Can 3)
   عناوين الوحدات على ترتيب كتاب وزارة التعليم ١٤٤٧، والشرح والأسئلة مكتوبة خصيصًا لسهالات. */
{
const {E,A,Q,S,F,V,rnd,mix,gProg,gThereIs}=window.ENG;
grade('enp3b');
chapter(1,E('Fun on the Weekend'),'متعة عطلة نهاية الأسبوع');
chapter(2,E('Life’s Ups and Downs'),'أفراح الحياة وأحزانها');
chapter(3,E('My School Is Cool!'),'مدرستي رائعة!');
chapter(4,E('A Healthy Life'),'حياة صحية');
chapter(5,E('Hanging Out in Town'),'نزهة في المدينة');
chapter(6,E('My Dream Vacation'),'إجازة أحلامي');

const WKND=[['go to the beach','يذهب إلى الشاطئ'],['visit grandma','يزور الجدة'],['go camping','يذهب في رحلة تخييم'],['play video games','يلعب ألعاب الفيديو'],['bake a cake','يخبز كعكة'],['go shopping','يتسوّق'],['watch a movie','يشاهد فيلمًا'],['have a picnic','يتنزه ويأكل في الهواء الطلق']];
const MOOD=[['excited','متحمس'],['worried','قلق'],['proud','فخور'],['bored','يشعر بالملل'],['surprised','متفاجئ'],['nervous','متوتر'],['upset','منزعج'],['happy','سعيد']];
const SUBJ=[['math','الرياضيات'],['science','العلوم'],['English','الإنجليزي'],['Arabic','العربي'],['art','التربية الفنية'],['P.E.','التربية البدنية'],['library','المكتبة'],['playground','ساحة اللعب'],['classroom','الفصل'],['lunchroom','المقصف']];
const HEALTH=[['vegetables','خضروات'],['fruit','فواكه'],['water','ماء'],['exercise','يتمرّن'],['sleep','ينام'],['candy','حلوى'],['soda','مشروب غازي'],['chips','رقائق البطاطس'],['healthy','صحي'],['unhealthy','غير صحي']];
const TOWN=[['bakery','مخبز'],['bank','بنك'],['bookstore','مكتبة لبيع الكتب'],['restaurant','مطعم'],['toy store','محل ألعاب'],['mall','مجمع تجاري'],['museum','متحف'],['pharmacy','صيدلية'],['park','حديقة عامة'],['post office','مكتب بريد']];
const VAC=[['beach','شاطئ'],['island','جزيرة'],['desert','صحراء'],['mountains','جبال'],['hotel','فندق'],['suitcase','حقيبة سفر'],['passport','جواز سفر'],['camera','كاميرا'],['plane','طائرة'],['map','خريطة']];
const gShould=()=>{ const good=Math.random()<.5, it=good?rnd(['eat vegetables','drink water','exercise every day','sleep early','wash your hands']):rnd(['eat a lot of candy','drink soda every day','stay up late','eat chips every day']);
  return Q(F(`You ___ ${it}.`),good?'should':'shouldn’t',[good?'shouldn’t':'should','can','are'],[good?'هذه عادة صحية، فننصح بها بـ {should}.':'هذه عادة غير صحية، فننصح بتركها بـ {shouldn’t}.']); };
const gGoingP=()=>{ const s=rnd([['I','am'],['We','are'],['She','is'],['They','are'],['He','is']]), [p]=rnd(VAC.slice(0,4)); return Q(F(`${s[0]} ___ going to visit the ${p}.`),s[1],['am','is','are'].filter(x=>x!==s[1]),['خطة في المستقبل: {be going to}.',`مع {${s[0]}} نستعمل {${s[1]}}.`]); };

A(1,'نشاطات العطلة',{
 idea:['في عطلة نهاية الأسبوع: {go to the beach} نذهب للشاطئ، {visit grandma} نزور الجدة، {go camping} نخيّم، {bake a cake} نخبز كعكة.','نسأل: {What are you doing?} ماذا تفعل؟ ونجيب: {I’m baking a cake.}','{weekend} عطلة نهاية الأسبوع.'],
 rule:'{What are you doing?} ← {I’m …ing}',
 gen:S([['ما معنى {weekend}؟','عطلة نهاية الأسبوع',['يوم الدراسة','الإجازة الصيفية','أول الأسبوع'],['{weekend} الجمعة والسبت.']]],[V(WKND),gProg],.8)});
A(2,'المشاعر وأسبابها',{
 idea:['{excited} متحمس، {worried} قلق، {proud} فخور، {bored} يشعر بالملل، {surprised} متفاجئ، {nervous} متوتر.','نسأل عن السبب بـ {Why?} ونجيب بـ {because}: {I’m happy because it’s my birthday.}','{because} لأن.'],
 rule:'{Why are you …?} ← {because …}',
 gen:S([[F('I’m proud ___ I won the race.'),'because',['so','but','and'],['السبب بعد {because}.']],['ما معنى {Why are you sad?}؟','لماذا أنت حزين؟',['هل أنت حزين؟','متى حزنت؟','أنت حزين جدًا'],['{Why} لماذا.']]],[V(MOOD)],.75)});
A(3,'مدرستي',{
 idea:['المواد: {math} الرياضيات، {science} العلوم، {English}، {Arabic}، {art} الفنية، {P.E.} البدنية.','أماكن المدرسة: {library} مكتبة، {playground} ساحة اللعب، {classroom} الفصل، {lunchroom} المقصف.','نسأل: {What’s your favorite subject?} ونجيب: {My favorite subject is science.}'],
 rule:'{My favorite subject is …}',
 gen:S([['ما معنى {favorite}؟','مفضل',['صعب','جديد','كبير'],['{favorite} المفضل.']]],[V(SUBJ)],.85)});
A(4,'حياة صحية',{
 idea:['طعام صحي: {vegetables} خضروات، {fruit} فواكه، {water} ماء. وغير صحي: {candy} حلوى، {soda} مشروب غازي، {chips} رقائق.','ننصح بـ {should}: {You should eat fruit.} ينبغي أن تأكل الفاكهة.','وننصح بالترك بـ {shouldn’t}: {You shouldn’t eat a lot of candy.}'],
 rule:'{should} ينبغي · {shouldn’t} لا ينبغي',
 gen:S([],[V(HEALTH),gShould],.5)});
A(5,'الأماكن في المدينة',{
 idea:['{bakery} مخبز، {bank} بنك، {restaurant} مطعم، {toy store} محل ألعاب، {mall} مجمع تجاري، {museum} متحف، {pharmacy} صيدلية.','نقول ما يوجد: {There is a bakery next to the bank.}','ونسأل: {Is there a park?} هل توجد حديقة؟'],
 rule:'{There is / There are} · {next to} بجانب',
 gen:S([['أين نشتري الدواء؟','pharmacy',['bakery','bank','museum'],['الصيدلية = {pharmacy}.']]],[V(TOWN),gThereIs],.75)});
A(6,'إجازة الأحلام',{
 idea:['{beach} شاطئ، {island} جزيرة، {desert} صحراء، {mountains} جبال، {hotel} فندق، {suitcase} حقيبة سفر، {passport} جواز سفر.','نتحدث عن خطة الإجازة بـ {going to}: {I’m going to visit an island.}','{We are going to stay in a hotel.}'],
 rule:'{am / is / are} + {going to} + الفعل',
 gen:S([],[V(VAC),gGoingP],.6)});
}
