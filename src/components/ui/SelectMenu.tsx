"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export interface SelectOption<T extends string | number = string> {
  value: T;
  label: string;
  description?: string;
}

interface SelectMenuProps<T extends string | number> {
  id: string;
  labelId: string;
  value: T;
  options: SelectOption<T>[];
  onChange: (value: T) => void;
  leadingIcon?: React.ReactNode;
  invalid?: boolean;
  describedBy?: string;
  disabled?: boolean;
  tabular?: boolean;
}

export function SelectMenu<T extends string | number>({
  id,
  labelId,
  value,
  options,
  onChange,
  leadingIcon,
  invalid,
  describedBy,
  disabled,
  tabular,
}: SelectMenuProps<T>) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listboxId = useId();

  const selectedIndex = Math.max(
    0,
    options.findIndex((o) => o.value === value)
  );
  const selected = options[selectedIndex] ?? options[0];

  // Mở menu: đặt mục đang chọn làm mục được tô sáng (làm lúc mở, không trong effect).
  const openMenu = () => {
    setActiveIndex(selectedIndex);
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
        buttonRef.current?.focus();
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

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) {
        openMenu();
      } else {
        setActiveIndex((prev) => (prev + 1) % options.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        openMenu();
      } else {
        setActiveIndex((prev) => (prev - 1 + options.length) % options.length);
      }
    } else if (e.key === "Home" && open) {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === "End" && open) {
      e.preventDefault();
      setActiveIndex(options.length - 1);
    } else if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      const chosen = options[activeIndex];
      if (chosen) {
        onChange(chosen.value);
      }
      setOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={buttonRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-labelledby={labelId}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        disabled={disabled}
        onClick={() => !disabled && (open ? setOpen(false) : openMenu())}
        onKeyDown={handleKeyDown}
        className={`field-control flex items-center justify-between gap-2 px-3.5 text-left ${
          tabular ? "tabular-nums" : ""
        }`}
      >
        <span className="flex items-center gap-2 min-w-0 truncate font-medium text-ink">
          {leadingIcon && (
            <span className="text-accent shrink-0" aria-hidden="true">
              {leadingIcon}
            </span>
          )}
          <span className="truncate">{selected?.label}</span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`w-4 h-4 text-muted shrink-0 transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          aria-labelledby={labelId}
          className="field-popover absolute left-0 right-0 mt-1.5 p-1.5 max-h-64 overflow-y-auto"
        >
          {options.map((opt, idx) => {
            const isSelected = opt.value === value;
            const isActive = idx === activeIndex;
            return (
              <li key={String(opt.value)} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                    buttonRef.current?.focus();
                  }}
                  className={`w-full text-left flex items-start justify-between gap-2 px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${
                    isSelected
                      ? "bg-paper-3 text-ink"
                      : isActive
                        ? "bg-paper-2 text-ink"
                        : "text-ink"
                  }`}
                >
                  <span className="min-w-0">
                    <span
                      className={`block text-sm leading-snug ${
                        isSelected ? "font-bold text-accent" : "font-medium text-ink"
                      } ${tabular ? "tabular-nums" : ""}`}
                    >
                      {opt.label}
                    </span>
                    {opt.description && (
                      <span className="block text-xs text-muted mt-0.5 leading-snug">
                        {opt.description}
                      </span>
                    )}
                  </span>
                  {isSelected && (
                    <Check
                      className="w-4 h-4 text-accent shrink-0 mt-0.5"
                      strokeWidth={2.25}
                      aria-hidden="true"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
