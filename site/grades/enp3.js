/* اللغة الإنجليزية · الصف الثالث الابتدائي · الفصل الدراسي الأول (We Can 3)
   عناوين الوحدات على ترتيب كتاب وزارة التعليم ١٤٤٧، والشرح والأسئلة مكتوبة خصيصًا لسهالات. */
{
const {E,A,Q,S,F,V,LET,rnd,mix,gWas}=window.ENG;
grade('enp3');
chapter(1,E('It’s Nice to Meet You'),'سعدت بلقائك');
chapter(2,E('Sea Animals'),'حيوانات البحر');
chapter(3,E('Sports and Activities'),'الرياضات والأنشطة');
chapter(4,E('Chores'),'أعمال البيت');
chapter(5,E('Yesterday and Today'),'الأمس واليوم');
chapter(6,E('Jobs'),'الوظائف');

const SEA=[['fish','سمكة'],['shark','قرش'],['whale','حوت'],['dolphin','دلفين'],['octopus','أخطبوط'],['crab','سلطعون'],['turtle','سلحفاة'],['starfish','نجم البحر'],['seahorse','حصان البحر'],['jellyfish','قنديل البحر']];
const SPORT=[['football','كرة القدم'],['basketball','كرة السلة'],['tennis','التنس'],['swimming','السباحة'],['volleyball','الكرة الطائرة'],['running','الجري'],['karate','الكاراتيه'],['horse riding','ركوب الخيل']];
const CHORE=[['make my bed','أرتب سريري'],['wash the dishes','أغسل الصحون'],['clean my room','أنظف غرفتي'],['take out the trash','أخرج النفايات'],['feed the cat','أطعم القطة'],['water the plants','أسقي النباتات'],['set the table','أجهز المائدة'],['fold the clothes','أطوي الملابس']];
const JOB=[['doctor','طبيب'],['teacher','معلّم'],['pilot','قائد طائرة'],['police officer','شرطي'],['farmer','مزارع'],['chef','طاهٍ'],['nurse','ممرض'],['dentist','طبيب أسنان'],['firefighter','رجل إطفاء'],['engineer','مهندس']];
const gThere=()=>{ const [w]=rnd(SEA.filter(s=>s[0]!=='fish')), n=rnd([1,2,3,4]), num=['','one','two','three','four'][n], pl=n>1?(w==='octopus'?'octopuses':w==='jellyfish'?'jellyfish':w+'s'):w, c=n>1?'are':'is';
  return Q(F(`There ___ ${n>1?num:/^[aeiou]/.test(w)?'an':'a'} ${pl} in the sea.`),c,[c==='is'?'are':'is','am','be'],[n>1?'العدد أكثر من واحد، فنقول {There are}.':'شيء واحد، فنقول {There is}.']); };
const gLike=()=>{ const [s,a]=rnd(SPORT); const yes=Math.random()<.5; return Q(F(`Do you like ${s}? ___`,`هل تحب ${a}؟ ${yes?'الجواب نعم':'الجواب لا'}:`),yes?'Yes, I do.':'No, I don’t.',[yes?'No, I don’t.':'Yes, I do.','Yes, I am.','No, I can’t.'],['السؤال بـ {Do you}، فالجواب {Yes, I do.} أو {No, I don’t.}']); };
const gJobQ=()=>{ const [j,a]=rnd(JOB), s=rnd([['He','He’s'],['She','She’s']]); return Q(F(`What does ${s[0].toLowerCase()} do? ${s[1]} ${/^[aeiou]/.test(j)?'an':'a'} ___.`,`نكمل بالوظيفة «${a}»:`),j,mix(JOB.filter(x=>x[0]!==j)).slice(0,3).map(x=>x[0]),[`${a} = {${j}}`]); };

A(1,'التعارف',{
 idea:['نعرّف بأنفسنا: {My name is Omar. I’m eight. I’m from Riyadh.}','نسأل: {Where are you from?} من أين أنت؟ {How old are you?} كم عمرك؟','وعند التعارف: {Nice to meet you!} سعدت بلقائك.'],
 rule:'{My name is …} · {I’m … years old} · {I’m from …} · {Nice to meet you}',
 gen:S([
  ['ما معنى {Nice to meet you.}؟','سعدت بلقائك',['كيف حالك؟','إلى اللقاء','شكرًا لك'],['نقولها عند التعارف.']],
  ['ما الجواب المناسب لـ {Where are you from?}','I’m from Jeddah.',['I’m nine.','I’m fine.','I’m Noura.'],['{Where} أين، فنجيب بالمكان.']],
  ['ما الجواب المناسب لـ {How old are you?}','I’m eight years old.',['I’m from Abha.','I’m happy.','My name is Fahad.'],['{How old} كم عمرك.']],
  ['أي سؤال نسأل به عن الاسم؟','What’s your name?',['Where are you from?','How are you?','How old are you?'],['{name} اسم.']],
  ['ما الرد على {Nice to meet you.}؟','Nice to meet you, too.',['Goodbye.','I’m eight.','Yes, I am.'],['نرد بالعبارة نفسها مع {too}.']]
 ])});
A(2,'حيوانات البحر',{
 idea:['{fish} سمكة، {shark} قرش، {whale} حوت، {dolphin} دلفين، {octopus} أخطبوط، {crab} سلطعون، {turtle} سلحفاة.','نقول ما في البحر: {There is a whale.} يوجد حوت. {There are three fish.} توجد ثلاث سمكات.','{There is} لواحد، و{There are} لأكثر من واحد.'],
 rule:'{There is a …} واحد · {There are …} أكثر من واحد',
 gen:S([],[V(SEA),gThere],.5)});
A(3,'الرياضات والأنشطة',{
 idea:['{football} كرة القدم، {basketball} كرة السلة، {tennis} التنس، {swimming} السباحة، {volleyball} الكرة الطائرة.','نسأل: {Do you like football?} هل تحب كرة القدم؟','نجيب: {Yes, I do.} أو {No, I don’t.}، ونقول: {I like swimming.}'],
 rule:'{Do you like …?} ← {Yes, I do.} / {No, I don’t.}',
 gen:S([],[V(SPORT),gLike],.5)});
A(4,'أعمال البيت',{
 idea:['نساعد في البيت: {I make my bed.} أرتب سريري، {I wash the dishes.} أغسل الصحون، {I clean my room.} أنظف غرفتي.','نقول كم مرة: {every day} كل يوم، {on Fridays} أيام الجمعة.','ونسأل: {What chores do you do?} ما الأعمال التي تقوم بها؟'],
 rule:'{I …} + {every day} · {chores} أعمال البيت',
 gen:S([['ما معنى {chores}؟','أعمال البيت',['الواجبات المدرسية','الألعاب','الهوايات'],['{chores} أعمال المنزل.']]],[V(CHORE)],.85)});
A(5,'الأمس واليوم',{
 idea:['نتحدث عن اليوم بـ {is / are}: {Today is Sunday. I am at school.}','ونتحدث عن الأمس بـ {was / were}: {Yesterday was Saturday. I was at home.}','{I, he, she, it} ← {was}، و{we, you, they} ← {were}.'],
 rule:'اليوم: {is / are} · الأمس: {was / were}',
 gen:S([[F('Yesterday ___ Friday.'),'was',['is','were','are'],['{Yesterday} الأمس، فنستعمل {was}.']],[F('Today ___ sunny.'),'is',['was','were','are'],['{Today} اليوم، فنستعمل {is}.']]],[gWas],.6)});
A(6,'الوظائف',{
 idea:['{doctor} طبيب، {teacher} معلّم، {pilot} قائد طائرة، {police officer} شرطي، {farmer} مزارع، {chef} طاهٍ، {nurse} ممرض.','نسأل: {What does he do?} ما عمله؟ ونجيب: {He’s a pilot.}','نقول ما نريد أن نكون: {I want to be a doctor.}'],
 rule:'{What does he / she do?} ← {He’s / She’s a …}',
 gen:S([['ما معنى {I want to be a teacher.}؟','أريد أن أكون معلّمًا',['أنا معلّم','أحب معلّمي','المعلّم هنا'],['{want to be} أريد أن أكون.']]],[V(JOB),gJobQ],.8)});
}
