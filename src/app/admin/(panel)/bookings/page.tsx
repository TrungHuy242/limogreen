import { desc } from "drizzle-orm";
import { ActionForm, SubmitButton } from "@/components/admin/ActionForm";
import { PageTitle, inputClass } from "@/components/admin/Field";
import { db } from "@/db/client";
import { BOOKING_STATUSES, bookings } from "@/db/schema";
import { BOOKING_STATUS_LABELS } from "@/lib/content";
import { requireAdmin } from "@/lib/dal";
import { deleteBooking, updateBookingStatus } from "../../actions";

const STATUS_STYLE = {
  new: "bg-amber-100 text-amber-900",
  called: "bg-sky-100 text-sky-900",
  done: "bg-emerald-100 text-emerald-900",
  cancelled: "bg-gray-100 text-gray-600",
} as const;

export default async function BookingsPage() {
  await requireAdmin();
  const list = db.select().from(bookings).orderBy(desc(bookings.createdAt)).limit(200).all();

  return (
    <>
      <PageTitle description="Khách gửi từ form trên trang web. Bấm số điện thoại để gọi lại.">Yêu cầu đặt xe</PageTitle>
      {list.length === 0 && <p className="text-sm text-gray-600">Chưa có yêu cầu nào.</p>}
      <ul className="space-y-3">
        {list.map((b) => (
          <li key={b.id} className="rounded-xl border border-gray-200 bg-white p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <p className="font-bold">{b.route}</p>
                <p className="text-sm text-gray-700">
                  Đón: {b.pickup}
                  {b.pickupTime && <> · {b.pickupTime}</>} · {b.passengers} khách
                </p>
                <p className="text-sm">
                  {b.name && <span className="text-gray-700">{b.name} · </span>}
                  <a href={`tel:${b.phone}`} className="font-bold text-[#1E6B34]">
                    {b.phone}
                  </a>
                </p>
                {b.note && <p className="text-sm text-gray-600">Ghi chú: {b.note}</p>}
                <p className="text-xs text-gray-500">{b.createdAt.toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })}</p>
              </div>
              <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLE[b.status]}`}>
                {BOOKING_STATUS_LABELS[b.status]}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap items-start gap-2">
              <ActionForm action={updateBookingStatus} className="flex flex-wrap items-center gap-2">
                <input type="hidden" name="id" value={b.id} />
                <select name="status" defaultValue={b.status} aria-label="Trạng thái" className={`${inputClass} w-auto`}>
                  {BOOKING_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {BOOKING_STATUS_LABELS[s]}
                    </option>
                  ))}
                </select>
                <SubmitButton variant="ghost">Cập nhật</SubmitButton>
              </ActionForm>
              <ActionForm action={deleteBooking} confirm="Xóa yêu cầu này?">
                <input type="hidden" name="id" value={b.id} />
                <SubmitButton variant="danger">Xóa</SubmitButton>
              </ActionForm>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
