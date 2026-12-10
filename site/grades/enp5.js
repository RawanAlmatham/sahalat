/* اللغة الإنجليزية · الصف الخامس الابتدائي · الفصلان الأول والثاني (TopGoal 2)
   عناوين الوحدات على ترتيب كتاب وزارة التعليم ١٤٤٧، والشرح والأسئلة مكتوبة خصيصًا لسهالات. */
{
const {E,A,Q,S,F,V,rnd,mix,gThereIs,gSomeAny,gCnt,gEd,gIrr,gCan,gGoing,gCmp,gSup}=window.ENG;
const INT=[['collect','يجمع'],['hobby','هواية'],['photography','التصوير'],['gardening','البستنة'],['knitting','الحياكة'],['coding','البرمجة'],['camping','التخييم'],['reading','القراءة']];
const HOME=[['roof','سقف'],['stairs','درج'],['balcony','شرفة'],['basement','قبو'],['garage','مرآب'],['fence','سور'],['floor','طابق أو أرضية'],['wall','جدار'],['ceiling','سقف من الداخل'],['yard','فناء']];
const JOBP=[['architect','مهندس معماري'],['scientist','عالِم'],['vet','طبيب بيطري'],['astronaut','رائد فضاء'],['programmer','مبرمج'],['journalist','صحفي'],['designer','مصمم'],['mechanic','ميكانيكي']];
const FOOD5=[['vegetables','خضروات'],['meat','لحم'],['chicken','دجاج'],['cheese','جبن'],['flour','دقيق'],['honey','عسل'],['salt','ملح'],['pepper','فلفل'],['delicious','لذيذ'],['recipe','وصفة']];
const gHate=()=>{ const v=rnd(['swim','read','cook','draw','dance','travel','write']), ing=window.ENG.ING(v), s=rnd(['I love','She hates','He enjoys','We don’t like','They love']);
  return Q(F(`${s} ___.`,`نكمل بالفعل {${v}}:`),ing,[v,v+'s',v==='travel'?'traveled':v+'ed'],['بعد {love / like / hate / enjoy} الفعل مع {ing}.']); };
const gPrep=()=>{ const it=rnd([['The lamp is ___ the table.','on'],['The cat is ___ the bed.','under'],['The sofa is ___ the TV and the window.','between'],['The car is ___ the garage.','in'],['The tree is ___ the house.','behind'],['The chair is ___ the desk.','next to']]); return Q(F(it[0]),it[1],mix(['on','under','between','in','behind','next to'].filter(x=>x!==it[1])).slice(0,3),[`{${it[1]}} هو حرف الجر المناسب للمعنى.`]); };
const gWant=()=>{ const [j,a]=rnd(JOBP), s=rnd([['I','want'],['She','wants'],['He','wants'],['We','want']]); return Q(F(`${s[0]} ___ to be ${/^[aeiou]/.test(j)?'an':'a'} ${j}.`),s[1],[s[1]==='want'?'wants':'want','wanting','is want'],[`مع {${s[0]}} نقول {${s[1]}}.`,`{${a}} = {${j}}`]); };

grade('enp5');
chapter(1,E('Personal Interests'),'الاهتمامات الشخصية');
chapter(2,E('House Designs'),'تصاميم البيوت');
chapter(3,E('Job Paths'),'مسارات المهن');
chapter(4,E('Glorious Food'),'طعام رائع');
A(1,'مفردات الهوايات',{idea:['{hobby} هواية، {collect} يجمع، {photography} التصوير، {gardening} البستنة، {coding} البرمجة.','نسأل: {What’s your hobby?} ونجيب: {My hobby is reading.}','{I’m interested in coding.} أنا مهتم بالبرمجة.'],rule:'{What’s your hobby?} ← {My hobby is …}',gen:S([],[V(INT)])});
A(1,`${E('like / love / hate')} + ing`,{idea:['بعد {like, love, hate, enjoy} نضع الفعل مع {ing}: {I love reading.}','{She hates waking up early.}','وللنفي: {I don’t like drawing.}'],rule:'{like / love / hate / enjoy} + الفعل {ing}',gen:S([],[gHate])});
A(2,'أجزاء البيت',{idea:['{roof} سقف، {stairs} درج، {balcony} شرفة، {basement} قبو، {garage} مرآب، {fence} سور، {wall} جدار.','{My house has two floors.} بيتي له طابقان.','نصف التصميم: {The house has a big balcony.}'],rule:'{roof} · {stairs} · {balcony} · {garage}',gen:S([],[V(HOME)])});
A(2,`${E('There is / are')} وحروف الجر`,{idea:['{There is a garage.} يوجد مرآب. {There are three bedrooms.}','حروف الجر: {in} داخل، {on} على، {under} تحت، {next to} بجانب، {between} بين، {behind} خلف.','{The garden is behind the house.}'],rule:'{There is / are} · {in / on / under / next to / behind}',gen:S([],[gThereIs,gPrep])});
A(3,'مفردات المهن',{idea:['{architect} مهندس معماري، {scientist} عالِم، {vet} طبيب بيطري، {astronaut} رائد فضاء، {programmer} مبرمج، {journalist} صحفي.','نسأل: {What do you want to be?} ماذا تريد أن تكون؟','{I want to be a scientist.}'],rule:'{I want to be a …}',gen:S([],[V(JOBP),gWant])});
A(3,`المستقبل بـ ${E('will')}`,{idea:['نتوقع المستقبل بـ {will}: {I will be an astronaut one day.}','{will} لا تتغير مع الفاعل، وبعدها الفعل الأصلي.','النفي {won’t}: {She won’t be late.}'],rule:'{will / won’t} + الفعل الأصلي',gen:S([
  [F('In the future, I ___ build houses.'),'will',['wills','will to','am will'],['{will} + الفعل الأصلي.']],
  [F('She will ___ a famous designer.'),'be',['is','being','to be'],['بعد {will} الفعل الأصلي {be}.']],
  ['ما معنى {won’t}؟','لن',['سوف','يريد','لا يريد'],['{won’t} = {will not}.']],
  ['أي جملة صحيحة؟','He will help animals.',['He wills help animals.','He will helps animals.','He will to help animals.'],['{will help}.']]])});
A(4,'مفردات الطعام',{idea:['{meat} لحم، {chicken} دجاج، {cheese} جبن، {flour} دقيق، {honey} عسل، {salt} ملح.','{recipe} وصفة، {delicious} لذيذ.','{This soup is delicious!}'],rule:'{recipe} · {delicious} · {flour} · {honey}',gen:S([],[V(FOOD5)])});
A(4,`المعدود وغير المعدود و ${E('some / any')}`,{idea:['المعدود نعدّه: {an egg, two eggs}، وغير المعدود لا نعدّه: {milk, rice, flour}.','{some} في المثبت: {We need some flour.}، و{any} في النفي والسؤال: {Is there any milk?}','{How many eggs?} للمعدود، و{How much milk?} لغير المعدود.'],rule:'مثبت {some} · نفي وسؤال {any}',gen:S([],[gCnt,gSomeAny])});

grade('enp5b');
chapter(5,E('Storylines'),'أحداث القصص');
chapter(6,E('Outdoor Activities'),'أنشطة خارجية');
chapter(7,E('Trips'),'الرحلات');
chapter(8,E('Outfits'),'الأزياء');
const ST=[['character','شخصية'],['plot','أحداث القصة'],['beginning','البداية'],['ending','النهاية'],['adventure','مغامرة'],['mystery','لغز'],['author','مؤلف'],['funny','مضحك']];
const OUT5=[['kayaking','التجديف بالقارب'],['skateboarding','التزلج على اللوح'],['rock climbing','تسلق الصخور'],['cycling','ركوب الدراجة'],['sailing','الإبحار'],['surfing','ركوب الأمواج'],['jogging','الهرولة'],['hiking','المشي في الطبيعة']];
const TRIP=[['ticket','تذكرة'],['luggage','أمتعة'],['airport','مطار'],['tour','جولة'],['souvenir','تذكار'],['guide','مرشد'],['sightseeing','زيارة المعالم'],['journey','رحلة']];
const CL=[['sweater','كنزة صوف'],['boots','حذاء طويل'],['gloves','قفازات'],['scarf','وشاح'],['sandals','صندل'],['coat','معطف'],['uniform','زي موحد'],['sunglasses','نظارة شمسية']];
A(5,'مفردات القصص',{idea:['{character} شخصية، {plot} أحداث القصة، {beginning} البداية، {ending} النهاية، {adventure} مغامرة، {mystery} لغز، {author} مؤلف.','{The story is about a brave girl.} القصة عن فتاة شجاعة.','نحكي أحداثها بالماضي البسيط.'],rule:'{character} · {plot} · {beginning} · {ending}',gen:S([],[V(ST)])});
A(5,'الماضي البسيط في القصص',{idea:['الأفعال المنتظمة + {ed}: {The boy walked into the forest.}','الشاذة: {He saw a light. He ran home.}','السؤال: {What did he find?}'],rule:'منتظم + {ed} · شاذ يُحفظ · {Did …?}',gen:S([],[gEd,gIrr])});
A(6,'الأنشطة الخارجية',{idea:['{kayaking} التجديف، {skateboarding} التزلج على اللوح، {rock climbing} تسلق الصخور، {cycling} ركوب الدراجة، {surfing} ركوب الأمواج.','نقول ما نستطيع: {I can swim, but I can’t surf.}','ونسأل: {Can you ride a bike?}'],rule:'{can / can’t} + الفعل الأصلي',gen:S([],[V(OUT5),gCan])});
A(7,'الرحلات والخطط',{idea:['{ticket} تذكرة، {luggage} أمتعة، {airport} مطار، {souvenir} تذكار، {guide} مرشد، {sightseeing} زيارة المعالم.','نتحدث عن خطة الرحلة بـ {going to}: {We are going to visit AlUla.}','{What are you going to do on the trip?}'],rule:'{am / is / are going to} + الفعل',gen:S([],[V(TRIP),gGoing])});
A(8,'الأزياء والمقارنة',{idea:['{sweater} كنزة، {boots} حذاء طويل، {gloves} قفازات، {coat} معطف، {sandals} صندل، {sunglasses} نظارة شمسية.','نقارن: {This coat is warmer than that one.}','والتفضيل العليا: {These are the nicest boots in the shop.}'],rule:'{-er than} · {the -est}',gen:S([],[V(CL),gCmp,gSup])});
}
