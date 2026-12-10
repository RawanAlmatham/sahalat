#!/bin/bash
# يُشغَّل مرة واحدة على السيرفر (كـ root) لتفعيل النشر التلقائي من GitHub.
# يضيف مفتاح النشر العام إلى authorized_keys مقيّدًا بـ rrsync على /var/www/learn فقط:
# المفتاح لا يقدر يشغّل أوامر، ولا يقرأ أو يكتب خارج مجلد الموقع.
# الاستخدام:  bash server-allow-deploy.sh "ssh-ed25519 AAAA... sahalat-github-deploy"
set -euo pipefail
PUB="${1:?ضع المفتاح العام بين علامتي تنصيص}"
SITE=/var/www/learn
command -v rsync >/dev/null || apt-get install -y rsync
RRSYNC=$(command -v rrsync || true)
if [ -z "$RRSYNC" ]; then
  for c in /usr/share/doc/rsync/scripts/rrsync /usr/share/rsync/scripts/rrsync; do
    [ -f "$c" ] && { install -m 755 "$c" /usr/local/bin/rrsync; RRSYNC=/usr/local/bin/rrsync; break; }
    [ -f "$c.gz" ] && { gunzip -c "$c.gz" > /usr/local/bin/rrsync; chmod 755 /usr/local/bin/rrsync; RRSYNC=/usr/local/bin/rrsync; break; }
  done
fi
[ -n "$RRSYNC" ] || { echo "rrsync غير موجود"; exit 1; }
install -d -m 700 /root/.ssh
touch /root/.ssh/authorized_keys && chmod 600 /root/.ssh/authorized_keys
cp /root/.ssh/authorized_keys "/root/.ssh/authorized_keys.bak-$(date +%Y%m%d-%H%M)"
LINE="command=\"$RRSYNC $SITE\",restrict $PUB"
grep -qF "$PUB" /root/.ssh/authorized_keys || echo "$LINE" >> /root/.ssh/authorized_keys
echo "تم. مفتاح النشر مقيّد بـ $SITE"
echo "سطر known_hosts لإضافته في أسرار GitHub (DEPLOY_KNOWN_HOSTS):"
for t in ed25519 ecdsa rsa; do f=/etc/ssh/ssh_host_${t}_key.pub; [ -f $f ] && echo "$(hostname -I | awk '{print $1}') $(cut -d' ' -f1,2 $f)"; done
