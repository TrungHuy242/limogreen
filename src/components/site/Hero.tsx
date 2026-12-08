/* eslint-disable @next/next/no-img-element -- ảnh/video tải lên phục vụ từ /uploads */
import Image from "next/image";
import type { MediaItem, SiteSettings } from "@/lib/data";
import { BookingForm } from "./BookingForm";
import { ChatIcon, PhoneIcon } from "./icons";
import { TrackedLink } from "./TrackedLink";

export function Hero({
  settings,
  video,
  poster,
  routeOptions,
}: {
  settings: SiteSettings;
  video: MediaItem | null;
  poster: MediaItem | null;
  routeOptions: string[];
}) {
  const hasMedia = Boolean(video || poster);

  return (
    <section id="top" aria-label="Giới thiệu" className="relative bg-night text-on-night">
      <div className="relative isolate overflow-hidden">
        {/* Nền: video quay từ trong xe (admin tải lên), hoặc ảnh, hoặc ảnh xe mặc định */}
        {video ? (
          <video
            className="absolute inset-0 -z-10 size-full object-cover"
            src={video.path}
            poster={poster?.path}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
        ) : poster ? (
          <img src={poster.path} alt={poster.alt ?? ""} className="absolute inset-0 -z-10 size-full object-cover" />
        ) : null}
        {hasMedia && <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/80 to-night/20" />}

        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-36 pt-14 sm:pt-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:pb-44">
          <div className="min-w-0 space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-night-line px-3 py-1.5 text-sm font-medium text-on-night-muted">
              <span aria-hidden="true" className="size-2 rounded-full bg-lime" />
              {settings.service_note}
            </p>
            <h1 className="text-[clamp(2.4rem,6vw,4.3rem)] font-extrabold leading-[1.04] tracking-tight [overflow-wrap:anywhere]">
              {settings.hero_title}
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-on-night-muted">{settings.hero_subtitle}</p>
            <div className="flex flex-wrap gap-3">
              <TrackedLink
                href={`tel:${settings.phone}`}
                event="Call_Hero"
                className="inline-flex min-h-14 items-center gap-2.5 whitespace-nowrap rounded-full bg-lime px-7 text-[17px] font-bold text-night transition-colors hover:bg-lime-strong"
              >
                <PhoneIcon className="size-5" />
                Gọi {settings.phone_display}
              </TrackedLink>
              <TrackedLink
                href={settings.zalo_url}
                target="_blank"
                rel="noopener noreferrer"
                event="Zalo_Hero"
                className="inline-flex min-h-14 items-center gap-2.5 whitespace-nowrap rounded-full border border-on-night-muted/50 px-7 text-[17px] font-semibold transition-colors hover:bg-white/10"
              >
                <ChatIcon className="size-5" />
                Nhắn Zalo
              </TrackedLink>
            </div>
          </div>

          {!hasMedia && (
            <div aria-hidden="true" className="relative hidden h-[420px] lg:block">
              <div className="absolute -right-40 top-10 h-[380px] w-[560px] rounded-l-full bg-leaf" />
              <Image
                src="/images/Xe.png"
                alt=""
                width={477}
                height={523}
                priority
                className="absolute left-1/2 top-0 h-auto w-[380px] -translate-x-1/3 drop-shadow-[0_40px_40px_rgba(0,0,0,0.45)]"
              />
            </div>
          )}
        </div>
      </div>

      <div className="relative z-10 mx-auto -mt-24 max-w-6xl px-4 lg:-mt-28">
        <BookingForm routeOptions={routeOptions} phone={settings.phone} phoneDisplay={settings.phone_display} />
      </div>
    </section>
  );
}
