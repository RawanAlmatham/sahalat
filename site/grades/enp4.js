/* اللغة الإنجليزية · الصف الرابع الابتدائي · الفصلان الأول والثاني (TopGoal 1)
   عناوين الوحدات على ترتيب كتاب وزارة التعليم ١٤٤٧، والشرح والأسئلة مكتوبة خصيصًا لسهالات. */
{
const {E,A,Q,S,F,V,rnd,mix,gS3,gFreqW,gFreqPos,gEd,gIrr,gWas,gProg,gCan,gCmp,gThan,gGoing}=window.ENG;
const EVT=[['wedding','حفل زواج'],['birthday','عيد ميلاد'],['graduation','حفل تخرج'],['party','حفلة'],['guests','ضيوف'],['gift','هدية'],['cousins','أبناء العم والخال'],['photo','صورة'],['celebrate','يحتفل'],['family','عائلة']];
const CHR=[['sweep the floor','يكنس الأرض'],['wash the car','يغسل السيارة'],['do the laundry','يغسل الملابس'],['vacuum','يشغّل المكنسة الكهربائية'],['cook dinner','يطبخ العشاء'],['dust the shelves','ينفض الغبار عن الرفوف'],['iron clothes','يكوي الملابس'],['make the bed','يرتب السرير']];
const STORY=[['once upon a time','كان يا ما كان'],['king','ملك'],['castle','قلعة'],['forest','غابة'],['dragon','تنين'],['hero','بطل'],['brave','شجاع'],['the end','النهاية']];
const FUN=[['play chess','يلعب الشطرنج'],['build a model','يبني مجسمًا'],['paint','يرسم بالألوان'],['play the piano','يعزف البيانو'],['read comics','يقرأ القصص المصورة'],['do puzzles','يحل الألغاز'],['collect stamps','يجمع الطوابع'],['ride a scooter','يركب السكوتر']];
const gLikeIng=()=>{ const [v]=rnd(FUN), s=rnd(['I like','She loves','He enjoys','We like','They love']), ing=window.ENG.ING(v.split(' ')[0])+v.slice(v.indexOf(' ')<0?v.length:v.indexOf(' '));
  return Q(F(`${s} ___ after school.`,`نكمل بالنشاط {${v}}:`),ing,[v,'to '+ing,v.split(' ')[0]+'s'+v.slice(v.indexOf(' ')<0?v.length:v.indexOf(' '))],['بعد {like / love / enjoy} نستعمل الفعل مع {ing}.',`{${s} ${ing}.}`]); };

grade('enp4');
chapter(1,E('Family Events'),'مناسبات العائلة');
chapter(2,E('Chores'),'أعمال المنزل');
chapter(3,E('Stories'),'القصص');
chapter(4,E('After-School Fun'),'المتعة بعد المدرسة');
A(1,'مفردات المناسبات',{
 idea:['{wedding} حفل زواج، {birthday} عيد ميلاد، {graduation} حفل تخرج، {guests} ضيوف، {gift} هدية.','نصف صورة العائلة: {This is my cousin. He is ten.}','{celebrate} يحتفل: {We celebrate Eid with our family.}'],
 rule:'{wedding} · {birthday} · {graduation} · {celebrate}',
 gen:S([],[V(EVT)])});
A(1,`فعل الكينونة ${E('am / is / are')}`,{
 idea:['{I am}، {he / she / it is}، {we / you / they are}.','{My aunt is at the wedding.}، {The guests are happy.}','وللسؤال نقدّم الفعل: {Is your uncle here?}'],
 rule:'{I am} · {he / she / it is} · {we / you / they are}',
 gen:S([],[window.ENG.gBe,window.ENG.gBeQ])});
A(2,'مفردات أعمال المنزل',{
 idea:['{sweep the floor} يكنس الأرض، {wash the car} يغسل السيارة، {do the laundry} يغسل الملابس، {cook dinner} يطبخ العشاء.','نساعد العائلة: {I help my mom. I make the bed every day.}','{chores} أعمال المنزل.'],
 rule:'{sweep} · {wash} · {do the laundry} · {cook}',
 gen:S([],[V(CHR)])});
A(2,'المضارع البسيط وظروف التكرار',{
 idea:['نصف ما نفعله عادة بالمضارع البسيط: {I wash the dishes every day.}','مع {he, she, it} نضيف {s}: {She cooks dinner.}، {He washes the car.}','ظروف التكرار قبل الفعل: {always} دائمًا، {usually} عادة، {sometimes} أحيانًا، {never} أبدًا.'],
 rule:'{he / she / it} + الفعل + {s} · {always / usually / sometimes / never}',
 gen:S([],[gS3,gFreqW,gFreqPos])});
A(3,'مفردات القصص',{
 idea:['تبدأ القصص غالبًا بـ {Once upon a time} كان يا ما كان.','{king} ملك، {castle} قلعة، {forest} غابة، {hero} بطل، {brave} شجاع.','وتنتهي بـ {The end.} النهاية.'],
 rule:'{Once upon a time …} · {The end.}',
 gen:S([],[V(STORY)])});
A(3,'الماضي البسيط',{
 idea:['نحكي القصص بالماضي البسيط: {The king lived in a castle.}','الأفعال المنتظمة نضيف لها {ed}: {walk ← walked}، {play ← played}.','والشاذة يتغير شكلها: {go ← went}، {see ← saw}، {eat ← ate}.'],
 rule:'منتظم + {ed} · شاذ: {go ← went}',
 gen:S([],[gEd,gIrr])});
A(4,'هوايات بعد المدرسة',{
 idea:['{play chess} يلعب الشطرنج، {build a model} يبني مجسمًا، {paint} يرسم بالألوان، {do puzzles} يحل الألغاز.','بعد {like, love, enjoy} الفعل مع {ing}: {I like playing chess.}','ونسأل: {What do you like doing?}'],
 rule:'{like / love / enjoy} + الفعل {ing}',
 gen:S([],[V(FUN),gLikeIng])});

grade('enp4b');
chapter(5,E('Outdoor Fun'),'المتعة في الهواء الطلق');
chapter(6,E('House Accidents'),'حوادث المنزل');
chapter(7,E('Wildlife'),'الحياة البرية');
chapter(8,E('Weather'),'الطقس');
const OUT=[['go hiking','يمشي في الطبيعة'],['fly a kite','يطيّر طائرة ورقية'],['go fishing','يصطاد السمك'],['ride a horse','يركب حصانًا'],['have a picnic','يتنزه ويأكل في الهواء الطلق'],['go camping','يخيّم'],['climb a tree','يتسلق شجرة'],['build a sandcastle','يبني قلعة رملية']];
const ACC=[['cut','جرح'],['burn','حرق'],['bruise','كدمة'],['fall','يسقط'],['bandage','ضمادة'],['first aid kit','حقيبة إسعافات'],['slippery','زلِق'],['sharp','حاد']];
const WILDL=[['eagle','نسر'],['wolf','ذئب'],['fox','ثعلب'],['owl','بومة'],['deer','غزال'],['bear','دب'],['ostrich','نعامة'],['leopard','نمر مرقط']];
const SEAS=[['spring','الربيع'],['summer','الصيف'],['autumn','الخريف'],['winter','الشتاء'],['sunny','مشمس'],['rainy','ممطر'],['snowy','مثلج'],['foggy','ضبابي'],['stormy','عاصف'],['temperature','درجة الحرارة']];
const gShould=()=>{ const it=rnd([['touch the hot oven','shouldn’t'],['wear a helmet','should'],['play with knives','shouldn’t'],['clean the floor if it’s wet','should'],['run on the stairs','shouldn’t'],['go to the doctor','should']]); return Q(F(`You ___ ${it[0]}.`),it[1],[it[1]==='should'?'shouldn’t':'should','can’t to','are'],[it[1]==='should'?'هذا تصرف آمن، فننصح به.':'هذا خطر، فننصح بتركه.']); };
A(5,'نشاطات في الهواء الطلق',{
 idea:['{go hiking} نمشي في الطبيعة، {go fishing} نصطاد السمك، {have a picnic} نتنزه، {go camping} نخيّم.','نقول ما يحدث الآن: {They are flying a kite.} يطيّرون طائرة ورقية.','{am / is / are} + الفعل مع {ing}.'],
 rule:'{am / is / are} + الفعل {ing}',
 gen:S([],[V(OUT),gProg])});
A(6,'حوادث المنزل والنصيحة',{
 idea:['{cut} جرح، {burn} حرق، {bruise} كدمة، {fall} يسقط، {bandage} ضمادة، {slippery} زلق، {sharp} حاد.','ننصح بـ {should}: {You should go to the doctor!}','وبالتحذير بـ {shouldn’t}: {You shouldn’t play with knives.}'],
 rule:'{should} ينبغي · {shouldn’t} لا ينبغي',
 gen:S([],[V(ACC),gShould])});
A(7,'الحيوانات البرية والمقارنة',{
 idea:['{eagle} نسر، {wolf} ذئب، {fox} ثعلب، {owl} بومة، {deer} غزال، {ostrich} نعامة.','نقارن بإضافة {er} و{than}: {An elephant is bigger than a fox.}','مع الصفة الطويلة {more}: {The leopard is more dangerous than the deer.}'],
 rule:'صفة + {er} + {than} · {more} + صفة طويلة + {than}',
 gen:S([],[V(WILDL),gCmp,gThan])});
A(8,'الفصول والطقس',{
 idea:['الفصول: {spring} الربيع، {summer} الصيف، {autumn} الخريف، {winter} الشتاء.','الطقس: {sunny} مشمس، {rainy} ممطر، {snowy} مثلج، {foggy} ضبابي، {stormy} عاصف.','نتوقع الطقس: {It is going to rain tomorrow.} ستمطر غدًا.'],
 rule:'{It’s …} · {It’s going to …}',
 gen:S([['في أي فصل يكون الجو حارًا جدًا في السعودية؟','summer',['winter','spring','autumn'],['الصيف = {summer}.']]],[V(SEAS),gGoing],.7)});
}
