import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import { drizzle, type BetterSQLite3Database } from "drizzle-orm/better-sqlite3";
import * as schema from "./schema";

// Trên VPS luôn đặt DATABASE_FILE (đường dẫn tuyệt đối). Mặc định chỉ dùng khi dev.
export const DATABASE_FILE =
  process.env.DATABASE_FILE || path.join(/*turbopackIgnore: true*/ process.cwd(), "data", "limogreen.db");

export type DB = BetterSQLite3Database<typeof schema>;

export function openDatabase(file = DATABASE_FILE): DB {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const sqlite = new Database(file);
  sqlite.pragma("journal_mode = WAL");
  sqlite.pragma("foreign_keys = ON");
  return drizzle({ client: sqlite, schema });
}

// Một kết nối dùng chung cho cả server (giữ qua hot-reload khi dev).
const globalForDb = globalThis as unknown as { limogreenDb?: DB };

export const db: DB = globalForDb.limogreenDb ?? openDatabase();

if (process.env.NODE_ENV !== "production") globalForDb.limogreenDb = db;
