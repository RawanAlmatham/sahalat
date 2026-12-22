// يولّد قائمة كل الجمل المسجّلة (العنوان والأفكار والقاعدة + الأمثلة الثابتة من site/examples) مع مفتاح كل جملة.
// Usage: node scripts/build-voice-manifest.js http://localhost:8811/index.html out.json
const {chromium}=require('playwright');
(async()=>{const [url,out]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage();
await p.goto(url);await p.waitForTimeout(1500);
const res=await p.evaluate(async()=>{ if(typeof arDigits!=='undefined'&&!arDigits&&typeof setDigits==='function') setDigits(true);
 const m={}; let steps=0; const say=(h,tag)=>{ const d=document.createElement('div'); d.innerHTML=D(autoMath(h)); const t=canonSpeech(speechText(d)); if(!t) return; steps++;
   const key=speechKey(t); if(!m[key]) m[key]={t,ids:[]}; if(m[key].ids.length<3) m[key].ids.push(tag); };
 const grades=[...new Set(L.map(l=>l.g))]; const pools={}; for(const g of grades) pools[g]=await exPool(g);
 for(const l of L){ let s; try{ s=lessonSteps(l,{q:'',why:[],opts:[''],ans:0}); }catch(e){ continue; }
  s.slice(0,s.length-2).forEach((st,k)=>say(st.h,l.id+':'+k));
  const a=pools[l.g]&&pools[l.g][l.id]; if(!a) continue;
  a.forEach((x,j)=>{ lessonSteps(l,{rec:true,q:x.q,why:x.w||[],opts:[x.a],ans:0}).forEach((st,k)=>{ if(st.rec&&k>=s.length-2) say(st.h,l.id+':ex'+j+':'+k); }); }); }
 return {steps,items:Object.entries(m).map(([k,v])=>({k,t:v.t,ids:v.ids}))}; });
require('fs').writeFileSync(out,JSON.stringify(res.items));
console.log('steps',res.steps,'unique',res.items.length,'chars',res.items.reduce((a,x)=>a+x.t.length,0));await b.close();})();
