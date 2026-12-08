"use client";

import { trackEvent } from "@/components/scripts/FacebookPixel";

// Link gọi/Zalo có ghi nhận sự kiện Facebook Pixel.
export function TrackedLink({
  event,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { event: string }) {
  return (
    <a
      {...props}
      onClick={(e) => {
        trackEvent(event);
        props.onClick?.(e);
      }}
    />
  );
}
