/* اللغة الإنجليزية · أدوات مشتركة لكل صفوف الإنجليزي في سهالات
   الشرح بالعربي، والأمثلة بالإنجليزي. كل نص إنجليزي داخل E() حتى يُعرض من اليسار لليمين، ويُقرأ بصوت إنجليزي عند الضغط عليه. */
{
/* phrases of three words or more stay together on one line when they fit; arrows inside English read left to right */
const E=s=>{ s=String(s).replace(/←/g,'→'); return `<bdi class="en${s.trim().split(/\s+/).length>=3?' sen':''}" lang="en" dir="ltr">${s}</bdi>`; };
/* inside lesson text, {English words} become E('English words') */
const T=s=>String(s).replace(/\{([^{}]+)\}/g,(m,t)=>E(t));
const isEn=s=>/[A-Za-z]/.test(s)&&!/[؀-ۿ]/.test(s)&&!/<bdi/.test(s);
const W=s=>isEn(s)?E(s):s;
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const mix=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
/* one multiple-choice question; options are never dropped even if they contain "?" */
function Q(q,c,wrongs,why){ const seen=new Set([c]), o=[c]; for(const w of wrongs){ if(o.length>=4) break; if(!seen.has(w)){ seen.add(w); o.push(w); } }
  const opts=mix(o); return {q:T(q),opts:opts.map(o=>W(T(o))),ans:opts.indexOf(c),why:(why||[]).map(T)}; }
/* bank items: [question, correct, [wrongs], [steps]]; gens: functions that return Q(...) with new words each time */
const LAST={};
function S(bank,gens,p){ gens=gens?[].concat(gens):[]; return function(){ const k=this.id;
  if(gens.length&&(!bank.length||Math.random()<(p==null?.5:p))) return rnd(gens)();
  let i; do{ i=Math.floor(Math.random()*bank.length); }while(bank.length>1&&i===LAST[k]); LAST[k]=i; const [q,c,w,why]=bank[i]; return Q(q,c,w,why); }; }
/* fill the blank: Arabic instruction + English sentence with ___ */
const F=(s,ins)=>(ins||'نختار الكلمة المناسبة للفراغ:')+'<br>'+E(s);
/* add a lesson: idea and rule may use {English} */
const A=(ch,t,o)=>add(ch,t,Object.assign({},o,{idea:o.idea.map(T),rule:T(o.rule)}));

/* ---- word data used by generators ---- */
const SUBJ3=[['He','is'],['She','is'],['It','is'],['Ali','is'],['Sara','is'],['My friend','is'],['The teacher','is'],['Omar','is'],['Noura','is']];
const SUBJP=[['They','are'],['We','are'],['You','are'],['My parents','are'],['The students','are'],['Ali and Sara','are']];
const ING=(v)=>{ if(/ie$/.test(v)) return v.slice(0,-2)+'ying'; if(/[^aeiou]e$/.test(v)&&v!=='be'&&!/ee$/.test(v)) return v.slice(0,-1)+'ing';
  if(/^(run|swim|sit|stop|shop|get|put|cut|begin|plan|jog|win|hit|dig)$/.test(v)) return v+v.slice(-1)+'ing'; return v+'ing'; };
const S3=(v)=>{ const irr={have:'has',be:'is',go:'goes',do:'does'}; if(irr[v]) return irr[v]; if(/(s|sh|ch|x|z|o)$/.test(v)) return v+'es'; if(/[^aeiou]y$/.test(v)) return v.slice(0,-1)+'ies'; return v+'s'; };
const ED=(v)=>{ if(/e$/.test(v)) return v+'d'; if(/[^aeiou]y$/.test(v)) return v.slice(0,-1)+'ied'; if(/^(stop|plan|shop|drop|hug|jog|rob|clap|travel)$/.test(v)) return v==='travel'?'traveled':v+v.slice(-1)+'ed'; return v+'ed'; };
const IRR={go:'went',eat:'ate',see:'saw',have:'had',make:'made',take:'took',get:'got',come:'came',write:'wrote',read:'read',buy:'bought',drink:'drank',swim:'swam',run:'ran',sleep:'slept',give:'gave',find:'found',lose:'lost',meet:'met',fly:'flew',break:'broke',ride:'rode',sit:'sat',win:'won',speak:'spoke',teach:'taught',think:'thought',know:'knew',feel:'felt',leave:'left',send:'sent',tell:'told',say:'said',do:'did',bring:'brought',begin:'began'};
const AR={go:'يذهب',eat:'يأكل',see:'يرى',have:'يملك',make:'يصنع',take:'يأخذ',get:'يحصل',come:'يأتي',write:'يكتب',read:'يقرأ',buy:'يشتري',drink:'يشرب',swim:'يسبح',run:'يجري',sleep:'ينام',give:'يعطي',find:'يجد',lose:'يفقد',meet:'يقابل',fly:'يطير',break:'يكسر',ride:'يركب',sit:'يجلس',win:'يفوز',speak:'يتحدث',teach:'يعلّم',think:'يفكر',know:'يعرف',feel:'يشعر',leave:'يغادر',send:'يرسل',tell:'يخبر',say:'يقول',do:'يفعل',bring:'يُحضر',begin:'يبدأ',
 play:'يلعب',watch:'يشاهد',study:'يذاكر',cook:'يطبخ',visit:'يزور',clean:'ينظّف',help:'يساعد',work:'يعمل',walk:'يمشي',open:'يفتح',close:'يغلق',listen:'يستمع',talk:'يتكلم',call:'يتصل',paint:'يرسم بالألوان',draw:'يرسم',carry:'يحمل',try:'يحاول',wash:'يغسل',fix:'يصلح',finish:'ينهي',dance:'يرقص',smile:'يبتسم',arrive:'يصل',live:'يعيش',like:'يحب',love:'يحب',stop:'يتوقف',plan:'يخطط',shop:'يتسوّق',travel:'يسافر',enjoy:'يستمتع',stay:'يبقى',jump:'يقفز'};

/* ---- TTS: English parts with an English voice, Arabic parts with the Arabic voice ---- */
let enVoice=null;
function enScore(v){ let s=0; const n=(v.name||'')+' '+(v.voiceURI||''); if(/natural|neural|online|premium|enhanced|siri/i.test(n)) s+=50; if(/samantha|google us|aria|jenny|ava|zoe|allison/i.test(n)) s+=20; if(/^en[-_]US/i.test(v.lang)) s+=10; else if(/^en[-_]GB/i.test(v.lang)) s+=6; return s; }
function loadEn(){ try{ const vs=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)); vs.sort((a,b)=>enScore(b)-enScore(a)); enVoice=vs[0]||null; }catch(e){} }
try{ loadEn(); speechSynthesis.addEventListener('voiceschanged',loadEn); }catch(e){}
const clean=t=>t.replace(/_{2,}/g,' … ').replace(/\s+/g,' ').trim();
function utter(t,lang){ const u=new SpeechSynthesisUtterance(t); if(lang==='en'){ if(enVoice){ u.voice=enVoice; u.lang=enVoice.lang; } else u.lang='en-US'; u.rate=.85; }
  else { const av=(typeof arVoice!=='undefined')?arVoice:null; if(av){ u.voice=av; u.lang=av.lang; } else u.lang='ar-SA'; u.rate=.9; } return u; }
/* speak a player step that contains English: returns true if it started */
window.EN_SAY=function(el,done){ try{
  const c=el.cloneNode(true); c.querySelectorAll('svg').forEach(s=>s.remove()); c.querySelectorAll('[lang=en]').forEach(n=>n.replaceWith('\u0001'+n.textContent+'\u0002'));
  const parts=c.textContent.split(/\u0001([^\u0002]*)\u0002/).map((t,i)=>[i%2||typeof speakable!=='function'?clean(t):speakable(t),i%2?'en':'ar']).filter(p=>p[0]&&/[A-Za-z؀-ۿ]/.test(p[0]));
  if(!parts.length) return false; speechSynthesis.cancel();
  parts.forEach((p,i)=>{ const u=utter(p[0],p[1]); if(i===parts.length-1) u.onend=done; speechSynthesis.speak(u); }); return true; }catch(e){ return false; } };
/* tap an English word or sentence in the lesson to hear it */
document.addEventListener('click',ev=>{ const n=ev.target.closest&&ev.target.closest('.idea [lang=en], .rule [lang=en], .stp [lang=en], .q [lang=en], .fb [lang=en]'); if(!n) return;
  try{ speechSynthesis.cancel(); speechSynthesis.speak(utter(clean(n.textContent),'en')); }catch(e){} });
const st=document.createElement('style');
st.textContent='bdi.en.sen{display:inline-block;max-width:100%}bdi.en{unicode-bidi:isolate;direction:ltr;font-family:-apple-system,"SF Pro Text","Segoe UI",system-ui,sans-serif;font-feature-settings:normal}.idea bdi.en,.rule bdi.en,.stp bdi.en,.q bdi.en,.fb bdi.en{cursor:pointer;text-decoration:underline dotted color-mix(in srgb,var(--accent) 55%,transparent);text-underline-offset:4px}.opts bdi.en{font-size:1.02em}';
document.head.appendChild(st);

/* vocabulary generator: words = [[english, arabic], ...]; asks the meaning both ways */
const V=(words,dirs)=>()=>{ const i=Math.floor(Math.random()*words.length), [en,ar]=words[i], others=mix(words.filter((_,k)=>k!==i)).slice(0,3), d=dirs||(Math.random()<.5?'ea':'ae');
  return d==='ea'?Q(`ما معنى {${en}}؟`,ar,others.map(o=>o[1]),[`{${en}} = ${ar}`]):Q(`ما الكلمة الإنجليزية التي تعني «${ar}»؟`,en,others.map(o=>o[0]),[`${ar} = {${en}}`]); };
window.ENG={E,T,A,W,Q,S,F,V,rnd,mix,SUBJ3,SUBJP,ING,S3,ED,IRR,AR};
}
