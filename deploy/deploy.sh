#!/usr/bin/env bash
# Cập nhật web lên phiên bản mới nhất trên VPS.
# Chạy: sudo -u limogreen bash /opt/limogreen/deploy/deploy.sh
set -euo pipefail

cd /opt/limogreen
set -a; source /etc/limogreen.env; set +a

echo "→ Lấy code mới"
git pull --ff-only

echo "→ Cài thư viện"
npm ci --no-audit --no-fund

echo "→ Cập nhật cơ sở dữ liệu"
npm run db:migrate

echo "→ Build"
npm run build

echo "→ Chép file tĩnh vào bản standalone"
cp -r public .next/standalone/
cp -r .next/static .next/standalone/.next/

echo "→ Khởi động lại"
sudo systemctl restart limogreen
echo "Xong."
