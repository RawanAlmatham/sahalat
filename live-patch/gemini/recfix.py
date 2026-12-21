#!/usr/bin/env python3
"""الصوت المسجّل (Gemini، صوت رجالي): المشغّل يشغّل audio/v1/<key>.m4a لكل خطوة، وإن لم يوجد يرجع لصوت الجهاز.
Idempotent. Usage: python3 recfix.py index.html   (rec-block.js بجانب السكربت). يتطلب تطبيق ttsfix.py قبله."""
import sys,os
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
if 'function sayRec(' in s: print('already applied'); sys.exit(0)
assert 'function sayAr(' in s, 'apply ttsfix.py first'
blk=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'rec-block.js'),encoding='utf-8').read()
m='/* ---------- player ---------- */'; assert s.count(m)==1; s=s.replace(m,blk+m)
a="""    const now=scr.lastElementChild; const txt=now?speechText(now):'';
    if(tts.checked&&now&&window.EN_SAY&&now.querySelector('[lang=en]')&&window.EN_SAY(now,()=>{ timer=setTimeout(advance,700); })) return;
    if(tts.checked&&!arVoice) loadVoices();
    if(tts.checked&&arVoice&&txt){ try{ hush=sayAr(txt,()=>{ hush=null; if(playing) timer=setTimeout(advance,600); }); return; }catch(e){} }
    timer=setTimeout(advance, Math.max(2600, Math.min(6000, txt.length*70))); }"""
b="""    const now=scr.lastElementChild; const txt=now?speechText(now):'';
    if(tts.checked&&txt){ hush=sayRec(txt,()=>{ hush=null; if(playing) timer=setTimeout(advance,450); },()=>{ hush=null; if(playing) device(now,txt); },()=>{ if(!recOn){ recOn=true; showVoice(); } }); if(hush) return; }
    device(now,txt); }
  function device(now,txt){
    if(tts.checked&&now&&window.EN_SAY&&now.querySelector('[lang=en]')&&window.EN_SAY(now,()=>{ timer=setTimeout(advance,700); })) return;
    if(tts.checked&&!arVoice) loadVoices();
    if(tts.checked&&arVoice&&txt){ try{ hush=sayAr(txt,()=>{ hush=null; if(playing) timer=setTimeout(advance,600); }); return; }catch(e){} }
    timer=setTimeout(advance, Math.max(2600, Math.min(6000, txt.length*70))); }"""
assert s.count(a)==1, 'advance'; s=s.replace(a,b)
a="let steps=[], i=-1, timer=null, playing=false, hush=null;"
assert s.count(a)==1; s=s.replace(a,"let steps=[], i=-1, timer=null, playing=false, hush=null;")
a="const showVoice=()=>{ vnote.hidden=!tts.checked; vnote.textContent=!arVoice?"
assert s.count(a)==1; s=s.replace(a,"let recOn=false; const showVoice=()=>{ vnote.hidden=!tts.checked; vnote.textContent=recOn?'الصوت: صوت سهالات المسجّل، وما لم يُسجَّل بعد يُقرأ بصوت الجهاز.':!arVoice?")
a="c.querySelectorAll('br,p,li,div').forEach(b=>b.append('. '));"
assert s.count(a)==1, 'speechText'; s=s.replace(a,a+" c.querySelectorAll('.ri').forEach(b=>b.append('، '));")
open(p,'w',encoding='utf-8').write(s); print('applied')
