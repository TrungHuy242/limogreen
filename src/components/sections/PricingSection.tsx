import React from "react";
import { formatVnd } from "@/lib/content";
import type { SiteData } from "@/lib/data";

/* Giá vé lấy từ admin (Giá & tuyến). Cùng ngôn ngữ bảng thông số với FeaturesSection. */
export const PricingSection = ({
  routes,
  phone,
  note,
}: {
  routes: SiteData["routes"];
  phone: string;
  note: string;
}) => {
  if (routes.length === 0) return null;

  return (
    <section id="gia-ve" className="scroll-mt-28 bg-paper py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <p className="text-sm font-semibold text-accent">Bảng giá</p>
        <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-ink tracking-[-0.015em]">
          Giá vé từng chặng
        </h2>
        <p className="mt-2 text-sm sm:text-base text-ink-2 max-w-2xl leading-relaxed">
          Giá báo rõ trước khi lên xe, chiều ngược lại cùng giá. {note}.
        </p>

        <div className="mt-7 bg-surface rounded-2xl border border-rule overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="hidden md:table-header-group bg-paper-2 border-b border-rule">
              <tr>
                <th scope="col" className="py-3.5 px-6 text-xs font-semibold text-muted w-[34%]">
                  Tuyến
                </th>
                <th scope="col" className="py-3.5 px-6 text-xs font-semibold text-muted">
                  Xe ghép
                </th>
                <th scope="col" className="py-3.5 px-6 text-xs font-semibold text-muted">
                  Bao xe 7 chỗ
                </th>
                <th scope="col" className="py-3.5 px-6">
                  <span className="sr-only">Đặt chặng</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule-2">
              {routes.map((r) => {
                const shared = formatVnd(r.priceShared);
                const priv = formatVnd(r.pricePrivate);
                return (
                  <tr key={r.id} className="flex flex-col md:table-row px-5 py-4 md:p-0 gap-1.5 hover:bg-paper/70 transition-colors">
                    <th scope="row" className="md:py-4 md:px-6 align-top">
                      <span className="block font-display text-lg font-semibold text-ink">
                        {r.fromCity} ⇄ {r.toCity}
                      </span>
                      {r.note && <span className="block text-xs text-muted mt-0.5 font-normal">{r.note}</span>}
                    </th>
                    <td className="md:py-4 md:px-6 text-sm text-ink-2 align-top tabular-nums">
                      <span className="md:hidden text-xs text-muted">Xe ghép: </span>
                      {shared ? (
                        <>
                          <span className="font-bold text-ink text-base">{shared}</span> / khách
                        </>
                      ) : (
                        "Gọi để báo giá"
                      )}
                    </td>
                    <td className="md:py-4 md:px-6 text-sm text-ink-2 align-top tabular-nums">
                      <span className="md:hidden text-xs text-muted">Bao xe: </span>
                      {priv ? (
                        <>
                          <span className="font-bold text-ink text-base">{priv}</span> / chuyến
                        </>
                      ) : (
                        "Gọi để báo giá"
                      )}
                    </td>
                    <td className="md:py-4 md:px-6 md:text-right align-top pt-2 md:pt-4">
                      <a
                        href={`tel:${phone}`}
                        className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl border border-accent bg-surface text-accent hover:bg-paper-3 font-semibold text-sm whitespace-nowrap transition-colors"
                      >
                        Đặt chặng này
                      </a>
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
};
