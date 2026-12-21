#!/usr/bin/env python3
"""بعد recfix.py: (1) فتح صوت الجهاز بنفس ضغطة التشغيل على آيفون (إن لم يكن موجودًا)،
(2) الصوت المسجّل يُطلب فقط لجمل الشرح الثابتة (العنوان والأفكار والقاعدة)، فلا تُحمَّل صفحة 404 لكل خطوة مثال.
Idempotent. Usage: python3 recfix2.py index.html"""
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
assert 'function sayRec(' in s, 'apply recfix.py first'
if 'steps[i].rec' in s: print('already applied'); sys.exit(0)
if 'w.volume=0' not in s:
    a="if(!recEl){ recEl=new Audio(); recEl.preload='auto'; }"
    assert s.count(a)==1; s=s.replace(a,"if(!recEl){ recEl=new Audio(); recEl.preload='auto'; try{ const w=new SpeechSynthesisUtterance(' '); w.volume=0; speechSynthesis.speak(w); }catch(e){} }")
for a,b in [("const s=[{h:l.t,title:true}];","const s=[{h:l.t,title:true,rec:true}];"),
            ("l.idea.forEach(t=>s.push({h:kw(t,terms,used)}));","l.idea.forEach(t=>s.push({h:kw(t,terms,used),rec:true}));"),
            ("ruleHTML(l.rule)+'</span>'});","ruleHTML(l.rule)+'</span>',rec:true});"),
            ("if(tts.checked&&txt){ hush=sayRec(","if(tts.checked&&txt&&steps[i].rec){ hush=sayRec(")]:
    assert s.count(a)==1, a; s=s.replace(a,b)
open(p,'w',encoding='utf-8').write(s); print('applied')
