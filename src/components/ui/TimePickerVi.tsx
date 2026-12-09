"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { Clock, ChevronDown, Check } from "lucide-react";

const TIME_GROUPS = [
  {
    id: "morning",
    label: "Sáng",
    slots: [
      "05:00", "05:30", "06:00", "06:30", "07:00", "07:30",
      "08:00", "08:30", "09:00", "09:30", "10:00", "10:30",
      "11:00", "11:30",
    ],
  },
  {
    id: "afternoon",
    label: "Chiều",
    slots: [
      "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
      "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
    ],
  },
  {
    id: "evening",
    label: "Tối",
    slots: [
      "18:00", "18:30", "19:00", "19:30", "20:00", "20:30",
      "21:00", "21:30", "22:00", "22:30", "23:00", "23:30",
    ],
  },
  {
    id: "night",
    label: "Đêm",
    slots: [
      "00:00", "00:30", "01:00", "01:30", "02:00", "02:30",
      "03:00", "03:30", "04:00", "04:30",
    ],
  },
] as const;

export const ASAP_TIME_VALUE = "Đi ngay";
export const FLEX_TIME_VALUE = "Linh hoạt";

type PeriodId = (typeof TIME_GROUPS)[number]["id"];

interface TimePickerViProps {
  id: string;
  labelId: string;
  value: string;
  isToday: boolean;
  onChange: (time: string) => void;
}

export function TimePickerVi({
  id,
  labelId,
  value,
  isToday,
  onChange,
}: TimePickerViProps) {
  const [open, setOpen] = useState(false);
  const [period, setPeriod] = useState<PeriodId>("morning");
  const dialogId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Mở bảng giờ: chuyển sang buổi chứa giờ đang chọn (làm lúc mở, không trong effect).
  const openPicker = () => {
    const found = TIME_GROUPS.find((g) => (g.slots as readonly string[]).includes(value));
    if (found) setPeriod(found.id);
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;

    const onOutside = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", onOutside);
    document.addEventListener("touchstart", onOutside, { passive: true });
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("touchstart", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const activeGroup = TIME_GROUPS.find((g) => g.id === period) ?? TIME_GROUPS[0];
  const quickPresetValue = isToday ? ASAP_TIME_VALUE : FLEX_TIME_VALUE;
  const quickPresetTitle = isToday ? "Đi ngay (sớm nhất)" : "Linh hoạt trong ngày";
  const quickPresetDesc = isToday
    ? "Sắp chuyến gần nhất đón bạn"
    : "Điều phối viên gọi chốt giờ đón phù hợp";

  const displayLabel = value || quickPresetValue;

  const pick = (v: string) => {
    onChange(v);
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={dialogId}
        aria-labelledby={labelId}
        onClick={() => (open ? setOpen(false) : openPicker())}
        className="field-control flex items-center justify-between gap-1.5 px-2.5 text-left text-[15px] tabular-nums"
      >
        <span className="flex items-center gap-1.5 min-w-0 truncate">
          <Clock className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
          <span className="font-medium text-ink truncate">{displayLabel}</span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`w-4 h-4 text-muted shrink-0 transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          id={dialogId}
          role="dialog"
          aria-label="Chọn giờ đón dự kiến"
          className="field-popover absolute left-0 sm:right-0 sm:left-auto lg:left-0 lg:right-auto mt-1.5 w-[min(308px,calc(100vw-2.5rem))] p-3.5"
        >
          {/* Tùy chọn nhanh phù hợp theo ngày (Hôm nay -> Đi ngay; Ngày khác -> Linh hoạt) */}
          <button
            type="button"
            onClick={() => pick(quickPresetValue)}
            className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-left transition-colors border mb-3 ${
              value === quickPresetValue
                ? "bg-paper-3 border-accent text-ink"
                : "bg-paper-2 border-rule-2 text-ink hover:bg-paper-3"
            }`}
          >
            <div>
              <span className="block text-sm font-bold text-accent">{quickPresetTitle}</span>
              <span className="block text-xs text-muted">{quickPresetDesc}</span>
            </div>
            {value === quickPresetValue && (
              <Check className="w-4 h-4 text-accent shrink-0" strokeWidth={2.25} aria-hidden="true" />
            )}
          </button>

          {/* 4 tab khung giờ phục vụ 24/7 */}
          <div
            role="tablist"
            aria-label="Khung giờ trong ngày"
            className="grid grid-cols-4 gap-1 p-1 rounded-lg bg-paper-2 border border-rule-2 mb-3"
          >
            {TIME_GROUPS.map((g) => {
              const selected = g.id === period;
              return (
                <button
                  key={g.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setPeriod(g.id)}
                  className={`min-h-[34px] rounded-md text-xs font-semibold whitespace-nowrap transition-colors ${
                    selected
                      ? "bg-surface text-accent border border-rule-2"
                      : "text-muted hover:text-ink border border-transparent"
                  }`}
                >
                  {g.label}
                </button>
              );
            })}
          </div>

          {/* Lưới khung giờ (hiển thị đủ toàn bộ khung của buổi, không khuất 11:00 / 11:30) */}
          <div className="grid grid-cols-3 gap-1.5">
            {activeGroup.slots.map((slot) => {
              const selected = value === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => pick(slot)}
                  className={`min-h-[36px] rounded-lg text-sm font-semibold tabular-nums transition-colors border ${
                    selected
                      ? "bg-accent text-accent-ink border-accent"
                      : "bg-paper text-ink border-rule-2 hover:bg-paper-2"
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
