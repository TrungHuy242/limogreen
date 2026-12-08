import type { SiteData } from "@/lib/data";

export function Faq({ faqs, phone, phoneDisplay }: { faqs: SiteData["faqs"]; phone: string; phoneDisplay: string }) {
  if (faqs.length === 0) return null;
  return (
    <section id="hoi-dap" aria-labelledby="hoi-dap-title" className="scroll-mt-20 px-4 py-24 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <div>
          <h2 id="hoi-dap-title" className="text-[clamp(2rem,4.5vw,3rem)] font-extrabold leading-tight tracking-tight">
            Hỏi nhanh, đáp gọn
          </h2>
          <p className="mt-3 text-ink-muted">
            Chưa thấy câu bạn cần? Gọi{" "}
            <a href={`tel:${phone}`} className="font-bold text-leaf hover:underline">
              {phoneDisplay}
            </a>
            .
          </p>
        </div>
        <div className="border-t border-rule">
          {faqs.map((f, i) => (
            <details key={f.id} open={i === 0} className="group border-b border-rule">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
                {f.question}
                <span aria-hidden="true" className="text-2xl font-normal transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="pb-5 leading-relaxed text-ink-muted">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
