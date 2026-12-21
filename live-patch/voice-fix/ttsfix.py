#!/usr/bin/env python3
"""إصلاح القراءة بالصوت (2026-12-21): نطق صحيح للرموز والكسور والأسس والوحدات، تقطيع الجمل (آيفون يقطع الجمل الطويلة)،
أفضل صوت عربي بالجهاز + إرشاد لتنزيل صوت ماجد المحسّن. نفس تعديل PR في GitHub، للتطبيق على النسخة الحية.
Idempotent. Usage: python3 ttsfix.py index.html grades/en-kit.js   (speech-block.js بجانب السكربت)"""
import sys,os
p,pe=sys.argv[1],sys.argv[2]; s=open(p,encoding='utf-8').read()
if 'function sayAr(' in s: print('index: already applied')
else:
    blk=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'speech-block.js'),encoding='utf-8').read()
    a=s.index('/* ---------- speech: pick the best Arabic voice on this device ---------- */'); b=s.index('/* ---------- player ---------- */')
    s=s[:a]+blk+s[b:]
    R=[("const showVoice=()=>{ vnote.hidden=!tts.checked; vnote.textContent=arVoice?`الصوت: ${arVoice.name}`:'لا يتوفر صوت عربي في هذا المتصفح. لنجرّب متصفح Edge أو Safari، أو نضيف صوتًا عربيًا من إعدادات الجهاز.'; };",
        """const showVoice=()=>{ vnote.hidden=!tts.checked; vnote.textContent=!arVoice?'لا يتوفر صوت عربي في هذا المتصفح. لنجرّب متصفح Edge أو Safari، أو نضيف صوتًا عربيًا من إعدادات الجهاز.'
    :`الصوت: ${arVoice.name}`+(!voiceIsBasic()?'':IOS?' · لصوت أوضح: الإعدادات ← تسهيلات الاستخدام ← المحتوى المنطوق ← الأصوات ← العربية ← ماجد، ثم تنزيل النسخة «المحسّنة» وإعادة فتح الصفحة.':/Android/i.test(navigator.userAgent)?' · لصوت أوضح: الإعدادات ← تحويل النص إلى كلام ← محرك Google ← تثبيت بيانات الصوت العربية.':' · لصوت أوضح يمكن تجربة متصفح Edge.'); };"""),
       ("let steps=[], i=-1, timer=null, playing=false;","let steps=[], i=-1, timer=null, playing=false, hush=null;"),
       ("function stop(){ playing=false; clearTimeout(timer); try{speechSynthesis.cancel()}catch(e){}","function stop(){ playing=false; clearTimeout(timer); if(hush){ hush(); hush=null; } try{speechSynthesis.cancel()}catch(e){}"),
       ("if(tts.checked&&arVoice&&txt){ try{ speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(txt); u.voice=arVoice; u.lang=arVoice.lang; u.rate=.92; u.onend=()=>{ timer=setTimeout(advance,700); }; speechSynthesis.speak(u); return; }catch(e){} }",
        "if(tts.checked&&!arVoice) loadVoices();\n    if(tts.checked&&arVoice&&txt){ try{ hush=sayAr(txt,()=>{ hush=null; if(playing) timer=setTimeout(advance,600); }); return; }catch(e){} }")]
    for a,b in R:
        assert s.count(a)==1, a[:60]; s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('index: applied')
e=open(pe,encoding='utf-8').read()
if 'speakable' in e: print('en-kit: already applied')
else:
    for a,b in [("const parts=c.textContent.split(/\\u0001([^\\u0002]*)\\u0002/).map((t,i)=>[clean(t),i%2?'en':'ar'])","const parts=c.textContent.split(/\\u0001([^\\u0002]*)\\u0002/).map((t,i)=>[i%2||typeof speakable!=='function'?clean(t):speakable(t),i%2?'en':'ar'])"),
                ("else u.lang='ar-SA'; u.rate=.92; }","else u.lang='ar-SA'; u.rate=.9; }")]:
        assert e.count(a)==1, a[:60]; e=e.replace(a,b)
    open(pe,'w',encoding='utf-8').write(e); print('en-kit: applied')
