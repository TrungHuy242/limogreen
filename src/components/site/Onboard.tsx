/* eslint-disable @next/next/no-img-element -- ảnh tải lên phục vụ từ /uploads */
import Image from "next/image";
import type { MediaItem } from "@/lib/data";

const POINTS = [
  { title: "Êm và sạch", text: "VinFast VF8 chạy điện: không tiếng máy, không mùi xăng, không lo say xe." },
  { title: "Ghế rộng, mát lạnh", text: "Duỗi chân thoải mái, điều hòa mát ngay từ lúc lên xe." },
  { title: "Hành lý thoải mái", text: "Cốp rộng cho vali, quà quê. Đồ cồng kềnh báo trước để tài xế sắp xếp." },
  { title: "Tài xế tận tâm", text: "Đón tận cửa, giúp xếp hành lý, đúng giờ đúng hẹn." },
];

export function Onboard({ interior }: { interior: MediaItem | null }) {
  return (
    <section aria-labelledby="tren-xe-title" className="px-4 py-24 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-mist-2">
          {interior ? (
            <img src={interior.path} alt={interior.alt ?? "Bên trong xe LimoGreen"} loading="lazy" className="size-full object-cover" />
          ) : (
            <Image src="/images/Xe.png" alt="Xe điện VinFast VF8 của LimoGreen" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-contain p-10" />
          )}
        </div>
        <div>
          <h2 id="tren-xe-title" className="text-[clamp(2rem,4.5vw,3rem)] font-extrabold leading-tight tracking-tight">
            Ngồi trên xe như ngồi ở nhà.
          </h2>
          <dl className="mt-8 border-t border-rule">
            {POINTS.map((p) => (
              <div key={p.title} className="grid gap-1 border-b border-rule py-5 sm:grid-cols-[minmax(0,180px)_minmax(0,1fr)] sm:gap-6">
                <dt className="font-bold">{p.title}</dt>
                <dd className="text-ink-muted">{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
