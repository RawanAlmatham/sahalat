/* اللغة الإنجليزية · الصف الثاني الابتدائي · الفصل الدراسي الثاني (We Can 2)
   عناوين الوحدات على ترتيب كتاب وزارة التعليم ١٤٤٧، والشرح والأسئلة مكتوبة خصيصًا لسهالات. */
{
const {E,A,Q,S,F,V,LET,rnd,mix}=window.ENG;
grade('enp2b');
chapter(1,E('Wild Animals'),'الحيوانات البرية');
chapter(2,E('From Here to There'),'من هنا إلى هناك');
chapter(3,E('My House'),'بيتي');
chapter(4,E('My Things'),'أشيائي');
chapter(5,E('My Day, Animals, Places'),'يومي والحيوانات والأماكن');

const WILD=[['lion','أسد'],['tiger','نمر'],['elephant','فيل'],['monkey','قرد'],['giraffe','زرافة'],['zebra','حمار وحشي'],['bear','دب'],['snake','ثعبان'],['crocodile','تمساح'],['hippo','فرس النهر']];
const TR=[['car','سيارة'],['bus','حافلة'],['train','قطار'],['plane','طائرة'],['boat','قارب'],['bike','دراجة'],['taxi','سيارة أجرة'],['ship','سفينة']];
const HOUSE=[['kitchen','مطبخ'],['bedroom','غرفة نوم'],['bathroom','دورة مياه'],['living room','غرفة جلوس'],['garden','حديقة'],['door','باب'],['window','نافذة'],['bed','سرير'],['sofa','كنبة'],['table','طاولة']];
const THINGS=[['clock','ساعة حائط'],['lamp','مصباح'],['phone','هاتف'],['computer','حاسوب'],['box','صندوق'],['umbrella','مظلة'],['cup','كوب'],['key','مفتاح']];
const DAY=[['get up','يستيقظ'],['eat breakfast','يفطر'],['go to school','يذهب للمدرسة'],['play','يلعب'],['do homework','يحل الواجب'],['go to bed','ينام'],['brush my teeth','أفرّش أسناني'],['wash my face','أغسل وجهي']];
const PLACES=[['park','حديقة عامة'],['zoo','حديقة حيوان'],['school','مدرسة'],['mosque','مسجد'],['market','سوق'],['hospital','مستشفى'],['library','مكتبة'],['farm','مزرعة']];

A(1,'الحيوانات البرية',{
 idea:['{lion} أسد، {tiger} نمر، {elephant} فيل، {monkey} قرد، {giraffe} زرافة، {zebra} حمار وحشي، {bear} دب.','نصف الحيوان: {The elephant is big.}، {The giraffe is tall.}','ونقول ما يستطيع فعله: {A monkey can climb.}'],
 rule:'{The … is big / tall} · {A … can …}',
 gen:S([['أي حيوان طويل الرقبة جدًا؟','giraffe',['hippo','bear','lion'],['الزرافة = {giraffe}.']],['ما معنى {A monkey can climb.}؟','القرد يستطيع التسلق',['القرد يحب الموز','القرد صغير','القرد ينام'],['{climb} يتسلق.']]],[V(WILD),LET(WILD)],.8)});
A(2,'وسائل النقل',{
 idea:['{car} سيارة، {bus} حافلة، {train} قطار، {plane} طائرة، {boat} قارب، {bike} دراجة، {taxi} سيارة أجرة.','نقول كيف نذهب: {I go to school by bus.} أذهب إلى المدرسة بالحافلة.','ونسأل: {How do you go to school?}'],
 rule:'{I go by …} · {How do you go to school?}',
 gen:S([[F('I go to school ___ car.'),'by',['in','on','at'],['{by car} بالسيارة.']]],[V(TR),LET(TR)],.85)});
A(3,'بيتي',{
 idea:['{kitchen} مطبخ، {bedroom} غرفة نوم، {bathroom} دورة مياه، {living room} غرفة جلوس، {garden} حديقة.','نسأل: {Where’s Mom?} أين أمي؟ ونجيب: {She’s in the kitchen.}','{in} داخل: {The cat is in the garden.}'],
 rule:'{Where’s …?} ← {He’s / She’s in the …}',
 gen:S([['أين ننام؟','bedroom',['kitchen','garden','bathroom'],['غرفة النوم = {bedroom}.']]],[V(HOUSE),LET(HOUSE)],.85)});
A(4,'أشيائي',{
 idea:['{clock} ساعة حائط، {lamp} مصباح، {phone} هاتف، {computer} حاسوب، {box} صندوق، {umbrella} مظلة، {key} مفتاح.','نقول ما نملكه: {This is my phone.} هذا هاتفي. {That is your bag.} تلك حقيبتك.','{my} لي، و{your} لك.'],
 rule:'{This is my …} · {That is your …}',
 gen:S([['ما معنى {This is my umbrella.}؟','هذه مظلتي',['تلك مظلتك','أين مظلتي؟','أحب المظلات'],['{my} لي.']],[F('Is this ___ key? Yes, it’s my key.'),'your',['my','I','you'],['نسأل الآخر: {your}.']]],[V(THINGS),LET(THINGS)],.8)});
A(5,'يومي والأماكن',{
 idea:['يومي: {I get up.} أستيقظ، {I eat breakfast.} أفطر، {I go to school.} أذهب للمدرسة، {I go to bed.} أنام.','الأماكن: {park} حديقة عامة، {zoo} حديقة حيوان، {mosque} مسجد، {market} سوق.','نسأل: {Where are you going?} ونجيب: {I’m going to the park.}'],
 rule:'{I get up} · {I go to school} · {I’m going to the …}',
 gen:S([],[V(DAY),V(PLACES)],.6)});
}
