/* اللغة الإنجليزية · الصف الأول الابتدائي · الفصل الدراسي الثاني (We Can 1)
   عناوين الوحدات على ترتيب كتاب وزارة التعليم ١٤٤٧، والشرح والأسئلة مكتوبة خصيصًا لسهالات. */
{
const {E,A,Q,S,F,V,LET,rnd,mix}=window.ENG;
grade('enp1b');
chapter(1,E('Toys and Things'),'الألعاب والأشياء');
chapter(2,E('Food'),'الطعام');
chapter(3,E('Animals'),'الحيوانات');
chapter(4,E('Days and Weather'),'الأيام والطقس');
chapter(5,E('Feelings and Things'),'المشاعر والأشياء');

const TOY=[['ball','كرة'],['doll','دمية'],['car','سيارة'],['kite','طائرة ورقية'],['train','قطار'],['robot','روبوت'],['teddy bear','دبدوب'],['blocks','مكعبات']];
const COL=[['red','أحمر'],['blue','أزرق'],['green','أخضر'],['yellow','أصفر'],['black','أسود'],['white','أبيض'],['orange','برتقالي'],['purple','بنفسجي']];
const FOOD=[['apple','تفاحة'],['banana','موزة'],['milk','حليب'],['bread','خبز'],['rice','أرز'],['juice','عصير'],['egg','بيضة'],['cake','كعكة'],['dates','تمر'],['water','ماء']];
const ANI=[['cat','قطة'],['dog','كلب'],['bird','طائر'],['fish','سمكة'],['horse','حصان'],['camel','جمل'],['cow','بقرة'],['duck','بطة'],['sheep','خروف'],['rabbit','أرنب']];
const WEA=[['sunny','مشمس'],['rainy','ممطر'],['windy','عاصف'],['cloudy','غائم'],['hot','حار'],['cold','بارد']];
const FEEL=[['happy','سعيد'],['sad','حزين'],['hungry','جائع'],['thirsty','عطشان'],['tired','متعب'],['angry','غاضب'],['scared','خائف']];

A(1,'الألعاب والألوان',{
 idea:['{ball} كرة، {doll} دمية، {car} سيارة، {kite} طائرة ورقية، {train} قطار، {robot} روبوت.','الألوان: {red} أحمر، {blue} أزرق، {green} أخضر، {yellow} أصفر.','نصف اللعبة: {It’s a red ball.} إنها كرة حمراء. اللون يأتي قبل الاسم.'],
 rule:'{It’s a} + اللون + اللعبة · {a red car}',
 gen:S([['كيف نقول «سيارة زرقاء»؟','a blue car',['a car blue','blue a car','a car is blue a'],['اللون قبل الاسم: {a blue car}.']]],[V(TOY),V(COL),LET(TOY)],.85)});
A(2,'الطعام',{
 idea:['{apple} تفاحة، {banana} موزة، {milk} حليب، {bread} خبز، {rice} أرز، {juice} عصير، {egg} بيضة، {dates} تمر.','نقول ما نحبه: {I like apples.} أحب التفاح.','وما لا نحبه: {I don’t like eggs.} لا أحب البيض.'],
 rule:'{I like …} أحب · {I don’t like …} لا أحب',
 gen:S([['ما معنى {I don’t like milk.}؟','لا أحب الحليب',['أحب الحليب','أريد حليبًا','أشرب الحليب'],['{don’t like} لا أحب.']]],[V(FOOD),LET(FOOD)],.85)});
A(3,'الحيوانات',{
 idea:['{cat} قطة، {dog} كلب، {bird} طائر، {fish} سمكة، {horse} حصان، {camel} جمل، {cow} بقرة، {duck} بطة.','نسأل: {What is it?} ما هو؟ ونجيب: {It’s a camel.}','نصف الحيوان: {It’s big.} كبير، {It’s small.} صغير.'],
 rule:'{What is it?} ← {It’s a …} · {big} · {small}',
 gen:S([['ما عكس {big}؟','small',['tall','long','fast'],['{big} كبير، و{small} صغير.']]],[V(ANI),LET(ANI)],.85)});
A(4,'الأيام والطقس',{
 idea:['نسأل عن الطقس: {How’s the weather?} كيف الطقس؟','نجيب: {It’s sunny.} مشمس، {It’s rainy.} ممطر، {It’s windy.} عاصف، {It’s cloudy.} غائم.','و{It’s hot.} حار، {It’s cold.} بارد. ومن الأيام: {Friday} الجمعة، {Saturday} السبت.'],
 rule:'{How’s the weather?} ← {It’s sunny.}',
 gen:S([['ما معنى {How’s the weather?}؟','كيف الطقس؟',['كم الساعة؟','ما اليوم؟','أين المظلة؟'],['{weather} طقس.']]],[V(WEA),window.ENG.gDay],.85)});
A(5,'المشاعر',{
 idea:['{happy} سعيد، {sad} حزين، {hungry} جائع، {thirsty} عطشان، {tired} متعب، {angry} غاضب.','نسأل: {How do you feel?} بماذا تشعر؟','ونجيب: {I’m happy.} أنا سعيد. {I’m hungry.} أنا جائع.'],
 rule:'{How do you feel?} ← {I’m …}',
 gen:S([['شخص يريد أن يشرب ماء. ماذا يقول؟','I’m thirsty.',['I’m hungry.','I’m happy.','I’m tired.'],['{thirsty} عطشان.']]],[V(FEEL)],.85)});
}
