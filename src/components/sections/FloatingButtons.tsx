"use client";

import React, { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { trackEvent } from "@/components/scripts/FacebookPixel";

export const FloatingButtons = ({ phone, phoneDisplay, zaloUrl }: { phone: string; phoneDisplay: string; zaloUrl: string }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const booking = document.getElementById("booking");
    const footer = document.querySelector("footer");
    if (!booking) return;

    let bookingVisible = true;
    let footerVisible = false;

    const sync = () => setVisible(!bookingVisible && !footerVisible);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === booking) bookingVisible = entry.isIntersecting;
          if (entry.target === footer) footerVisible = entry.isIntersecting;
        }
        sync();
      },
      { threshold: 0.05 }
    );

    observer.observe(booking);
    if (footer) observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Liên hệ đặt xe nhanh"
      className="fixed bottom-0 inset-x-0 md:inset-x-auto md:bottom-6 md:right-6 z-[var(--z-sticky)] bg-paper/95 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none border-t border-rule md:border-0 px-3 py-2 md:p-0 grid grid-cols-2 md:flex md:flex-col gap-2.5 md:items-end"
    >
      <a
        href={`tel:${phone}`}
        aria-label={`Gọi đặt xe ${phoneDisplay}`}
        onClick={() => trackEvent("Call_Floating")}
        className="flex items-center justify-center gap-2 bg-surface text-ink border border-rule hover:bg-paper-2 min-h-[48px] px-4 py-2.5 rounded-xl md:rounded-full editorial-shadow-sm transition-colors tabular-nums"
      >
        <Phone className="w-5 h-5 shrink-0 text-accent" strokeWidth={2.25} aria-hidden="true" />
        <span className="font-semibold text-sm whitespace-nowrap">Gọi xe</span>
      </a>

      <a
        href={zaloUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Nhắn Zalo đặt xe LimoGreen"
        onClick={() => trackEvent("Zalo_Floating")}
        className="flex items-center justify-center gap-2 text-accent-ink bg-accent hover:bg-accent-hover min-h-[48px] px-4 py-2.5 rounded-xl md:rounded-full editorial-shadow-sm transition-colors"
      >
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
          <rect
            x="2"
            y="2"
            width="28"
            height="28"
            rx="7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <text x="8" y="23" fontSize="18" fontWeight="bold" fontFamily="sans-serif">
            Z
          </text>
        </svg>
        <span className="font-semibold text-sm whitespace-nowrap">Nhắn Zalo</span>
      </a>
    </div>
  );
};
