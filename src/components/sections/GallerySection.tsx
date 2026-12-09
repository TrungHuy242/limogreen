/* eslint-disable @next/next/no-img-element -- ảnh tải lên từ admin phục vụ qua /uploads */
import React from "react";
import type { MediaItem } from "@/lib/data";

/* Bộ sưu tập ảnh do admin tải lên (Ảnh & video → Bộ sưu tập). Không có ảnh thì ẩn. */
export const GallerySection = ({ items }: { items: MediaItem[] }) => {
  const images = items.filter((m) => m.kind === "image").slice(0, 8);
  if (images.length === 0) return null;

  return (
    <section aria-label="Ảnh xe và các chuyến đi" className="bg-paper pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8">
      <ul className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3">
        {images.map((m, i) => (
          <li key={m.path} className={`overflow-hidden rounded-2xl border border-rule bg-paper-2 ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
            <img src={m.path} alt={m.alt ?? "Ảnh xe LimoGreen"} loading="lazy" className="aspect-square size-full object-cover" />
          </li>
        ))}
      </ul>
    </section>
  );
};
