import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/seo";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "LimoGreen – Xe điện ghép Đà Nẵng – Huế – Quảng Trị | 0933 737 474",
  description:
    "Xe điện VinFast VF8 chạy ghép Đà Nẵng – Huế – Quảng Trị và ngược lại, 24/24. Đón tận cửa, trả tận nơi, êm và không mùi xăng. Đặt xe: 0933 737 474.",
  keywords: [
    "xe ghép Quảng Trị Đà Nẵng",
    "xe điện Đà Nẵng Quảng Trị",
    "xe Đà Nẵng Huế",
    "xe Huế Quảng Trị",
    "xe Khe Sanh Đà Nẵng",
    "LimoGreen",
    "VinFast VF8",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "LimoGreen – Xe điện ghép Đà Nẵng – Huế – Quảng Trị",
    description: "VinFast VF8 chạy ghép 24/24. Đón tận cửa, trả tận nơi. Gọi: 0933 737 474",
    url: "/",
    siteName: "LimoGreen",
    type: "website",
    locale: "vi_VN",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={beVietnam.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
