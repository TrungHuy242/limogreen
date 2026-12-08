#!/usr/bin/env bash
# Sao lưu cơ sở dữ liệu + ảnh tải lên, giữ 14 bản gần nhất.
# Cron mỗi ngày 3h sáng: 0 3 * * * bash /opt/limogreen/deploy/backup.sh
set -euo pipefail

DATA=/var/lib/limogreen
DEST=/var/backups/limogreen
STAMP=$(date +%Y%m%d-%H%M)
mkdir -p "$DEST"

# .backup an toàn ngay cả khi web đang ghi dữ liệu
sqlite3 "$DATA/limogreen.db" ".backup '$DEST/limogreen-$STAMP.db'"
tar -czf "$DEST/uploads-$STAMP.tar.gz" -C "$DATA" uploads

ls -1t "$DEST"/limogreen-*.db | tail -n +15 | xargs -r rm --
ls -1t "$DEST"/uploads-*.tar.gz | tail -n +15 | xargs -r rm --
