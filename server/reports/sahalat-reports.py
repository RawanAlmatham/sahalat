#!/usr/bin/env python3
"""سهالات: مستقبِل بلاغات المشاكل. مكتبة بايثون القياسية فقط.
POST /api/report            يحفظ البلاغ (JSON) في reports.jsonl
GET  /api/reports?key=KEY   صفحة خاصة لرؤية البلاغات (المفتاح في /etc/sahalat-reports.key)
POST /api/hit               إحصاءات زيارات مجمّعة بلا كوكيز (stats.json)
GET  /api/stats?key=KEY     صفحة خاصة لإحصاءات الزيارات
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
        if path == '/api/hit': return hit(self)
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
        if u.path not in ('/api/reports', '/api/stats'): return self.send(404, '{"ok":false}')
        k = parse_qs(u.query).get('key', [''])[0]
        if not self.authed(k): return self.send(403, 'ممنوع', 'text/plain; charset=utf-8')
        if u.path == '/api/stats' or parse_qs(u.query).get('view', [''])[0] == 'stats':
            rng = parse_qs(u.query).get('days', ['30'])[0]
            if rng not in ('1', '7', '30', '90', 'all'): rng = '30'
            if parse_qs(u.query).get('format', [''])[0] == 'json':
                with lock: return self.send(200, json.dumps(st, ensure_ascii=False))
            return self.send(200, stats_page(k, rng), 'text/html; charset=utf-8')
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
.c{{font-size:14px}}article.fb .k{{background:#3a8a72}}.st{{color:#e0a526;letter-spacing:1px}}.role{{font-size:13px;color:#5f6b70;background:#eceff0;border-radius:99px;padding:1px 9px}}.tabs{{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 14px}}.tabs button{{font:inherit;font-size:14px;border:0;border-radius:99px;padding:5px 14px;background:#dfe4e6;cursor:pointer}}.tabs button.on{{background:#7569ad;color:#fff}}.ua{{color:#9aa3a7;font-size:11.5px;margin:6px 0 0;direction:ltr;text-align:left}}.sw{{display:flex;gap:4px;background:#dfe4e6;border-radius:12px;padding:4px;margin:0 0 16px;max-width:420px}}.sw a{{flex:1;text-align:center;text-decoration:none;color:#2a3235;font-size:15px;font-weight:600;padding:7px 10px;border-radius:9px}}.sw a.on{{background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.1)}}</style>
<main><nav class=sw><a class=on href="/api/reports?key={e(k)}">البلاغات والملاحظات</a><a href="/api/reports?key={e(k)}&view=stats">الإحصاءات</a></nav><h1>بلاغات سهالات</h1><p class=sub>{len(recs) - fb_n} بلاغ · {fb_n} ملاحظة · {open_n} مفتوح</p><nav class=tabs><button data-f=all class=on>الكل</button><button data-f=rp>البلاغات</button><button data-f=fb>الملاحظات</button><button data-f=open>المفتوح فقط</button></nav>{''.join(cards) or '<p>لا توجد بلاغات بعد.</p>'}</main>
<script>const K={json.dumps(k)};document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{{document.querySelectorAll('.tabs button').forEach(x=>x.classList.toggle('on',x===b));const f=b.dataset.f;document.querySelectorAll('article').forEach(a=>a.hidden=!(f==='all'||a.classList.contains(f)||(f==='open'&&!a.classList.contains('done'))));}});document.querySelectorAll('article input').forEach(c=>c.onchange=()=>{{const a=c.closest('article');a.classList.toggle('done',c.checked);
fetch('/api/reports/done',{{method:'POST',headers:{{'Content-Type':'application/json'}},body:JSON.stringify({{key:K,id:a.dataset.id,done:c.checked}})}});}});</script></html>'''

# ---------------- إحصاءات الزيارات (بدون كوكيز وبدون بيانات شخصية) ----------------
# المتصفح يرسل: الصفحة المفتوحة + كم ثانية بقيت ظاهرة. الخادم يحفظ أرقامًا مجمّعة لكل يوم فقط.
# الزوار الفريدون: بصمة مؤقتة = sha256(ملح عشوائي يتجدد يوميًا ولا يُحفظ + IP + المتصفح)،
# تبقى في الذاكرة لليوم الحالي فقط ثم تُرمى، فلا يمكن ربط زيارة بشخص ولا تتبّعه بين الأيام.
import hashlib, secrets, signal, atexit
STATS = os.path.join(DIR, 'stats.json')
KEEP_DAYS = 800
MAXKEYS = 3000                 # حد لعدد الصفحات المختلفة في اليوم (حماية من الإغراق)
REFS = {'linkedin': 'LinkedIn', 'lnkd.in': 'LinkedIn', 't.co': 'X', 'x.com': 'X', 'twitter': 'X', 'whatsapp': 'WhatsApp', 'wa.me': 'WhatsApp',
        'google': 'Google', 'bing': 'Bing', 'duckduckgo': 'DuckDuckGo', 'instagram': 'Instagram', 'facebook': 'Facebook', 'fb.': 'Facebook',
        'snapchat': 'Snapchat', 'tiktok': 'TikTok', 'telegram': 'Telegram', 't.me': 'Telegram', 'youtube': 'YouTube', 'github': 'GitHub', 'yahoo': 'Yahoo'}
BOTS = ('bot', 'crawl', 'spider', 'headless', 'lighthouse', 'preview', 'slurp', 'curl', 'python', 'wget')
st = {'days': {}}
sess = {'salt': secrets.token_bytes(16), 'd': '', 'seen': set(), 'dirty': False, 'saved': 0.0}
try:
    st = json.load(open(STATS, encoding='utf-8'))
    st.setdefault('days', {})
except Exception:
    pass

def stats_save(force=False):
    if not sess['dirty'] or (not force and time.time() - sess['saved'] < 30): return
    tmp = STATS + '.tmp'
    with open(tmp, 'w', encoding='utf-8') as f: json.dump(st, f, ensure_ascii=False, separators=(',', ':'))
    os.replace(tmp, STATS); sess['dirty'] = False; sess['saved'] = time.time()

def saver():
    while True:
        time.sleep(30)
        with lock: stats_save()
atexit.register(lambda: stats_save(True))
signal.signal(signal.SIGTERM, lambda *a: (stats_save(True), os._exit(0)))

def ref_name(r):
    r = clip(r, 200).lower()
    if not r: return 'مباشر أو تطبيق (واتساب غالبًا)'
    host = urlparse(r if '//' in r else 'https://' + r).netloc or r
    if host.startswith('www.'): host = host[4:]
    if host.endswith('sahalat.education') or host.endswith('ralmatham.ai'): return ''
    for k, v in REFS.items():
        if k in host or k in r: return v
    return host[:60]

def device(ua, w):
    u = ua.lower()
    if 'ipad' in u or ('tablet' in u) or ('android' in u and 'mobile' not in u): return 'جهاز لوحي'
    if 'mobi' in u or 'iphone' in u or (w and w < 700): return 'جوال'
    return 'حاسب'

def inc(dct, k, n=1):
    dct[k] = dct.get(k, 0) + n

def day_rec(today):
    D = st['days'].get(today)
    if D is None:
        D = st['days'][today] = {'v': 0, 'u': 0, 's': 0, 'sec': 0, 'pages': {}, 'subj': {}, 'grade': {}, 'dev': {}, 'ref': {}, 'hour': [0] * 24}
        for old in sorted(st['days'])[:-KEEP_DAYS]: del st['days'][old]
    return D

def hit(h):
    d = h.body()
    ua = h.headers.get('User-Agent', '')
    if not isinstance(d, dict) or any(b in ua.lower() for b in BOTS): return h.send(204, b'')
    now = time.time(); today = time.strftime('%Y-%m-%d', time.gmtime(now + 3 * 3600))   # بتوقيت السعودية
    with lock:
        if sess['d'] != today:
            sess['d'], sess['seen'], sess['salt'] = today, set(), secrets.token_bytes(16)
        D = day_rec(today)
        if d.get('t') == 'v':                                  # فتح صفحة
            p = clip(d.get('p'), 80) or 'home'
            if p not in D['pages'] and len(D['pages']) >= MAXKEYS: p = 'other'
            pg = D['pages'].setdefault(p, [0, 0, clip(d.get('n'), 120)])
            pg[0] += 1; D['v'] += 1
            if d.get('sj'): inc(D['subj'], clip(d['sj'], 40))
            if d.get('g') and len(D['grade']) < 300: inc(D['grade'], clip(d['g'], 80))
            if d.get('first'):                                 # أول صفحة في الزيارة
                D['s'] += 1
                D['hour'][time.gmtime(now + 3 * 3600).tm_hour] += 1
                w = d.get('w') if isinstance(d.get('w'), int) else 0
                inc(D['dev'], device(ua, w))
                rn = ref_name(d.get('r'))
                if rn and len(D['ref']) < 300: inc(D['ref'], rn)
                fp = hashlib.sha256(sess['salt'] + (h.ip() + '|' + ua).encode()).digest()[:12]
                if fp not in sess['seen']:
                    sess['seen'].add(fp); D['u'] += 1
        elif d.get('t') == 't':                                # وقت بقاء الصفحة ظاهرة
            p = clip(d.get('p'), 80); s = d.get('s')
            if isinstance(s, (int, float)) and 0 < s <= 3600 and p in D['pages']:
                D['pages'][p][1] += int(s); D['sec'] += int(s)
        sess['dirty'] = True
        stats_save()
    h.send(204, b'')

def fmt_dur(s):
    s = int(round(s))
    if s < 60: return f'{s} ث'
    m, s = divmod(s, 60)
    if m < 60: return f'{m} د {s} ث' if s else f'{m} د'
    h, m = divmod(m, 60)
    return f'{h} س {m} د'

def stats_page(k, rng):
    e = html.escape
    with lock:
        days = sorted(st['days'])
        sel = days if rng == 'all' else days[-int(rng):]
        Ds = [(dd, json.loads(json.dumps(st['days'][dd]))) for dd in sel]
    # سلسلة أيام متصلة (يظهر اليوم الصفري أيضًا)
    import datetime
    if rng == 'all' and days:
        start = datetime.date.fromisoformat(days[0])
    else:
        start = datetime.date.fromisoformat(time.strftime('%Y-%m-%d', time.gmtime(time.time() + 3 * 3600))) - datetime.timedelta(days=int(rng if rng != 'all' else 30) - 1)
    end = datetime.date.fromisoformat(time.strftime('%Y-%m-%d', time.gmtime(time.time() + 3 * 3600)))
    by = dict(Ds); series = []
    dcur = start
    while dcur <= end:
        x = by.get(dcur.isoformat(), {}); series.append((dcur.isoformat(), x.get('u', 0), x.get('s', 0), x.get('v', 0))); dcur += datetime.timedelta(days=1)
    U = sum(x.get('u', 0) for _, x in Ds); S = sum(x.get('s', 0) for _, x in Ds); V = sum(x.get('v', 0) for _, x in Ds); SEC = sum(x.get('sec', 0) for _, x in Ds)
    pages, subj, grade, dev, ref, hour = {}, {}, {}, {}, {}, [0] * 24
    for _, x in Ds:
        for p, (n, s, nm) in x.get('pages', {}).items():
            q = pages.setdefault(p, [0, 0, nm]); q[0] += n; q[1] += s; q[2] = nm or q[2]
        for src, dst in (('subj', subj), ('grade', grade), ('dev', dev), ('ref', ref)):
            for kk, n in x.get(src, {}).items(): inc(dst, kk, n)
        for i, n in enumerate(x.get('hour', [0] * 24)): hour[i] += n

    def bars(dct, limit=10, unit=''):
        items = sorted(dct.items(), key=lambda t: -t[1])[:limit]
        if not items: return '<p class=empty>لا توجد بيانات بعد.</p>'
        mx = max(n for _, n in items) or 1; tot = sum(dct.values()) or 1
        return '<ul class=bars>' + ''.join(f'<li><span class=lb>{e(kk)}</span><span class=tr><i style="width:{max(2, n * 100 / mx):.1f}%"></i></span><b>{n:,}</b><small>{n * 100 / tot:.0f}%</small></li>' for kk, n in items) + '</ul>'

    top = sorted(pages.items(), key=lambda t: -t[1][0])[:25]
    rows = ''.join(f'<tr><td>{e(nm or p)}</td><td>{n:,}</td><td>{fmt_dur(s / n) if n and s >= n else "—"}</td></tr>' for p, (n, s, nm) in top) or '<tr><td colspan=3 class=empty>لا توجد بيانات بعد.</td></tr>'
    # رسم الزوار اليومي: أعمدة SVG بلون واحد + تلميح عند المرور
    W, Hh, pad = 760, 180, 36
    n = len(series) or 1; mx = max([u for _, u, _, _ in series] + [1])
    bw = (W - pad) / n; g = min(2, bw * .25)
    svg = [f'<svg viewBox="0 0 {W} {Hh + 22}" role=img aria-label="الزوار يوميًا" class=chart>']
    for f in (0.5, 1):
        y = Hh - (Hh - 10) * f
        svg.append(f'<line x1="{pad}" x2="{W}" y1="{y:.1f}" y2="{y:.1f}" class=grid /><text x="{pad - 6}" y="{y + 4:.1f}" class=ax text-anchor=end>{round(mx * f):,}</text>')
    svg.append(f'<line x1="{pad}" x2="{W}" y1="{Hh}" y2="{Hh}" class=base />')
    for i, (dd, u, s, v) in enumerate(series):
        x = W - (i + 1) * bw                    # من اليمين لليسار (عربي)
        h_ = (Hh - 10) * u / mx
        tip = f'{dd}: {u:,} زائر · {s:,} زيارة · {v:,} صفحة'
        svg.append(f'<g class=b><title>{tip}</title><rect x="{x:.1f}" y="0" width="{bw:.1f}" height="{Hh}" class=hit /><rect x="{x + g / 2:.1f}" y="{Hh - h_:.1f}" width="{max(bw - g, 1):.1f}" height="{h_:.1f}" rx="{min(4, bw / 3):.1f}" class=bar /></g>')
    step = max(1, n // 6)
    for i in range(0, n, step):
        x = W - (i + .5) * bw
        svg.append(f'<text x="{x:.1f}" y="{Hh + 16}" class=ax text-anchor=middle>{series[i][0][5:]}</text>')
    svg.append('</svg>')
    hmx = max(hour) or 1
    hours = '<div class=hours>' + ''.join(f'<span title="الساعة {i}:00 — {c:,} زيارة"><i style="height:{max(2, c * 100 / hmx):.0f}%"></i><small>{i if i % 3 == 0 else ""}</small></span>' for i, c in enumerate(hour)) + '</div>'
    tabs = ''.join(f'<a href="/api/reports?key={e(k)}&view=stats&days={r}" class="{"on" if r == rng else ""}">{t}</a>' for r, t in (('1', 'اليوم'), ('7', '٧ أيام'), ('30', '٣٠ يومًا'), ('90', '٩٠ يومًا'), ('all', 'الكل')))
    tbl = ''.join(f'<tr><td>{dd}</td><td>{u:,}</td><td>{s:,}</td><td>{v:,}</td></tr>' for dd, u, s, v in reversed(series))
    return f'''<!doctype html><html lang=ar dir=rtl><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><meta name=robots content=noindex><title>إحصاءات سهالات</title>
<style>:root{{--bg:#eceff0;--card:#f7f8f8;--tx:#2a3235;--t2:#5f6b70;--t3:#8a959a;--ac:#7569ad;--tint:#e4e1f1;--line:#dfe4e6}}
@media(prefers-color-scheme:dark){{:root{{--bg:#1c2023;--card:#262b2e;--tx:#e7ecee;--t2:#aab4b8;--t3:#7f8a8f;--ac:#9a8fd6;--tint:#34314a;--line:#363c40}}}}
body{{font-family:-apple-system,"SF Arabic","IBM Plex Sans Arabic",sans-serif;background:var(--bg);color:var(--tx);margin:0;padding:20px;line-height:1.6}}main{{max-width:860px;margin:auto}}
h1{{font-size:26px;margin:0}}.sub{{color:var(--t2);margin:2px 0 14px;font-size:14px}}.sub a{{color:var(--ac)}}
.tabs{{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 16px}}.tabs a{{text-decoration:none;color:var(--tx);font-size:14px;border-radius:99px;padding:5px 14px;background:var(--line)}}.tabs a.on{{background:var(--ac);color:#fff}}
.kpis{{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin:0 0 12px}}.kpi{{background:var(--card);border-radius:16px;padding:14px 16px}}.kpi b{{display:block;font-size:30px;letter-spacing:-.02em;font-variant-numeric:tabular-nums}}.kpi span{{color:var(--t2);font-size:14px}}.kpi small{{display:block;color:var(--t3);font-size:12px}}
section{{background:var(--card);border-radius:16px;padding:14px 16px;margin:0 0 12px}}h2{{font-size:17px;margin:0 0 10px}}.grid2{{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px}}.grid2 section{{margin:0}}
.chart{{width:100%;height:auto;display:block}}.chart .bar{{fill:var(--ac)}}.chart .hit{{fill:transparent}}.chart .b:hover .bar{{fill:var(--tx)}}.chart .grid{{stroke:var(--line);stroke-width:1}}.chart .base{{stroke:var(--t3);stroke-width:1}}.chart .ax{{fill:var(--t3);font-size:11px;font-variant-numeric:tabular-nums}}
.bars{{list-style:none;margin:0;padding:0}}.bars li{{display:grid;grid-template-columns:minmax(90px,38%) 1fr auto 38px;gap:8px;align-items:center;font-size:14px;padding:3px 0}}.lb{{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}}.tr{{height:8px;background:var(--tint);border-radius:4px;overflow:hidden}}.tr i{{display:block;height:100%;background:var(--ac);border-radius:4px}}.bars b{{font-variant-numeric:tabular-nums;font-weight:600}}.bars small{{color:var(--t3);text-align:left}}
table{{width:100%;border-collapse:collapse;font-size:14px}}td,th{{padding:6px 4px;border-bottom:1px solid var(--line);text-align:start}}th{{color:var(--t2);font-weight:500}}td:not(:first-child),th:not(:first-child){{text-align:center;font-variant-numeric:tabular-nums;white-space:nowrap}}
.hours{{display:flex;gap:2px;align-items:flex-end;height:110px;direction:ltr;padding-bottom:16px}}.hours span{{flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;position:relative}}.hours i{{display:block;background:var(--ac);border-radius:3px 3px 0 0;min-height:2px}}.hours small{{position:absolute;bottom:-16px;left:0;right:0;text-align:center;font-size:10px;color:var(--t3)}}.hours span:hover i{{background:var(--tx)}}
.cw{{overflow-x:auto}}@media(max-width:600px){{.chart .ax{{font-size:20px}}.chart{{aspect-ratio:760/290}}.bars li{{grid-template-columns:1fr auto 38px;row-gap:2px}}.bars .lb{{grid-column:1/-1;white-space:normal}}}}.empty{{color:var(--t3)}}details{{margin-top:8px}}summary{{cursor:pointer;color:var(--t2);font-size:14px}}.note{{color:var(--t3);font-size:12.5px;margin:14px 0 0}}.sw{{display:flex;gap:4px;background:var(--line);border-radius:12px;padding:4px;margin:0 0 16px;max-width:420px}}.sw a{{flex:1;text-align:center;text-decoration:none;color:var(--tx);font-size:15px;font-weight:600;padding:7px 10px;border-radius:9px}}.sw a.on{{background:var(--card);box-shadow:0 1px 3px rgba(0,0,0,.1)}}</style>
<main><nav class=sw><a href="/api/reports?key={e(k)}">البلاغات والملاحظات</a><a class=on href="/api/reports?key={e(k)}&view=stats">الإحصاءات</a></nav><h1>إحصاءات سهالات</h1><p class=sub>بدون كوكيز وبدون أي بيانات شخصية · الأرقام بتوقيت السعودية</p>
<nav class=tabs>{tabs}</nav>
<div class=kpis><div class=kpi><span>الزوار</span><b>{U:,}</b><small>أشخاص مختلفون تقريبًا (يُحسب كل يوم)</small></div><div class=kpi><span>الزيارات</span><b>{S:,}</b><small>مرات فتح الموقع</small></div><div class=kpi><span>الصفحات المفتوحة</span><b>{V:,}</b><small>دروس وصفحات واختبارات</small></div><div class=kpi><span>متوسط مدة الزيارة</span><b>{fmt_dur(SEC / S) if S else '—'}</b><small>الوقت والصفحة ظاهرة على الشاشة</small></div></div>
<section><h2>الزوار يوميًا</h2><div class=cw>{''.join(svg)}</div><details><summary>عرض الأرقام كجدول</summary><table><tr><th>اليوم</th><th>زوار</th><th>زيارات</th><th>صفحات</th></tr>{tbl}</table></details></section>
<div class=grid2><section><h2>المواد</h2>{bars(subj)}</section><section><h2>من أين جاء الزوار</h2>{bars(ref)}</section>
<section><h2>الصفوف الأكثر فتحًا</h2>{bars(grade, 12)}</section><section><h2>الأجهزة</h2>{bars(dev)}<h2 style="margin-top:16px">أوقات الدخول خلال اليوم</h2>{hours}</section></div>
<section><h2>أكثر الصفحات والدروس فتحًا</h2><table><tr><th>الصفحة</th><th>مرات الفتح</th><th>متوسط البقاء</th></tr>{rows}</table></section>
<p class=note>الزائر يُعرَف ببصمة مؤقتة لا تُحفظ وتتغير يوميًا، لذا «الزوار» لعدة أيام هو مجموع زوار كل يوم. الوقت يُحسب فقط حين تكون الصفحة ظاهرة. الروبوتات ومحركات البحث لا تُحسب.</p></main></html>'''

if __name__ == '__main__':
    os.makedirs(DIR, exist_ok=True)
    threading.Thread(target=saver, daemon=True).start()
    ThreadingHTTPServer(('127.0.0.1', PORT), H).serve_forever()
