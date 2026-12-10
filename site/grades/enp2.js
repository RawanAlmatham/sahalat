/* اللغة الإنجليزية · الصف الثاني الابتدائي · الفصل الدراسي الأول (We Can 2)
   عناوين الوحدات على ترتيب كتاب وزارة التعليم ١٤٤٧، والشرح والأسئلة مكتوبة خصيصًا لسهالات. */
{
const {E,A,Q,S,F,V,LET,rnd,mix}=window.ENG;
grade('enp2');
chapter(1,E('Feelings'),'المشاعر');
chapter(2,E('Things We Wear'),'ما نلبسه');
chapter(3,E('Things We Do'),'ما نفعله');
chapter(4,E('Beautiful Nature'),'الطبيعة الجميلة');
chapter(5,E('Friends, Actions, Things'),'أصدقاء وأفعال وأشياء');

const FEEL=[['happy','سعيد'],['sad','حزين'],['hungry','جائع'],['thirsty','عطشان'],['tired','متعب'],['scared','خائف'],['sleepy','نعسان'],['angry','غاضب'],['hot','أشعر بالحر'],['cold','أشعر بالبرد']];
const WEAR=[['shirt','قميص'],['dress','فستان'],['shoes','حذاء'],['hat','قبعة'],['socks','جوارب'],['pants','بنطال'],['jacket','سترة'],['thobe','ثوب'],['skirt','تنورة'],['T-shirt','قميص قصير الأكمام']];
const DO=[['run','يجري'],['jump','يقفز'],['swim','يسبح'],['read','يقرأ'],['write','يكتب'],['draw','يرسم'],['sing','يغني'],['climb','يتسلق'],['ride a bike','يركب دراجة'],['fly a kite','يطيّر طائرة ورقية']];
const NAT=[['tree','شجرة'],['flower','زهرة'],['river','نهر'],['mountain','جبل'],['sea','بحر'],['sky','سماء'],['sun','شمس'],['moon','قمر'],['star','نجمة'],['grass','عشب']];
const gCanI=()=>{ const [v,a]=rnd(DO), yes=Math.random()<.5; return Q(F(`Can you ${v}? ___`,`سؤال: هل تستطيع أن ${a.replace(/^ي/,'ت')}؟ ${yes?'الجواب نعم':'الجواب لا'}:`),yes?'Yes, I can.':'No, I can’t.',[yes?'No, I can’t.':'Yes, I can.','Yes, I am.','No, I don’t.'],['السؤال بـ {Can}، فالجواب {Yes, I can.} أو {No, I can’t.}']); };

A(1,'المشاعر',{
 idea:['{happy} سعيد، {sad} حزين، {hungry} جائع، {thirsty} عطشان، {tired} متعب، {scared} خائف، {sleepy} نعسان.','نسأل: {Are you hungry?} هل أنت جائع؟','نجيب: {Yes, I am.} نعم، أو {No, I’m not.} لا.'],
 rule:'{Are you …?} ← {Yes, I am.} / {No, I’m not.}',
 gen:S([['ما الجواب المناسب لـ {Are you tired?} بالنفي؟','No, I’m not.',['No, I can’t.','No, I don’t.','No, you are.'],['السؤال بـ {Are you}، فنجيب {No, I’m not.}']]],[V(FEEL),LET(FEEL)],.8)});
A(2,'الملابس',{
 idea:['{shirt} قميص، {dress} فستان، {shoes} حذاء، {hat} قبعة، {socks} جوارب، {pants} بنطال، {jacket} سترة، {thobe} ثوب.','نقول ما نلبسه الآن: {I’m wearing a hat.} ألبس قبعة.','وللون: {I’m wearing a blue jacket.}'],
 rule:'{I’m wearing a …} · {What are you wearing?}',
 gen:S([['ما معنى {I’m wearing a red dress.}؟','ألبس فستانًا أحمر',['أشتري فستانًا أحمر','أحب الفستان الأحمر','هذا فستان أحمر'],['{wearing} ألبس.']]],[V(WEAR),LET(WEAR)],.85)});
A(3,'ما نفعله',{
 idea:['{run} يجري، {jump} يقفز، {swim} يسبح، {read} يقرأ، {write} يكتب، {draw} يرسم، {sing} يغني.','نقول ما نستطيع فعله: {I can swim.} أستطيع السباحة.','ونسأل: {Can you jump?} ونجيب: {Yes, I can.} أو {No, I can’t.}'],
 rule:'{I can …} · {Can you …?} ← {Yes, I can.} / {No, I can’t.}',
 gen:S([],[V(DO),gCanI],.6)});
A(4,'الطبيعة الجميلة',{
 idea:['{tree} شجرة، {flower} زهرة، {river} نهر، {mountain} جبل، {sea} بحر، {sky} سماء، {sun} شمس، {moon} قمر.','نسأل: {What can you see?} ماذا ترى؟','نجيب: {I can see a tree.} أرى شجرة. {I can see two birds.}'],
 rule:'{What can you see?} ← {I can see a …}',
 gen:S([['ما معنى {I can see the moon.}؟','أرى القمر',['أحب القمر','القمر جميل','أين القمر؟'],['{I can see} أرى.']]],[V(NAT),LET(NAT)],.85)});
A(5,'مراجعة: أصدقاء وأفعال وأشياء',{
 idea:['نجمع ما تعلمناه: المشاعر والملابس والأفعال والطبيعة.','{She’s happy.} هي سعيدة. {He’s wearing a hat.} يلبس قبعة.','{They can swim.} يستطيعون السباحة.'],
 rule:'{He’s / She’s …} · {I can …} · {I’m wearing …}',
 gen:S([
  ['ما معنى {She’s sad.}؟','هي حزينة',['هي سعيدة','هو حزين','هي نعسانة'],['{She’s} هي، و{sad} حزينة.']],
  ['ما معنى {He can draw.}؟','يستطيع أن يرسم',['يرسم الآن','لا يستطيع الرسم','يحب الرسم'],['{can} يستطيع.']]
 ],[V(FEEL),V(WEAR),V(DO),V(NAT)],.7)});
}
