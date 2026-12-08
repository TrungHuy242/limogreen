"use server";

import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import type { ActionState } from "@/components/admin/ActionForm";
import { db } from "@/db/client";
import { BOOKING_STATUSES, admins, bookings, faqs, media, reviews, routes, settings, stops, tiktokVideos } from "@/db/schema";
import { MEDIA_SLOTS, SETTING_DEFAULTS, isMediaSlot, type SettingKey } from "@/lib/content";
import { requireAdmin } from "@/lib/dal";
import { clearLimit, clientIp, hitLimit } from "@/lib/rate-limit";
import { createSession, deleteSession } from "@/lib/session";
import { fetchTikTokInfo, parseTikTokUrl } from "@/lib/tiktok";
import { UploadError, deleteUpload, saveImage, saveVideo } from "@/lib/uploads";

// ---------- tiện ích ----------
const text = (fd: FormData, key: string) => String(fd.get(key) ?? "").trim();
const optionalText = (fd: FormData, key: string) => text(fd, key) || null;
const id = (fd: FormData) => z.coerce.number().int().positive().parse(fd.get("id"));
const optionalId = (fd: FormData) => {
  const v = text(fd, "id");
  return v ? z.coerce.number().int().positive().parse(v) : null;
};
const checkbox = (fd: FormData, key: string) => fd.get(key) === "on";
const sortOrder = (fd: FormData) => z.coerce.number().int().catch(0).parse(fd.get("sortOrder") || 0);
// Giá: cho phép gõ "350.000" hoặc "350000"; để trống = chưa có giá.
const price = (fd: FormData, key: string) => {
  const digits = text(fd, key).replace(/\D/g, "");
  return digits ? Number(digits) : null;
};

function refreshSite(...adminPaths: string[]) {
  revalidatePath("/");
  for (const p of adminPaths) revalidatePath(p);
}

function failure(e: unknown): ActionState {
  if (e instanceof UploadError) return { error: e.message };
  if (e instanceof z.ZodError) return { error: e.issues[0]?.message ?? "Dữ liệu không hợp lệ." };
  console.error(e);
  return { error: "Có lỗi xảy ra, thử lại sau." };
}

// ---------- đăng nhập ----------
export async function login(_: ActionState, fd: FormData): Promise<ActionState> {
  const ip = await clientIp();
  if (hitLimit(`login:${ip}`, 8, 15 * 60 * 1000)) {
    return { error: "Đăng nhập sai quá nhiều lần. Đợi 15 phút rồi thử lại." };
  }
  const email = text(fd, "email").toLowerCase();
  const password = String(fd.get("password") ?? "");
  const admin = db.select().from(admins).where(eq(admins.email, email)).get();
  if (!admin || !(await bcrypt.compare(password, admin.passwordHash))) {
    return { error: "Email hoặc mật khẩu không đúng." };
  }
  clearLimit(`login:${ip}`);
  await createSession(admin.id);
  redirect("/admin");
}

export async function logout() {
  await deleteSession();
  redirect("/admin/login");
}

export async function changePassword(_: ActionState, fd: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const current = String(fd.get("current") ?? "");
  const next = String(fd.get("next") ?? "");
  if (next.length < 8) return { error: "Mật khẩu mới cần ít nhất 8 ký tự." };
  if (next !== String(fd.get("confirm") ?? "")) return { error: "Hai lần nhập mật khẩu mới không khớp." };
  const admin = db.select().from(admins).where(eq(admins.id, me.id)).get();
  if (!admin || !(await bcrypt.compare(current, admin.passwordHash))) {
    return { error: "Mật khẩu hiện tại không đúng." };
  }
  db.update(admins).set({ passwordHash: await bcrypt.hash(next, 12) }).where(eq(admins.id, me.id)).run();
  return { ok: "Đã đổi mật khẩu." };
}

// ---------- đặt xe ----------
export async function updateBookingStatus(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  try {
    const status = z.enum(BOOKING_STATUSES).parse(fd.get("status"));
    db.update(bookings).set({ status }).where(eq(bookings.id, id(fd))).run();
    refreshSite("/admin", "/admin/bookings");
    return { ok: "Đã cập nhật." };
  } catch (e) {
    return failure(e);
  }
}

export async function deleteBooking(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  db.delete(bookings).where(eq(bookings.id, id(fd))).run();
  refreshSite("/admin", "/admin/bookings");
  return { ok: "Đã xóa." };
}

// ---------- giá & tuyến ----------
export async function saveRoute(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  try {
    const values = {
      fromCity: z.string().min(1, "Nhập điểm đi.").parse(text(fd, "fromCity")),
      toCity: z.string().min(1, "Nhập điểm đến.").parse(text(fd, "toCity")),
      priceShared: price(fd, "priceShared"),
      pricePrivate: price(fd, "pricePrivate"),
      note: optionalText(fd, "note"),
      sortOrder: sortOrder(fd),
      active: checkbox(fd, "active"),
    };
    const routeId = optionalId(fd);
    if (routeId) db.update(routes).set(values).where(eq(routes.id, routeId)).run();
    else db.insert(routes).values(values).run();
    refreshSite("/admin/routes");
    return { ok: "Đã lưu tuyến." };
  } catch (e) {
    return failure(e);
  }
}

export async function deleteRoute(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  db.delete(routes).where(eq(routes.id, id(fd))).run();
  refreshSite("/admin/routes");
  return { ok: "Đã xóa tuyến." };
}

// ---------- điểm đón ----------
export async function saveStop(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  try {
    const values = {
      city: z.string().min(1, "Nhập tên thành phố.").parse(text(fd, "city")),
      areas: z.string().min(1, "Nhập các khu vực đón.").parse(text(fd, "areas")),
      sortOrder: sortOrder(fd),
    };
    const stopId = optionalId(fd);
    if (stopId) db.update(stops).set(values).where(eq(stops.id, stopId)).run();
    else db.insert(stops).values(values).run();
    refreshSite("/admin/stops");
    return { ok: "Đã lưu điểm đón." };
  } catch (e) {
    return failure(e);
  }
}

export async function deleteStop(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  db.delete(stops).where(eq(stops.id, id(fd))).run();
  refreshSite("/admin/stops");
  return { ok: "Đã xóa." };
}

// ---------- đánh giá ----------
export async function saveReview(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  try {
    const reviewId = optionalId(fd);
    const current = reviewId ? db.select().from(reviews).where(eq(reviews.id, reviewId)).get() : undefined;
    let photoPath = current?.photoPath ?? null;
    const photo = fd.get("photo");
    if (photo instanceof File && photo.size > 0) {
      const saved = await saveImage(photo);
      await deleteUpload(photoPath);
      photoPath = saved;
    } else if (checkbox(fd, "removePhoto")) {
      await deleteUpload(photoPath);
      photoPath = null;
    }
    const values = {
      name: z.string().min(1, "Nhập tên khách.").parse(text(fd, "name")),
      routeLabel: optionalText(fd, "routeLabel"),
      content: z.string().min(1, "Nhập nội dung đánh giá.").parse(text(fd, "content")),
      rating: z.coerce.number().int().min(1).max(5).catch(5).parse(fd.get("rating")),
      source: optionalText(fd, "source"),
      published: checkbox(fd, "published"),
      photoPath,
    };
    if (reviewId) db.update(reviews).set(values).where(eq(reviews.id, reviewId)).run();
    else db.insert(reviews).values(values).run();
    refreshSite("/admin/reviews");
    return { ok: "Đã lưu đánh giá." };
  } catch (e) {
    return failure(e);
  }
}

export async function deleteReview(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  const review = db.select().from(reviews).where(eq(reviews.id, id(fd))).get();
  if (review) {
    await deleteUpload(review.photoPath);
    db.delete(reviews).where(eq(reviews.id, review.id)).run();
  }
  refreshSite("/admin/reviews");
  return { ok: "Đã xóa đánh giá." };
}

// ---------- ảnh & video ----------
export async function uploadMedia(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  try {
    const slot = text(fd, "slot");
    if (!isMediaSlot(slot)) return { error: "Chọn vị trí trên trang." };
    const kind = MEDIA_SLOTS[slot].kind;
    const path = kind === "video" ? await saveVideo(fd.get("file")) : await saveImage(fd.get("file"));
    db.insert(media).values({ kind, path, slot, alt: optionalText(fd, "alt"), sortOrder: sortOrder(fd) }).run();
    refreshSite("/admin/media");
    return { ok: "Đã tải lên." };
  } catch (e) {
    return failure(e);
  }
}

export async function updateMedia(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  db.update(media)
    .set({ alt: optionalText(fd, "alt"), sortOrder: sortOrder(fd) })
    .where(eq(media.id, id(fd)))
    .run();
  refreshSite("/admin/media");
  return { ok: "Đã lưu." };
}

export async function deleteMedia(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  const item = db.select().from(media).where(eq(media.id, id(fd))).get();
  if (item) {
    await deleteUpload(item.path);
    db.delete(media).where(eq(media.id, item.id)).run();
  }
  refreshSite("/admin/media");
  return { ok: "Đã xóa." };
}

// ---------- TikTok ----------
export async function addTikTok(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  const parsed = parseTikTokUrl(text(fd, "url"));
  if (!parsed) return { error: "Link phải có dạng https://www.tiktok.com/@kenh/video/123…" };
  if (db.select().from(tiktokVideos).where(eq(tiktokVideos.url, parsed.url)).get()) {
    return { error: "Video này đã có trong danh sách." };
  }
  try {
    // Ảnh bìa: ưu tiên ảnh admin tải lên; không có thì thử lấy từ oEmbed của TikTok.
    const cover = fd.get("cover");
    const uploaded = cover instanceof File && cover.size > 0 ? await saveImage(cover) : null;
    const info = await fetchTikTokInfo(parsed.url);
    db.insert(tiktokVideos)
      .values({
        url: parsed.url,
        title: optionalText(fd, "title") ?? info?.title ?? null,
        thumbnailUrl: uploaded ?? info?.thumbnailUrl ?? null,
        sortOrder: sortOrder(fd),
      })
      .run();
    refreshSite("/admin/tiktok");
    return { ok: "Đã thêm video." };
  } catch (e) {
    return failure(e);
  }
}

export async function updateTikTok(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  try {
    const video = db.select().from(tiktokVideos).where(eq(tiktokVideos.id, id(fd))).get();
    if (!video) return { error: "Không tìm thấy video." };
    let thumbnailUrl = video.thumbnailUrl;
    const cover = fd.get("cover");
    if (cover instanceof File && cover.size > 0) {
      thumbnailUrl = await saveImage(cover);
      await deleteUpload(video.thumbnailUrl);
    }
    db.update(tiktokVideos)
      .set({ title: optionalText(fd, "title"), thumbnailUrl, sortOrder: sortOrder(fd), published: checkbox(fd, "published") })
      .where(eq(tiktokVideos.id, video.id))
      .run();
    refreshSite("/admin/tiktok");
    return { ok: "Đã lưu." };
  } catch (e) {
    return failure(e);
  }
}

export async function deleteTikTok(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  const video = db.select().from(tiktokVideos).where(eq(tiktokVideos.id, id(fd))).get();
  if (video) {
    await deleteUpload(video.thumbnailUrl);
    db.delete(tiktokVideos).where(eq(tiktokVideos.id, video.id)).run();
  }
  refreshSite("/admin/tiktok");
  return { ok: "Đã xóa." };
}

// ---------- hỏi đáp ----------
export async function saveFaq(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  try {
    const values = {
      question: z.string().min(1, "Nhập câu hỏi.").parse(text(fd, "question")),
      answer: z.string().min(1, "Nhập câu trả lời.").parse(text(fd, "answer")),
      sortOrder: sortOrder(fd),
      published: checkbox(fd, "published"),
    };
    const faqId = optionalId(fd);
    if (faqId) db.update(faqs).set(values).where(eq(faqs.id, faqId)).run();
    else db.insert(faqs).values(values).run();
    refreshSite("/admin/faqs");
    return { ok: "Đã lưu." };
  } catch (e) {
    return failure(e);
  }
}

export async function deleteFaq(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  db.delete(faqs).where(eq(faqs.id, id(fd))).run();
  refreshSite("/admin/faqs");
  return { ok: "Đã xóa." };
}

// ---------- cài đặt ----------
export async function saveSettings(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  for (const key of Object.keys(SETTING_DEFAULTS) as SettingKey[]) {
    const value = text(fd, key);
    if (!value) continue;
    db.insert(settings).values({ key, value }).onConflictDoUpdate({ target: settings.key, set: { value } }).run();
  }
  refreshSite("/admin/settings");
  return { ok: "Đã lưu cài đặt." };
}
