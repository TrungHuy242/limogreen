"use client";

import React, { useEffect, useState } from "react";
import {
  Send,
  CheckCircle2,
  Loader2,
  AlertCircle,
  ArrowLeftRight,
  Phone,
  MapPin,
  Users,
} from "lucide-react";
import { SelectMenu, type SelectOption } from "@/components/ui/SelectMenu";
import { DatePickerVi, formatDateDisplayVi } from "@/components/ui/DatePickerVi";
import { TimePickerVi, ASAP_TIME_VALUE, FLEX_TIME_VALUE } from "@/components/ui/TimePickerVi";

const PASSENGER_OPTIONS: SelectOption<number>[] = [1, 2, 3, 4, 5, 6, 7].map((n) => ({
  value: n,
  label: `${n} khách`,
  description: n >= 5 ? "Phù hợp đi nhóm / bao xe 7 chỗ" : undefined,
}));

const PICKUP_PLACEHOLDERS: Record<string, string> = {
  "Đà Nẵng": "Sân bay, Bến xe, hoặc số nhà...",
  "Huế": "Sân bay Phú Bài, hoặc số nhà...",
  "Quảng Trị": "Đông Hà, TX Quảng Trị, hoặc số nhà...",
};

interface FormData {
  name: string;
  phone: string;
  from: string;
  to: string;
  pickupAddress: string;
  date: string;
  pickupTime: string;
  passengers: number;
}

type FormStatus = "idle" | "loading" | "success" | "error";

function initialForm(locations: SelectOption<string>[], today: string): FormData {
  return {
    name: "",
    phone: "",
    from: locations[0]?.value ?? "",
    to: locations[locations.length - 1]?.value ?? "",
    pickupAddress: "",
    date: today,
    pickupTime: ASAP_TIME_VALUE,
    passengers: 1,
  };
}

export const BookingForm = ({
  locations,
  today,
  phone,
  phoneDisplay,
}: {
  /** Các điểm đón lấy từ admin (Điểm đón) */
  locations: { city: string; areas: string }[];
  /** Ngày hôm nay theo giờ Việt Nam, tính ở server (YYYY-MM-DD) */
  today: string;
  phone: string;
  phoneDisplay: string;
}) => {
  const LOCATION_OPTIONS: SelectOption<string>[] = locations.map((l) => ({
    value: l.city,
    label: l.city,
    description: l.areas,
  }));
  const [form, setForm] = useState<FormData>(() => initialForm(LOCATION_OPTIONS, today));
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");
  const [submittedTrip, setSubmittedTrip] = useState<FormData | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);

  // Lắng nghe sự kiện chọn nhanh tuyến từ Header menu thả xuống
  useEffect(() => {
    const onSelectRoute = (e: Event) => {
      const detail = (e as CustomEvent<{ from: string; to: string }>).detail;
      if (!detail?.from || !detail?.to) return;
      setStatus("idle");
      setMessage("");
      setForm((prev) => ({
        ...prev,
        from: detail.from,
        to: detail.to,
      }));
      setErrors((prev) => {
        if (!prev.to) return prev;
        const next = { ...prev };
        delete next.to;
        return next;
      });
      setTimeout(() => {
        document.getElementById("booking-pickupAddress")?.focus();
      }, 280);
    };

    window.addEventListener("limogreen:select-route", onSelectRoute);
    return () => window.removeEventListener("limogreen:select-route", onSelectRoute);
  }, []);

  const validateField = (key: keyof FormData, current: FormData): string | undefined => {
    if (key === "to" && current.from === current.to) {
      return "Điểm đến phải khác điểm đi.";
    }
    if (key === "pickupAddress") {
      if (!current.pickupAddress.trim() || current.pickupAddress.trim().length < 4) {
        return "Nhập địa chỉ hoặc điểm đón cụ thể (tối thiểu 4 ký tự).";
      }
    }
    if (key === "date" && !current.date) {
      return "Vui lòng chọn ngày đi.";
    }
    if (key === "name") {
      if (!current.name.trim() || current.name.trim().length < 2) {
        return "Nhập họ tên tối thiểu 2 ký tự.";
      }
    }
    if (key === "phone") {
      const cleanPhone = current.phone.replace(/[\s\-.]/g, "");
      if (!cleanPhone || !/^0\d{9}$/.test(cleanPhone)) {
        return "Số điện thoại gồm 10 chữ số, bắt đầu bằng 0.";
      }
    }
    return undefined;
  };

  const validate = (): boolean => {
    const keys: (keyof FormData)[] = ["to", "pickupAddress", "date", "name", "phone"];
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    for (const k of keys) {
      const err = validateField(k, form);
      if (err) newErrors[k] = err;
    }

    setErrors(newErrors);
    setTouched({ to: true, pickupAddress: true, date: true, name: true, phone: true });
    setSubmitAttempted(true);

    const firstInvalidKey = keys.find((k) => Boolean(newErrors[k]));
    if (firstInvalidKey) {
      document.getElementById(`booking-${firstInvalidKey}`)?.focus();
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok && data.ok) {
        setSubmittedTrip({ ...form });
        setStatus("success");
        setMessage(
          data.message || "Điều phối viên sẽ gọi xác nhận điểm đón trong ít phút."
        );
      } else {
        setStatus("error");
        setMessage(data.error || "Chưa gửi được yêu cầu. Vui lòng thử lại.");
      }
    } catch {
      setStatus("error");
      setMessage(
        `Mất kết nối mạng. Dữ liệu bạn nhập vẫn được giữ nguyên — hãy thử lại hoặc gọi trực tiếp ${phoneDisplay}.`
      );
    }
  };

  const update = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    let nextSnapshot: FormData | null = null;
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "from" && value === prev.to) {
        const fallbackTo = LOCATION_OPTIONS.find((loc) => loc.value !== value)?.value;
        if (fallbackTo) {
          next.to = fallbackTo;
        }
      }
      if (key === "date" && today) {
        const pickingToday = value === today;
        if (!pickingToday && prev.pickupTime === ASAP_TIME_VALUE) {
          next.pickupTime = FLEX_TIME_VALUE;
        } else if (pickingToday && prev.pickupTime === FLEX_TIME_VALUE) {
          next.pickupTime = ASAP_TIME_VALUE;
        }
      }
      nextSnapshot = next;
      return next;
    });

    setErrors((prev) => {
      if (!prev[key] && !touched[key] && !(key === "from" && prev.to)) return prev;
      const next = { ...prev };
      if (nextSnapshot && touched[key]) {
        const err = validateField(key, nextSnapshot);
        if (err) next[key] = err;
        else delete next[key];
      } else {
        delete next[key];
      }
      if (key === "from") delete next.to;
      return next;
    });
  };

  const handleBlur = (key: keyof FormData) => {
    const rawValue = form[key];
    const hasContent = typeof rawValue === "string" ? rawValue.trim().length > 0 : Boolean(rawValue);
    if (!hasContent && !submitAttempted) return;
    setTouched((prev) => ({ ...prev, [key]: true }));
    const err = validateField(key, form);
    setErrors((prev) => {
      const next = { ...prev };
      if (err) next[key] = err;
      else delete next[key];
      return next;
    });
  };

  const swapRoute = () => {
    setForm((prev) => ({ ...prev, from: prev.to, to: prev.from }));
    setErrors((prev) => {
      if (!prev.to) return prev;
      const next = { ...prev };
      delete next.to;
      return next;
    });
  };

  const resetForNewTrip = () => {
    setStatus("idle");
    setMessage("");
    setSubmittedTrip(null);
    setForm(initialForm(LOCATION_OPTIONS, today));
    setErrors({});
    setTouched({});
    setSubmitAttempted(false);
  };

  const destinationOptions = LOCATION_OPTIONS.filter((loc) => loc.value !== form.from);

  if (status === "success" && submittedTrip) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-surface editorial-card rounded-2xl border border-rule p-6 sm:p-8 max-w-2xl mx-auto"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2 className="w-7 h-7 text-accent shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex-1">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
              Đã nhận yêu cầu đặt xe
            </h2>
            <p className="text-ink-2 mt-1.5 leading-relaxed">{message}</p>
          </div>
        </div>

        <dl className="mt-6 pt-5 border-t border-rule grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-muted">Tuyến đường</dt>
            <dd className="font-bold text-ink mt-0.5">
              {submittedTrip.from} – {submittedTrip.to}
            </dd>
          </div>
          <div>
            <dt className="text-muted">Ngày &amp; giờ đón</dt>
            <dd className="font-bold text-ink mt-0.5 tabular-nums">
              {formatDateDisplayVi(submittedTrip.date, today)} — {submittedTrip.pickupTime}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-muted">Nơi đón cụ thể</dt>
            <dd className="font-bold text-ink mt-0.5">{submittedTrip.pickupAddress}</dd>
          </div>
          <div>
            <dt className="text-muted">Hành khách</dt>
            <dd className="font-bold text-ink mt-0.5">
              {submittedTrip.name} ({submittedTrip.passengers} khách)
            </dd>
          </div>
          <div>
            <dt className="text-muted">Số điện thoại liên hệ</dt>
            <dd className="font-bold text-ink mt-0.5 tabular-nums">{submittedTrip.phone}</dd>
          </div>
        </dl>

        <div className="mt-6 pt-5 border-t border-rule flex flex-col sm:flex-row gap-3">
          <a
            href={`tel:${phone}`}
            className="flex-1 min-h-[48px] px-5 py-3 rounded-xl bg-accent hover:bg-accent-hover text-accent-ink font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap tabular-nums"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            Gọi {phoneDisplay}
          </a>
          <button
            type="button"
            onClick={resetForNewTrip}
            className="flex-1 min-h-[48px] px-5 py-3 rounded-xl border border-rule bg-paper hover:bg-paper-2 text-ink font-semibold text-sm whitespace-nowrap transition-colors"
          >
            Đặt thêm chuyến khác
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-surface editorial-card rounded-2xl border border-rule p-5 sm:px-7 sm:py-5 max-w-5xl mx-auto"
      noValidate
    >
      {/* Đầu khung đặt xe: Tiêu đề + tóm tắt tuyến đang chọn + nút đảo chiều */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 mb-4 border-b border-rule-2">
        <div>
          <h2 className="font-display text-[22px] sm:text-[28px] font-semibold text-ink tracking-tight leading-tight">
            Đặt chuyến trực tuyến
          </h2>
          <p className="text-xs sm:text-sm text-muted mt-1">
            Chọn tuyến, thời gian và nơi đón cụ thể để tài xế sắp xe đón tận cửa.
          </p>
        </div>

        <button
          type="button"
          onClick={swapRoute}
          aria-label="Đảo chiều điểm đi và điểm đến"
          className="min-h-[40px] px-3.5 py-2 rounded-xl border border-rule bg-paper-2 hover:bg-paper-3 active:translate-y-px text-accent inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap transition-colors shrink-0"
        >
          <ArrowLeftRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          Đảo chiều
        </button>
      </div>

      {/* Hàng 1: Điểm đi · Điểm đến · Nơi đón cụ thể */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-x-4 gap-y-4 lg:gap-y-3">
        <div className="lg:col-span-3">
          <span
            id="booking-from-label"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            Điểm đi
          </span>
          <SelectMenu
            id="booking-from"
            labelId="booking-from-label"
            value={form.from}
            options={LOCATION_OPTIONS}
            onChange={(val) => update("from", val)}
            leadingIcon={<MapPin className="w-4 h-4" />}
          />
          <p className="min-h-[1.25rem] mt-1 text-xs text-muted" aria-hidden="true" />
        </div>

        <div className="lg:col-span-3">
          <span
            id="booking-to-label"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            Điểm đến
          </span>
          <SelectMenu
            id="booking-to"
            labelId="booking-to-label"
            value={form.to}
            options={destinationOptions}
            onChange={(val) => update("to", val)}
            leadingIcon={<MapPin className="w-4 h-4" />}
            invalid={Boolean(errors.to)}
            describedBy={errors.to ? "booking-to-error" : undefined}
          />
          <div className="min-h-[1.25rem] mt-1">
            {errors.to && (
              <p
                id="booking-to-error"
                className="text-error text-xs font-medium flex items-center gap-1"
              >
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                {errors.to}
              </p>
            )}
          </div>
        </div>

        <div className="sm:col-span-2 lg:col-span-6">
          <label
            htmlFor="booking-pickupAddress"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            Nơi đón cụ thể tại {form.from}{" "}
            <span className="text-error" aria-hidden="true">
              *
            </span>
          </label>
          <div className="relative">
            <MapPin
              className="w-4 h-4 text-accent pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              id="booking-pickupAddress"
              name="pickupAddress"
              type="text"
              required
              aria-required="true"
              autoComplete="street-address"
              value={form.pickupAddress}
              onChange={(e) => update("pickupAddress", e.target.value)}
              onBlur={() => handleBlur("pickupAddress")}
              placeholder={PICKUP_PLACEHOLDERS[form.from] || "Số nhà, tên đường, điểm hẹn..."}
              aria-invalid={Boolean(errors.pickupAddress)}
              aria-describedby={errors.pickupAddress ? "booking-pickupAddress-error" : undefined}
              className="field-control pl-10 pr-3.5 placeholder:text-muted"
            />
          </div>
          <div className="min-h-[1.25rem] mt-1.5">
            {errors.pickupAddress ? (
              <p
                id="booking-pickupAddress-error"
                className="text-error text-xs font-medium flex items-center gap-1"
              >
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                {errors.pickupAddress}
              </p>
            ) : (
              <p className="text-xs text-muted leading-snug">
                Ghi rõ số nhà, tên đường, khách sạn hoặc cổng sân bay để tài xế đón chính xác.
              </p>
            )}
          </div>
        </div>

        {/* Hàng 2: Ngày đi (3) · Giờ đón (2) · Số khách (2) · Họ tên (3) · SĐT (2) */}
        <div className="lg:col-span-3">
          <span
            id="booking-date-label"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            Ngày đi
          </span>
          <DatePickerVi
            id="booking-date"
            labelId="booking-date-label"
            value={form.date}
            minDate={today}
            onChange={(iso) => update("date", iso)}
            invalid={Boolean(errors.date)}
            describedBy={errors.date ? "booking-date-error" : undefined}
          />
          <div className="min-h-[1.25rem] mt-1">
            {errors.date && (
              <p
                id="booking-date-error"
                className="text-error text-xs font-medium flex items-center gap-1"
              >
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                {errors.date}
              </p>
            )}
          </div>
        </div>

        <div className="lg:col-span-2">
          <span
            id="booking-pickupTime-label"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            Giờ đón
          </span>
          <TimePickerVi
            id="booking-pickupTime"
            labelId="booking-pickupTime-label"
            value={form.pickupTime}
            isToday={!today || form.date === today}
            onChange={(t) => update("pickupTime", t)}
          />
          <p className="min-h-[1.25rem] mt-1 text-xs text-muted" aria-hidden="true" />
        </div>

        <div className="lg:col-span-2">
          <span
            id="booking-passengers-label"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            Số khách
          </span>
          <SelectMenu
            id="booking-passengers"
            labelId="booking-passengers-label"
            value={form.passengers}
            options={PASSENGER_OPTIONS}
            onChange={(val) => update("passengers", val)}
            leadingIcon={<Users className="w-4 h-4" />}
            tabular
          />
          <p className="min-h-[1.25rem] mt-1 text-xs text-muted" aria-hidden="true" />
        </div>

        <div className="lg:col-span-3">
          <label htmlFor="booking-name" className="block text-sm font-semibold text-ink mb-1.5">
            Họ và tên{" "}
            <span className="text-error" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="booking-name"
            name="name"
            type="text"
            required
            aria-required="true"
            autoComplete="name"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            onBlur={() => handleBlur("name")}
            placeholder="Nguyễn Văn A"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "booking-name-error" : undefined}
            className="field-control px-3.5 placeholder:text-muted"
          />
          <div className="min-h-[1.25rem] mt-1">
            {errors.name && (
              <p
                id="booking-name-error"
                className="text-error text-xs font-medium flex items-center gap-1"
              >
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                {errors.name}
              </p>
            )}
          </div>
        </div>

        <div className="sm:col-span-2 lg:col-span-2">
          <label htmlFor="booking-phone" className="block text-sm font-semibold text-ink mb-1.5">
            Số điện thoại{" "}
            <span className="text-error" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="booking-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            aria-required="true"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            onBlur={() => handleBlur("phone")}
            placeholder="0905 123 456"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "booking-phone-error" : undefined}
            className="field-control px-3.5 tabular-nums placeholder:text-muted"
          />
          <div className="min-h-[1.25rem] mt-1">
            {errors.phone && (
              <p
                id="booking-phone-error"
                className="text-error text-xs font-medium flex items-center gap-1"
              >
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                {errors.phone}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Lỗi API */}
      {status === "error" && message && (
        <div
          role="alert"
          className="mt-3 bg-error-bg text-error border border-error-rule rounded-xl px-4 py-3 text-sm flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-medium">{message}</p>
            <a
              href={`tel:${phone}`}
              className="inline-flex items-center gap-1.5 mt-1.5 font-bold underline underline-offset-2 text-ink whitespace-nowrap tabular-nums"
            >
              Gọi trực tiếp: {phoneDisplay}
            </a>
          </div>
        </div>
      )}

      {/* Hàng nút gửi + hỗ trợ nhanh */}
      <div className="mt-2 pt-3.5 border-t border-rule-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          type="submit"
          disabled={status === "loading"}
          aria-disabled={status === "loading"}
          className="sm:min-w-[240px] min-h-[48px] bg-accent hover:bg-accent-hover active:translate-y-px text-accent-ink font-semibold px-6 py-3 rounded-xl transition-colors disabled:opacity-55 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 text-base whitespace-nowrap"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
              Đang gửi yêu cầu...
            </>
          ) : (
            <>
              <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
              Gửi yêu cầu đặt xe
            </>
          )}
        </button>

        <p className="text-sm text-muted text-center sm:text-right">
          Cần đi gấp? Gọi trực tiếp{" "}
          <a
            href={`tel:${phone}`}
            className="inline-flex items-center min-h-[36px] px-1 font-bold text-accent underline underline-offset-2 hover:text-accent-hover whitespace-nowrap tabular-nums"
          >
            {phoneDisplay}
          </a>
        </p>
      </div>
    </form>
  );
};
