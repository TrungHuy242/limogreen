import "server-only";
import { headers } from "next/headers";

// Giới hạn đơn giản trong bộ nhớ (đủ cho 1 VPS): tối đa `limit` lần trong `windowMs` cho mỗi IP.
const buckets = new Map<string, { count: number; resetAt: number }>();

export async function clientIp() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "local";
}

export function hitLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }
  bucket.count += 1;
  return bucket.count > limit;
}

export function clearLimit(key: string) {
  buckets.delete(key);
}
