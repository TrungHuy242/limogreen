import FacebookPixel from "@/components/scripts/FacebookPixel";
import { getSettings } from "@/lib/data";
import { buildLocalBusinessSchema } from "@/lib/seo";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const schema = buildLocalBusinessSchema(getSettings());
  return (
    <>
      <FacebookPixel />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {children}
    </>
  );
}
