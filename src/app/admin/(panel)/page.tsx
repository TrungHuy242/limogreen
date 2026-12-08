import Link from "next/link";
import { count, desc, eq } from "drizzle-orm";
import { Card, PageTitle } from "@/components/admin/Field";
import { db } from "@/db/client";
import { bookings, media, reviews, routes, tiktokVideos } from "@/db/schema";
import { BOOKING_STATUS_LABELS, MEDIA_SLOTS, type MediaSlot } from "@/lib/content";
import { requireAdmin } from "@/lib/dal";

export default async function DashboardPage() {
  const admin = await requireAdmin();
  const newBookings = db.select({ n: count() }).from(bookings).where(eq(bookings.status, "new")).get()?.n ?? 0;
  const latest = db.select().from(bookings).orderBy(desc(bookings.createdAt)).limit(5).all();
  const publishedReviews = db.select({ n: count() }).from(reviews).where(eq(reviews.published, true)).get()?.n ?? 0;
  const allRoutes = db.select().from(routes).where(eq(routes.active, true)).all();
  const missingPrices = allRoutes.filter((r) => r.priceShared == null && r.pricePrivate == null).length;
  const filledSlots = new Set(db.select({ slot: media.slot }).from(media).all().map((m) => m.slot));
  const emptySlots = (Object.keys(MEDIA_SLOTS) as MediaSlot[]).filter((s) => !filledSlots.has(s));
  const tiktokCount = db.select({ n: count() }).from(tiktokVideos).get()?.n ?? 0;

  const todos = [
    missingPrices > 0 && { href: "/admin/routes", text: `${missingPrices} tuyến chưa có giá (trang web đang hiện "Gọi để báo giá")` },
    publishedReviews === 0 && { href: "/admin/reviews", text: "Chưa có đánh giá nào được hiện (mục Đánh giá đang ẩn)" },
    tiktokCount === 0 && { href: "/admin/tiktok", text: "Chưa thêm video TikTok nào" },
    ...emptySlots.map((s) => ({ href: "/admin/media", text: `Chưa có ${MEDIA_SLOTS[s].kind === "video" ? "video" : "ảnh"}: ${MEDIA_SLOTS[s].label}` })),
  ].filter(Boolean) as { href: string; text: string }[];

  return (
    <>
      <PageTitle description={`Xin chào ${admin.name}.`}>Tổng quan</PageTitle>
      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Card title="Yêu cầu đặt xe">
          <p className="text-4xl font-bold text-[#1E6B34]">{newBookings}</p>
          <p className="text-sm text-gray-600">yêu cầu mới chưa xử lý</p>
          <ul className="mt-4 divide-y divide-gray-100 text-sm">
            {latest.map((b) => (
              <li key={b.id} className="flex items-center justify-between gap-3 py-2">
                <span className="min-w-0 truncate">
                  {b.route} · <a href={`tel:${b.phone}`} className="font-semibold text-[#1E6B34]">{b.phone}</a>
                </span>
                <span className="shrink-0 text-xs text-gray-500">{BOOKING_STATUS_LABELS[b.status]}</span>
              </li>
            ))}
            {latest.length === 0 && <li className="py-2 text-gray-500">Chưa có yêu cầu nào.</li>}
          </ul>
          <Link href="/admin/bookings" className="mt-3 inline-block text-sm font-semibold text-[#1E6B34] hover:underline">
            Xem tất cả →
          </Link>
        </Card>
        <Card title="Việc nên làm cho trang web">
          {todos.length === 0 ? (
            <p className="text-sm text-gray-600">Mọi mục đã có nội dung.</p>
          ) : (
            <ul className="space-y-2 text-sm">
              {todos.map((t) => (
                <li key={t.text}>
                  <Link href={t.href} className="text-gray-800 hover:text-[#1E6B34] hover:underline">
                    • {t.text}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </>
  );
}
