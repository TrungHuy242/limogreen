import Image from "next/image";
import Link from "next/link";
import { AdminNav } from "@/components/admin/AdminNav";
import { requireAdmin } from "@/lib/dal";
import { logout } from "../actions";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-5xl space-y-2 px-4 pt-3">
          <div className="flex items-center justify-between gap-3">
            <Link href="/admin" className="flex items-center gap-2">
              <Image src="/images/LogoNoBakground.png" alt="LimoGreen" width={140} height={40} className="h-9 w-auto" />
              <span className="hidden text-sm font-semibold text-gray-500 sm:inline">Quản trị</span>
            </Link>
            <div className="flex items-center gap-2 text-sm">
              <Link href="/" target="_blank" className="hidden font-semibold text-[#1E6B34] hover:underline sm:inline">
                Xem trang web ↗
              </Link>
              <span className="hidden text-gray-500 md:inline">{admin.name}</span>
              <form action={logout}>
                <button type="submit" className="min-h-10 rounded-lg px-3 font-semibold text-gray-700 hover:bg-gray-100">
                  Đăng xuất
                </button>
              </form>
            </div>
          </div>
          <AdminNav />
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
    </>
  );
}
