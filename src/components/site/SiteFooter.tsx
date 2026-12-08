import Image from "next/image";
import type { SiteSettings } from "@/lib/data";
import { PhoneIcon } from "./icons";
import { TrackedLink } from "./TrackedLink";

export function FinalCta({ settings }: { settings: SiteSettings }) {
  return (
    <section aria-label="Đặt xe" className="px-4 pb-24">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-10 rounded-[2rem] bg-leaf p-8 text-white sm:p-12">
        <div className="min-w-0 flex-1 basis-[420px] space-y-5">
          <h2 className="text-[clamp(2rem,4.5vw,3.2rem)] font-extrabold leading-[1.08] tracking-tight">Chuyến tới, để LimoGreen lo.</h2>
          <TrackedLink
            href={`tel:${settings.phone}`}
            event="Call_Final"
            className="inline-flex items-center gap-3 whitespace-nowrap text-[clamp(1.9rem,4vw,2.75rem)] font-extrabold"
          >
            <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-lime text-night">
              <PhoneIcon className="size-6" />
            </span>
            {settings.phone_display}
          </TrackedLink>
          <p className="text-white/85">{settings.service_note}</p>
        </div>
        <div className="flex items-center gap-5 rounded-3xl bg-white p-5 pr-7 text-ink">
          <Image src="/images/QRZalo.png" alt="Mã QR Zalo LimoGreen" width={140} height={140} className="size-[120px] sm:size-[140px]" />
          <div className="space-y-2">
            <p className="text-lg font-bold">Quét để chat Zalo</p>
            <TrackedLink
              href={settings.zalo_url}
              target="_blank"
              rel="noopener noreferrer"
              event="Zalo_Final"
              className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-night px-5 text-sm font-bold text-on-night"
            >
              Mở Zalo
            </TrackedLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="bg-night px-4 pb-28 pt-16 text-on-night-muted sm:pb-16">
      <div className="mx-auto max-w-6xl space-y-10">
        <p className="max-w-3xl text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold leading-tight text-on-night">
          Đi xanh – Sống xanh – <span className="text-lime">Tương lai xanh.</span>
        </p>
        <div className="flex flex-wrap items-center justify-between gap-6 text-sm">
          <Image src="/images/LogoNoBakground.png" alt="LimoGreen" width={160} height={44} className="h-10 w-auto brightness-0 invert" />
          <ul className="flex flex-wrap gap-x-6 gap-y-3 font-semibold text-on-night">
            <li><a href={`tel:${settings.phone}`} className="whitespace-nowrap hover:text-lime">{settings.phone_display}</a></li>
            <li><a href={settings.zalo_url} target="_blank" rel="noopener noreferrer" className="hover:text-lime">Zalo</a></li>
            <li><a href={settings.facebook_url} target="_blank" rel="noopener noreferrer" className="hover:text-lime">Facebook</a></li>
            <li><a href={settings.tiktok_url} target="_blank" rel="noopener noreferrer" className="hover:text-lime">TikTok</a></li>
          </ul>
          <span>© LimoGreen</span>
        </div>
      </div>
    </footer>
  );
}
