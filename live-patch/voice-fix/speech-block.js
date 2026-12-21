/* ---------- speech: pick the best Arabic voice on this device ---------- */
let arVoice=null;
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function scoreVoice(v){ let sc=0; const n=(v.name||'')+' '+(v.voiceURI||'');
  if(/natural|neural|online/i.test(n)) sc+=50; if(/premium|enhanced|siri|محسّن|محسن/i.test(n)) sc+=40; if(/majed|maged|ماجد|hamed|zariyah|حامد|زارية|tarik|laila|hoda|naayf/i.test(n)) sc+=20;
  if(/compact|eloquence/i.test(n)) sc-=15; if(/^ar[-_]SA/i.test(v.lang)) sc+=10; if(/^ar[-_](001|EG|AE|JO|KW|QA|BH|OM)/i.test(v.lang)) sc+=4; if(v.localService===false) sc+=5; return sc; }
function loadVoices(){ try{ const vs=speechSynthesis.getVoices().filter(v=>/^ar/i.test(v.lang)); vs.sort((a,b)=>scoreVoice(b)-scoreVoice(a)); arVoice=vs[0]||null; }catch(e){ arVoice=null; } }
try{ loadVoices(); speechSynthesis.addEventListener('voiceschanged',loadVoices); }catch(e){}
const voiceIsBasic=()=>!!arVoice&&scoreVoice(arVoice)<40;
/* turn what is on screen into what a person would say: symbols, fractions, units, powers */
const SP_N='[0-9٠-٩]', SP_FR={'½':'نصف','⅓':'ثلث','⅔':'ثلثان','¼':'ربع','¾':'ثلاثة أرباع','⅕':'خُمس','⅖':'خُمسان','⅙':'سُدس','⅛':'ثُمن','⅒':'عُشر'};
const SP_SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', SP_SUB='₀₁₂₃₄₅₆₇₈₉', SP_AD='٠١٢٣٤٥٦٧٨٩';
const SP_UNIT={'سم':'سنتيمتر','مم':'مليمتر','كم':'كيلومتر','م':'متر','كجم':'كيلوجرام','جم':'جرام','مل':'مليلتر','كم/س':'كيلومتر في الساعة','م/ث':'متر في الثانية'};
let SP_EMO=/[\u2600-\u27BF\u2B00-\u2BFF]|[\uD83C-\uDBFF][\uDC00-\uDFFF]/g; try{ SP_EMO=new RegExp('\\p{Extended_Pictographic}|[\\u{1F1E6}-\\u{1F1FF}\\uFE0F\\u20E3]','gu'); }catch(e){}
const SP_SYM=[[/≤/g,' أصغر من أو يساوي '],[/≥/g,' أكبر من أو يساوي '],[/≠/g,' لا يساوي '],[/≈/g,' يساوي تقريبًا '],[/≅/g,' يطابق '],[/∼|∽/g,' يشابه '],[/±/g,' زائد أو ناقص '],[/∝/g,' يتناسب مع '],
  [/</g,' أصغر من '],[/>/g,' أكبر من '],[/=/g,' يساوي '],[/×/g,' ضرب '],[/÷/g,' قسمة '],[/\+/g,' زائد '],[/√/g,' الجذر التربيعي لـ '],[/∛/g,' الجذر التكعيبي لـ '],[/°/g,' درجة '],[/∠/g,' الزاوية '],[/⊥/g,' عمودي على '],[/∥/g,' يوازي '],[/∞/g,' ما لا نهاية '],
  [/π/g,' باي '],[/θ/g,' ثيتا '],[/λ/g,' لامدا '],[/Δ/g,' دلتا '],[/ν/g,' نيو '],[/μ/g,' ميو '],[/Ω/g,' أوم '],[/∈/g,' ينتمي إلى '],[/∪/g,' اتحاد '],[/∩/g,' تقاطع '],[/∅/g,' المجموعة الخالية '],
  [/∘/g,' تركيب '],[/Σ/g,' مجموع '],[/~/g,' نفي '],[/✕/g,' علامة '],[/✓|✔/g,' صحيح. '],[/✗|✘|✖/g,' خطأ. '],[/◯|□|⬜/g,' … '],[/_{2,}/g,' … '],[/[←→↔⟸⟹⇐⇒⇔↑↓·•▸►|]/g,'، '],[/[«»"“”[\]{}⟨⟩]/g,' '],[/…/g,'، ']];
function speakable(s){
  s=s.replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069\u0640]/g,'').replace(SP_EMO,' ').replace(/[\uFE0F\u20E3]/g,'');
  s=s.replace(/\|{2,}[| ]*/g,' إشارات العدّ ').replace(/\|([^|]{1,24})\|/g,' القيمة المطلقة لـ $1 ');
  s=s.replace(/([0-9٠-٩]\s*)?([⁰¹²³⁴⁵⁶⁷⁸⁹]+)⁄([0-9٠-٩₀-₉]+)/g,(m,w,a,b)=>(w?w+' و ':' ')+[...a].map(c=>SP_AD[SP_SUP.indexOf(c)]).join('')+' على '+b+' ');
  s=s.replace(/[½⅓⅔¼¾⅕⅖⅙⅛⅒]/g,c=>' '+SP_FR[c]+' ');
  s=s.replace(new RegExp('(^|[^\\p{L}])('+Object.keys(SP_UNIT).sort((a,b)=>b.length-a.length).map(u=>u.replace('/','\\/')).join('|')+')([²³]?)(?=$|[^\\p{L}])','gu'),(m,pre,u,p,o,str)=>{
    const before=str.slice(0,o)+pre; if(!/[²³]/.test(p)&&(u==='م'?!new RegExp(SP_N+'\\s+$').test(before):(u.length<3&&!new RegExp(SP_N+'\\s*$').test(before)))) return m;
    return pre+SP_UNIT[u]+(p==='²'?' مربع':p==='³'?' مكعب':''); });
  s=s.replace(/²/g,' تربيع ').replace(/³/g,' تكعيب ');
  s=s.replace(/\^\(([^)]{1,20})\)/g,' أُس $1 ').replace(/\^/g,' أُس ');
  s=s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]*[⁺⁻](?![⁰¹²³⁴⁵⁶⁷⁸⁹ⁿᵃᵇˣʸ])/g,m=>' '+(m.length>1?[...m.slice(0,-1)].map(c=>SP_AD[SP_SUP.indexOf(c)]).join('')+' ':'')+(m.slice(-1)==='⁺'?'موجب ':'سالب ')); /* ion charge: Na⁺ , SO₄²⁻ */
  s=s.replace(/[⁰¹⁴⁵⁶⁷⁸⁹ⁿᵃᵇˣʸ⁺⁻]+/g,m=>' أُس '+[...m].map((c,i)=>{ const k=SP_SUP.indexOf(c); return k>=0?SP_AD[k]:{'ⁿ':'ن','ᵃ':'أ','ᵇ':'ب','ˣ':'س','ʸ':'ص','⁺':' زائد ','⁻':i?' ناقص ':'سالب '}[c]; }).join('')+' ');
  s=s.replace(/[₀-₉]/g,c=>SP_AD[SP_SUB.indexOf(c)]);
  s=s.replace(new RegExp('('+SP_N+')\\s*[٪%]','g'),'$1 بالمئة').replace(/[٪%]/g,' بالمئة ');
  s=s.replace(new RegExp('('+SP_N+')[٫.]('+SP_N+')','g'),'$1 فاصلة $2').replace(new RegExp('('+SP_N+')[٬,]('+SP_N+'{3})','g'),'$1$2');
  s=s.replace(new RegExp('('+SP_N+')\\s*/\\s*('+SP_N+')','g'),'$1 على $2').replace(/\s*\/\s*/g,' أو ');
  s=s.replace(new RegExp('('+SP_N+')\\s*[–—]\\s*('+SP_N+')','g'),'$1 إلى $2');
  s=s.replace(/(^|[=(،,:≤≥<>≈]\s*)−\s*/g,'$1 سالب ').replace(/\s−\s/g,' ناقص ').replace(/([0-9٠-٩)²³]|(?:^|[^\p{L}])[^\P{L}و])\s*−\s*(?=[0-9٠-٩\p{L}(])/gu,'$1 ناقص ').replace(/−/g,' سالب ').replace(new RegExp('(^|[\\s(،,])-(?='+SP_N+')','g'),'$1 سالب ').replace(/\s-\s/g,'، ');
  s=s.replace(/([<>≤≥=≠≈])\s*(?=(?:أكبر|أصغر|يساوي|لا يساوي|تقريب|يطابق))/g,' الرمز ');
  SP_SYM.forEach(([a,b])=>{ s=s.replace(a,b); });
  return s.replace(/\(\s*\)/g,' ').replace(/\s+([،,.:؛؟!])/g,'$1').replace(/([،,])\s*[،,]+/g,'$1').replace(/^[\s،,]+/,'').replace(/\s+/g,' ').trim(); }
function speechText(el){ const c=el.cloneNode(true); c.querySelectorAll('svg,.sr-skip').forEach(s=>s.remove());
  c.querySelectorAll('.fr').forEach(f=>{ const [a,b]=f.children, A=a?a.textContent.trim():'', B=b?b.textContent.trim():'', big=t=>/\S\s*[−+×÷-]\s*\S|\s/.test(t.replace(/[\u200e\u200f]/g,''));
    f.replaceWith(big(A)||big(B)?` كسر بسطه ${A}، ومقامه ${B}، `:` ${A} على ${B} `); });
  c.querySelectorAll('sup').forEach(s=>{ const t=s.textContent.trim(); s.replaceWith(/^[2٢]$/.test(t)?' تربيع ':/^[3٣]$/.test(t)?' تكعيب ':' أُس '+t+' '); });
  c.querySelectorAll('sub').forEach(s=>s.replaceWith(' '+s.textContent+' '));
  c.querySelectorAll('br,p,li,div').forEach(b=>b.append('. '));
  return speakable(c.textContent); }
/* say Arabic text sentence by sentence (long utterances get cut or hang on iPhone); calls done once */
function sayAr(txt,done){ let fin=false, guard=null; const end=()=>{ if(fin) return; fin=true; clearTimeout(guard); done&&done(); };
  const parts=[]; txt.replace(/([.؟!:؛])\s+/g,'$1\n').split('\n').forEach(p=>{ p=p.trim(); if(p.length<=220){ parts.push(p); return; } let cur=''; p.split(/،\s*/).forEach(c=>{ if(cur&&(cur+c).length>160){ parts.push(cur+'،'); cur=c; } else cur=cur?cur+'، '+c:c; }); if(cur) parts.push(cur); });
  for(let j=parts.length-1;j>=0;j--) if(!/[A-Za-z\u0621-\u064A0-9٠-٩]/.test(parts[j])) parts.splice(j,1);
  for(let j=parts.length-2;j>=0;j--) if(parts[j].length<24&&(parts[j]+parts[j+1]).length<200) parts.splice(j,2,parts[j]+' '+parts[j+1]);
  if(!parts.length){ end(); return; }
  const rate=IOS?.88:.9; let k=0;
  const next=()=>{ if(fin) return; if(k>=parts.length){ end(); return; } const p=parts[k++];
    const u=new SpeechSynthesisUtterance(p); if(arVoice){ u.voice=arVoice; u.lang=arVoice.lang; } else u.lang='ar-SA'; u.rate=rate;
    clearTimeout(guard); guard=setTimeout(next, 2500+p.length*140); /* iPhone sometimes never fires onend */
    u.onend=()=>{ clearTimeout(guard); next(); }; u.onerror=e=>{ if(e&&(e.error==='interrupted'||e.error==='canceled')){ fin=true; clearTimeout(guard); return; } clearTimeout(guard); next(); };
    speechSynthesis.speak(u); };
  try{ speechSynthesis.cancel(); }catch(e){}
  setTimeout(next, IOS?60:0);
  return ()=>{ fin=true; clearTimeout(guard); }; }

