import { cn } from "@/lib/utils";

export const inputClass =
  "block w-full min-h-11 rounded-lg border border-gray-300 bg-white px-3 text-[15px] text-gray-900 focus:border-[#1E6B34] focus:outline-none focus:ring-2 focus:ring-[#1E6B34]/20";

export function Field({
  label,
  hint,
  className,
  children,
}: {
  label: string;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={cn("block space-y-1.5", className)}>
      <span className="block text-sm font-semibold text-gray-800">{label}</span>
      {children}
      {hint && <span className="block text-xs text-gray-500">{hint}</span>}
    </label>
  );
}

export function Card({ title, children, className }: { title?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-xl border border-gray-200 bg-white p-4 sm:p-5", className)}>
      {title && <h2 className="mb-4 text-base font-bold text-gray-900">{title}</h2>}
      {children}
    </section>
  );
}

export function PageTitle({ children, description }: { children: React.ReactNode; description?: string }) {
  return (
    <div className="mb-5">
      <h1 className="text-2xl font-bold text-gray-900">{children}</h1>
      {description && <p className="mt-1 text-sm text-gray-600">{description}</p>}
    </div>
  );
}
