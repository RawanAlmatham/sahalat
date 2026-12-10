/* اللغة الإنجليزية · الصف الأول الابتدائي · الفصل الدراسي الأول (We Can 1)
   عناوين الوحدات على ترتيب كتاب وزارة التعليم ١٤٤٧، والشرح والأسئلة مكتوبة خصيصًا لسهالات بجمل قصيرة تناسب الصغار. */
{
const {E,A,Q,S,F,V,rnd,mix}=window.ENG;
/* first sound of a word: which word starts with the letter …? */
const LET=(words)=>()=>{ const w=rnd(words)[0], L=w[0].toLowerCase(), o=mix(words.map(x=>x[0]).filter(x=>x[0].toLowerCase()!==L)).slice(0,3);
  return Q(`أي كلمة تبدأ بالحرف {${L.toUpperCase()} ${L}}؟`,w,o,[`الكلمة {${w}} تبدأ بالحرف {${L}}.`]); };
window.ENG.LET=LET;
grade('enp1');
chapter(1,E('My Friends'),'أصدقائي');
chapter(2,E('My Body'),'جسمي');
chapter(3,E('My Family'),'عائلتي');
chapter(4,E('How Old Are You?'),'كم عمرك؟');
chapter(5,E('What’s This? What’s That?'),'ما هذا؟ ما ذاك؟');

const BODY=[['head','رأس'],['eyes','عيون'],['ears','آذان'],['nose','أنف'],['mouth','فم'],['hand','يد'],['arm','ذراع'],['leg','رِجل'],['foot','قدم'],['hair','شعر']];
const FAM=[['mother','أم'],['father','أب'],['sister','أخت'],['brother','أخ'],['grandma','جدة'],['grandpa','جد'],['baby','طفل رضيع']];
const NUM=[['one','١'],['two','٢'],['three','٣'],['four','٤'],['five','٥'],['six','٦'],['seven','٧'],['eight','٨'],['nine','٩'],['ten','١٠']];
const SCH=[['pen','قلم حبر'],['pencil','قلم رصاص'],['book','كتاب'],['bag','حقيبة'],['eraser','ممحاة'],['ruler','مسطرة'],['chair','كرسي'],['desk','طاولة الدرس'],['crayon','قلم تلوين']];
const gNum=()=>{ const i=Math.floor(Math.random()*10), [en,ar]=NUM[i]; return Math.random()<.5?Q(`كيف نكتب العدد ${ar} بالإنجليزي؟`,en,mix(NUM.filter(n=>n[0]!==en)).slice(0,3).map(n=>n[0]),[`${ar} = {${en}}`])
  :Q(F(`I’m ___ years old.`,`عمري ${ar} سنوات. نكمل:`),en,mix(NUM.filter(n=>n[0]!==en)).slice(0,3).map(n=>n[0]),[`${ar} = {${en}}`,`{I’m ${en} years old.}`]); };

A(1,'التحية والتعارف',{
 idea:['نقول لأصدقائنا: {Hello!} أو {Hi!} مرحبًا.','نسأل عن الاسم: {What’s your name?} ونجيب: {I’m Ali.} أو {My name is Sara.}','عند الوداع نقول: {Goodbye!} مع السلامة.'],
 rule:'{Hello} مرحبًا · {What’s your name?} ما اسمك؟ · {Goodbye} مع السلامة',
 gen:S([
  ['ماذا نقول عندما نقابل صديقًا؟','Hello!',['Goodbye!','Good night!','Thank you!'],['{Hello} مرحبًا.']],
  ['ما معنى {What’s your name?}؟','ما اسمك؟',['كم عمرك؟','كيف حالك؟','أين بيتك؟'],['{name} اسم.']],
  ['ما الجواب المناسب لـ {What’s your name?}','I’m Huda.',['I’m six.','Goodbye.','Yes.'],['نقول اسمنا: {I’m …}']],
  ['ماذا نقول عند الوداع؟','Goodbye!',['Hello!','Hi!','Good morning!'],['{Goodbye} مع السلامة.']],
  ['ما معنى {friend}؟','صديق',['معلّم','أخ','جار'],['{friend} صديق.']]
 ])});
A(2,'أجزاء الجسم',{
 idea:['{head} رأس، {eyes} عيون، {ears} آذان، {nose} أنف، {mouth} فم.','{hand} يد، {arm} ذراع، {leg} رِجل، {foot} قدم.','نلعب ونقول: {Touch your nose!} المس أنفك!'],
 rule:'{head} · {eyes} · {nose} · {mouth} · {hand} · {foot}',
 gen:S([['ما معنى {Touch your head.}؟','المس رأسك',['المس يدك','افتح عينيك','ارفع رجلك'],['{touch} المس، و{head} رأس.']]],[V(BODY),LET(BODY)],.85)});
A(3,'أفراد العائلة',{
 idea:['{mother} أم، {father} أب، {sister} أخت، {brother} أخ.','{grandma} جدة، {grandpa} جد، {baby} طفل رضيع.','نعرّف بالعائلة: {This is my mother.} هذه أمي.'],
 rule:'{This is my …} · {mother} · {father} · {sister} · {brother}',
 gen:S([['ما معنى {This is my brother.}؟','هذا أخي',['هذه أختي','هذا أبي','هذا صديقي'],['{brother} أخ.']]],[V(FAM),LET(FAM)],.85)});
A(4,'الأعداد من ١ إلى ١٠',{
 idea:['نعدّ بالإنجليزي: {one, two, three, four, five, six, seven, eight, nine, ten}.','نسأل عن العمر: {How old are you?} كم عمرك؟','ونجيب: {I’m seven.} أو {I’m seven years old.}'],
 rule:'{How old are you?} ← {I’m six.}',
 gen:S([['ما معنى {How old are you?}؟','كم عمرك؟',['ما اسمك؟','كيف حالك؟','من أين أنت؟'],['{old} عمر.']]],[gNum],.85)});
A(5,'أدوات المدرسة',{
 idea:['{pen} قلم، {pencil} قلم رصاص، {book} كتاب، {bag} حقيبة، {eraser} ممحاة، {ruler} مسطرة.','نسأل عن الشيء القريب: {What’s this?} ما هذا؟ وعن البعيد: {What’s that?} ما ذاك؟','نجيب: {It’s a pencil.} أو {It’s an eraser.}'],
 rule:'{What’s this?} قريب · {What’s that?} بعيد · {It’s a …}',
 gen:S([['ما الجواب المناسب لـ {What’s this?}','It’s a ruler.',['I’m a ruler.','Yes, it is.','Goodbye.'],['نجيب: {It’s a …}']]],[V(SCH),LET(SCH)],.85)});
}
