/* eslint-disable @next/next/no-img-element -- ảnh/video tải lên phục vụ từ /uploads */
import type { MediaItem, SiteData } from "@/lib/data";

type Leg = { key: string; title: string; text: string; media: MediaItem | null };

function findAreas(stops: SiteData["stops"], city: string) {
  return stops.find((s) => s.city.toLowerCase().includes(city.toLowerCase()))?.areas;
}

function LegMedia({ leg }: { leg: Leg }) {
  if (leg.media?.kind === "video") {
    return (
      <video src={leg.media.path} autoPlay muted loop playsInline preload="metadata" aria-label={leg.media.alt ?? leg.title} className="size-full object-cover" />
    );
  }
  if (leg.media) return <img src={leg.media.path} alt={leg.media.alt ?? leg.title} loading="lazy" className="size-full object-cover" />;
  // Chưa có ảnh: mảng chữ lớn, admin tải ảnh lên là thay ngay.
  return (
    <div className="flex size-full items-end bg-night-2 p-6">
      <span aria-hidden="true" className="text-[clamp(2.5rem,7vw,5rem)] font-extrabold leading-none text-night-line">
        {leg.title}
      </span>
    </div>
  );
}

export function Journey({ stops, legs }: { stops: SiteData["stops"]; legs: SiteData["media"]["legs"] }) {
  const items: Leg[] = [
    {
      key: "danang",
      title: "Đà Nẵng",
      text: `Đón tận nơi: ${findAreas(stops, "Đà Nẵng") ?? "sân bay, bến xe, nội thành"}.`,
      media: legs.danang,
    },
    {
      key: "haivan",
      title: "Hải Vân – Lăng Cô",
      text: "Núi một bên, biển một bên. Xe điện chạy êm, không mùi xăng, không lo say xe.",
      media: legs.haivan,
    },
    {
      key: "hue",
      title: "Huế",
      text: `Đón, trả dọc đường: ${findAreas(stops, "Huế") ?? "Phú Lộc, Phú Bài, trung tâm TP Huế"}.`,
      media: legs.hue,
    },
    {
      key: "quangtri",
      title: "Quảng Trị",
      text: `Trả tận nhà: ${findAreas(stops, "Quảng Trị") ?? "Hải Lăng, TX Quảng Trị, Đông Hà"}.`,
      media: legs.quangtri,
    },
  ];

  return (
    <section id="chuyen-di" aria-labelledby="chuyen-di-title" className="scroll-mt-20 bg-night px-4 pb-28 pt-40 text-on-night">
      <div className="mx-auto max-w-6xl">
        <h2 id="chuyen-di-title" className="max-w-2xl text-[clamp(2rem,4.5vw,3.2rem)] font-extrabold leading-tight tracking-tight">
          Một chuyến đi cùng LimoGreen
        </h2>
        <p className="mt-4 max-w-xl text-lg text-on-night-muted">Cuộn xuống như đang ngồi trên xe. Chiều về đi ngược lại, đón trả y như vậy.</p>

        <ol className="relative mt-16 space-y-20 md:space-y-28">
          <span aria-hidden="true" className="absolute bottom-0 left-[11px] top-2 w-px bg-night-line md:left-1/2" />
          {items.map((leg, i) => (
            <li key={leg.key} className="relative grid gap-6 pl-10 md:grid-cols-2 md:gap-16 md:pl-0">
              <span
                aria-hidden="true"
                className="leg-dot absolute left-0 top-1 size-[23px] rounded-full border-4 border-night bg-lime md:left-1/2 md:-translate-x-1/2"
              />
              <div className={`leg-media aspect-[16/10] overflow-hidden rounded-2xl ${i % 2 ? "md:order-2" : ""}`}>
                <LegMedia leg={leg} />
              </div>
              <div className={`self-center ${i % 2 ? "md:order-1 md:text-right" : ""}`}>
                <p className="text-sm font-semibold text-lime">Chặng {i + 1} / {items.length}</p>
                <h3 className="mt-2 text-3xl font-extrabold">{leg.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-on-night-muted">{leg.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
