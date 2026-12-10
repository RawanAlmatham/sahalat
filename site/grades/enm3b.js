/* اللغة الإنجليزية · الصف الثالث المتوسط · الفصل الدراسي الثاني (Super Goal 3، الوحدات ٧ إلى ١٢)
   عناوين الوحدات على ترتيب كتاب وزارة التعليم ١٤٤٧، والشرح والأمثلة والأسئلة مكتوبة خصيصًا لسهالات. */
{
const {E,A,Q,S,F,rnd,mix}=window.ENG;
grade('enm3b');
chapter(7,E('It’s a Good Deal, Isn’t It?'),'صفقة جيدة، أليس كذلك؟');
chapter(8,E('Drive Slowly'),'قُد ببطء');
chapter(9,E('All Kinds of People'),'كل أنواع الناس');
chapter(10,E('Who Used My Toothpaste?'),'من استعمل معجون أسناني؟');
chapter(11,E('Making Choices'),'اتخاذ القرارات');
chapter(12,E('Culture Shock'),'صدمة ثقافية');

const TAGS=[['You are tired','aren’t you'],['She is a doctor','isn’t she'],['They can swim','can’t they'],['He likes pizza','doesn’t he'],['You play chess','don’t you'],['We were late','weren’t we'],['It was cheap','wasn’t it'],['You didn’t call','did you'],['She isn’t here','is she'],['They went home','didn’t they'],['He has finished','hasn’t he'],['You won’t forget','will you'],['It’s a good deal','isn’t it'],['They don’t know','do they']];
const gTag=()=>{ const [s,t]=rnd(TAGS), aux=t.split(' ')[0], pr=t.split(' ')[1], neg=/n’t$/.test(aux), base=neg?aux.replace(/n’t$/,'').replace(/^wo$/,'will').replace(/^ca$/,'can'):aux, other=neg?base:(aux==='will'?'won’t':aux==='can'?'can’t':aux+'n’t');
  return Q(F(`${s}, ___?`,'نختار السؤال الذيلي المناسب:'),t,[`${other} ${pr}`,`${neg?'don’t':'do'} ${pr}`,`${aux} it`].filter(x=>x!==t),[neg?'الجملة مثبتة، فالسؤال الذيلي منفي.':'الجملة منفية، فالسؤال الذيلي مثبت.','نستعمل الفعل المساعد نفسه، أو {do / does / did} إذا لم يوجد، ثم الضمير.',`النتيجة: {${s}, ${t}?}`]); };
const ADV=[['slow','slowly'],['quick','quickly'],['careful','carefully'],['quiet','quietly'],['easy','easily'],['happy','happily'],['good','well'],['fast','fast'],['hard','hard'],['loud','loudly'],['safe','safely'],['bad','badly']];
const gAdv=()=>{ const [a,d]=rnd(ADV), w=mix([a+'ly',a,a.replace(/y$/,'ily'),d+'ly']).filter(x=>x!==d);
  return Q(`ما ظرف الحال من الصفة {${a}}؟`,d,w,[a==='good'?'{good} شاذة: ظرفها {well}.':(a==='fast'||a==='hard')?`{${a}} ظرفها بالشكل نفسه: {${d}}.`:/y$/.test(a)?`{${a}} تنتهي بـ {y}، فنحولها إلى {i} ثم نضيف {ly}.`:`نضيف {ly} للصفة: {${d}}.`]); };
const REFL=[['I','myself'],['you','yourself'],['he','himself'],['she','herself'],['it','itself'],['we','ourselves'],['they','themselves']];
const gRefl=()=>{ const [p,r]=rnd(REFL), sub={I:'I',you:'You',he:'He',she:'She',it:'The cat',we:'We',they:'They'}[p], v=rnd(['hurt','taught','made a sandwich for','enjoyed']);
  return Q(F(`${sub} ${v} ___${v==='enjoyed'?' at the party':v==='taught'?' to cook':v==='hurt'?' playing football':''}.`),r,mix(REFL.filter(x=>x[1]!==r).map(x=>x[1])).slice(0,2).concat([p==='he'?'hisself':p==='they'?'theirselves':p+'self']),[`الفاعل والمفعول الشخص نفسه، فنستعمل ضمير الانعكاس.`,`{${p}} ← {${r}}.`]); };

/* ===== الوحدة ٧ ===== */
A(7,'الأسئلة الذيلية',{
 idea:['السؤال الذيلي سؤال قصير في آخر الجملة نتأكد به من شيء: {It’s a good deal, isn’t it?} صفقة جيدة، أليس كذلك؟','إذا كانت الجملة مثبتة يكون السؤال منفيًا، وإذا كانت منفية يكون مثبتًا: {You aren’t busy, are you?}','نكرر الفعل المساعد، أو نستعمل {do / does / did}: {She works here, doesn’t she?}'],
 rule:'مثبت ← ذيل منفي · منفي ← ذيل مثبت · {do / does / did} للأفعال العادية',
 gen:S([],[gTag])});
A(7,'الشراء والمساومة',{
 idea:['{a good deal} صفقة جيدة، {a discount} خصم، {on sale} عليه تخفيض، {receipt} إيصال، {refund} استرداد المال.','{price} سعر، {cheap} رخيص، {expensive} غالٍ، {afford} يقدر على الدفع.','نسأل: {Can I get a discount?} هل يمكن أن أحصل على خصم؟'],
 rule:'{discount} · {on sale} · {receipt} · {refund} · {afford}',
 gen:S([
  ['ما معنى {on sale}؟','عليه تخفيض',['مباع','غير متوفر','جديد'],['{on sale} معروض بسعر مخفّض.']],
  ['ما معنى {receipt}؟','إيصال الدفع',['وصفة','خصم','حقيبة'],['{receipt} الورقة التي تثبت الشراء.']],
  ['ما معنى {I can’t afford it.}؟','لا أقدر على دفع ثمنه',['لا أحبه','لا أجده','لا أحتاجه'],['{afford} يقدر على الدفع.']],
  ['ماذا نطلب إذا أردنا إرجاع المنتج واسترداد المال؟','a refund',['a receipt','a discount','a deal'],['{refund} استرداد المال.']]
 ])});

/* ===== الوحدة ٨ ===== */
A(8,'ظروف الحال',{
 idea:['ظرف الحال يصف كيف نفعل الشيء، ونكوّنه غالبًا بإضافة {ly} للصفة: {slow ← slowly}، {careful ← carefully}.','يأتي بعد الفعل أو بعد المفعول: {Drive slowly.}، {She speaks English fluently.}','بعضها شاذ: {good ← well}، {fast ← fast}، {hard ← hard}.'],
 rule:'الصفة + {ly} · {good ← well} · {fast ← fast}',
 gen:S([
  [F('He is a careful driver. He drives ___.'),'carefully',['careful','carefuly','care'],['نصف طريقة القيادة بظرف: {carefully}.']],
  [F('She speaks English very ___.'),'well',['good','goodly','best'],['ظرف {good} هو {well}.']],
  ['أي جملة صحيحة؟','Please talk quietly in the library.',['Please talk quiet in the library.','Please quietly talk the library in.','Please talk quietness in the library.'],['ظرف الحال بعد الفعل: {talk quietly}.']]
 ],[gAdv],.7)});
A(8,`${E('must / mustn’t')} و ${E('have to')}`,{
 idea:['{must} للإلزام القوي أو القانون: {You must wear a seat belt.}','{mustn’t} للمنع: {You mustn’t use your phone while driving.}','{have to} لما يلزمنا، و{don’t have to} تعني «ليس ضروريًا»: {You don’t have to come early.}'],
 rule:'{must} يجب · {mustn’t} ممنوع · {don’t have to} غير ضروري',
 gen:S([
  [F('You ___ stop at a red light.'),'must',['mustn’t','don’t have to','can'],['التوقف عند الإشارة الحمراء إلزامي.']],
  [F('You ___ drive fast near schools.'),'mustn’t',['must','have to','should to'],['القيادة بسرعة قرب المدارس ممنوعة.']],
  [F('It’s Friday. We ___ go to school.'),'don’t have to',['mustn’t','must','have'],['الجمعة عطلة، فالذهاب غير ضروري (وليس ممنوعًا).']],
  [F('She ___ wear glasses to read.'),'has to',['have to','must to','mustn’t'],['مع {She} نقول {has to}.']],
  ['ما الفرق بين {mustn’t} و{don’t have to}؟','الأولى منع، والثانية عدم ضرورة',['لا فرق','الأولى عدم ضرورة، والثانية منع','كلاهما إلزام'],['{mustn’t} لا يجوز، و{don’t have to} لست مضطرًا.']]
 ])});
A(8,'إشارات المرور وقواعد الطريق',{
 idea:['{seat belt} حزام الأمان، {speed limit} الحد الأعلى للسرعة، {traffic light} إشارة المرور، {crosswalk} ممر المشاة.','{driver’s license} رخصة القيادة، {pedestrian} المشاة، {fine} غرامة مالية.','{Slow down!} خفف السرعة. {Watch out!} انتبه!'],
 rule:'{seat belt} · {speed limit} · {crosswalk} · {fine}',
 gen:S([
  ['ما معنى {pedestrian}؟','الماشي على الطريق',['السائق','الشرطي','الراكب'],['{pedestrian} الماشي، ويعبر من {crosswalk}.']],
  ['ما معنى {speed limit}؟','الحد الأعلى للسرعة',['السرعة المنخفضة','مخالفة السرعة','عداد السرعة'],['{limit} حد.']],
  ['ماذا يدفع السائق إذا خالف القانون؟','a fine',['a license','a ticket booth','a belt'],['{fine} غرامة.']],
  ['ما معنى {Watch out!}؟','انتبه!',['شاهد!','اخرج!','انتظر!'],['{Watch out!} تحذير من خطر.']]
 ])});

/* ===== الوحدة ٩ ===== */
A(9,'جمل الصلة',{
 idea:['جملة الصلة تصف الاسم قبلها، وتبدأ بـ {who} للأشخاص، و{which} للأشياء، و{that} للاثنين.','{A generous person is someone who likes to give.}','و{whose} للملكية: {She’s the girl whose father is a pilot.}'],
 rule:'{who} أشخاص · {which} أشياء · {that} الاثنان · {whose} ملكية',
 gen:S([
  [F('A shy person is someone ___ doesn’t talk much.'),'who',['which','whose','where'],['{someone} شخص.']],
  [F('That’s the man ___ car was stolen.'),'whose',['who','which','who’s'],['السيارة يملكها الرجل، فنستعمل {whose}.']],
  [F('This is the phone ___ I bought yesterday.'),'which',['who','whose','where'],['{phone} شيء.']],
  [F('I have a neighbor ___ son is a famous player.'),'whose',['who','that','which'],['ابن الجار، علاقة ملكية.']],
  ['أي ضمير وصل يصلح للأشخاص والأشياء؟','that',['who','which','whose'],['{that} للاثنين.']]
 ])});
A(9,'صفات الشخصية',{
 idea:['{generous} كريم، {honest} صادق، {shy} خجول، {outgoing} اجتماعي، {patient} صبور، {lazy} كسول، {hardworking} مجتهد.','{selfish} أناني، {polite} مؤدب، {rude} فظ، {creative} مبدع، {reliable} يُعتمد عليه.','نسأل: {What is he like?} كيف شخصيته؟ {He’s very friendly.}'],
 rule:'{generous} · {honest} · {shy ↔ outgoing} · {lazy ↔ hardworking}',
 gen:S([
  ['ما عكس {lazy}؟','hardworking',['patient','generous','shy'],['{lazy} كسول، وعكسها {hardworking}.']],
  ['ما معنى {honest}؟','صادق وأمين',['كريم','صبور','مؤدب'],['{honest} صادق.']],
  ['شخص يحب أن يشارك ما عنده مع الآخرين:','generous',['selfish','rude','shy'],['{generous} كريم.']],
  ['ما عكس {polite}؟','rude',['honest','creative','reliable'],['{polite} مؤدب، وعكسها {rude} فظ.']],
  ['ما معنى {What is she like?}؟','كيف شخصيتها؟',['ماذا تحب؟','كيف حالها؟','هل تحبها؟'],['{What is … like?} سؤال عن الوصف والشخصية.']]
 ])});

/* ===== الوحدة ١٠ ===== */
A(10,`السؤال عن الفاعل بـ ${E('Who / What')}`,{
 idea:['إذا سألنا عن الفاعل نفسه بـ {Who} أو {What} فلا نستعمل {do / does / did}: {Who used my toothpaste?}','الفعل يبقى بشكله في الجملة: {Who ate the cake? Ali ate it.}','أما السؤال عن المفعول فيحتاج {did}: {What did Ali eat?}'],
 rule:'عن الفاعل: {Who} + الفعل · عن المفعول: {Who / What} + {did} + الفاعل + الفعل',
 gen:S([
  ['أي سؤال صحيح عن الفاعل؟','Who broke the window?',['Who did break the window?','Who did broke the window?','Who breaked the window?'],['السؤال عن الفاعل بلا {did}: {Who broke}.']],
  ['نريد أن نعرف ماذا اشترت سارة. أي سؤال صحيح؟','What did Sara buy?',['What bought Sara?','What Sara bought?','What did Sara bought?'],['السؤال عن المفعول يحتاج {did} والفعل الأصلي.']],
  ['ما الجواب المناسب لـ {Who called you?}','My cousin called me.',['I called my cousin.','Yes, he did.','At five o’clock.'],['{Who} هنا سؤال عن الفاعل الذي اتصل.']],
  ['أي سؤال صحيح؟','What happened?',['What did happen?','What happen?','What did happened?'],['{What} فاعل هنا، فلا نستعمل {did}.']]
 ])});
A(10,'ضمائر الانعكاس',{
 idea:['ضمير الانعكاس نستعمله إذا كان الفاعل والمفعول الشخص نفسه: {He hurt himself.} جرح نفسه.','{myself, yourself, himself, herself, itself, ourselves, yourselves, themselves}.','و{by myself} تعني وحدي بلا مساعدة: {I made it by myself.}'],
 rule:'{I ← myself} · {he ← himself} · {they ← themselves}',
 gen:S([['ما معنى {She did it by herself.}؟','فعلته وحدها بلا مساعدة',['فعلته مع صديقتها','لم تفعله','فعلته لنفسها فقط'],['{by herself} وحدها.']]],[gRefl],.8)});

/* ===== الوحدة ١١ ===== */
A(11,'الجملة الشرطية: الاحتمال الممكن',{
 idea:['نتحدث عن نتيجة محتملة في المستقبل: {If it rains, we will stay home.}','بعد {if} المضارع البسيط، وفي الجواب {will} + الفعل.','يمكن أن نبدأ بالجواب بلا فاصلة: {We will stay home if it rains.}'],
 rule:'{If} + مضارع بسيط ، {will} + الفعل',
 gen:S([
  [F('If you study hard, you ___ pass the test.'),'will',['would','are','did'],['جواب الشرط الممكن بـ {will}.']],
  [F('If it ___ tomorrow, we will cancel the trip.'),'rains',['will rain','rained','raining'],['بعد {if} المضارع البسيط وليس {will}.']],
  ['أي جملة صحيحة؟','If I see him, I will tell him.',['If I will see him, I tell him.','If I see him, I tell will him.','If I saw him, I will tell him.'],['{If} + {see}، ثم {will tell}.']],
  [F('She ___ be happy if you visit her.'),'will',['is','does','was'],['جواب الشرط بـ {will be}.']]
 ])});
A(11,'التفضيل والاختيار',{
 idea:['نعبّر عن اختيارنا بـ {I’d rather} ثم الفعل الأصلي: {I’d rather stay home.} أفضّل البقاء في البيت.','و{prefer … to …}: {I prefer tea to coffee.}، و{would prefer to}: {I’d prefer to walk.}','نسأل: {Would you rather read or watch TV?}'],
 rule:'{I’d rather} + الفعل الأصلي · {prefer A to B}',
 gen:S([
  [F('I’d rather ___ a movie at home.'),'watch',['to watch','watching','watched'],['بعد {I’d rather} الفعل الأصلي.']],
  [F('She prefers juice ___ soda.'),'to',['than','from','that'],['{prefer A to B}.']],
  ['ما معنى {I’d rather not.}؟','أفضّل ألّا أفعل',['أريد ذلك كثيرًا','لا أعرف','ربما لاحقًا'],['{I’d rather not} رفض مهذب.']],
  [F('Would you ___ go by car or by bus?'),'rather',['prefer','like to','better'],['{Would you rather …?} للسؤال عن الاختيار.']]
 ])});

/* ===== الوحدة ١٢ ===== */
A(12,`${E('used to')} للعادات الماضية`,{
 idea:['{used to} ثم الفعل الأصلي لعادة كانت في الماضي وانتهت: {I used to live in Jeddah.} كنت أسكن في جدة.','للسؤال: {Did you use to …?}، وللنفي: {I didn’t use to like coffee.} (بلا {d}).','نصف بها ما تغيّر عند الانتقال لثقافة جديدة.'],
 rule:'{used to} + الفعل الأصلي · {Did … use to?} · {didn’t use to}',
 gen:S([
  [F('When I was a child, I ___ be afraid of the dark.'),'used to',['use to','am used to','was use to'],['عادة في الماضي انتهت: {used to}.']],
  ['أي سؤال صحيح؟','Did you use to play outside?',['Did you used to play outside?','Used you to play outside?','Do you used to play outside?'],['مع {Did} نقول {use to} بلا {d}.']],
  [F('People ___ to send letters. Now they send emails.'),'used',['use','using','uses'],['عادة قديمة تغيّرت.']],
  ['ما معنى {He used to be shy.}؟','كان خجولًا في الماضي',['هو خجول الآن','اعتاد أن يكون خجولًا الآن','سيصبح خجولًا'],['{used to} كان (ولم يعد).']]
 ])});
A(12,'مفردات الثقافات',{
 idea:['{culture} ثقافة، {custom} عادة اجتماعية، {tradition} تقليد، {foreigner} أجنبي، {culture shock} صدمة ثقافية.','{polite} مؤدب، {rude} غير لائق، {behave} يتصرف، {get used to} يعتاد على.','مثال: {It took me a month to get used to the food.}'],
 rule:'{culture} · {custom} · {foreigner} · {get used to}',
 gen:S([
  ['ما معنى {culture shock}؟','الارتباك عند العيش في ثقافة جديدة',['حب الثقافات','دراسة التاريخ','الحنين إلى الوطن فقط'],['{shock} صدمة، و{culture shock} صدمة ثقافية.']],
  ['ما معنى {foreigner}؟','أجنبي',['مسافر','سائح محلي','جار'],['{foreigner} من بلد آخر.']],
  [F('I’m getting used to ___ on the left side of the road.'),'driving',['drive','drove','to drive'],['بعد {get used to} الفعل مع {ing}.']],
  ['ما معنى {custom}؟','عادة اجتماعية',['جمارك فقط','زي','مهرجان'],['{custom} عادة في مجتمع ما.']]
 ])});
}
