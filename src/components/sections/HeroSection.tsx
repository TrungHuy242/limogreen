/* eslint-disable @next/next/no-img-element -- ảnh/video tải lên từ admin phục vụ qua /uploads */
import React from "react";
import Image from "next/image";
import type { MediaItem } from "@/lib/data";

export const HeroSection = ({
  eyebrow,
  regions,
  video,
  poster,
}: {
  eyebrow: string;
  regions: string[];
  video: MediaItem | null;
  poster: MediaItem | null;
}) => {
  return (
    <section
      id="hero"
      className="relative isolate w-full pt-[calc(var(--banner-h)+var(--bar-h))] bg-paper overflow-hidden"
    >
      {/* Ảnh lớn rộng ngang toàn chiều rộng — Hallmark Photographic Editorial.
          Admin tải video/ảnh lên (Ảnh & video) thì dùng thay ảnh mặc định. */}
      <div className="relative w-full min-h-[245px] sm:min-h-[305px] lg:min-h-[340px] flex flex-col justify-start">
        {video ? (
          <video
            src={video.path}
            poster={poster?.path}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            className="absolute inset-0 size-full object-cover object-[center_60%]"
          />
        ) : poster ? (
          <img
            src={poster.path}
            alt={poster.alt ?? "Xe điện 7 chỗ VinFast Limo Green của LimoGreen"}
            className="absolute inset-0 size-full object-cover object-[center_60%]"
          />
        ) : (
          <Image
            src="/images/limo-green-mau-trang-vinfast-hcmc-6-1246x800.jpg"
            alt="Xe điện 7 chỗ VinFast Limo Green màu trắng phục vụ tuyến Đà Nẵng – Huế – Quảng Trị"
            fill
            preload
            sizes="100vw"
            className="object-cover object-[center_60%]"
          />
        )}

        {/* Lớp veil sáng ấm dùng 100% token OKLCH giúp chữ sắc nét mà vẫn giữ ảnh xe sáng sủa */}
        <div aria-hidden="true" className="absolute inset-0 hero-sunlit-scrim" />

        {/* Cụm các điểm Đà Nẵng – Huế – Quảng Trị căn giữa 1 hàng gọn gàng trên cả mobile và desktop */}
        <div className="relative z-10 max-w-5xl mx-auto w-full px-3 sm:px-6 pt-4 sm:pt-5 pb-16 sm:pb-20 text-center">
          <p className="text-xs sm:text-sm font-semibold text-accent">{eyebrow}</p>

          <h1 className="mt-1.5 font-display text-[20px] min-[375px]:text-[23px] sm:text-[36px] lg:text-[46px] font-semibold text-ink tracking-[-0.02em] leading-[1.15]">
            <span className="sr-only">{regions.join(" – ")}</span>
            <span
              aria-hidden="true"
              className="inline-flex flex-nowrap items-center justify-center gap-x-2 min-[375px]:gap-x-2.5 sm:gap-x-5 whitespace-nowrap"
            >
              {regions.map((region, idx) => (
                <React.Fragment key={region}>
                  <span className="inline-flex items-center gap-1.5 sm:gap-2.5">
                    <span
                      className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full shrink-0 ${
                        idx > 0 && idx < regions.length - 1
                          ? "bg-surface border-2 border-accent"
                          : "bg-accent"
                      }`}
                    />
                    <span>{region}</span>
                  </span>
                  {idx < regions.length - 1 && (
                    <span className="w-3 min-[375px]:w-4 sm:w-12 h-px bg-accent/80 shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </span>
          </h1>
        </div>
      </div>
    </section>
  );
};
