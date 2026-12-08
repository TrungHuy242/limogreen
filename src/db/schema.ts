import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

const createdAt = () =>
  integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`);

export const admins = sqliteTable("admins", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  passwordHash: text("password_hash").notNull(),
  createdAt: createdAt(),
});

// Giá lưu bằng VND (số nguyên). null = chưa có giá, trang chủ hiện "Gọi để báo giá".
export const routes = sqliteTable("routes", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  fromCity: text("from_city").notNull(),
  toCity: text("to_city").notNull(),
  priceShared: integer("price_shared"),
  pricePrivate: integer("price_private"),
  note: text("note"),
  sortOrder: integer("sort_order").notNull().default(0),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
});

export const stops = sqliteTable("stops", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  city: text("city").notNull(),
  areas: text("areas").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const reviews = sqliteTable("reviews", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  routeLabel: text("route_label"),
  content: text("content").notNull(),
  rating: integer("rating").notNull().default(5),
  photoPath: text("photo_path"),
  source: text("source"),
  published: integer("published", { mode: "boolean" }).notNull().default(false),
  createdAt: createdAt(),
});

export const BOOKING_STATUSES = ["new", "called", "done", "cancelled"] as const;
export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export const bookings = sqliteTable("bookings", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  route: text("route").notNull(),
  pickup: text("pickup").notNull(),
  pickupTime: text("pickup_time"),
  passengers: integer("passengers").notNull().default(1),
  name: text("name"),
  phone: text("phone").notNull(),
  note: text("note"),
  status: text("status", { enum: BOOKING_STATUSES }).notNull().default("new"),
  createdAt: createdAt(),
});

export const media = sqliteTable("media", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  kind: text("kind", { enum: ["image", "video"] }).notNull(),
  path: text("path").notNull(),
  alt: text("alt"),
  slot: text("slot").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: createdAt(),
});

export const tiktokVideos = sqliteTable("tiktok_videos", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  url: text("url").notNull().unique(),
  title: text("title"),
  thumbnailUrl: text("thumbnail_url"),
  sortOrder: integer("sort_order").notNull().default(0),
  published: integer("published", { mode: "boolean" }).notNull().default(true),
  createdAt: createdAt(),
});

export const faqs = sqliteTable("faqs", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  published: integer("published", { mode: "boolean" }).notNull().default(true),
});

export const settings = sqliteTable("settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
});
