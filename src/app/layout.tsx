import type { Metadata } from "next";
import "./globals.css";
import { SITE_URL } from "@/lib/seo";

// Font Newsreader + Be Vietnam Pro tự host trong public/fonts, khai báo ở globals.css.

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "LimoGreen – Xe điện 7 chỗ Đà Nẵng – Huế – Quảng Trị",
  description:
    "Xe điện 7 chỗ VinFast Limo Green chạy ghép Đà Nẵng – Huế – Quảng Trị và ngược lại, 24/24. Đón tận cửa, trả tận nơi, êm và không mùi xăng.",
  keywords: [
    "xe ghép Quảng Trị Đà Nẵng",
    "xe điện Đà Nẵng Quảng Trị",
    "xe điện Đà Nẵng Huế Quảng Trị",
    "xe Khe Sanh Đà Nẵng",
    "LimoGreen",
    "VinFast Limo Green 7 chỗ",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "LimoGreen – Xe điện 7 chỗ Đà Nẵng – Huế – Quảng Trị",
    description: "Xe điện 7 chỗ VinFast Limo Green đưa đón tận nơi tuyến Đà Nẵng – Huế – Quảng Trị, chạy 24/24.",
    url: "/",
    siteName: "LimoGreen",
    type: "website",
    locale: "vi_VN",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className="font-sans antialiased bg-paper text-ink" suppressHydrationWarning>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[600] focus:bg-accent focus:text-accent-ink focus:px-4 focus:py-2.5 focus:rounded-lg focus:font-semibold"
        >
          Chuyển đến nội dung chính
        </a>
        {children}
      </body>
    </html>
  );
}
