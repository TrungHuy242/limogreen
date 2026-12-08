/* eslint-disable @next/next/no-img-element -- ảnh tải lên phục vụ từ /uploads */
import type { MediaItem } from "@/lib/data";

export function Gallery({ items }: { items: MediaItem[] }) {
  const images = items.filter((m) => m.kind === "image");
  if (images.length === 0) return null;
  return (
    <section aria-label="Ảnh xe và các chuyến đi" className="px-4 pb-24">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-3 md:grid-cols-4">
        {images.slice(0, 8).map((m, i) => (
          <li key={m.path} className={`overflow-hidden rounded-2xl bg-mist-2 ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
            <img src={m.path} alt={m.alt ?? "Ảnh LimoGreen"} loading="lazy" className="aspect-square size-full object-cover" />
          </li>
        ))}
      </ul>
    </section>
  );
}
