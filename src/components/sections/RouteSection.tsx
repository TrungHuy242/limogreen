"use client";

import React from "react";
import Image from "next/image";
import { Check, Phone, MessageCircle } from "lucide-react";
import { trackEvent } from "@/components/scripts/FacebookPixel";
import type { MediaItem } from "@/lib/data";

const REASONS = [
  "Tài xế rành tuyến miền Trung, lái điềm đạm và đúng hẹn",
  "Đưa đón tận cửa theo địa chỉ gửi trên web, điện thoại hoặc Zalo",
  "Linh hoạt cả hai chiều đi – về mỗi ngày",
  "Xe vệ sinh sạch sẽ trước mỗi chuyến, hỗ trợ 24/7",
] as const;

export const RouteSection = ({
  stops,
  routePhoto,
  phone,
  phoneDisplay,
  zaloUrl,
}: {
  stops: { city: string; areas: string }[];
  routePhoto: MediaItem | null;
  phone: string;
  phoneDisplay: string;
  zaloUrl: string;
}) => {
  return (
    <section
      id="route"
      className="scroll-mt-28 py-14 sm:py-20 bg-paper px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-10 lg:gap-12 items-start">
        {/* Cột trái: Lộ trình tuyến & ảnh xe thực tế */}
        <div className="min-w-0">
          <p className="text-sm font-semibold text-accent">
            Lộ trình hai chiều
          </p>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-ink tracking-[-0.015em]">
            Đà Nẵng – Huế – Quảng Trị
          </h2>
          <p className="mt-2.5 text-base text-ink-2 leading-relaxed max-w-2xl">
            Phục vụ đều đặn hai chiều mỗi ngày. Tài xế đón trả tận nhà tại các khu vực nội thành, sân bay, ga tàu và vùng lân cận dọc tuyến.
          </p>

          <ol className="mt-7 relative pl-9 space-y-5">
            <span
              aria-hidden="true"
              className="absolute left-[7px] top-2.5 bottom-2.5 w-0.5 bg-rule"
            />
            {stops.map((stop, idx) => (
              <li key={stop.city} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-9 top-1.5 w-4 h-4 rounded-full ${
                    idx === 0 || idx === stops.length - 1
                      ? "bg-accent border-2 border-paper ring-1 ring-accent"
                      : "bg-paper border-[3px] border-accent"
                  }`}
                />
                <h3 className="font-display text-xl font-semibold text-ink leading-snug">
                  {stop.city}
                </h3>
                <p className="text-sm text-ink-2 mt-0.5 leading-relaxed">{stop.areas}</p>
              </li>
            ))}
          </ol>

          <figure className="mt-8">
            {routePhoto ? (
              // eslint-disable-next-line @next/next/no-img-element -- ảnh tải lên từ admin phục vụ qua /uploads
              <img
                src={routePhoto.path}
                alt={routePhoto.alt ?? "Xe điện 7 chỗ VinFast Limo Green trên tuyến"}
                loading="lazy"
                className="w-full aspect-[16/9] max-h-[340px] object-cover rounded-2xl border border-rule"
              />
            ) : (
              <Image
                src="/images/than-xe-vinfast-limo-green-mau-trang.jpg"
                alt="Xe điện 7 chỗ VinFast Limo Green màu trắng đỗ cạnh trụ sạc điện VinFast"
                width={2048}
                height={1542}
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="w-full aspect-[16/9] max-h-[340px] object-cover rounded-2xl border border-rule"
              />
            )}
            <figcaption className="mt-2.5 text-xs sm:text-sm text-muted">
              {routePhoto?.alt ?? "Xe điện 7 chỗ VinFast Limo Green thực tế đang phục vụ trên tuyến."}
            </figcaption>
          </figure>
        </div>

        {/* Cột phải: Cam kết dịch vụ + Kênh liên hệ trực tiếp */}
        <div className="min-w-0 lg:border-l lg:border-rule lg:pl-10">
          <p className="text-sm font-semibold text-accent">
            Tiêu chuẩn phục vụ
          </p>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-ink tracking-[-0.015em]">
            Cam kết dịch vụ LimoGreen
          </h2>

          <ul className="mt-5 space-y-3.5">
            {REASONS.map((text) => (
              <li key={text} className="flex items-start gap-3">
                <Check
                  className="w-5 h-5 text-accent shrink-0 mt-0.5"
                  strokeWidth={2.25}
                  aria-hidden="true"
                />
                <span className="text-sm sm:text-base text-ink-2 leading-relaxed">
                  {text}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-9 pt-8 border-t border-rule">
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink tracking-[-0.015em]">
              Đặt nhanh qua điện thoại hoặc Zalo
            </h3>
            <p className="mt-1.5 text-sm text-ink-2 leading-relaxed">
              Gọi trực tiếp hoặc nhắn vị trí đón qua Zalo để được sắp xe sớm nhất.
            </p>

            <a
              href={`tel:${phone}`}
              onClick={() => trackEvent("Call_Card")}
              className="mt-4 inline-flex items-center gap-3 min-h-[48px] text-accent hover:text-accent-hover transition-colors"
            >
              <Phone className="w-6 h-6 shrink-0" strokeWidth={2.25} aria-hidden="true" />
              <span className="font-display font-semibold text-3xl sm:text-4xl tracking-tight whitespace-nowrap tabular-nums">
                {phoneDisplay}
              </span>
            </a>

            {/* Mobile: nút mở Zalo trực tiếp, ẩn mã QR thừa */}
            <div className="mt-5 md:hidden">
              <a
                href={zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl border border-accent bg-surface text-accent hover:bg-paper-3 font-semibold text-sm whitespace-nowrap transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                Mở Zalo nhắn đặt xe ngay
              </a>
            </div>

            {/* Tablet / Desktop: mã QR + nút mở Zalo */}
            <div className="mt-6 hidden md:flex items-center gap-5">
              <Image
                src="/images/QRZalo.png"
                alt="Mã QR kết nối Zalo đặt xe LimoGreen"
                width={116}
                height={116}
                className="w-[116px] h-[116px] shrink-0 rounded-xl border border-rule bg-surface p-1.5 object-contain"
              />
              <div className="space-y-3">
                <p className="text-sm text-ink-2 leading-relaxed">
                  Quét mã QR bằng Zalo trên điện thoại, hoặc mở trực tiếp:
                </p>
                <a
                  href={zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-accent bg-surface text-accent hover:bg-paper-3 font-semibold text-sm whitespace-nowrap transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Nhắn Zalo ngay
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
