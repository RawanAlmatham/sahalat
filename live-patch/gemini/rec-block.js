/* ---------- recorded voice: each explanation sentence is generated once (Gemini TTS, male voice) and stored on our server
   under audio/v1/<key>.m4a; a sentence without a recording (new random examples) falls back to the device voice ---------- */
const REC_DIR='/audio/v1/';
const canonSpeech=t=>String(t).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]).replace(/\s+/g,' ').trim();
function speechKey(t){ let h1=0xdeadbeef, h2=0x41c6ce57; for(let i=0;i<t.length;i++){ const ch=t.charCodeAt(i); h1=Math.imul(h1^ch,2654435761); h2=Math.imul(h2^ch,1597334677); }
  h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909); h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
  return (h2>>>0).toString(16).padStart(8,'0')+(h1>>>0).toString(16).padStart(8,'0'); }
const speechUrl=t=>{ const k=speechKey(canonSpeech(t)); return REC_DIR+k.slice(0,2)+'/'+k+'.m4a'; };
let recEl=null;
/* one shared audio element: the first tap on «تشغيل» unlocks it on iPhone, later sentences reuse it */
function sayRec(txt,ok,miss,started){ try{ if(!recEl){ recEl=new Audio(); recEl.preload='auto'; } const a=recEl; let done=false;
    const fin=f=>{ if(done) return; done=true; a.onended=a.onerror=a.onplaying=null; f&&f(); };
    a.onended=()=>fin(ok); a.onerror=()=>fin(miss); a.onplaying=()=>{ started&&started(); };
    a.src=speechUrl(txt); const p=a.play(); if(p&&p.catch) p.catch(()=>fin(miss));
    return ()=>{ done=true; a.onended=a.onerror=a.onplaying=null; try{ a.pause(); }catch(e){} }; }
  catch(e){ return null; } }
