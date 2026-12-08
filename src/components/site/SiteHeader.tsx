import Image from "next/image";
import { PhoneIcon } from "./icons";
import { TrackedLink } from "./TrackedLink";

export function SiteHeader({ phone, phoneDisplay }: { phone: string; phoneDisplay: string }) {
  return (
    <header className="sticky top-0 z-50 border-b border-night-line bg-night/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-[72px]">
        <a href="#top" aria-label="LimoGreen – về đầu trang" className="shrink-0">
          <Image
            src="/images/LogoNoBakground.png"
            alt="LimoGreen"
            width={180}
            height={50}
            priority
            className="h-10 w-auto brightness-0 invert sm:h-11"
          />
        </a>
        <nav aria-label="Chính" className="hidden items-center gap-7 text-[15px] font-medium text-on-night-muted md:flex">
          <a href="#chuyen-di" className="hover:text-on-night">Chuyến đi</a>
          <a href="#gia-ve" className="hover:text-on-night">Giá vé</a>
          <a href="#video" className="hover:text-on-night">Video</a>
          <a href="#hoi-dap" className="hover:text-on-night">Hỏi đáp</a>
        </nav>
        <TrackedLink
          href={`tel:${phone}`}
          event="Call_Header"
          className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-lime px-4 text-[15px] font-bold text-night transition-colors hover:bg-lime-strong sm:px-5"
        >
          <PhoneIcon className="size-4" />
          {phoneDisplay}
        </TrackedLink>
      </div>
    </header>
  );
}
