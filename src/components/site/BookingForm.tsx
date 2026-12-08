"use client";

import { startTransition, useActionState } from "react";
import { createBooking, type BookingState } from "@/app/(site)/actions";
import { trackEvent } from "@/components/scripts/FacebookPixel";

const fieldClass =
  "block h-[52px] w-full min-w-0 rounded-xl border border-rule bg-mist px-3.5 text-[15px] text-ink focus:border-leaf focus:outline-none focus:ring-2 focus:ring-leaf/25";
const labelClass = "block text-[13px] font-semibold text-ink-muted";

function SendButton({ pending }: { pending: boolean }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="h-[52px] w-full whitespace-nowrap rounded-xl bg-night px-6 text-base font-bold text-on-night transition-colors hover:bg-night-2 disabled:cursor-wait disabled:opacity-70"
    >
      {pending ? "Đang gửi…" : "Giữ chỗ"}
    </button>
  );
}

export function BookingForm({ routeOptions, phone, phoneDisplay }: { routeOptions: string[]; phone: string; phoneDisplay: string }) {
  const [state, dispatch, pending] = useActionState<BookingState, FormData>(async (prev, fd) => {
    const result = await createBooking(prev, fd);
    if (result?.ok) trackEvent("Booking_Submit");
    return result;
  }, null);

  if (state?.ok) {
    return (
      <div role="status" className="rounded-3xl bg-white p-6 text-ink shadow-[0_24px_60px_rgba(8,28,18,0.18)] sm:p-8">
        <p className="text-xl font-bold">Đã nhận yêu cầu giữ chỗ.</p>
        <p className="mt-1 text-ink-muted">LimoGreen sẽ gọi lại để xác nhận giờ đón. Cần gấp thì gọi ngay:</p>
        <a href={`tel:${phone}`} className="mt-4 inline-flex min-h-12 items-center rounded-full bg-leaf px-6 font-bold text-white">
          {phoneDisplay}
        </a>
      </div>
    );
  }

  return (
    <form
      // Gửi qua onSubmit để khi báo lỗi, các ô khách đã nhập không bị xóa.
      onSubmit={(e) => {
        e.preventDefault();
        if (pending) return;
        const fd = new FormData(e.currentTarget);
        startTransition(() => dispatch(fd));
      }}
      aria-label="Giữ chỗ nhanh"
      className="grid gap-4 rounded-3xl bg-white p-5 text-ink shadow-[0_24px_60px_rgba(8,28,18,0.18)] sm:grid-cols-2 sm:p-6 lg:grid-cols-3 lg:items-end xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1.4fr)_minmax(0,1.05fr)_minmax(0,0.6fr)_minmax(0,1fr)_minmax(0,0.8fr)]"
    >
      <div className="space-y-1.5">
        <label htmlFor="bk-route" className={labelClass}>Chiều đi</label>
        <select id="bk-route" name="route" required className={fieldClass}>
          {routeOptions.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </div>
      <div className="space-y-1.5">
        <label htmlFor="bk-pickup" className={labelClass}>Điểm đón</label>
        <input id="bk-pickup" name="pickup" required minLength={3} placeholder="Số nhà, đường hoặc sân bay" className={fieldClass} />
      </div>
      <div className="space-y-1.5">
        <label htmlFor="bk-time" className={labelClass}>Ngày, giờ đón</label>
        <input id="bk-time" name="pickupTime" type="datetime-local" className={fieldClass} />
      </div>
      <div className="space-y-1.5">
        <label htmlFor="bk-pax" className={labelClass}>Số khách</label>
        <select id="bk-pax" name="passengers" className={fieldClass}>
          {[1, 2, 3, 4].map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
      </div>
      <div className="space-y-1.5">
        <label htmlFor="bk-phone" className={labelClass}>Số điện thoại</label>
        <input id="bk-phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="09…" className={fieldClass} />
      </div>
      {/* bẫy bot, người dùng không thấy */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <SendButton pending={pending} />
      {state?.error && (
        <p role="alert" className="text-sm font-medium text-red-700 sm:col-span-2 lg:col-span-3 xl:col-span-6">
          {state.error}
        </p>
      )}
    </form>
  );
}
