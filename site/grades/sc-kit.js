/* أداة مختصرة لدروس العلوم: A(فصل, عنوان, [فكرة], القاعدة, [[سؤال, الإجابة, [بدائل], الشرح]], مولد حسابي اختياري) */
{
const {S}=window.SCI;
window.SCI.A=(ch,t,idea,rule,bank,num,p)=>add(ch,t,{idea,rule,gen:S(bank.map(r=>[r[0],r[1],r[2],[].concat(r[3])]),num,p)});
}
