import React from "react";
import { Plus } from "lucide-react";
import type { SiteData } from "@/lib/data";

/* Hỏi đáp do admin quản lý (Hỏi đáp). */
export const FaqSection = ({
  faqs,
  phone,
  phoneDisplay,
}: {
  faqs: SiteData["faqs"];
  phone: string;
  phoneDisplay: string;
}) => {
  if (faqs.length === 0) return null;

  return (
    <section id="hoi-dap" className="scroll-mt-28 bg-paper-2 border-t border-rule py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] gap-8 lg:gap-12">
        <div>
          <p className="text-sm font-semibold text-accent">Hỏi đáp</p>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-ink tracking-[-0.015em]">
            Trước khi lên xe
          </h2>
          <p className="mt-2 text-sm sm:text-base text-ink-2 leading-relaxed">
            Chưa thấy câu bạn cần? Gọi{" "}
            <a href={`tel:${phone}`} className="font-bold text-accent underline underline-offset-2 whitespace-nowrap tabular-nums">
              {phoneDisplay}
            </a>
            .
          </p>
        </div>
        <div className="bg-surface rounded-2xl border border-rule divide-y divide-rule-2">
          {faqs.map((f, i) => (
            <details key={f.id} open={i === 0} className="group px-5 sm:px-6">
              <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {f.question}
                <Plus className="w-4 h-4 text-accent shrink-0 transition-transform duration-150 group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="pb-4 text-sm sm:text-base text-ink-2 leading-relaxed">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
