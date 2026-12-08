"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/db/client";
import { bookings } from "@/db/schema";
import { notifyTelegram } from "@/lib/notify";
import { clientIp, hitLimit } from "@/lib/rate-limit";

export type BookingState = { ok?: boolean; error?: string } | null;

const bookingSchema = z.object({
  route: z.string().trim().min(1, "Chọn chiều đi.").max(80),
  pickup: z.string().trim().min(3, "Nhập điểm đón.").max(200),
  pickupTime: z.string().trim().max(40).optional(),
  passengers: z.coerce.number().int().min(1).max(7).catch(1),
  name: z.string().trim().max(80).optional(),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s.-]/g, ""))
    .pipe(z.string().regex(/^(\+?84|0)\d{9}$/, "Số điện thoại chưa đúng (vd 0912345678).")),
  note: z.string().trim().max(500).optional(),
});

export async function createBooking(_: BookingState, fd: FormData): Promise<BookingState> {
  // Ô ẩn bẫy bot: người thật không điền.
  if (String(fd.get("website") ?? "")) return { ok: true };

  const ip = await clientIp();
  if (hitLimit(`booking:${ip}`, 5, 60 * 60 * 1000)) {
    return { error: "Bạn đã gửi nhiều yêu cầu. Vui lòng gọi trực tiếp để được hỗ trợ nhanh." };
  }

  const parsed = bookingSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Thông tin chưa hợp lệ." };

  const b = parsed.data;
  db.insert(bookings)
    .values({
      route: b.route,
      pickup: b.pickup,
      pickupTime: b.pickupTime || null,
      passengers: b.passengers,
      name: b.name || null,
      phone: b.phone,
      note: b.note || null,
    })
    .run();
  revalidatePath("/admin");
  revalidatePath("/admin/bookings");

  await notifyTelegram(
    `🚘 Khách đặt xe mới\n${b.route}\nĐón: ${b.pickup}${b.pickupTime ? ` · ${b.pickupTime}` : ""}\n${b.passengers} khách · ${b.name ?? ""} ${b.phone}${b.note ? `\nGhi chú: ${b.note}` : ""}`
  );
  return { ok: true };
}
