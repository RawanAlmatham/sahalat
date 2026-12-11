#!/usr/bin/env node
/* يولّد صفحات المشاركة: site/s/<id>/index.html لكل درس وصف واختبار ومادة.
   كل صفحة صغيرة: فيها اسم الدرس أو الصف (عنوان ووصف ومعاينة لواتساب وإكس وتيليجرام)،
   ثم تفتح الموقع على الصفحة نفسها (/#<id>). الأسماء تُقرأ من الموقع نفسه (pageInfo في index.html)،
   فلا تُكتب يدويًا في أي مكان آخر.
   الاستخدام بعد أي إضافة أو تعديل على الدروس:
     node scripts/build-share-pages.js        (يحتاج Playwright و Chromium) */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const SITE = path.resolve(__dirname, '..', 'site'), OUT = path.join(SITE, 's');
const ORIGIN = 'https://sahalat.education';
const esc = s => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

function page(id, t, d) {
  const url = `${ORIGIN}/s/${id}/`, title = `${t} | سهالات`;
  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(d)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="سهالات">
<meta property="og:locale" content="ar_SA">
<meta property="og:title" content="${esc(t)}">
<meta property="og:description" content="${esc(d)}">
<meta property="og:url" content="${url}">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${esc(t)}">
<meta name="twitter:description" content="${esc(d)}">
<link rel="canonical" href="${url}">
<style>body{font-family:system-ui,sans-serif;background:#eceff0;color:#2a3235;display:grid;place-items:center;min-height:90vh;margin:0;text-align:center}a{color:#7569ad}</style>
<script>(function(){var q=location.search;try{var r=document.referrer&&new URL(document.referrer).host;if(!q&&r&&r!==location.host)q='?ref='+encodeURIComponent(r);}catch(e){}location.replace('/'+q+'#${id}');})();</script>
</head>
<body>
<main><h1>${esc(t)}</h1><p><a href="/#${id}">افتح الصفحة في سهالات</a></p></main>
</body>
</html>
`;
}

(async () => {
  const browser = await chromium.launch();
  const p = await browser.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.join(SITE, 'index.html'));
  const items = await p.evaluate(() => {
    const ids = [].concat(SUBJ.map(S => S.p), GRADES.map(G => 'g-' + G.id), CH.map(c => `t-${c.g}-${c.n}`), L.map(l => l.id));
    return ids.map(id => ({ id, info: pageInfo(id) })).filter(x => x.info);
  });
  await browser.close();
  if (errs.length) { console.error('أخطاء في الموقع:\n' + errs.join('\n')); process.exit(1); }
  fs.rmSync(OUT, { recursive: true, force: true });
  for (const { id, info } of items) {
    if (!/^[a-z0-9-]+$/.test(id)) { console.error('معرّف غير صالح: ' + id); process.exit(1); }
    fs.mkdirSync(path.join(OUT, id), { recursive: true });
    fs.writeFileSync(path.join(OUT, id, 'index.html'), page(id, info.t, info.d));
  }
  console.log(`✓ ${items.length} صفحة مشاركة في site/s/`);
})();
