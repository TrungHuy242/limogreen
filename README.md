# LimoGreen

Website và trang quản trị cho dịch vụ xe điện 7 chỗ VinFast Limo Green chạy ghép **Đà Nẵng – Huế – Quảng Trị** (và ngược lại). Hotline / Zalo: **0933 737 474**.

## Công nghệ

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4.
- Cơ sở dữ liệu SQLite, dùng Drizzle ORM với `better-sqlite3`.
- Đăng nhập admin bằng cookie ký `jose`, mật khẩu băm bằng `bcryptjs`.
- Ảnh tải lên được xử lý bằng `sharp` (thu nhỏ, chuyển sang webp).
- Chạy trên VPS: Node + systemd + Nginx. Xem [docs/DEPLOY-VPS.md](docs/DEPLOY-VPS.md).

## Chạy trên máy

```bash
npm install
cp .env.example .env.local      # điền SESSION_SECRET (openssl rand -base64 32), xóa các dòng DATABASE_FILE/UPLOAD_DIR
npm run db:migrate
npm run db:seed
npm run admin:create -- ban@gmail.com "Tên" "mat-khau-it-nhat-8-ky-tu"
npm run dev
```

- Trang web: http://localhost:3000
- Trang quản trị: http://localhost:3000/admin
- Khi chạy trên máy, dữ liệu nằm ở `data/limogreen.db` và ảnh nằm ở `uploads/`. Cả hai thư mục không được đưa lên git.

## Trang quản trị làm được gì

- **Đặt xe:** xem yêu cầu khách gửi từ form trên web, bấm gọi lại, đổi trạng thái.
- **Giá & tuyến**, **Điểm đón:** chỉnh nội dung mục Giá vé và mục Một chuyến đi.
- **Đánh giá:** thêm đánh giá thật của khách, có thể kèm ảnh, bật/tắt hiển thị.
- **Ảnh & video:** video nền phần đầu trang, ảnh cho từng chặng, ảnh bên trong xe, bộ sưu tập.
- **TikTok:** dán link video, kèm tiêu đề và ảnh bìa nếu muốn.
- **Hỏi đáp**, **Cài đặt** (số điện thoại, Zalo, Facebook, TikTok, chữ đầu trang), **Đổi mật khẩu**.

## Cấu trúc

```
src/
  app/(site)/        trang chủ + action form đặt xe
  app/admin/         trang quản trị (login, (panel)/…, actions.ts)
  app/uploads/       phục vụ ảnh tải lên khi dev (trên VPS do Nginx phục vụ)
  components/site/   các phần của trang chủ
  components/admin/  form, menu dùng cho admin
  db/                schema + kết nối SQLite
  lib/               session, dal (kiểm tra quyền), data, uploads, tiktok, seo…
  proxy.ts           chặn sớm /admin khi chưa đăng nhập
drizzle/             migration SQL
scripts/             migrate, seed, create-admin
deploy/              systemd, nginx, script cập nhật và sao lưu
```

## Đổi cơ sở dữ liệu

Sửa `src/db/schema.ts`, rồi chạy `npm run db:generate` để tạo migration mới và `npm run db:migrate` để áp dụng.
