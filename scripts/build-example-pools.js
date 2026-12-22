// يولّد ٥ أمثلة ثابتة لكل درس (حتى تُسجَّل بالصوت) ويحفظها في site/examples/<grade>.json
// Usage: node scripts/build-example-pools.js http://localhost:8811/index.html site/examples [N=5]
// لا يغيّر أمثلة موجودة: الدرس الذي له أمثلة في الملف يبقى كما هو (حتى لا تضيع التسجيلات)، ويُضاف فقط الجديد.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const [url,dir,n]=process.argv.slice(2);const N=+(n||5);fs.mkdirSync(dir,{recursive:true});
const old={};for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.json'))) old[f.slice(0,-5)]=JSON.parse(fs.readFileSync(path.join(dir,f)));
const b=await chromium.launch();const p=await b.newPage();await p.goto(url);await p.waitForTimeout(1500);
const res=await p.evaluate(({N,old})=>{ const out={};
 for(const l of L){ const keep=old[l.g]&&old[l.g][l.id]; (out[l.g]=out[l.g]||{});
  if(keep){ out[l.g][l.id]=keep; continue; }
  const seen=new Set(), a=[]; for(let t=0;t<60&&a.length<N;t++){ let q; try{ q=l.gen(); }catch(e){ continue; } if(!q||!q.q) continue; const k=qKey(q); if(seen.has(k)) continue; seen.add(k); a.push({q:q.q,w:(q.why||[]).filter(Boolean),a:q.opts[q.ans]}); }
  if(a.length) out[l.g][l.id]=a; }
 return out; },{N,old});
let tot=0,les=0;for(const [g,o] of Object.entries(res)){ fs.writeFileSync(path.join(dir,g+'.json'),JSON.stringify(o)); les+=Object.keys(o).length; tot+=Object.values(o).reduce((s,x)=>s+x.length,0); }
console.log('grades',Object.keys(res).length,'lessons',les,'examples',tot);await b.close();})();
