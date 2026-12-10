/* اللغة الإنجليزية · الصف الثالث الثانوي · الفصل الدراسي الثاني (Mega Goal 3، الوحدات ٧ إلى ١٢)
   عناوين الوحدات وقواعدها على ترتيب كتاب وزارة التعليم ١٤٤٧، والشرح والأمثلة والأسئلة مكتوبة خصيصًا لسهالات. */
{
const {E,A,Q,S,F,rnd,mix}=window.ENG;
grade('ens3b');
chapter(7,E('Everyone Makes Mistakes'),'الجميع يخطئ');
chapter(8,E('Against the Odds'),'رغم كل الظروف');
chapter(9,E('Beauty Is Only Skin Deep'),'الجمال الحقيقي ليس في المظهر');
chapter(10,E('They Said, We Said'),'قالوا وقلنا');
chapter(11,E('Express Yourself'),'عبّر عن نفسك');
chapter(12,E('Lost and Found'),'المفقودات');

/* ===== الوحدة ٧ ===== */
A(7,'الأفعال الناقصة في الماضي',{
 idea:['{should have + pp} كان ينبغي (ولم يحدث): {They should have checked the numbers.}','{could have + pp} كان ممكنًا، و{might have + pp} ربما حدث، و{must have + pp} لا بد أنه حدث، و{can’t have + pp} مستحيل أنه حدث.','{The engineers must have made a mistake.}'],
 rule:'{should / could / might / must / can’t} + {have} + pp',
 gen:S([
  [F('The bridge fell. The engineers ___ made a mistake.'),'must have',['should','can’t have','must'],['استنتاج قوي عن الماضي.']],
  [F('You ___ told me earlier! Now it’s too late.'),'should have',['must have','might','can’t have'],['لوم: كان ينبغي.']],
  [F('She ___ seen the email. She was offline all day.'),'can’t have',['must have','should have','had'],['مستحيل أنها رأته.']],
  [F('I’m not sure. He ___ forgotten about the meeting.'),'might have',['must','should','can’t'],['احتمال.']]
 ])});
A(7,'المبني للمجهول مع الأفعال الناقصة في الماضي',{
 idea:['{should have been + pp}: كان ينبغي أن يُفعل: {The ship should have been inspected.}','{could have been + pp}: كان يمكن أن يُفعل: {The accident could have been avoided.}','{must have been + pp}: لا بد أنه فُعل: {The letter must have been sent to the wrong address.}'],
 rule:'فعل ناقص + {have been} + pp',
 gen:S([
  [F('The disaster could have been ___.'),'prevented',['prevent','preventing','to prevent'],['{have been} + التصريف الثالث.']],
  [F('The report should have ___ checked.'),'been',['be','being','was'],['{should have been}.']],
  ['ما معنى {The mistake must have been noticed.}؟','لا بد أن الخطأ قد لوحظ',['يجب أن نلاحظ الخطأ','لم يلاحظ أحد الخطأ','ربما نلاحظ الخطأ'],['{must have been} استنتاج.']],
  [F('These files might have ___ deleted by accident.'),'been',['be','being','to be'],['{might have been}.']]
 ])});

/* ===== الوحدة ٨ ===== */
A(8,`${E('was / were about to')} والماضي التام المستمر`,{
 idea:['{was / were about to} + فعل: كان على وشك: {I was about to leave when the phone rang.}','الماضي التام المستمر {had been + ing}: مدة قبل حدث ماضٍ: {They had been searching for hours before they found him.}','{so … that} و{such … that} للنتيجة: {It was such a lucky escape that everyone cheered.}'],
 rule:'{was about to} + فعل · {had been} + {ing}',
 gen:S([
  [F('We were ___ to give up when we saw the light.'),'about',['going','near','almost'],['{were about to} على وشك.']],
  [F('The climbers ___ for two days before help arrived.'),'had been waiting',['have been waiting','waited since','were wait'],['مدة قبل حدث ماضٍ.']],
  [F('It was ___ a strange coincidence that nobody believed us.'),'such',['so','such a','too'],['{such a strange coincidence}؛ هنا {a} موجودة بعد الفراغ.']],
  ['ما معنى {She was about to cry.}؟','كانت على وشك البكاء',['بكت كثيرًا','بكت بسبب شيء','توقفت عن البكاء'],['{about to} على وشك.']]
 ])});
A(8,'اختصار جمل الظرف',{
 idea:['إذا كان الفاعل واحدًا في الجزأين نختصر جملة الظرف بالفعل مع {ing}: {While I was walking home, I found a wallet.} ← {While walking home, I found a wallet.}','وبالتصريف الثالث في المبني للمجهول: {Although he was injured, he finished the race.} ← {Although injured, he finished the race.}','{Before leaving, check the windows.}'],
 rule:'{While / Before / After} + {ing} · {Although} + pp',
 gen:S([
  [F('After ___ the news, she called her family.'),'hearing',['heard','she hear','to hear'],['اختصار: {After hearing}.']],
  [F('While ___ in the forest, they got lost.'),'hiking',['hiked','hike','to hike'],['{While hiking}.']],
  ['أي اختصار صحيح لـ {Before he left, he locked the door.}؟','Before leaving, he locked the door.',['Before left, he locked the door.','Before to leave, he locked the door.','Before he leaving, he locked the door.'],['{Before} + {ing}.']],
  [F('Although ___ by the storm, the house was still standing.'),'damaged',['damaging','damage','it damaged'],['مبني للمجهول: التصريف الثالث.']]
 ])});

/* ===== الوحدة ٩ ===== */
A(9,'جمل الاسم بـ that',{
 idea:['جملة الاسم تعمل عمل الاسم، وتبدأ غالبًا بـ {that}: {I think that beauty comes from within.}','بعد أفعال مثل {think, believe, know, hope} وصفات مثل {sure, glad, surprised}: {I’m sure that she’s right.}','وتأتي فاعلًا: {That he won surprised everyone.} أو {It surprised everyone that he won.}'],
 rule:'فعل أو صفة + {that} + جملة',
 gen:S([
  [F('I’m glad ___ you liked the gift.'),'that',['what','which','who'],['صفة + {that} + جملة.']],
  [F('Scientists believe ___ sleep improves skin.'),'that',['what','if that','which'],['{believe that}.']],
  ['أي جملة صحيحة؟','It is surprising that so many people use filters.',['It is surprising what so many people use filters.','It surprising that so many people use filters.','That is surprising so many people use filters.'],['{It is + صفة + that + جملة}.']],
  ['ما معنى {Beauty is only skin deep.}؟','الجمال الحقيقي ليس في المظهر فقط',['الجلد الجميل مهم','الجمال عميق في الجلد','العناية بالبشرة مفيدة'],['مثل يعني أن المظهر الخارجي ليس كل شيء.']]
 ])});
A(9,'السببية والصفات من الأفعال',{
 idea:['{have / get something done}: {She had her hair styled.}','{needs to be done}: {The skin needs to be protected from the sun.}','الصفة بصيغة {ing} للشيء المسبِّب، و{ed / pp} للمتأثر: {a relaxing treatment}، {a relaxed client}.'],
 rule:'{have / get} + شيء + pp · {ing} سبب · {ed} متأثر',
 gen:S([
  [F('He got his teeth ___ at the dentist.'),'cleaned',['clean','cleaning','to clean'],['{get + شيء + pp}.']],
  [F('That was a very ___ massage.'),'relaxing',['relaxed','relax','relaxes'],['الشيء المسبب للراحة.']],
  [F('Your skin needs to be ___ every day.'),'moisturized',['moisturize','moisturizing','to moisturize'],['{needs to be} + pp.']],
  [F('I felt ___ after the long day.'),'exhausted',['exhausting','exhaust','exhausts'],['شعور الشخص.']]
 ])});

/* ===== الوحدة ١٠ ===== */
A(10,'الكلام المنقول وتسلسل الأزمنة',{
 idea:['إذا كان فعل النقل ماضيًا {said / told} نرجع الزمن خطوة: {“I am leaving.” ← He said he was leaving.}','{has done ← had done}، {did ← had done}، {will ← would}، {can ← could}، {may ← might}، {must ← had to}.','لا نغيّر الزمن إذا كان فعل النقل مضارعًا: {He says he is tired.}'],
 rule:'{said} ← زمن أقدم بخطوة · {says} ← الزمن نفسه',
 gen:S([
  ['انقل: {“I have finished,” she said.}','She said she had finished.',['She said she has finished.','She said I had finished.','She said she finishing.'],['{have finished ← had finished}.']],
  ['انقل: {“You must keep it secret,” he told me.}','He told me I had to keep it secret.',['He told me I must kept it secret.','He told me you must keep it.','He said me I had to keep it secret.'],['{must ← had to}، و{told me}.']],
  ['انقل: {“I may be late,” she said.}','She said she might be late.',['She said she may was late.','She said she might late.','She said I might be late.'],['{may ← might}.']],
  [F('He says that he ___ the answer.'),'knows',['knew','had known','would know'],['فعل النقل مضارع، فلا يتغير الزمن.']]
 ])});
A(10,`جمل الاسم بـ ${E('whether / if')}`,{
 idea:['نستعمل {whether} أو {if} لسؤال نعم أو لا داخل جملة: {I don’t know whether the rumor is true.}','{whether} أفضل بعد حرف الجر أو مع {or not}: {It depends on whether he agrees.}','الترتيب بعدها: الفاعل ثم الفعل، بلا علامة استفهام.'],
 rule:'{whether / if} + فاعل + فعل',
 gen:S([
  [F('I wonder ___ she will keep the secret.'),'whether',['that','what','which'],['سؤال نعم أو لا داخل جملة.']],
  [F('It depends on ___ we have time.'),'whether',['if','that','what'],['بعد حرف الجر نستعمل {whether}.']],
  ['أي جملة صحيحة؟','Can you tell me if the story is true?',['Can you tell me if is the story true?','Can you tell me is the story true?','Can you tell me whether true is the story?'],['الفاعل قبل الفعل.']],
  [F('Nobody knows whether ___ not the news is real.'),'or',['nor','and','if'],['{whether or not}.']]
 ])});

/* ===== الوحدة ١١ ===== */
A(11,`الأمنية بـ ${E('wish / if only')}`,{
 idea:['أمنية عن الحاضر: {wish} + ماضٍ: {I wish I spoke Chinese.}','أمنية عن الماضي (ندم): {wish} + {had + pp}: {I wish I had studied French.}','{If only} أقوى: {If only I could speak more languages!}. وللتذمّر من سلوك الآخرين {wish … would}: {I wish he would stop talking.}'],
 rule:'حاضر ← {wish} + ماضٍ · ماضٍ ← {wish} + {had pp} · {wish … would}',
 gen:S([
  [F('I wish I ___ more languages.'),'knew',['know','had know','will know'],['أمنية عن الحاضر: ماضٍ.']],
  [F('If only I ___ harder last year!'),'had worked',['worked','work','would work'],['ندم على الماضي.']],
  [F('I wish you ___ interrupting me.'),'would stop',['stop','stopped yesterday','will stop'],['تذمّر من سلوك: {would}.']],
  ['ما معنى {I wish I had learned English earlier.}؟','ليتني تعلمت الإنجليزية مبكرًا',['تعلمت الإنجليزية مبكرًا','سأتعلم الإنجليزية','أحب الإنجليزية'],['ندم على الماضي.']]
 ])});
A(11,'جمل الصفة',{
 idea:['جملة الصفة تصف الاسم: {who} للأشخاص، {which} للأشياء، {that} للاثنين.','نحذف ضمير الوصل إذا كان مفعولًا: {The language (that) I’m learning is hard.}','جملة الصفة غير المحددة بين فاصلتين، ولا نستعمل فيها {that}: {English, which is spoken worldwide, is useful.}'],
 rule:'{who / which / that} · مفعول ← يجوز الحذف · بين فاصلتين ← لا {that}',
 gen:S([
  [F('Arabic, ___ has 28 letters, is written from right to left.'),'which',['that','who','what'],['بين فاصلتين، شيء: {which}.']],
  [F('A translator is someone ___ changes text into another language.'),'who',['which','whom it','what'],['شخص وفاعل: {who}.']],
  ['في أي جملة يمكن حذف ضمير الوصل؟','The book that I bought is great.',['The man who lives here is kind.','The app which helps me is free.','My sister, who lives in Abha, is a doctor.'],['{that} هنا مفعول للفعل {bought}.']],
  [F('The words ___ we learned yesterday were difficult.'),'that',['who','what','whose'],['شيء: {that} أو {which}.']]
 ])});

/* ===== الوحدة ١٢ ===== */
A(12,`جمل الصفة بـ ${E('where / when / whose')}`,{
 idea:['{where} للمكان: {This is the museum where the statue was found.}','{when} للزمن: {I remember the day when we met.}','{whose} للملكية: {The archaeologist whose team found the tomb became famous.}'],
 rule:'{where} مكان · {when} زمن · {whose} ملكية',
 gen:S([
  [F('That’s the city ___ the ancient ruins are.'),'where',['when','whose','which'],['مكان.']],
  [F('1922 was the year ___ the tomb was discovered.'),'when',['where','whose','which'],['زمن.']],
  [F('He’s the explorer ___ map led them to the treasure.'),'whose',['who','who’s','where'],['ملكية.']],
  [F('Do you know a place ___ we can buy old coins?'),'where',['which','when','whose'],['مكان.']]
 ])});
A(12,'التقديم للتوكيد',{
 idea:['نقدّم بعض الكلمات المنفية للتوكيد ونقلب الفاعل مع الفعل المساعد: {Never have I seen such a beautiful place.}','{Rarely does it rain here.}، {Not only did he find the ring, but he also returned it.}','{Hardly had we arrived when it started to rain.}'],
 rule:'{Never / Rarely / Not only / Hardly} + فعل مساعد + فاعل',
 gen:S([
  [F('Never ___ I heard such a strange story.'),'have',['I have','did','was'],['بعد {Never} الفعل المساعد ثم الفاعل.']],
  ['أي جملة صحيحة؟','Rarely do people find lost treasure.',['Rarely people find lost treasure do.','Rarely people do find lost treasure.','Rarely finds people lost treasure.'],['{Rarely} + {do} + الفاعل + الفعل.']],
  [F('Not only ___ she lose her bag, but she also lost her passport.'),'did',['she did','was','had she'],['{Not only did she lose}.']],
  [F('Hardly ___ we left when the phone rang.'),'had',['have','did','we had'],['{Hardly had we left}.']]
 ])});
}
