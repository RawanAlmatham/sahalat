// يولّد قائمة الجمل الثابتة في كل الدروس (العنوان، الأفكار، القاعدة) مع مفتاح كل جملة، لتوليد الصوت المسجّل.
// Usage: node manifest.js http://localhost:8811/index.html out.json
const {chromium}=require('playwright');
(async()=>{const [url,out]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage();
await p.goto(url);await p.waitForTimeout(1500);
const res=await p.evaluate(()=>{ if(typeof arDigits!=='undefined'&&!arDigits&&typeof setDigits==='function') setDigits(true);
 const m={}; let steps=0;
 for(const l of L){ let s; try{ s=lessonSteps(l,{q:'',why:[],opts:[''],ans:0}); }catch(e){ continue; }
  s.slice(0,s.length-2).forEach((st,k)=>{ const d=document.createElement('div'); d.innerHTML=D(autoMath(st.h)); const t=canonSpeech(speechText(d)); if(!t) return; steps++;
    const key=speechKey(t); if(!m[key]) m[key]={t,ids:[]}; if(m[key].ids.length<3) m[key].ids.push(l.id+':'+k); }); }
 return {steps,items:Object.entries(m).map(([k,v])=>({k,t:v.t,ids:v.ids}))}; });
require('fs').writeFileSync(out,JSON.stringify(res.items,null,0));
console.log('lessons steps',res.steps,'unique',res.items.length,'chars',res.items.reduce((a,x)=>a+x.t.length,0));await b.close();})();
