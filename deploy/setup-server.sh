#!/bin/bash
# One-time server setup for stomfarm.az (Ubuntu 24.04 with Nginx, PHP 8.3-FPM, MariaDB and certbot).
# Run as root from a checkout of this repo:  bash deploy/setup-server.sh
# Safe to run again: existing secrets, database and content are kept. Does not touch other sites.
set -euo pipefail
[[ $EUID = 0 ]] || { echo 'Run as root.' >&2; exit 1; }
HERE=$(cd "$(dirname "$0")" && pwd)
APP=/var/www/stomfarm
export DEBIAN_FRONTEND=noninteractive

echo '== Node.js 22'
if ! command -v node >/dev/null; then
  curl -fsSL https://deb.nodesource.com/gpgkey/nodesource.gpg.key | gpg --dearmor --yes -o /usr/share/keyrings/nodesource.gpg
  echo 'deb [signed-by=/usr/share/keyrings/nodesource.gpg] https://deb.nodesource.com/node_22.x nodistro main' > /etc/apt/sources.list.d/nodesource.list
  apt-get update -q
  apt-get install -yq nodejs
fi
node -v

echo '== User and folders'
id stomfarm >/dev/null 2>&1 || useradd --system --create-home --home-dir /var/lib/stomfarm --shell /bin/bash stomfarm
install -d -o stomfarm -g stomfarm -m 755 $APP $APP/releases $APP/shared $APP/shared/storage \
  $APP/shared/storage/{app,app/public,logs,framework,framework/cache,framework/cache/data,framework/sessions,framework/views}
install -d -m 755 $APP/acme $APP/soon
cat > $APP/soon/soon.html <<'HTML'
<!doctype html><html lang="az"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>StomFarm</title><body style="font:18px system-ui;display:grid;place-items:center;min-height:90vh;margin:0">
<p>Sayt tezliklə açılacaq.</p></body></html>
HTML

echo '== Secrets and database'
if [[ ! -e $APP/shared/backend.env ]]; then
  db_pass=$(openssl rand -hex 24)
  revalidate=$(openssl rand -hex 32)
  mariadb <<SQL
CREATE DATABASE IF NOT EXISTS stomfarm_site CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS 'stomfarm'@'localhost';
ALTER USER 'stomfarm'@'localhost' IDENTIFIED BY '$db_pass';
GRANT ALL PRIVILEGES ON stomfarm_site.* TO 'stomfarm'@'localhost';
SQL
  umask 077
  cat > $APP/shared/frontend.env <<ENV
NODE_ENV=production
HOSTNAME=127.0.0.1
PORT=3001
API_URL=https://api.stomfarm.az
SITE_URL=https://stomfarm.az
REVALIDATE_SECRET=$revalidate
ENV
  cat > $APP/shared/backend.env <<ENV
APP_NAME="StomFarm Admin"
APP_ENV=production
APP_KEY=base64:$(openssl rand -base64 32)
APP_DEBUG=false
APP_TIMEZONE=Asia/Baku
APP_URL=https://api.stomfarm.az
APP_LOCALE=az
APP_FALLBACK_LOCALE=az
LOG_CHANNEL=daily
LOG_LEVEL=warning
DB_CONNECTION=mysql
DB_HOST=localhost
DB_PORT=3306
DB_DATABASE=stomfarm_site
DB_USERNAME=stomfarm
DB_PASSWORD=$db_pass
SESSION_DRIVER=file
SESSION_LIFETIME=240
SESSION_SECURE_COOKIE=true
CACHE_STORE=file
QUEUE_CONNECTION=sync
FILESYSTEM_DISK=public
FRONTEND_URL=https://stomfarm.az
FRONTEND_REVALIDATE_URL=http://127.0.0.1:3001/api/revalidate
FRONTEND_REVALIDATE_SECRET=$revalidate
ENV
  umask 022
  chown stomfarm:stomfarm $APP/shared/*.env
fi

echo '== PHP pool, service and deploy command'
cat > /etc/php/8.3/fpm/pool.d/stomfarm.conf <<'POOL'
[stomfarm]
user = stomfarm
group = stomfarm
listen = /run/php/stomfarm.sock
listen.owner = www-data
listen.group = www-data
pm = ondemand
pm.max_children = 6
pm.process_idle_timeout = 30s
php_admin_value[upload_max_filesize] = 60M
php_admin_value[post_max_size] = 64M
POOL
php-fpm8.3 -t
systemctl reload php8.3-fpm

cat > /etc/systemd/system/stomfarm-web.service <<'UNIT'
[Unit]
Description=StomFarm website (Next.js)
After=network.target
ConditionPathExists=/var/www/stomfarm/frontend/server.js

[Service]
User=stomfarm
WorkingDirectory=/var/www/stomfarm/frontend
EnvironmentFile=/var/www/stomfarm/shared/frontend.env
ExecStart=/usr/bin/node server.js
Restart=always
RestartSec=3
MemoryMax=768M
NoNewPrivileges=true
ProtectSystem=full
PrivateTmp=true

[Install]
WantedBy=multi-user.target
UNIT
systemctl daemon-reload
systemctl enable stomfarm-web.service

install -m 755 "$HERE/deploy-stomfarm" /usr/local/bin/deploy-stomfarm
echo 'stomfarm ALL=(root) NOPASSWD: /usr/bin/systemctl restart stomfarm-web.service' > /etc/sudoers.d/stomfarm
chmod 440 /etc/sudoers.d/stomfarm
visudo -cf /etc/sudoers.d/stomfarm

echo '== Nginx and SSL'
site=/etc/nginx/sites-available/stomfarm.az
# "zz-": loaded after the other sites, so the server's default site does not change
link=/etc/nginx/sites-enabled/zz-stomfarm.az
if [[ ! -e /etc/letsencrypt/live/stomfarm.az/fullchain.pem ]]; then
  cat > $site <<'CONF'
server {
    listen 80;
    listen [::]:80;
    server_name stomfarm.az www.stomfarm.az api.stomfarm.az;
    root /var/www/stomfarm/acme;
}
CONF
  ln -sfn $site $link
  nginx -t || { rm -f $link; exit 1; }
  systemctl reload nginx
  certbot certonly --webroot -w $APP/acme --cert-name stomfarm.az --non-interactive \
    -d stomfarm.az -d www.stomfarm.az -d api.stomfarm.az --deploy-hook 'systemctl reload nginx'
fi
install -m 644 "$HERE/nginx.conf" $site
ln -sfn $site $link
nginx -t || { rm -f $link; exit 1; }
systemctl reload nginx
echo 'SETUP DONE'
