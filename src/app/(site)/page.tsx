import { connection } from "next/server";
import { FloatingButtons } from "@/components/site/FloatingButtons";
import { Faq } from "@/components/site/Faq";
import { Gallery } from "@/components/site/Gallery";
import { Hero } from "@/components/site/Hero";
import { Journey } from "@/components/site/Journey";
import { Onboard } from "@/components/site/Onboard";
import { Pricing } from "@/components/site/Pricing";
import { Reviews } from "@/components/site/Reviews";
import { SiteFooter, FinalCta } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { TikTokStrip } from "@/components/site/TikTokStrip";
import { getSiteData } from "@/lib/data";

export default async function Home() {
  // Đọc thẳng SQLite mỗi lần tải trang (rất nhanh), nên trang luôn khớp với admin và không cần cơ sở dữ liệu lúc build.
  await connection();
  const data = getSiteData();
  const { settings } = data;

  // Lựa chọn chiều đi cho form: mỗi tuyến 2 chiều.
  const routeOptions = data.routes.flatMap((r) => [`${r.fromCity} → ${r.toCity}`, `${r.toCity} → ${r.fromCity}`]);

  return (
    <>
      <SiteHeader phone={settings.phone} phoneDisplay={settings.phone_display} />
      <main>
        <Hero settings={settings} video={data.media.heroVideo} poster={data.media.heroPoster} routeOptions={routeOptions.length ? routeOptions : ["Đà Nẵng → Quảng Trị"]} />
        <Journey stops={data.stops} legs={data.media.legs} />
        <Onboard interior={data.media.interior} />
        <Pricing routes={data.routes} phone={settings.phone} />
        <TikTokStrip videos={data.tiktok} channelUrl={settings.tiktok_url} />
        <Reviews reviews={data.reviews} />
        <Gallery items={data.media.gallery} />
        <Faq faqs={data.faqs} phone={settings.phone} phoneDisplay={settings.phone_display} />
        <FinalCta settings={settings} />
      </main>
      <SiteFooter settings={settings} />
      <FloatingButtons phone={settings.phone} zaloUrl={settings.zalo_url} />
    </>
  );
}
