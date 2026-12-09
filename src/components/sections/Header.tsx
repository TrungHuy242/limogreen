"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ChevronDown,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { trackEvent } from "@/components/scripts/FacebookPixel";

interface QuickRoute {
  from: string;
  to: string;
  shortLabel: string;
  desc: string;
}

const QUICK_ROUTES: QuickRoute[] = [
  {
    from: "Đà Nẵng",
    to: "Quảng Trị",
    shortLabel: "Đà Nẵng → Q.Trị",
    desc: "Sân bay, nội thành ĐN → Hải Lăng, Đông Hà",
  },
  {
    from: "Quảng Trị",
    to: "Đà Nẵng",
    shortLabel: "Q.Trị → Đà Nẵng",
    desc: "Đông Hà, TX Quảng Trị → Sân bay, nội thành ĐN",
  },
  {
    from: "Đà Nẵng",
    to: "Huế",
    shortLabel: "Đà Nẵng → Huế",
    desc: "Đưa đón tận cửa qua hầm Hải Vân",
  },
  {
    from: "Huế",
    to: "Đà Nẵng",
    shortLabel: "Huế → Đà Nẵng",
    desc: "TP Huế, Phú Bài → Sân bay, nội thành ĐN",
  },
  {
    from: "Huế",
    to: "Quảng Trị",
    shortLabel: "Huế → Q.Trị",
    desc: "TP Huế, Phú Bài → Hải Lăng, Đông Hà",
  },
  {
    from: "Quảng Trị",
    to: "Huế",
    shortLabel: "Q.Trị → Huế",
    desc: "Đông Hà, Hải Lăng → TP Huế, Phú Bài",
  },
];

export const Header = ({
  phone,
  phoneDisplay,
  zaloUrl,
  bannerText,
}: {
  phone: string;
  phoneDisplay: string;
  zaloUrl: string;
  bannerText: string;
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [retracted, setRetracted] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [routeMenuOpen, setRouteMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const lastScrollYRef = useRef(0);
  const routeMenuRef = useRef<HTMLDivElement>(null);
  const routeButtonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  // Sync --banner-h when user dismisses the top utility banner
  useEffect(() => {
    document.documentElement.style.setProperty(
      "--banner-h",
      dismissed ? "0px" : "36px"
    );
    return () => {
      document.documentElement.style.setProperty("--banner-h", "36px");
    };
  }, [dismissed]);

  // Hallmark N12: scroll-retract top utility banner using ref (listener mounts once)
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const last = lastScrollYRef.current;
      setScrolled(y > 16);

      if (y <= 24) {
        setRetracted(false);
      } else if (y > last + 6 && y > 48) {
        setRetracted(true);
      } else if (y < last - 6) {
        setRetracted(false);
      }
      lastScrollYRef.current = y;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close desktop route dropdown on outside click or Escape
  useEffect(() => {
    if (!routeMenuOpen) return;

    const onOutside = (e: MouseEvent | TouchEvent) => {
      if (routeMenuRef.current && !routeMenuRef.current.contains(e.target as Node)) {
        setRouteMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setRouteMenuOpen(false);
        routeButtonRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", onOutside);
    document.addEventListener("touchstart", onOutside, { passive: true });
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("touchstart", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [routeMenuOpen]);

  // Close mobile menu on Escape or outside click
  useEffect(() => {
    if (!mobileOpen) return;

    const onOutside = (e: MouseEvent | TouchEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };

    document.addEventListener("mousedown", onOutside);
    document.addEventListener("touchstart", onOutside, { passive: true });
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("touchstart", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const handleQuickRoute = (route: QuickRoute) => {
    setRouteMenuOpen(false);
    setMobileOpen(false);
    window.dispatchEvent(
      new CustomEvent("limogreen:select-route", {
        detail: { from: route.from, to: route.to },
      })
    );
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };

  const shouldRetract = !dismissed && retracted && !routeMenuOpen && !mobileOpen;

  return (
    <header
      ref={headerRef}
      style={
        shouldRetract
          ? { transform: "translateY(calc(var(--banner-h) * -1))" }
          : undefined
      }
      className={`nav-shell fixed top-0 left-0 w-full z-[var(--z-sticky-nav)] ${
        scrolled ? "editorial-shadow-sm" : ""
      }`}
    >
      {/* N12 Top Retracting Utility Banner */}
      {!dismissed && (
        <div className="h-[var(--banner-h)] bg-paper-2 border-b border-rule-2 text-ink-2">
          <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
            <p className="text-xs font-medium tracking-[0.01em] truncate">
              {bannerText}
            </p>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Ẩn thanh thông báo"
              className="w-9 h-9 -mr-2 rounded-lg inline-flex items-center justify-center text-muted hover:text-ink hover:bg-paper-3 transition-colors shrink-0"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Main Navigation Bar */}
      <nav
        aria-label="Điều hướng chính"
        className="h-[var(--bar-h)] bg-paper/95 backdrop-blur-sm border-b border-rule"
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
          <a
            href="#"
            aria-label="LimoGreen — Về đầu trang"
            className="shrink-0 inline-flex items-center hover:opacity-85 transition-opacity"
          >
            <Image
              src="/images/LogoNoBakground.png"
              alt="LimoGreen"
              width={612}
              height={408}
              className="h-12 sm:h-[60px] w-auto object-contain -my-1"
            />
          </a>

          {/* Desktop Navigation + Route Dropdown */}
          <div className="hidden md:flex items-center justify-center gap-1 lg:gap-2">
            <div ref={routeMenuRef} className="relative">
              <button
                ref={routeButtonRef}
                type="button"
                aria-haspopup="menu"
                aria-expanded={routeMenuOpen}
                aria-controls="header-route-menu"
                onClick={() => setRouteMenuOpen((v) => !v)}
                className={`whitespace-nowrap inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-lg text-sm font-semibold transition-colors ${
                  routeMenuOpen
                    ? "bg-paper-2 text-accent"
                    : "text-ink-2 hover:text-accent hover:bg-paper-2"
                }`}
              >
                <span>Tuyến đường</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`w-4 h-4 text-muted transition-transform duration-150 ${
                    routeMenuOpen ? "rotate-180 text-accent" : ""
                  }`}
                />
              </button>

              {routeMenuOpen && (
                <div
                  id="header-route-menu"
                  role="menu"
                  aria-label="Chọn nhanh tuyến đường"
                  className="field-popover absolute left-0 mt-2 w-[340px] p-2"
                >
                  <p className="px-3 pt-1.5 pb-2 text-xs font-medium text-muted border-b border-rule-2">
                    Chọn nhanh chiều đi để điền sẵn bên dưới
                  </p>
                  <div className="mt-1.5 space-y-0.5">
                    {QUICK_ROUTES.map((route) => (
                      <button
                        key={`${route.from}-${route.to}`}
                        type="button"
                        role="menuitem"
                        onClick={() => handleQuickRoute(route)}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-paper-2 transition-colors group"
                      >
                        <span className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-ink group-hover:text-accent whitespace-nowrap">
                            {route.from} → {route.to}
                          </span>
                          <ArrowRight
                            className="w-3.5 h-3.5 text-muted group-hover:text-accent shrink-0"
                            aria-hidden="true"
                          />
                        </span>
                        <span className="block text-xs text-muted mt-0.5 leading-snug">
                          {route.desc}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <a
              href="#features"
              className="whitespace-nowrap inline-flex items-center min-h-[44px] px-3 rounded-lg text-sm font-semibold text-ink-2 hover:text-accent hover:bg-paper-2 transition-colors"
            >
              Thông số xe
            </a>
            <a
              href="#gia-ve"
              className="whitespace-nowrap inline-flex items-center min-h-[44px] px-3 rounded-lg text-sm font-semibold text-ink-2 hover:text-accent hover:bg-paper-2 transition-colors"
            >
              Giá vé
            </a>
            <a
              href="#route"
              className="whitespace-nowrap inline-flex items-center min-h-[44px] px-3 rounded-lg text-sm font-semibold text-ink-2 hover:text-accent hover:bg-paper-2 transition-colors"
            >
              Lộ trình
            </a>
            <a
              href="#booking"
              className="whitespace-nowrap inline-flex items-center min-h-[44px] px-3 rounded-lg text-sm font-semibold text-ink-2 hover:text-accent hover:bg-paper-2 transition-colors"
            >
              Đặt xe
            </a>
          </div>

          {/* Right CTA + Mobile Menu Button */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={`tel:${phone}`}
              onClick={() => trackEvent("Call_Header")}
              className="whitespace-nowrap inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 sm:px-5 rounded-xl bg-accent hover:bg-accent-hover text-accent-ink font-semibold text-xs sm:text-sm transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 shrink-0 hidden sm:inline" aria-hidden="true" />
              <span className="hidden lg:inline">Hotline:</span> {phoneDisplay}
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Đóng menu điều hướng" : "Mở menu điều hướng"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-panel"
              className="md:hidden min-w-[44px] min-h-[44px] rounded-xl border border-rule bg-surface hover:bg-paper-2 text-ink inline-flex items-center justify-center transition-colors"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Slide-Down Navigation Panel + Backdrop Scrim */}
      {mobileOpen && (
        <>
          <button
            type="button"
            tabIndex={-1}
            aria-label="Đóng nền menu"
            onClick={() => setMobileOpen(false)}
            className="md:hidden fixed inset-x-0 top-[calc(var(--banner-h)+var(--bar-h))] bottom-0 w-full cursor-default bg-ink/35 backdrop-blur-[1px]"
          />
          <div
            id="mobile-nav-panel"
            className="relative z-10 md:hidden bg-surface border-b border-rule editorial-shadow-sm px-4 py-4"
          >
            <div className="max-w-7xl mx-auto space-y-4">
              <div>
                <p className="text-xs font-semibold text-muted mb-2">
                  Chọn nhanh tuyến đi (hai chiều)
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {QUICK_ROUTES.map((route) => (
                    <button
                      key={`mobile-${route.from}-${route.to}`}
                      type="button"
                      onClick={() => handleQuickRoute(route)}
                      className="min-h-[44px] px-2.5 rounded-xl border border-rule bg-paper hover:bg-paper-2 text-ink text-xs font-semibold whitespace-nowrap inline-flex items-center justify-center transition-colors"
                    >
                      {route.shortLabel}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-rule-2 pt-3 flex flex-col gap-1">
                <a
                  href="#booking"
                  onClick={() => setMobileOpen(false)}
                  className="min-h-[44px] px-3 rounded-lg text-sm font-semibold text-ink hover:bg-paper-2 inline-flex items-center whitespace-nowrap"
                >
                  Đặt chuyến trực tuyến
                </a>
                <a
                  href="#features"
                  onClick={() => setMobileOpen(false)}
                  className="min-h-[44px] px-3 rounded-lg text-sm font-semibold text-ink hover:bg-paper-2 inline-flex items-center whitespace-nowrap"
                >
                  Thông số VinFast Limo Green
                </a>
                <a
                  href="#gia-ve"
                  onClick={() => setMobileOpen(false)}
                  className="min-h-[44px] px-3 rounded-lg text-sm font-semibold text-ink hover:bg-paper-2 inline-flex items-center whitespace-nowrap"
                >
                  Giá vé
                </a>
                <a
                  href="#route"
                  onClick={() => setMobileOpen(false)}
                  className="min-h-[44px] px-3 rounded-lg text-sm font-semibold text-ink hover:bg-paper-2 inline-flex items-center whitespace-nowrap"
                >
                  Lộ trình &amp; cam kết
                </a>
              </div>

              <div className="border-t border-rule-2 pt-3">
                <a
                  href={zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="w-full min-h-[44px] px-4 rounded-xl border border-accent bg-paper-2 hover:bg-paper-3 text-accent font-semibold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Nhắn Zalo đặt xe nhanh
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
};
