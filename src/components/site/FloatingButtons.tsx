"use client";

import React, { useEffect, useRef, useState } from "react";
import { Phone } from "lucide-react";
import { trackEvent } from "@/components/scripts/FacebookPixel";

// Nút nổi Gọi / Zalo: ẩn khi cuộn xuống, hiện lại khi cuộn lên.
export const FloatingButtons = ({ phone, zaloUrl }: { phone: string; zaloUrl: string }) => {
  const [isVisible, setIsVisible] = useState(true);
  const lastScroll = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      if (currentScroll < 100) {
        setIsVisible(true);
      } else if (currentScroll > lastScroll.current + 50) {
        setIsVisible(false);
      } else if (currentScroll < lastScroll.current - 50) {
        setIsVisible(true);
      } else {
        return;
      }
      lastScroll.current = currentScroll;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-6 right-5 sm:right-7 z-[60] flex flex-col gap-3 items-end transition-all duration-300 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <a
        href={`tel:${phone}`}
        aria-label="Gọi đặt xe"
        onClick={() => trackEvent("Call_Floating")}
        className="flex items-center justify-center gap-2.5 bg-white text-ink border border-rule hover:bg-mist-2 w-14 h-14 rounded-full shadow-lg sm:w-auto sm:h-auto sm:px-5 sm:py-3.5 sm:rounded-full transition-all duration-200 active:scale-95"
      >
        <Phone className="w-5 h-5 shrink-0 text-leaf" strokeWidth={2.5} />
        <span className="hidden sm:inline font-bold text-[14px] tracking-wide">Gọi Xe</span>
      </a>

      <a
        href={zaloUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Nhắn Zalo"
        onClick={() => trackEvent("Zalo_Floating")}
        className="flex items-center justify-center gap-2.5 text-night bg-lime hover:bg-lime-strong w-14 h-14 rounded-full shadow-xl sm:w-auto sm:h-auto sm:px-5 sm:py-3.5 sm:rounded-full transition-all duration-200 active:scale-95"
      >
        <svg aria-hidden="true" className="w-5 h-5 shrink-0" viewBox="0 0 32 32" fill="currentColor">
          <rect x="2" y="2" width="28" height="28" rx="7" fill="none" stroke="currentColor" strokeWidth="2.5" opacity="0.9" />
          <text x="7.5" y="24" fontSize="18" fontWeight="bold" fontFamily="sans-serif">Z</text>
        </svg>
        <span className="hidden sm:inline font-bold text-[14px] tracking-wide">Zalo</span>
      </a>
    </div>
  );
};
