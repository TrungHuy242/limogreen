// Áp dụng các migration trong thư mục drizzle/ vào file SQLite.
// Chạy: npm run db:migrate
import path from "node:path";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import { DATABASE_FILE, openDatabase } from "../src/db/client";

const db = openDatabase();
migrate(db, { migrationsFolder: path.join(process.cwd(), "drizzle") });
console.log(`Đã cập nhật cơ sở dữ liệu: ${DATABASE_FILE}`);
