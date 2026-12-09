# Đưa LimoGreen lên VPS

Hướng dẫn cho VPS **Ubuntu 24.04** (gói 1 CPU · 1–2GB RAM là đủ). Làm lần lượt từ trên xuống. Các lệnh chạy bằng tài khoản `root` (hoặc thêm `sudo` phía trước).

Kết quả sau khi xong:

- `https://limogreen.vn` (tên miền của bạn): trang web.
- `https://limogreen.vn/admin`: trang quản trị.

## 1. Chuẩn bị

- Mua VPS, ghi lại **địa chỉ IP** và mật khẩu `root`.
- Mua tên miền (ví dụ `limogreen.vn`). Vào trang quản lý DNS của nơi bán tên miền, tạo 2 bản ghi **A** trỏ về IP của VPS:
  - `@` → IP VPS
  - `www` → IP VPS
- Trên máy tính, mở Terminal (Windows dùng PowerShell) rồi đăng nhập VPS:

```bash
ssh root@IP_CUA_VPS
```

## 2. Cài phần mềm cần thiết

```bash
apt update && apt upgrade -y
apt install -y git nginx sqlite3 build-essential python3 certbot python3-certbot-nginx ufw
```

Cài Node.js 22:

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | bash - && apt install -y nodejs
```

Mở tường lửa (SSH + web):

```bash
ufw allow OpenSSH && ufw allow 'Nginx Full' && ufw --force enable
```

## 3. Tạo tài khoản chạy web và thư mục dữ liệu

```bash
adduser --system --group --home /opt/limogreen limogreen
mkdir -p /var/lib/limogreen/uploads /var/backups/limogreen
chown -R limogreen:limogreen /var/lib/limogreen /var/backups/limogreen
```

Cho tài khoản `limogreen` được khởi động lại web (dùng trong script cập nhật):

```bash
echo 'limogreen ALL=NOPASSWD: /usr/bin/systemctl restart limogreen' > /etc/sudoers.d/limogreen
```

## 4. Lấy code

```bash
sudo -u limogreen git clone https://github.com/TrungHuy242/limogreen.git /opt/limogreen
```

Nếu sau này bạn chuyển repo sang riêng tư, Git sẽ hỏi mật khẩu. Khi đó hãy tạo **Personal Access Token** (GitHub → Settings → Developer settings → Fine-grained tokens, chỉ cấp quyền đọc repo `limogreen`) và dán token vào thay cho mật khẩu.

## 5. Tạo file cấu hình bí mật

```bash
nano /etc/limogreen.env
```

Dán nội dung dưới đây, thay các giá trị cho đúng, rồi lưu (Ctrl+O, Enter, Ctrl+X):

```
SESSION_SECRET=DÁN_CHUỖI_NGẪU_NHIÊN_VÀO_ĐÂY
SITE_URL=https://limogreen.vn
DATABASE_FILE=/var/lib/limogreen/limogreen.db
UPLOAD_DIR=/var/lib/limogreen/uploads
NEXT_PUBLIC_FB_PIXEL_ID=
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
GEMINI_API_KEY=
GOOGLE_CLIENT_EMAIL=
GOOGLE_PRIVATE_KEY=
GOOGLE_SHEET_ID=
ZALO_WEBHOOK_URL=
```

Năm dòng cuối dành cho phần gửi yêu cầu đặt xe ra ngoài: Gemini chuẩn hóa thông tin khách, Google Sheet và webhook Zalo. Chép đúng giá trị từ file `.env.local` trên máy của bạn. Để trống thì yêu cầu đặt xe vẫn được lưu bình thường trong trang admin. `GOOGLE_PRIVATE_KEY` để trong dấu ngoặc kép, giữ nguyên các ký tự `
`.

Tạo chuỗi ngẫu nhiên cho `SESSION_SECRET`:

```bash
openssl rand -base64 32
```

Khóa file lại để người khác không đọc được:

```bash
chown root:limogreen /etc/limogreen.env && chmod 640 /etc/limogreen.env
```

## 6. Cài và build lần đầu

```bash
cd /opt/limogreen
sudo -u limogreen bash -c 'set -a; source /etc/limogreen.env; set +a; npm ci && npm run db:migrate && npm run db:seed && npm run build && cp -r public .next/standalone/ && cp -r .next/static .next/standalone/.next/'
```

Tạo tài khoản admin (thay email, tên và mật khẩu của bạn, mật khẩu ít nhất 8 ký tự):

```bash
sudo -u limogreen bash -c 'set -a; source /etc/limogreen.env; set +a; cd /opt/limogreen && npm run admin:create -- ban@gmail.com "Tên bạn" "mat-khau-cua-ban"'
```

## 7. Chạy web như một dịch vụ

```bash
cp /opt/limogreen/deploy/limogreen.service /etc/systemd/system/
systemctl daemon-reload && systemctl enable --now limogreen
systemctl status limogreen
```

Dòng `active (running)` màu xanh là web đã chạy.

## 8. Nginx và HTTPS

```bash
cp /opt/limogreen/deploy/nginx.conf /etc/nginx/sites-available/limogreen
nano /etc/nginx/sites-available/limogreen
```

Trong file vừa mở, đổi `limogreen.vn` thành tên miền của bạn. Sau đó:

```bash
ln -s /etc/nginx/sites-available/limogreen /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl reload nginx
certbot --nginx -d limogreen.vn -d www.limogreen.vn
```

Certbot hỏi email và hỏi có đồng ý điều khoản không, cứ trả lời theo hướng dẫn. Chứng chỉ SSL sẽ tự gia hạn.

## 9. Sao lưu tự động mỗi ngày

```bash
crontab -u limogreen -e
```

Thêm dòng sau rồi lưu lại:

```
0 3 * * * bash /opt/limogreen/deploy/backup.sh
```

Bản sao lưu nằm ở `/var/backups/limogreen`, giữ 14 ngày gần nhất. Thỉnh thoảng nên tải một bản về máy.

## 10. Khi có code mới

```bash
sudo -u limogreen bash /opt/limogreen/deploy/deploy.sh
```

## Báo tin Telegram khi có khách đặt xe (tùy chọn)

1. Mở Telegram, chat với **@BotFather**, gõ `/newbot` và làm theo hướng dẫn. BotFather sẽ gửi cho bạn một **token**.
2. Nhắn một tin bất kỳ cho bot vừa tạo. Sau đó mở trình duyệt vào `https://api.telegram.org/bot<TOKEN>/getUpdates` và tìm số `"chat":{"id": …}`.
3. Điền 2 giá trị đó vào `TELEGRAM_BOT_TOKEN` và `TELEGRAM_CHAT_ID` trong `/etc/limogreen.env`, rồi chạy `systemctl restart limogreen`.

## Xử lý sự cố

- **Xem log:** `journalctl -u limogreen -n 100 --no-pager`
- **Quên mật khẩu admin:** chạy lại lệnh `npm run admin:create` ở bước 6 với cùng email, mật khẩu sẽ được đặt lại.
- **Web báo lỗi 502:** dịch vụ chưa chạy. Kiểm tra bằng `systemctl status limogreen` và xem log ở trên.
