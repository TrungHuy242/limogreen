/* eslint-disable @next/next/no-img-element -- ảnh tải lên phục vụ từ /uploads */
import type { SiteData } from "@/lib/data";
import { StarIcon } from "./icons";

function Stars({ n }: { n: number }) {
  return (
    <span role="img" aria-label={`${n} trên 5 sao`} className="flex gap-0.5 text-amber-500">
      {Array.from({ length: n }, (_, i) => (
        <StarIcon key={i} className="size-4" />
      ))}
    </span>
  );
}

export function Reviews({ reviews }: { reviews: SiteData["reviews"] }) {
  if (reviews.length === 0) return null;
  const [first, ...rest] = reviews;
  return (
    <section aria-labelledby="danh-gia-title" className="px-4 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 id="danh-gia-title" className="text-[clamp(2rem,4.5vw,3rem)] font-extrabold leading-tight tracking-tight">
          Khách đã đi nói gì
        </h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <figure className="flex flex-col gap-5 rounded-3xl bg-night p-7 text-on-night sm:p-9">
            <Stars n={first.rating} />
            <blockquote className="text-[clamp(1.25rem,2.4vw,1.75rem)] font-semibold leading-snug">“{first.content}”</blockquote>
            <figcaption className="mt-auto flex items-center gap-3 text-on-night-muted">
              {first.photoPath && <img src={first.photoPath} alt="" className="size-12 rounded-full object-cover" />}
              <span>
                <span className="block font-bold text-on-night">{first.name}</span>
                {[first.routeLabel, first.source && `qua ${first.source}`].filter(Boolean).join(" · ")}
              </span>
            </figcaption>
          </figure>
          {rest.length > 0 && (
            <ul className="grid gap-5">
              {rest.slice(0, 4).map((r) => (
                <li key={r.id}>
                  <figure className="flex h-full flex-col gap-3 rounded-2xl border border-rule bg-white p-6">
                    <Stars n={r.rating} />
                    <blockquote className="leading-relaxed">“{r.content}”</blockquote>
                    <figcaption className="text-sm text-ink-muted">
                      <span className="font-bold text-ink">{r.name}</span>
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
}
