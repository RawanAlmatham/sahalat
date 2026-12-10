/* اللغة الإنجليزية · الصف الأول الثانوي · الفصل الدراسي الثاني (Mega Goal 1، الوحدات ٧ إلى ١٢)
   عناوين الوحدات وقواعدها على ترتيب كتاب وزارة التعليم ١٤٤٧، والشرح والأمثلة والأسئلة مكتوبة خصيصًا لسهالات. */
{
const {E,A,Q,S,F,rnd,mix}=window.ENG;
grade('ens1b');
chapter(7,E('You’ve Got Mail!'),'وصلتك رسالة!');
chapter(8,E('Wishful Thinking'),'أمنيات');
chapter(9,E('Complaints, Complaints'),'شكاوى');
chapter(10,E('I Wonder What Happened'),'أتساءل ماذا حدث');
chapter(11,E('If It Hadn’t Happened'),'لو لم يحدث');
chapter(12,E('What They Said'),'ماذا قالوا');

const REP=[['“I am tired,” she said.','She said (that) she was tired.',['She said she is tired.','She said I was tired.','She said she has been tired.']],['“I like this book,” he said.','He said he liked that book.',['He said he likes this book.','He said I liked that book.','He said he liking that book.']],['“We will call you,” they said.','They said they would call me.',['They said they will call you.','They said we would call me.','They said they called me.']],['“I can swim,” Ali said.','Ali said he could swim.',['Ali said he can swam.','Ali said I could swim.','Ali said he swims.']],['“I bought a car,” she said.','She said she had bought a car.',['She said she has bought a car.','She said she buys a car.','She said I had bought a car.']],['“I’m studying,” he said.','He said he was studying.',['He said he is studying.','He said he studied now.','He said I was studying.']]];
const gRep=()=>{ const [a,c,w]=rnd(REP); return Q('حوّل إلى الكلام المنقول:<br>'+E(a),c,w,['في الكلام المنقول نرجع الزمن خطوة للماضي: {am ← was}، {will ← would}، {can ← could}، الماضي ← {had} + التصريف الثالث.','ونغيّر الضمائر حسب المتحدث: {I ← he / she}.']); };

/* ===== الوحدة ٧ ===== */
A(7,`${E('although / even though / in spite of')}`,{
 idea:['نربط فكرتين متعارضتين: {Although it was late, he answered my email.} رغم أن الوقت متأخر، ردّ.','{although} و{even though} يأتي بعدهما جملة كاملة (فاعل وفعل)، و{even though} أقوى.','{in spite of} و{despite} يأتي بعدهما اسم أو فعل مع {ing}: {In spite of the rain, we went out.}'],
 rule:'{although / even though} + جملة · {in spite of / despite} + اسم أو {ing}',
 gen:S([
  [F('___ the traffic, we arrived on time.'),'In spite of',['Although','Even though','Because'],['بعده اسم {the traffic}.']],
  [F('___ she was sick, she went to work.'),'Although',['Despite','In spite of','Because of'],['بعده جملة كاملة {she was sick}.']],
  [F('Despite ___ hard, he failed the test.'),'studying',['he studied','study','to study'],['بعد {despite} اسم أو {ing}.']],
  ['أي جملة صحيحة؟','Even though I sent the email, she didn’t reply.',['Even though sending the email, she didn’t reply.','Despite I sent the email, she didn’t reply.','In spite of I sent the email, she didn’t reply.'],['{even though} + جملة كاملة.']]
 ])});
A(7,`${E('used to')} و ${E('would')} للعادات الماضية`,{
 idea:['{used to} لعادة أو حالة في الماضي انتهت: {I used to write letters.}، {He used to be shy.}','{would} للأفعال المتكررة في الماضي فقط، لا للحالات: {Every summer, we would visit our grandparents.}','لا نقول {He would be shy} لأن {be shy} حالة لا فعل متكرر.'],
 rule:'عادة أو حالة ← {used to} · فعل متكرر ← {would} أو {used to}',
 gen:S([
  [F('I ___ have long hair when I was a child.'),'used to',['would','use to','was used to'],['امتلاك شعر طويل حالة، فلا نستعمل {would}.']],
  [F('Every evening, my grandfather ___ tell us stories.'),'would',['was','use to','is used to'],['فعل متكرر في الماضي.']],
  ['أي جملة صحيحة؟','People used to send letters by post.',['People would to send letters by post.','People use to send letters by post yesterday.','People were used send letters.'],['{used to} + الفعل الأصلي.']],
  [F('Did you ___ to live in Dammam?'),'use',['used','would','using'],['مع {Did} نقول {use to}.']]
 ])});

/* ===== الوحدة ٨ ===== */
A(8,'الجملة الشرطية الثانية',{
 idea:['نتخيل موقفًا غير حقيقي أو بعيد الحدوث الآن: {If I had a lot of money, I would travel the world.}','بعد {if} الماضي البسيط، وفي الجواب {would / could / might} + الفعل.','مع فعل الكينونة نستعمل {were} لكل الضمائر غالبًا: {If I were you, I would accept the job.}'],
 rule:'{If} + ماضٍ بسيط ، {would / could / might} + الفعل',
 gen:S([
  [F('If I ___ rich, I would build a hospital.'),'were',['am','will be','would be'],['شرط تخيّلي: {If I were}.']],
  [F('If she studied more, she ___ get better grades.'),'would',['will','does','is'],['جواب الشرط الثاني بـ {would}.']],
  [F('What would you do if you ___ a wallet in the street?'),'found',['find','will find','would find'],['بعد {if} الماضي البسيط.']],
  ['ما معنى {If I were you, I wouldn’t buy it.}؟','لو كنت مكانك، لما اشتريته',['أنا مكانك ولن أشتريه','اشتريته لأنك طلبت','إذا اشتريته فسأشتريه'],['{If I were you} لو كنت مكانك، للنصيحة.']]
 ])});
A(8,`الأمنيات بـ ${E('wish')}`,{
 idea:['نتمنى أن يكون الحاضر مختلفًا بـ {wish} + الماضي البسيط: {I wish I had more time.} ليت عندي وقتًا أكثر.','مع فعل الكينونة: {I wish I were taller.}','ونتمنى قدرة بـ {could}: {I wish I could fly.}'],
 rule:'{wish} + ماضٍ بسيط (للحاضر) · {wish I could}',
 gen:S([
  [F('I wish I ___ a car. I have to walk everywhere.'),'had',['have','will have','having'],['أمنية عن الحاضر، فنستعمل الماضي {had}.']],
  [F('She wishes she ___ speak French.'),'could',['can','will','is'],['أمنية قدرة: {could}.']],
  [F('I wish it ___ so hot today.'),'weren’t',['isn’t','won’t be','not'],['أمنية عكس الواقع الحار: {weren’t}.']],
  ['ما معنى {I wish I knew the answer.}؟','ليتني أعرف الإجابة',['عرفت الإجابة','سأعرف الإجابة','أريد أن أسأل'],['{wish} + ماضٍ: الواقع أني لا أعرف.']]
 ])});

/* ===== الوحدة ٩ ===== */
A(9,`${E('have / get something done')}`,{
 idea:['إذا طلبنا من شخص أن يفعل شيئًا لنا (غالبًا بمقابل) نقول: {have / get} + الشيء + التصريف الثالث.','{I had my car repaired.} أصلحت سيارتي (عند الميكانيكي).','و{needs to be done} لما يحتاج إلى عمل: {The window needs to be fixed.}'],
 rule:'{have / get} + الشيء + التصريف الثالث · {needs to be} + التصريف الثالث',
 gen:S([
  [F('I’m going to get my hair ___ tomorrow.'),'cut',['cutting','to cut','cuts'],['{get my hair cut} يقصّه شخص آخر.']],
  [F('We had our house ___ last month.'),'painted',['paint','painting','to paint'],['{had our house painted}.']],
  [F('This shirt needs to be ___.'),'washed',['wash','washing','to wash'],['{needs to be} + التصريف الثالث.']],
  ['ما معنى {She had her phone fixed.}؟','أصلحت هاتفها عند متخصص',['أصلحت هاتفها بنفسها','كسرت هاتفها','اشترت هاتفًا جديدًا'],['{have something done} شخص آخر يفعل لنا.']]
 ])});
A(9,`المضارع التام مع ${E('already / yet / just')}`,{
 idea:['{just} حدث للتو: {The plumber has just arrived.}','{already} حدث قبل المتوقع، في الجمل المثبتة: {I’ve already complained.}','{yet} في النفي والسؤال، في آخر الجملة: {They haven’t fixed it yet.}، {Have you called them yet?}'],
 rule:'{just / already} قبل التصريف الثالث · {yet} في آخر النفي والسؤال',
 gen:S([
  [F('Has the package arrived ___?'),'yet',['already','just','since'],['في السؤال نستعمل {yet} في آخر الجملة.']],
  [F('I have ___ finished. Look, it’s done!'),'just',['yet','still','ago'],['حدث للتو.']],
  [F('We haven’t received a reply ___.'),'yet',['already','just','ever'],['في النفي {yet}.']],
  ['أين نضع {already}؟','She has already paid.',['She already has paid yet.','She has paid already yet.','Already she has paid yet.'],['{already} بين {has} والتصريف الثالث.']]
 ])});

/* ===== الوحدة ١٠ ===== */
A(10,'الماضي التام',{
 idea:['الماضي التام {had + التصريف الثالث} لحدث وقع قبل حدث آخر في الماضي.','{When we arrived, the train had already left.} عندما وصلنا كان القطار قد غادر.','الحدث الأقدم بالماضي التام، والأحدث بالماضي البسيط.'],
 rule:'الأقدم ← {had} + التصريف الثالث · الأحدث ← ماضٍ بسيط',
 gen:S([
  [F('By the time the police came, the thief ___.'),'had escaped',['escaped already','has escaped','escapes'],['الهروب قبل وصول الشرطة.']],
  [F('She ___ the movie before, so she knew the ending.'),'had seen',['saw','has seen','sees'],['المشاهدة قبل المعرفة.']],
  [F('After he ___ his homework, he went to bed.'),'had finished',['finishes','has finished','finishing'],['أنهى الواجب أولًا.']],
  ['أي حدث وقع أولًا في {When I got home, my brother had cooked dinner.}؟','طبخ الأخ العشاء',['وصولي للبيت','لا نعرف','حدثا معًا'],['الماضي التام {had cooked} هو الأقدم.']]
 ])});
A(10,'أفعال الاستنتاج',{
 idea:['{must} استنتاج شبه مؤكد: {The lights are off. They must be asleep.}','{might / may / could} احتمال: {He might be at the gym.}','{can’t} استحالة: {That can’t be Ahmed. He’s in Riyadh.}'],
 rule:'{must} متأكد · {might / may / could} محتمل · {can’t} مستحيل',
 gen:S([
  [F('She has worked all day. She ___ be tired.'),'must',['can’t','mustn’t','should'],['استنتاج قوي من الدليل.']],
  [F('That ___ be true! It’s impossible.'),'can’t',['must','might','should'],['مستحيل = {can’t}.']],
  [F('I’m not sure where Omar is. He ___ be in the library.'),'might',['must','can’t','has'],['غير متأكد = احتمال.']],
  ['ما معنى {The door is open. Someone must be home.}؟','لا بد أن أحدًا في البيت',['يجب على أحد أن يبقى في البيت','لا أحد في البيت','ربما لا أحد'],['{must} هنا استنتاج لا إلزام.']]
 ])});

/* ===== الوحدة ١١ ===== */
A(11,'الجملة الشرطية الثالثة',{
 idea:['نتحدث عن ماضٍ لم يحدث ونتخيل نتيجته: {If I had studied, I would have passed.} لو ذاكرت لنجحت.','بعد {if} الماضي التام، وفي الجواب {would have} + التصريف الثالث.','نستعملها للندم: {If I hadn’t missed the bus, I wouldn’t have been late.}'],
 rule:'{If} + {had} + التصريف الثالث ، {would have} + التصريف الثالث',
 gen:S([
  [F('If you had told me, I ___ helped you.'),'would have',['would','will have','had'],['جواب الشرط الثالث {would have helped}.']],
  [F('If they ___ earlier, they would have caught the flight.'),'had left',['left','would leave','have left'],['بعد {if} الماضي التام.']],
  ['ما معنى {If it hadn’t rained, we would have gone to the beach.}؟','أمطرت فلم نذهب إلى الشاطئ',['لم تمطر وذهبنا','ستمطر ولن نذهب','نذهب دائمًا إذا لم تمطر'],['الشرط الثالث عكس ما حدث فعلًا.']],
  [F('She wouldn’t have won if she ___ hard.'),'hadn’t trained',['didn’t train','doesn’t train','won’t train'],['الماضي التام المنفي بعد {if}.']]
 ])});
A(11,`الندم بـ ${E('should have')}`,{
 idea:['{should have} + التصريف الثالث لشيء كان ينبغي فعله ولم نفعله: {I should have saved my work.}','{shouldn’t have} لشيء فعلناه وكان خطأ: {You shouldn’t have shouted.}','و{could have} لفرصة ضاعت: {We could have won.}'],
 rule:'{should have / shouldn’t have / could have} + التصريف الثالث',
 gen:S([
  [F('I failed. I should have ___ harder.'),'studied',['study','studying','to study'],['بعد {should have} التصريف الثالث.']],
  [F('He feels sick. He ___ eaten so much.'),'shouldn’t have',['should have','must','could'],['أكل كثيرًا وكان خطأ.']],
  ['ما معنى {We could have won the match.}؟','كان بإمكاننا الفوز (لكن لم نفز)',['فزنا بالمباراة','سنفوز بالمباراة','يجب أن نفوز'],['{could have} فرصة ضاعت.']],
  [F('You should have ___ me. I could have helped.'),'called',['call','calling','to call'],['التصريف الثالث {called}.']]
 ])});

/* ===== الوحدة ١٢ ===== */
A(12,'الكلام المنقول',{
 idea:['ننقل كلام شخص بـ {said} أو {told} + شخص: {He said (that)…}، {He told me (that)…}','نرجع الزمن خطوة للماضي: {is ← was}، {will ← would}، {can ← could}، ماضٍ ← ماضٍ تام.','ونغيّر الضمائر وكلمات الزمان والمكان: {this ← that}، {here ← there}، {tomorrow ← the next day}.'],
 rule:'{said / told me} + زمن أقدم بخطوة',
 gen:S([[F('She ___ me that she was busy.'),'told',['said','talked','spoke'],['{told} يأتي بعدها الشخص: {told me}.']]],[gRep],.8)});
A(12,'نقل الأسئلة',{
 idea:['ننقل السؤال بـ {asked} ثم أداة الاستفهام، ثم الفاعل قبل الفعل (ترتيب الجملة): {“Where do you live?” ← She asked me where I lived.}','سؤال نعم أو لا ننقله بـ {if} أو {whether}: {“Are you ready?” ← He asked if I was ready.}','لا نستعمل {do / did} ولا علامة استفهام في السؤال المنقول.'],
 rule:'{asked} + أداة الاستفهام أو {if} + فاعل + فعل',
 gen:S([
  ['انقل: {“What time is it?” he asked.}','He asked what time it was.',['He asked what time was it.','He asked what time is it?','He asked me what time does it.'],['الفاعل {it} قبل الفعل {was}.']],
  ['انقل: {“Do you like tea?” she asked me.}','She asked me if I liked tea.',['She asked me do I like tea.','She asked me if did I like tea.','She asked if you like tea?'],['سؤال نعم أو لا ← {if}، والزمن يرجع خطوة.']],
  ['انقل: {“Where did you go?” they asked.}','They asked where I had gone.',['They asked where did I go.','They asked where I go.','They asked where had I gone?'],['{did go} ← {had gone}، والفاعل قبل الفعل.']],
  [F('He asked me ___ I could help him.'),'whether',['that','what','so'],['سؤال نعم أو لا ← {whether} أو {if}.']]
 ])});
}
