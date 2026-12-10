#!/usr/bin/env python3
"""سهالات: مستقبِل بلاغات المشاكل. مكتبة بايثون القياسية فقط.
POST /api/report            يحفظ البلاغ (JSON) في reports.jsonl
GET  /api/reports?key=KEY   صفحة خاصة لرؤية البلاغات (المفتاح في /etc/sahalat-reports.key)
POST /api/reports/done      {key,id,done} لتعليم بلاغ كـ«تم»
يستمع على 127.0.0.1 فقط، و nginx يمرّر له الطلبات."""
import json, os, time, html, hmac, uuid, threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse, parse_qs

PORT = int(os.environ.get('PORT', '8790'))
DIR = os.environ.get('STATE_DIRECTORY', '/var/lib/sahalat-reports')
DB = os.path.join(DIR, 'reports.jsonl')
DONE = os.path.join(DIR, 'done.json')
KEYFILE = os.environ.get('KEYFILE', '/etc/sahalat-reports.key')
MAXBODY = 12000
LIMIT, WINDOW = 6, 600            # 6 بلاغات لكل جهاز كل 10 دقائق
DAILY_CAP = 500                   # حد أعلى للبلاغات يوميًا من الجميع
lock = threading.Lock()
hits = {}
day = {'d': '', 'n': 0}
KINDS = {'answer': 'إجابة خاطئة', 'text': 'خطأ في الشرح أو الإملاء', 'bug': 'شيء لا يعمل', 'idea': 'اقتراح', 'other': 'أخرى', 'feedback': 'ملاحظة'}
ROLES = {'student': 'طالب أو طالبة', 'parent': 'ولي أمر', 'teacher': 'معلم أو معلمة', 'other': 'غير ذلك'}

def key():
    try:
        return open(KEYFILE).read().strip()
    except OSError:
        return ''

def clip(v, n):
    return str(v if v is not None else '')[:n]

def clean_ctx(c):
    if not isinstance(c, dict): return {}
    out = {}
    for k in ('url', 'hash', 'page', 'where', 'theme', 'ua', 'question', 'correct', 'chosen', 't'):
        if k in c: out[k] = clip(c[k], 1500)
    for k in ('w', 'h'):
        if isinstance(c.get(k), (int, float)): out[k] = int(c[k])
    if isinstance(c.get('options'), list): out['options'] = [clip(x, 400) for x in c['options'][:8]]
    return out

def load_done():
    try:
        return set(json.load(open(DONE)))
    except Exception:
        return set()

class H(BaseHTTPRequestHandler):
    server_version = 'sahalat'
    def log_message(self, *a): pass
    def ip(self):
        return self.headers.get('X-Real-IP') or self.client_address[0]
    def send(self, code, body, ctype='application/json; charset=utf-8'):
        b = body.encode() if isinstance(body, str) else body
        self.send_response(code)
        self.send_header('Content-Type', ctype)
        self.send_header('Content-Length', str(len(b)))
        self.send_header('Cache-Control', 'no-store')
        self.send_header('X-Robots-Tag', 'noindex')
        self.end_headers(); self.wfile.write(b)
    def body(self):
        n = int(self.headers.get('Content-Length') or 0)
        if n <= 0 or n > MAXBODY: return None
        try: return json.loads(self.rfile.read(n).decode('utf-8'))
        except Exception: return None

    def do_POST(self):
        path = urlparse(self.path).path
        if path == '/api/report': return self.report()
        if path == '/api/reports/done': return self.mark()
        self.send(404, '{"ok":false}')

    def report(self):
        d = self.body()
        if not isinstance(d, dict): return self.send(400, '{"ok":false}')
        if d.get('website'): return self.send(200, '{"ok":true}')       # فخ للروبوتات
        now = time.time(); ip = self.ip()
        with lock:
            q = [t for t in hits.get(ip, []) if now - t < WINDOW]
            if len(q) >= LIMIT: return self.send(429, '{"ok":false}')
            today = time.strftime('%Y-%m-%d')
            if day['d'] != today: day['d'], day['n'] = today, 0
            if day['n'] >= DAILY_CAP: return self.send(429, '{"ok":false}')
            q.append(now); hits[ip] = q; day['n'] += 1
            if len(hits) > 5000: hits.clear()
            rec = {'id': uuid.uuid4().hex[:10], 'at': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()),
                   'kind': clip(d.get('kind'), 20) if d.get('kind') in KINDS else 'other',
                   'desc': clip(d.get('desc'), 2000), 'rating': int(d['rating']) if isinstance(d.get('rating'), int) and 1 <= d['rating'] <= 5 else 0,
                   'role': d.get('role') if d.get('role') in ROLES else '', 'contact': clip(d.get('contact'), 200), 'ctx': clean_ctx(d.get('ctx'))}
            os.makedirs(DIR, exist_ok=True)
            with open(DB, 'a', encoding='utf-8') as f: f.write(json.dumps(rec, ensure_ascii=False) + '\n')
        self.send(200, '{"ok":true}')

    def authed(self, k):
        real = key()
        return bool(real) and hmac.compare_digest(str(k or ''), real)

    def mark(self):
        d = self.body()
        if not isinstance(d, dict) or not self.authed(d.get('key')): return self.send(403, '{"ok":false}')
        with lock:
            s = load_done(); i = clip(d.get('id'), 20)
            (s.add if d.get('done') else s.discard)(i)
            json.dump(sorted(s), open(DONE, 'w'))
        self.send(200, '{"ok":true}')

    def do_GET(self):
        u = urlparse(self.path)
        if u.path != '/api/reports': return self.send(404, '{"ok":false}')
        k = parse_qs(u.query).get('key', [''])[0]
        if not self.authed(k): return self.send(403, 'ممنوع', 'text/plain; charset=utf-8')
        recs = []
        try:
            for line in open(DB, encoding='utf-8'):
                try: recs.append(json.loads(line))
                except Exception: pass
        except OSError: pass
        if parse_qs(u.query).get('format', [''])[0] == 'json':
            return self.send(200, json.dumps(recs, ensure_ascii=False))
        self.send(200, page(list(reversed(recs)), load_done(), k), 'text/html; charset=utf-8')

def page(recs, done, k):
    e = html.escape
    open_n = sum(1 for r in recs if r['id'] not in done)
    fb_n = sum(1 for r in recs if r.get('kind') == 'feedback')
    cards = []
    for r in recs:
        c = r.get('ctx', {})
        link = (c.get('url', '') + c.get('hash', '')) if c.get('url', '').startswith('https://') else ''
        q = ''
        if c.get('question'):
            opts = ''.join(f'<li{" class=ok" if o == c.get("correct") else ""}{" class=ch" if o == c.get("chosen") and o != c.get("correct") else ""}>{e(o)}</li>' for o in c.get('options', []))
            q = f'<div class=q><b>السؤال:</b> {e(c["question"])}<ul>{opts}</ul></div>'
        fbk = r.get('kind') == 'feedback'
        extra = ''
        if r.get('rating'): extra += f'<span class=st>{"★" * r["rating"]}{"☆" * (5 - r["rating"])}</span>'
        if r.get('role'): extra += f'<span class=role>{e(ROLES.get(r["role"], ""))}</span>'
        cards.append(f'''<article class="{'done' if r['id'] in done else ''} {'fb' if fbk else 'rp'}" data-id="{e(r['id'])}">
<header><span class=k>{e(KINDS.get(r.get('kind'), 'أخرى'))}</span>{extra}<time>{e(r.get('at', '').replace('T', ' ').replace('Z', ' UTC'))}</time>
<label><input type=checkbox {'checked' if r['id'] in done else ''}> تم</label></header>
<p class=d>{e(r.get('desc', '')) or '<i>بدون وصف</i>'}</p>
{'' if fbk and c.get('hash', '#home') in ('#home', '') else f'''<p class=w>{e(c.get('where', ''))} · <b>{e(c.get('page', ''))}</b> {f'· <a href="{e(link)}" target=_blank rel=noopener>افتح الصفحة</a>' if link else ''}</p>'''}{q}
{f'<p class=c>للتواصل: {e(r["contact"])}</p>' if r.get('contact') else ''}<p class=ua>{e(c.get('ua', ''))} · {c.get('w', '')}×{c.get('h', '')}</p></article>''')
    return f'''<!doctype html><html lang=ar dir=rtl><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><meta name=robots content=noindex><title>بلاغات سهالات</title>
<style>body{{font-family:-apple-system,"SF Arabic","IBM Plex Sans Arabic",sans-serif;background:#eceff0;color:#2a3235;margin:0;padding:20px;line-height:1.7}}
h1{{font-size:24px;margin:0 0 4px}}.sub{{color:#5f6b70;margin:0 0 16px}}main{{max-width:820px;margin:auto}}
article{{background:#f7f8f8;border-radius:16px;padding:14px 16px;margin:0 0 12px;box-shadow:0 1px 3px rgba(0,0,0,.06)}}article.done{{opacity:.5}}
header{{display:flex;gap:10px;align-items:center;flex-wrap:wrap}}.k{{background:#7569ad;color:#fff;border-radius:99px;padding:2px 10px;font-size:13px}}time{{color:#7c878c;font-size:13px}}
header label{{margin-inline-start:auto;font-size:14px}}.d{{font-size:17px;margin:8px 0;white-space:pre-wrap}}.w{{color:#5f6b70;font-size:14px;margin:4px 0}}a{{color:#7569ad}}
.q{{background:#eceff0;border-radius:10px;padding:8px 12px;font-size:14px}}.q ul{{margin:4px 0;padding-inline-start:20px}}.q li.ok{{color:#2f7a5b;font-weight:600}}.q li.ok::after{{content:" ✓ المعتمدة"}}.q li.ch{{color:#b3473f}}.q li.ch::after{{content:" ← اختيار الطالب"}}
.c{{font-size:14px}}article.fb .k{{background:#3a8a72}}.st{{color:#e0a526;letter-spacing:1px}}.role{{font-size:13px;color:#5f6b70;background:#eceff0;border-radius:99px;padding:1px 9px}}.tabs{{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 14px}}.tabs button{{font:inherit;font-size:14px;border:0;border-radius:99px;padding:5px 14px;background:#dfe4e6;cursor:pointer}}.tabs button.on{{background:#7569ad;color:#fff}}.ua{{color:#9aa3a7;font-size:11.5px;margin:6px 0 0;direction:ltr;text-align:left}}</style>
<main><h1>بلاغات سهالات</h1><p class=sub>{len(recs) - fb_n} بلاغ · {fb_n} ملاحظة · {open_n} مفتوح</p><nav class=tabs><button data-f=all class=on>الكل</button><button data-f=rp>البلاغات</button><button data-f=fb>الملاحظات</button><button data-f=open>المفتوح فقط</button></nav>{''.join(cards) or '<p>لا توجد بلاغات بعد.</p>'}</main>
<script>const K={json.dumps(k)};document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{{document.querySelectorAll('.tabs button').forEach(x=>x.classList.toggle('on',x===b));const f=b.dataset.f;document.querySelectorAll('article').forEach(a=>a.hidden=!(f==='all'||a.classList.contains(f)||(f==='open'&&!a.classList.contains('done'))));}});document.querySelectorAll('article input').forEach(c=>c.onchange=()=>{{const a=c.closest('article');a.classList.toggle('done',c.checked);
fetch('/api/reports/done',{{method:'POST',headers:{{'Content-Type':'application/json'}},body:JSON.stringify({{key:K,id:a.dataset.id,done:c.checked}})}});}});</script></html>'''

if __name__ == '__main__':
    os.makedirs(DIR, exist_ok=True)
    ThreadingHTTPServer(('127.0.0.1', PORT), H).serve_forever()
