import { formatVnd } from "@/lib/content";
import type { SiteData } from "@/lib/data";
import { TrackedLink } from "./TrackedLink";

export function Pricing({ routes, phone }: { routes: SiteData["routes"]; phone: string }) {
  if (routes.length === 0) return null;
  return (
    <section id="gia-ve" aria-labelledby="gia-ve-title" className="scroll-mt-20 bg-mist-2 px-4 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 id="gia-ve-title" className="text-[clamp(2rem,4.5vw,3rem)] font-extrabold leading-tight tracking-tight">
          Giá vé
        </h2>
        <p className="mt-3 max-w-xl text-ink-muted">Giá báo rõ trước khi lên xe. Chiều ngược lại cùng giá.</p>
        {/* Điện thoại: mỗi tuyến một khối dọc */}
        <ul className="mt-10 space-y-3 sm:hidden">
          {routes.map((r) => {
            const shared = formatVnd(r.priceShared);
            const priv = formatVnd(r.pricePrivate);
            return (
              <li key={r.id} className="rounded-2xl bg-white p-5">
                <p className="text-lg font-bold">{r.fromCity} ⇄ {r.toCity}</p>
                {r.note && <p className="text-sm text-ink-muted">{r.note}</p>}
                <dl className="mt-3 grid grid-cols-2 gap-3 tabular-nums">
                  <div>
                    <dt className="text-xs text-ink-muted">Xe ghép</dt>
                    <dd className="font-bold">{shared ? `${shared} / khách` : <span className="font-normal text-ink-muted">Gọi báo giá</span>}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink-muted">Bao xe</dt>
                    <dd className="font-bold">{priv ? `${priv} / chuyến` : <span className="font-normal text-ink-muted">Gọi báo giá</span>}</dd>
                  </div>
                </dl>
                <TrackedLink
                  href={`tel:${phone}`}
                  event="Call_Pricing"
                  className="mt-4 flex min-h-11 items-center justify-center whitespace-nowrap rounded-full bg-leaf px-5 text-sm font-bold text-white"
                >
                  Đặt chặng này
                </TrackedLink>
              </li>
            );
          })}
        </ul>

        <div className="relative mt-10 hidden overflow-x-auto rounded-2xl bg-white sm:block">
          <table className="w-full min-w-[560px] border-collapse text-left">
            <thead>
              <tr className="border-b border-rule text-sm text-ink-muted">
                <th scope="col" className="px-5 py-4 font-semibold">Tuyến</th>
                <th scope="col" className="px-5 py-4 font-semibold">Xe ghép</th>
                <th scope="col" className="px-5 py-4 font-semibold">Bao xe</th>
                <th scope="col" className="px-5 py-4"><span className="sr-only">Đặt xe</span></th>
              </tr>
            </thead>
            <tbody>
              {routes.map((r) => {
                const shared = formatVnd(r.priceShared);
                const priv = formatVnd(r.pricePrivate);
                return (
                  <tr key={r.id} className="border-b border-rule last:border-0">
                    <th scope="row" className="px-5 py-5 text-lg font-bold">
                      {r.fromCity} ⇄ {r.toCity}
                      {r.note && <span className="block text-sm font-normal text-ink-muted">{r.note}</span>}
                    </th>
                    <td className="px-5 py-5 tabular-nums">
                      {shared ? <><span className="text-lg font-bold">{shared}</span> <span className="text-sm text-ink-muted">/ khách</span></> : <span className="text-ink-muted">Gọi để báo giá</span>}
                    </td>
                    <td className="px-5 py-5 tabular-nums">
                      {priv ? <><span className="text-lg font-bold">{priv}</span> <span className="text-sm text-ink-muted">/ chuyến</span></> : <span className="text-ink-muted">Gọi để báo giá</span>}
                    </td>
                    <td className="px-5 py-5 text-right">
                      <TrackedLink
                        href={`tel:${phone}`}
                        event="Call_Pricing"
                        className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-leaf px-5 text-sm font-bold text-white hover:bg-night"
                      >
                        Đặt chặng này
                      </TrackedLink>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
