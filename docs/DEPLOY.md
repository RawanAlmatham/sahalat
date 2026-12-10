# النشر التلقائي

عند دمج أي تعديل في فرع `main` يغيّر مجلد `site/`، يقوم GitHub Actions (`.github/workflows/deploy.yml`) بـ:
1. تشغيل الفحص `scripts/check.py`.
2. رفع محتوى `site/` إلى مجلد الموقع على السيرفر عبر `rsync` (بدون حذف أي ملف موجود على السيرفر).
3. التأكد أن https://sahalat.education يرد بـ 200.

## الإعداد (مرة واحدة)

### على السيرفر
شغّل `scripts/server-allow-deploy.sh` كـ root مع المفتاح العام لمفتاح النشر. السكربت يضيف المفتاح مقيّدًا بـ `rrsync` على مجلد الموقع فقط، فلو تسرّب المفتاح لا يقدر أحد يشغّل أوامر على السيرفر أو يصل لغير ملفات الموقع.

### في GitHub
Settings → Secrets and variables → Actions → **Environment `production`** (أو Repository secrets):

| السر | القيمة |
|---|---|
| `DEPLOY_SSH_KEY` | المفتاح الخاص لمفتاح النشر (ed25519) |
| `DEPLOY_HOST` | عنوان السيرفر |
| `DEPLOY_KNOWN_HOSTS` | سطر بصمة السيرفر الذي يطبعه السكربت |
| `DEPLOY_USER` | اختياري، الافتراضي `root` |

ويُفضّل في Settings → Environments → production تفعيل **Required reviewers** لو تبي موافقة إضافية قبل كل نشر.

### حماية الفرع
Settings → Branches → `main`: اطلب Pull Request ومراجعة واحدة على الأقل، واطلب نجاح فحص «فحص التعديلات».

## بدون الأسرار
إن لم تُضبط الأسرار، يتجاوز سير العمل خطوة الرفع بتحذير فقط ولا يفشل.
