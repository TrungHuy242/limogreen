import "server-only";
import { cache } from "react";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/db/client";
import { admins } from "@/db/schema";
import { SESSION_COOKIE, decrypt } from "./session";

// Lớp kiểm tra quyền: mọi trang và server action của admin đều phải gọi requireAdmin().
// Proxy chỉ chặn sớm cho nhanh, không thay thế được bước này.

export const getCurrentAdmin = cache(async () => {
  const cookieStore = await cookies();
  const session = await decrypt(cookieStore.get(SESSION_COOKIE)?.value);
  if (!session) return null;
  const admin = db
    .select({ id: admins.id, email: admins.email, name: admins.name })
    .from(admins)
    .where(eq(admins.id, session.adminId))
    .get();
  return admin ?? null;
});

export async function requireAdmin() {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}
