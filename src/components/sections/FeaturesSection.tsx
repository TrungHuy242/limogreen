/* eslint-disable @next/next/no-img-element -- ảnh tải lên từ admin phục vụ qua /uploads */
import React from "react";
import type { MediaItem } from "@/lib/data";

const SPECS = [
  {
    item: "Sức chứa khoang xe",
    value: "7 chỗ ngồi",
    detail: "Ba hàng ghế khoảng để chân rộng, ngồi thoải mái suốt chặng đường liên tỉnh.",
  },
  {
    item: "Hệ truyền động",
    value: "100% thuần điện",
    detail: "Vận hành êm ái, không tiếng ồn động cơ, không mùi xăng dầu giúp hạn chế say xe.",
  },
  {
    item: "Điều hòa khoang khách",
    value: "Cửa gió tới hàng cuối",
    detail: "Làm mát đều khắp không gian xe, dễ chịu cả trong những ngày nắng nóng miền Trung.",
  },
  {
    item: "Khoang hành lý",
    value: "Chứa gọn vali sân bay",
    detail: "Đáp ứng linh hoạt nhu cầu đi công tác, đưa đón sân bay và du lịch gia đình.",
  },
  {
    item: "Hình thức đưa đón",
    value: "Tận cửa hai chiều",
    detail: "Đón và trả đúng điểm hẹn tại nội thành, sân bay, bến xe và các khu vực dọc tuyến.",
  },
] as const;

export const FeaturesSection = ({ interior }: { interior: MediaItem | null }) => {
  return (
    <section
      id="features"
      className="scroll-mt-28 bg-paper-2 border-y border-rule py-12 sm:py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto">
        <p className="text-sm font-semibold text-accent">
          Thông số vận hành
        </p>
        <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-ink tracking-[-0.015em]">
          VinFast Limo Green 7 chỗ thuần điện
        </h2>
        <p className="mt-2 text-sm sm:text-base text-ink-2 max-w-2xl leading-relaxed">
          Cấu hình thực tế trên các chuyến xe phục vụ tuyến Đà Nẵng – Huế – Quảng Trị.
        </p>

        {/* Hallmark F3 · Tabular Spec Sheet */}
        <div className="mt-7 bg-surface rounded-2xl border border-rule overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="hidden md:table-header-group bg-paper-2 border-b border-rule">
              <tr>
                <th
                  scope="col"
                  className="py-3.5 px-6 text-xs font-semibold text-muted w-[26%]"
                >
                  Hạng mục
                </th>
                <th
                  scope="col"
                  className="py-3.5 px-6 text-xs font-semibold text-muted w-[26%]"
                >
                  Thông số
                </th>
                <th
                  scope="col"
                  className="py-3.5 px-6 text-xs font-semibold text-muted"
                >
                  Trải nghiệm thực tế
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule-2">
              {SPECS.map((spec) => (
                <tr
                  key={spec.item}
                  className="flex flex-col md:table-row px-5 py-4 md:p-0 gap-1 hover:bg-paper/70 transition-colors"
                >
                  <th
                    scope="row"
                    className="md:py-4 md:px-6 text-xs md:text-sm font-semibold text-muted md:text-ink-2 align-top"
                  >
                    {spec.item}
                  </th>
                  <td className="md:py-4 md:px-6 text-base md:text-sm font-bold text-ink tabular-nums align-top">
                    {spec.value}
                  </td>
                  <td className="md:py-4 md:px-6 text-sm text-ink-2 leading-relaxed align-top">
                    {spec.detail}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {interior && (
          <figure className="mt-6">
            <img
              src={interior.path}
              alt={interior.alt ?? "Bên trong xe VinFast Limo Green 7 chỗ"}
              loading="lazy"
              className="w-full aspect-[16/9] max-h-[420px] object-cover rounded-2xl border border-rule"
            />
            {interior.alt && <figcaption className="mt-2.5 text-xs sm:text-sm text-muted">{interior.alt}</figcaption>}
          </figure>
        )}
      </div>
    </section>
  );
};
