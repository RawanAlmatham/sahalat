/* أداة مختصرة لدروس الدراسات الاجتماعية: A(وحدة, عنوان, [فكرة], الخلاصة, [[سؤال, الإجابة, [بدائل خاطئة], الشرح], ...], رسم)
   الرسم اختياري: [نوع, ...بيانات, [جملة لكل خطوة]] والنوع timeline أو cards أو two أو join أو flow، ويُبنى في viz-soc.js.
   الشرح والأسئلة مكتوبة خصيصًا لسهالات على ترتيب كتاب وزارة التعليم، والصياغة تخاطب الجميع. */
{
const {S}=window.SCI;
window.SOC={VZ:[],A:(ch,t,idea,rule,bank,viz)=>{ add(ch,t,{idea,rule,gen:S(bank.map(r=>[r[0],r[1],r[2],[].concat(r[3])]))});
  if(viz) window.SOC.VZ.push([CH[CH.length-1].g.replace(/b$/,''),t,viz]); }};
}
