// Tạo (hoặc đặt lại mật khẩu) tài khoản admin.
// Chạy: npm run admin:create -- email@example.com "Tên" "mật-khẩu-ít-nhất-8-ký-tự"
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { admins } from "../src/db/schema";
import { openDatabase } from "../src/db/client";

const [email, name, password] = process.argv.slice(2);

if (!email || !name || !password || password.length < 8) {
  console.error('Cách dùng: npm run admin:create -- email@example.com "Tên" "mật-khẩu-ít-nhất-8-ký-tự"');
  process.exit(1);
}

const db = openDatabase();
const passwordHash = bcrypt.hashSync(password, 12);
const existing = db.select().from(admins).where(eq(admins.email, email.toLowerCase())).get();

if (existing) {
  db.update(admins).set({ name, passwordHash }).where(eq(admins.id, existing.id)).run();
  console.log(`Đã đặt lại mật khẩu cho ${email}`);
} else {
  db.insert(admins).values({ email: email.toLowerCase(), name, passwordHash }).run();
  console.log(`Đã tạo admin ${email}`);
}
