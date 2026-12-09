"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

const WEEKDAYS_VI = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"] as const;
const DAY_SHORT_VI = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"] as const;

interface DatePickerViProps {
  id: string;
  labelId: string;
  value: string; // YYYY-MM-DD
  minDate: string; // YYYY-MM-DD (Vietnam today)
  onChange: (isoDate: string) => void;
  invalid?: boolean;
  describedBy?: string;
}

function parseIso(iso: string): { y: number; m: number; d: number } | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  return { y: Number(m[1]), m: Number(m[2]), d: Number(m[3]) };
}

function toIso(y: number, m: number, d: number): string {
  return `${String(y).padStart(4, "0")}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

function addDays(iso: string, delta: number): string {
  const p = parseIso(iso);
  if (!p) return iso;
  const dt = new Date(Date.UTC(p.y, p.m - 1, p.d + delta));
  return toIso(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
}

export function formatDateDisplayVi(iso: string, todayIso?: string): string {
  const p = parseIso(iso);
  if (!p) return "Chọn ngày đi";
  const ddmm = `${String(p.d).padStart(2, "0")}/${String(p.m).padStart(2, "0")}/${p.y}`;
  if (todayIso) {
    if (iso === todayIso) return `${ddmm} (Hôm nay)`;
    if (iso === addDays(todayIso, 1)) return `${ddmm} (Ngày mai)`;
  }
  const dow = new Date(Date.UTC(p.y, p.m - 1, p.d)).getUTCDay();
  return `${ddmm} (${DAY_SHORT_VI[dow]})`;
}

export function formatDateTriggerVi(iso: string, todayIso?: string): string {
  const p = parseIso(iso);
  if (!p) return "Chọn ngày đi";
  const dd = String(p.d).padStart(2, "0");
  const mm = String(p.m).padStart(2, "0");
  if (todayIso) {
    if (iso === todayIso) return `${dd}/${mm} · Hôm nay`;
    if (iso === addDays(todayIso, 1)) return `${dd}/${mm} · Ngày mai`;
  }
  const dow = new Date(Date.UTC(p.y, p.m - 1, p.d)).getUTCDay();
  return `${dd}/${mm}/${p.y} (${DAY_SHORT_VI[dow]})`;
}

export function DatePickerVi({
  id,
  labelId,
  value,
  minDate,
  onChange,
  invalid,
  describedBy,
}: DatePickerViProps) {
  const [open, setOpen] = useState(false);
  const dialogId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const initialAnchor = parseIso(value) || parseIso(minDate) || { y: 2026, m: 12, d: 9 };
  const [viewYear, setViewYear] = useState(initialAnchor.y);
  const [viewMonth, setViewMonth] = useState(initialAnchor.m); // 1..12

  // Mở lịch: nhảy về tháng của ngày đang chọn (làm lúc mở, không trong effect).
  const openCalendar = () => {
    const anchor = parseIso(value) || parseIso(minDate);
    if (anchor) {
      setViewYear(anchor.y);
      setViewMonth(anchor.m);
    }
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

  const minParsed = parseIso(minDate);
  const canGoPrev =
    !minParsed ||
    viewYear > minParsed.y ||
    (viewYear === minParsed.y && viewMonth > minParsed.m);

  const cells = useMemo(() => {
    const firstDow = new Date(Date.UTC(viewYear, viewMonth - 1, 1)).getUTCDay(); // 0=Sun..6=Sat
    const mondayOffset = (firstDow + 6) % 7; // 0=Mon..6=Sun
    const daysInMonth = new Date(Date.UTC(viewYear, viewMonth, 0)).getUTCDate();

    const list: ({ iso: string; day: number; disabled: boolean } | null)[] = [];
    for (let i = 0; i < mondayOffset; i++) list.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = toIso(viewYear, viewMonth, d);
      list.push({
        iso,
        day: d,
        disabled: Boolean(minDate && iso < minDate),
      });
    }
    return list;
  }, [viewYear, viewMonth, minDate]);

  const shiftMonth = (delta: number) => {
    const dt = new Date(Date.UTC(viewYear, viewMonth - 1 + delta, 1));
    setViewYear(dt.getUTCFullYear());
    setViewMonth(dt.getUTCMonth() + 1);
  };

  const pick = (iso: string) => {
    onChange(iso);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const quickChoices = minDate
    ? [
        { label: "Hôm nay", iso: minDate },
        { label: "Ngày mai", iso: addDays(minDate, 1) },
        { label: "Ngày kia", iso: addDays(minDate, 2) },
      ]
    : [];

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
        data-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onClick={() => (open ? setOpen(false) : openCalendar())}
        className="field-control flex items-center justify-between gap-2 px-3.5 text-left tabular-nums"
      >
        <span className="flex items-center gap-2 min-w-0 truncate">
          <CalendarDays className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
          <span className={value ? "font-medium text-ink truncate" : "text-muted truncate"}>
            {value ? formatDateTriggerVi(value, minDate) : "Chọn ngày đi"}
          </span>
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
          aria-label="Chọn ngày khởi hành"
          className="field-popover absolute left-0 mt-1.5 w-[min(312px,calc(100vw-2.5rem))] p-3.5"
        >
          {/* Chọn nhanh 1 chạm */}
          {quickChoices.length > 0 && (
            <div className="grid grid-cols-3 gap-1.5 pb-3 mb-3 border-b border-rule-2">
              {quickChoices.map((q) => {
                const active = value === q.iso;
                return (
                  <button
                    key={q.label}
                    type="button"
                    onClick={() => pick(q.iso)}
                    className={`min-h-[36px] px-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors border ${
                      active
                        ? "bg-accent text-accent-ink border-accent"
                        : "bg-paper-2 text-ink border-rule-2 hover:bg-paper-3"
                    }`}
                  >
                    {q.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Điều hướng tháng */}
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <button
              type="button"
              disabled={!canGoPrev}
              onClick={() => shiftMonth(-1)}
              aria-label="Tháng trước"
              className="w-9 h-9 rounded-lg border border-rule-2 bg-paper hover:bg-paper-2 disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center text-ink transition-colors"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <span className="text-sm font-bold text-ink tabular-nums">
              Tháng {viewMonth}, {viewYear}
            </span>
            <button
              type="button"
              onClick={() => shiftMonth(1)}
              aria-label="Tháng sau"
              className="w-9 h-9 rounded-lg border border-rule-2 bg-paper hover:bg-paper-2 inline-flex items-center justify-center text-ink transition-colors"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Hàng thứ trong tuần */}
          <div className="grid grid-cols-7 gap-1 text-center mb-1">
            {WEEKDAYS_VI.map((w) => (
              <span key={w} className="text-xs font-semibold text-muted py-1">
                {w}
              </span>
            ))}
          </div>

          {/* Lưới ngày */}
          <div className="grid grid-cols-7 gap-1 text-center">
            {cells.map((cell, idx) => {
              if (!cell) {
                return <span key={`empty-${idx}`} className="h-9" aria-hidden="true" />;
              }
              const isSelected = value === cell.iso;
              const isToday = minDate === cell.iso;
              return (
                <button
                  key={cell.iso}
                  type="button"
                  disabled={cell.disabled}
                  aria-label={`Ngày ${cell.day} tháng ${viewMonth} năm ${viewYear}`}
                  aria-pressed={isSelected}
                  onClick={() => pick(cell.iso)}
                  className={`h-9 rounded-lg text-sm tabular-nums transition-colors inline-flex items-center justify-center ${
                    isSelected
                      ? "bg-accent text-accent-ink font-bold"
                      : cell.disabled
                        ? "text-muted opacity-35 cursor-not-allowed"
                        : isToday
                          ? "bg-paper-3 text-accent font-bold border border-accent"
                          : "text-ink hover:bg-paper-2 font-medium"
                  }`}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
