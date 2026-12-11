#!/usr/bin/env python3
"""فحص سريع قبل الدمج: يتأكد أن كل ملفات JavaScript سليمة نحويًا،
وأن كل ملف يطلبه index.html موجود، وأنه لا توجد أسرار في المستودع.
الاستخدام:  python3 scripts/check.py   (يحتاج Node.js)"""
import os, re, subprocess, sys, tempfile, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = ROOT / 'site'
errors = []

def node_check(path, label):
    r = subprocess.run(['node', '--check', str(path)], capture_output=True, text=True)
    if r.returncode:
        errors.append(f'خطأ نحوي في {label}:\n{r.stderr.strip()[:800]}')

# 1) ملفات JS
for js in sorted(SITE.rglob('*.js')):
    node_check(js, js.relative_to(ROOT))

# 2) السكربتات المضمّنة داخل صفحات HTML + الملفات المطلوبة
for html in sorted(SITE.rglob('*.html')):
    if (SITE / 's') in html.parents:  # صفحات المشاركة مولّدة آليًا (scripts/build-share-pages.js)
        continue
    s = html.read_text(encoding='utf-8')
    for i, m in enumerate(re.finditer(r'<script(?![^>]*\bsrc=)(?![^>]*type="(?:application/ld\+json|text/template)")[^>]*>(.*?)</script>', s, re.S)):
        with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as f:
            f.write(m.group(1))
        node_check(f.name, f'{html.relative_to(ROOT)} (سكربت مضمّن رقم {i+1})')
        os.unlink(f.name)
    for ref in re.findall(r'\b(?:src|href)="([^"#?:]+)(?:\?[^"]*)?"', s):
        if '$' in ref or ref.startswith(('//', 'data')) or ref.endswith('/') and ((SITE / ref.lstrip('/')) if ref.startswith('/') else (html.parent / ref)).is_dir():
            continue
        target = SITE / ref.lstrip('/') if ref.startswith('/') else html.parent / ref
        if not target.exists():
            errors.append(f'{html.relative_to(ROOT)} يطلب ملفًا غير موجود: {ref}')

# 3) أسرار
SECRET = re.compile('-----BEGIN [A-Z ]*' + 'PRIVATE KEY-----|gh' + 'p_[A-Za-z0-9]{20,}|github' + '_pat_[A-Za-z0-9]|s' + 'k-[A-Za-z0-9]{20,}|AK' + 'IA[0-9A-Z]{16}')
for p in ROOT.rglob('*'):
    if p.is_file() and '.git' not in p.parts and p.stat().st_size < 3_000_000:
        try:
            if SECRET.search(p.read_text(encoding='utf-8', errors='ignore')):
                errors.append(f'يبدو أن {p.relative_to(ROOT)} يحتوي سرًّا (مفتاح أو توكن). احذفه.')
        except Exception:
            pass

if errors:
    print('\n\n'.join(errors)); print(f'\n✗ {len(errors)} مشكلة'); sys.exit(1)
print('✓ كل الفحوصات سليمة')
