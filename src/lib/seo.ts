import type { SiteSettings } from "./data";

// Tên miền chính thức, đặt bằng biến môi trường SITE_URL trên VPS.
export const SITE_URL = (process.env.SITE_URL || "https://limogreen.vercel.app").replace(/\/$/, "");

// JSON-LD LocalBusiness cho Google, số điện thoại và mạng xã hội lấy từ phần Cài đặt trong admin.
export function buildLocalBusinessSchema(settings: SiteSettings) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "LimoGreen – Xe điện 7 chỗ",
    url: SITE_URL,
    image: `${SITE_URL}/opengraph-image.png`,
    logo: `${SITE_URL}/images/LogoNoBakground.png`,
    telephone: "+84" + settings.phone.replace(/^0/, ""),
    description:
      "Dịch vụ xe điện 7 chỗ VinFast Limo Green tuyến Đà Nẵng – Huế – Quảng Trị và ngược lại. Xe ghép chạy 24/24, đưa đón tận nơi.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Đà Nẵng",
      addressCountry: "VN",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    sameAs: [settings.zalo_url, settings.facebook_url, settings.tiktok_url],
    areaServed: [
      { "@type": "City", name: "Đà Nẵng" },
      { "@type": "City", name: "Huế" },
      { "@type": "City", name: "Quảng Trị" },
    ],
  };
}
