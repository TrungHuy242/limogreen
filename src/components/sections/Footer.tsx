import React from "react";
import Image from "next/image";

export const FooterSection = ({
  phone,
  phoneDisplay,
  zaloUrl,
  facebookUrl,
  tiktokUrl,
  note,
}: {
  phone: string;
  phoneDisplay: string;
  zaloUrl: string;
  facebookUrl: string;
  tiktokUrl: string;
  note: string;
}) => {
  return (
    /* Hallmark Ft1 · Mast-headed trên nền giấy sáng, giữ tỷ lệ accent <= 5% */
    <footer className="bg-paper-2 border-t-2 border-accent text-ink px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 pb-24 md:pb-10">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Image
              src="/images/LogoNoBakground.png"
              alt="LimoGreen"
              width={612}
              height={408}
              className="h-12 sm:h-[58px] w-auto object-contain shrink-0"
            />
            <div className="hidden sm:block w-px h-9 bg-rule" aria-hidden="true" />
            <p className="font-display text-lg sm:text-xl font-medium text-ink leading-snug max-w-md">
              Đi xanh, sống xanh — Hành trình êm ái trên VinFast Limo Green 7 chỗ
            </p>
          </div>

          <nav aria-label="Điều hướng cuối trang" className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-1 text-sm font-semibold text-ink-2">
            <a
              href="#booking"
              className="whitespace-nowrap inline-flex items-center min-h-[40px] hover:text-accent transition-colors"
            >
              Đặt xe
            </a>
            <a
              href="#features"
              className="whitespace-nowrap inline-flex items-center min-h-[40px] hover:text-accent transition-colors"
            >
              Thông số xe
            </a>
            <a
              href="#route"
              className="whitespace-nowrap inline-flex items-center min-h-[40px] hover:text-accent transition-colors"
            >
              Lộ trình
            </a>
            <a
              href={`tel:${phone}`}
              className="whitespace-nowrap inline-flex items-center min-h-[40px] text-accent hover:text-accent-hover transition-colors tabular-nums"
            >
              {phoneDisplay}
            </a>
            <a
              href={zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap inline-flex items-center min-h-[40px] hover:text-accent transition-colors"
            >
              Zalo 24/7
            </a>
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap inline-flex items-center min-h-[40px] hover:text-accent transition-colors"
            >
              Facebook
            </a>
            <a
              href={tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap inline-flex items-center min-h-[40px] hover:text-accent transition-colors"
            >
              TikTok
            </a>
          </nav>
        </div>

        <div className="mt-7 pt-5 border-t border-rule-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs sm:text-sm text-muted">
          <p>LimoGreen · Tuyến Đà Nẵng – Huế – Quảng Trị và ngược lại</p>
          <p className="tabular-nums">{note} · Hotline / Zalo: {phoneDisplay}</p>
        </div>
      </div>
    </footer>
  );
};
