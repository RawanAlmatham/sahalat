#!/usr/bin/env python3
"""عينات صوت Gemini TTS لجمل من دروس سهالات. المفتاح لا يُكتب هنا:
   يُقرأ من GEMINI_API_KEY أو من الملف ~/.config/sahalat/gemini.key
   Usage: python3 make_samples.py [model] [voice ...]   → wav files في مجلد samples/"""
import json,os,sys,base64,urllib.request,pathlib
here=pathlib.Path(__file__).parent
key=os.environ.get('GEMINI_API_KEY') or (pathlib.Path.home()/'.config/sahalat/gemini.key').read_text().strip()
model=sys.argv[1] if len(sys.argv)>1 else 'gemini-3.8-flash-tts'
voices=sys.argv[2:] or ['Charon','Kore']
texts=json.load(open(here/'samples.json',encoding='utf-8'))
out=here/'samples'; out.mkdir(exist_ok=True)
STYLE='معلّم يشرح درسًا لطالب في المدرسة بالعربية الفصحى، بنطق واضح وهادئ وسرعة متوسطة'
for v in voices:
    for i,t in enumerate(texts,1):
        body={"model":model,"input":[{"type":"user_input","content":[{"type":"text","text":t,"annotations":[{"type":"speech_metadata","style":STYLE}]}]}],
              "response_format":{"type":"audio"},"generation_config":{"speech_config":[{"voice":v}]}}
        req=urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/interactions',data=json.dumps(body).encode(),
              headers={'x-goog-api-key':key,'Content-Type':'application/json'})
        try: r=json.load(urllib.request.urlopen(req,timeout=120))
        except urllib.error.HTTPError as e:
            print(v,i,'HTTP',e.code,e.read()[:400].decode(errors='replace')); 
            if i==1 and 'annotations' in str(body): pass
            continue
        data=None
        for st in r.get('steps',[]) or r.get('outputs',[]):
            for c in st.get('content',[]) if isinstance(st,dict) else []:
                if c.get('data'): data=c['data']
        if not data: print(v,i,'no audio in response keys',list(r)[:8]); continue
        f=out/f'{i:02d}-{v}.wav'; f.write_bytes(base64.b64decode(data)); print('ok',f.name,t[:50])
