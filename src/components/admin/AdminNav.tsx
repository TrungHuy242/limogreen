"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/admin", label: "Tổng quan" },
  { href: "/admin/bookings", label: "Đặt xe" },
  { href: "/admin/routes", label: "Giá & tuyến" },
  { href: "/admin/stops", label: "Điểm đón" },
  { href: "/admin/reviews", label: "Đánh giá" },
  { href: "/admin/media", label: "Ảnh & video" },
  { href: "/admin/tiktok", label: "TikTok" },
  { href: "/admin/faqs", label: "Hỏi đáp" },
  { href: "/admin/settings", label: "Cài đặt" },
  { href: "/admin/password", label: "Mật khẩu" },
];

export function AdminNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Quản trị" className="-mx-4 overflow-x-auto px-4">
      <ul className="flex gap-1 pb-1">
        {LINKS.map((link) => {
          const active = link.href === "/admin" ? pathname === "/admin" : pathname.startsWith(link.href);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-10 items-center whitespace-nowrap rounded-lg px-3 text-sm font-semibold",
                  active ? "bg-[#12301F] text-white" : "text-gray-700 hover:bg-gray-100"
                )}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
