import type { Metadata } from "next";
import { connection } from "next/server";
import { BookingForm } from "@/components/sections/BookingForm";
import { FaqSection } from "@/components/sections/FaqSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { FloatingButtons } from "@/components/sections/FloatingButtons";
import { FooterSection } from "@/components/sections/Footer";
import { GallerySection } from "@/components/sections/GallerySection";
import { Header } from "@/components/sections/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { RouteSection } from "@/components/sections/RouteSection";
import { TikTokSection } from "@/components/sections/TikTokSection";
import { getSettings, getSiteData } from "@/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  await connection();
  const { phone_display } = getSettings();
  return {
    title: `LimoGreen – Xe điện 7 chỗ Đà Nẵng – Huế – Quảng Trị | ${phone_display}`,
    description: `Xe điện 7 chỗ VinFast Limo Green chạy ghép Đà Nẵng – Huế – Quảng Trị và ngược lại, 24/24. Đón tận cửa, trả tận nơi. Đặt xe: ${phone_display}.`,
  };
}

// Ngày hôm nay theo giờ Việt Nam (YYYY-MM-DD) cho form đặt xe.
function vietnamToday() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Ho_Chi_Minh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export default async function Home() {
  // Đọc thẳng SQLite mỗi lần tải trang, nên trang luôn khớp với admin.
  await connection();
  const data = getSiteData();
  const { settings: s } = data;
  const contact = { phone: s.phone, phoneDisplay: s.phone_display, zaloUrl: s.zalo_url };
  const regions = data.stops.map((st) => st.city);

  return (
    <div className="relative min-h-screen flex flex-col">
      <Header {...contact} bannerText={s.hero_subtitle} />

      <main id="main-content" className="flex-1">
        <HeroSection eyebrow={s.hero_title} regions={regions} video={data.media.heroVideo} poster={data.media.heroPoster} />

        {/* Khung đặt xe đặt ngay ở giữa, gối lên mép dưới ảnh lớn rộng ngang */}
        <section id="booking" className="scroll-mt-28 relative z-20 -mt-12 sm:-mt-16 pb-12 sm:pb-16 px-4 sm:px-6">
          <BookingForm locations={data.stops} today={vietnamToday()} phone={s.phone} phoneDisplay={s.phone_display} />
        </section>

        <FeaturesSection interior={data.media.interior} />
        <PricingSection routes={data.routes} phone={s.phone} note={s.service_note} />
        <RouteSection stops={data.stops} routePhoto={data.media.routePhoto} {...contact} />
        <TikTokSection videos={data.tiktok} channelUrl={s.tiktok_url} />
        <ReviewsSection reviews={data.reviews} />
        <GallerySection items={data.media.gallery} />
        <FaqSection faqs={data.faqs} phone={s.phone} phoneDisplay={s.phone_display} />
      </main>

      <FooterSection {...contact} facebookUrl={s.facebook_url} tiktokUrl={s.tiktok_url} note={s.service_note} />
      <FloatingButtons {...contact} />
    </div>
  );
}
