#!/usr/bin/env python3
"""يولّد الصوت المسجّل لجمل الشرح (manifest.json) بصوت Gemini الرجالي Charon، ويحفظ out/<aa>/<key>.m4a.
يتخطى الموجود، فيمكن إيقافه وإكماله. المفتاح من GEMINI_API_KEY أو ~/.config/sahalat/gemini.key (لا يُطبع).
Usage: python3 gen_audio.py manifest.json out [--only m2-1-3,p1-1] [--limit N] [--workers 6] [--model gemini-3.8-flash-tts] [--voice Charon]
بعدها: rsync -a out/ root@SERVER:/var/www/learn/audio/v1/   (يحتاج macOS afconvert)"""
import json,os,sys,base64,urllib.request,urllib.error,pathlib,subprocess,time,argparse,threading
from concurrent.futures import ThreadPoolExecutor
ap=argparse.ArgumentParser(); ap.add_argument('manifest'); ap.add_argument('out'); ap.add_argument('--only',default='')
ap.add_argument('--limit',type=int,default=0); ap.add_argument('--workers',type=int,default=6)
ap.add_argument('--model',default='gemini-3.8-flash-tts'); ap.add_argument('--voice',default='Charon'); a=ap.parse_args()
key=os.environ.get('GEMINI_API_KEY') or (pathlib.Path.home()/'.config/sahalat/gemini.key').read_text().strip()
items=json.load(open(a.manifest,encoding='utf-8')); out=pathlib.Path(a.out)
if a.only:
    pre=[x.strip() for x in a.only.split(',') if x.strip()]
    items=[x for x in items if any(i.split(':')[0]==p or i.startswith(p+'-') for i in x['ids'] for p in pre)]
todo=[x for x in items if not (out/x['k'][:2]/(x['k']+'.m4a')).exists()]
if a.limit: todo=todo[:a.limit]
print(f'{len(items)} sentences, {len(todo)} to generate', flush=True)
lock=threading.Lock(); st={'ok':0,'fail':0,'sec':0.0}
def call(text):
    body={"model":a.model,"input":[{"type":"user_input","content":[{"type":"text","text":text}]}],
          "response_format":{"type":"audio"},"generation_config":{"speech_config":[{"voice":a.voice}]}}
    req=urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/interactions',data=json.dumps(body).encode(),
          headers={'x-goog-api-key':key,'Content-Type':'application/json'})
    r=json.load(urllib.request.urlopen(req,timeout=180))
    for s in r.get('steps',[]):
        for c in s.get('content',[]) or []:
            if isinstance(c,dict) and c.get('data'): return base64.b64decode(c['data'])
    raise RuntimeError('no audio in response')
def job(x):
    d=out/x['k'][:2]; d.mkdir(parents=True,exist_ok=True); wav=d/(x['k']+'.wav'); m4a=d/(x['k']+'.m4a')
    for attempt in range(6):
        try:
            data=call(x['t']); wav.write_bytes(data)
            subprocess.run(['afconvert','-f','m4af','-d','aac','-b','48000','-c','1',str(wav),str(m4a)+'.tmp'],check=True,capture_output=True)
            os.replace(str(m4a)+'.tmp',m4a); sec=max(0,(len(data)-44)/48000); wav.unlink()
            with lock: st['ok']+=1; st['sec']+=sec; n=st['ok']+st['fail']
            if n%50==0: print(f"{n}/{len(todo)} done, audio {st['sec']/60:.1f} min, approx ${st['sec']*25*9/1e6:.2f}",flush=True)
            return
        except urllib.error.HTTPError as e:
            msg=e.read()[:200].decode(errors='replace')
            if e.code in (429,500,502,503,504): time.sleep(min(60,5*2**attempt)); continue
            print('FAIL',x['k'],e.code,msg,flush=True); break
        except Exception as e:
            time.sleep(3*(attempt+1)); err=e
    with lock: st['fail']+=1
    print('FAIL',x['k'],x['ids'][0],flush=True)
with ThreadPoolExecutor(a.workers) as ex: list(ex.map(job,todo))
print(f"finished: {st['ok']} ok, {st['fail']} failed, audio {st['sec']/60:.1f} min (approx ${st['sec']*25*9/1e6:.2f} at $9/1M audio tokens)",flush=True)
