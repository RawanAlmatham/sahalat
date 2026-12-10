#!/bin/bash
# سهالات: تثبيت مستقبِل البلاغات على السيرفر. Idempotent. يُشغَّل كـ root من مجلد فيه الملفين.
set -euo pipefail
cd "$(dirname "$0")"
install -d /opt/sahalat-reports
install -m 755 sahalat-reports.py /opt/sahalat-reports/sahalat-reports.py
[ -s /etc/sahalat-reports.key ] || { umask 077; head -c 18 /dev/urandom | base64 | tr '+/' 'xy' | tr -d '=' > /etc/sahalat-reports.key; }
chmod 600 /etc/sahalat-reports.key
install -m 644 sahalat-reports.service /etc/systemd/system/sahalat-reports.service
systemctl daemon-reload
systemctl enable --now sahalat-reports
systemctl restart sahalat-reports
# nginx: أضف /api/ داخل كتلة server التي تخدم sahalat.education على 443
CONF=$(grep -l "server_name[^;]*sahalat.education" /etc/nginx/sites-enabled/* | head -1)
[ -n "$CONF" ] || { echo "no nginx site for sahalat.education"; exit 1; }
CONF=$(readlink -f "$CONF")
if ! grep -q "sahalat-reports" "$CONF"; then
  cp "$CONF" "/root/nginx-$(basename "$CONF").bak-$(date +%Y%m%d-%H%M)"
  python3 - "$CONF" <<'PY'
import sys,re
p=sys.argv[1]; s=open(p).read()
blk='''
    # sahalat-reports
    location /api/ {
        proxy_pass http://127.0.0.1:8790;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header Host $host;
        client_max_body_size 16k;
    }
'''
# أول server فيه listen 443 و server_name sahalat.education
for m in re.finditer(r'server\s*\{',s):
    i=m.end(); depth=1; j=i
    while depth:
        if s[j]=='{': depth+=1
        elif s[j]=='}': depth-=1
        j+=1
    body=s[i:j-1]
    if 'sahalat.education' in body and '443' in body:
        s=s[:j-1]+blk+s[j-1:]; break
else:
    sys.exit('no 443 server block for sahalat.education')
open(p,'w').write(s)
PY
fi
nginx -t && systemctl reload nginx
sleep 1
curl -s -o /dev/null -w "api status: %{http_code}\n" -X POST https://sahalat.education/api/report -H 'Content-Type: application/json' -d '{"website":"selftest"}'
echo "ADMIN: https://sahalat.education/api/reports?key=$(cat /etc/sahalat-reports.key)"
