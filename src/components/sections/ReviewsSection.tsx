/* eslint-disable @next/next/no-img-element -- ảnh tải lên từ admin phục vụ qua /uploads */
import React from "react";
import { Star } from "lucide-react";
import type { SiteData } from "@/lib/data";

function Stars({ n }: { n: number }) {
  return (
    <span role="img" aria-label={`${n} trên 5 sao`} className="flex gap-0.5 text-accent">
      {Array.from({ length: n }, (_, i) => (
        <Star key={i} className="w-4 h-4" fill="currentColor" strokeWidth={0} aria-hidden="true" />
      ))}
    </span>
  );
}

/* Đánh giá thật do admin nhập. Chưa có đánh giá nào được bật hiện thì mục này tự ẩn. */
export const ReviewsSection = ({ reviews }: { reviews: SiteData["reviews"] }) => {
  if (reviews.length === 0) return null;
  const [first, ...rest] = reviews;

  return (
    <section id="danh-gia" className="scroll-mt-28 bg-paper py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <p className="text-sm font-semibold text-accent">Khách đã đi</p>
        <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-ink tracking-[-0.015em]">
          Họ nói gì sau chuyến xe
        </h2>

        <div className="mt-7 grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-5">
          <figure className="bg-surface editorial-card rounded-2xl border border-rule p-6 sm:p-8 flex flex-col gap-5">
            <Stars n={first.rating} />
            <blockquote className="font-display text-xl sm:text-2xl font-medium text-ink leading-snug">
              “{first.content}”
            </blockquote>
            <figcaption className="mt-auto flex items-center gap-3 text-sm text-muted">
              {first.photoPath && <img src={first.photoPath} alt="" className="w-11 h-11 rounded-full object-cover border border-rule" />}
              <span>
                <span className="block font-semibold text-ink">{first.name}</span>
                {[first.routeLabel, first.source && `qua ${first.source}`].filter(Boolean).join(" · ")}
              </span>
            </figcaption>
          </figure>

          {rest.length > 0 && (
            <ul className="grid gap-4">
              {rest.slice(0, 4).map((r) => (
                <li key={r.id}>
                  <figure className="h-full bg-surface rounded-2xl border border-rule p-5 flex flex-col gap-2.5">
                    <Stars n={r.rating} />
                    <blockquote className="text-sm sm:text-base text-ink-2 leading-relaxed">“{r.content}”</blockquote>
                    <figcaption className="text-sm text-muted">
                      <span className="font-semibold text-ink">{r.name}</span>
                      {r.routeLabel && ` · ${r.routeLabel}`}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};
