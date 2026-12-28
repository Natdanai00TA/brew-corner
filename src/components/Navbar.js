"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import BrandLogo from "@/components/BrandLogo";

const MEGA_MENUS = {
  brand: {
    titleLines: ["BREW", "CORNER"],
    cards: [
      {
        title: "เรื่องราวของเรา",
        href: "/about",
        image: "/images/hero-1.jpg",
      },
      {
        title: "เมล็ดคั่วสดประจำสัปดาห์",
        href: "/#coffee-cycle",
        image: "/images/roast-macro.jpg",
      },
      {
        title: "Dirty Coffee ซิกเนเจอร์",
        href: "/menu/8",
        image: "/images/dirty-coffee.jpg",
      },
    ],
  },
  culture: {
    titleLines: ["COFFEE", "CULTURE"],
    cards: [
      {
        title: "เส้นทางของกาแฟ",
        href: "/#coffee-cycle",
        image: "/images/coffee-highlands.jpg",
      },
      {
        title: "ศูนย์ทดลองคั่วและสกัด",
        href: "/#brew-culture",
        image: "/images/espresso-crema.jpg",
      },
      {
        title: "Brew Quiz ค้นหาแก้วที่ใช่",
        href: "/#brew-quiz",
        image: "/images/yuzu-espresso.jpg",
      },
    ],
  },
};

const LEFT_LINKS = [
  { href: "/about", label: "BREW CORNER", megaKey: "brand" },
  { href: "/#brew-culture", label: "COFFEE CULTURE", megaKey: "culture" },
  { href: "/menu", label: "MENU" },
];

const RIGHT_LINKS = [
  { href: "/#coffee-cycle", label: "COFFEE CYCLE" },
  { href: "/#coffee-journal", label: "JOURNAL" },
  { href: "/about", label: "ABOUT US" },
];

export default function Navbar() {
  const pathname = usePathname();
  const barRef = useRef(null);
  const openTimerRef = useRef(null);
  const closeTimerRef = useRef(null);

  const [hoverPill, setHoverPill] = useState({ left: 0, width: 0, opacity: 0 });
  const [activeMega, setActiveMega] = useState(null);
  const [displayedMega, setDisplayedMega] = useState("brand");
  const [mobileOpen, setMobileOpen] = useState(false);

  const clearTimers = () => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  useEffect(() => () => clearTimers(), []);

  const scheduleClose = () => {
    clearTimers();
    closeTimerRef.current = setTimeout(() => {
      setActiveMega(null);
      setHoverPill((prev) => ({ ...prev, opacity: 0 }));
    }, 120);
  };

  const handleLinkEnter = (e, megaKey) => {
    clearTimers();
    if (barRef.current) {
      const br = barRef.current.getBoundingClientRect();
      const ir = e.currentTarget.getBoundingClientRect();
      // Brew Corner formula: rect.left - 14px, rect.width + 28px
      setHoverPill({
        left: ir.left - br.left - 18,
        width: ir.width + 36,
        opacity: 1,
      });
    }

    if (megaKey) {
      if (activeMega) {
        // Already open: switch content immediately without delay
        setActiveMega(megaKey);
        setDisplayedMega(megaKey);
      } else {
        // Brew Corner 180ms-250ms hover-intent so passing over doesn't flicker
        openTimerRef.current = setTimeout(() => {
          setDisplayedMega(megaKey);
          setActiveMega(megaKey);
        }, 180);
      }
    } else {
      setActiveMega(null);
    }
  };

  const handleBarLeave = () => {
    scheduleClose();
  };

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const megaData = MEGA_MENUS[displayedMega];

  return (
    <>
      {/* Hidden SVG ClipPath Defs for the Exact Notched Glass Bar Silhouette (1116 x 94) */}
      <svg
        aria-hidden="true"
        focusable="false"
        width="0"
        height="0"
        className="pointer-events-none absolute h-0 w-0"
      >
        <defs>
          <clipPath id="brew-menu-notch" clipPathUnits="objectBoundingBox">
            {/*
              Left half:  x 0..518 (y 24..70, height 46, rx 23), inner diagonal notch beveled at ~-22deg to hug our tilted coffee-bean logo
              Right half: x 598..1116 (exact symmetric mirror around x = 558!), inner diagonal notch matching cleanly
              Scale: 1/1116 = 0.0008960573, 1/94 = 0.0106382979
            */}
            <path
              d="M522 24L506 70H23C10.2975 70 0 59.7025 0 47C0 34.2975 10.2975 24 23 24H522ZM1093 24C1105.7 24 1116 34.2975 1116 47C1116 59.7025 1105.7 70 1093 70H610L594 24H1093Z"
              transform="scale(0.0008960573 0.0106382979)"
            />
          </clipPath>
        </defs>
      </svg>

      {/* Fixed Top Navigation Wrapper */}
      <header className="pointer-events-none fixed top-0 right-0 left-0 z-50 px-4 pt-[6px] sm:px-8">
        <div className="relative mx-auto flex h-[94px] max-w-[1440px] items-center justify-between">
          {/* Far Left Pill (TH) */}
          <div className="pointer-events-auto inline-flex h-10 items-center gap-2 rounded-full border border-[#fcf3ed]/15 bg-[#0e0a08]/72 px-5 text-xs font-medium tracking-[0.1em] text-[#f8eae0] backdrop-blur-md">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18" />
              <path d="M12 3a14 14 0 0 1 0 18" />
              <path d="M12 3a14 14 0 0 0 0 18" />
            </svg>
            <span>TH</span>
          </div>

          {/* ==========================================================
              DESKTOP NOTCHED BAR + MEGA-MENU (pointer-events-none shell so closed popup NEVER blocks page!)
             ========================================================== */}
          <div className="brew-nav-shell pointer-events-none absolute top-0 left-1/2 hidden -translate-x-1/2 lg:block">
            {/* 94px Main Bar Container (only the pill strip + logo catch pointer events) */}
            <div
              ref={barRef}
              className="pointer-events-none relative h-[94px] w-full"
            >
              {/* Layer 1: Clipped Frosted Glass Background (exact 1116x94 notch) */}
              <div
                aria-hidden="true"
                className="brew-nav-bg pointer-events-none absolute inset-0"
              />

              {/* Layer 2: Sliding Hover Pill + Masked Gradient Border */}
              <div
                aria-hidden="true"
                className="brew-nav-pill-border pointer-events-none absolute top-[28px] left-0 h-[38px] rounded-[110px] bg-[#fcf3ed]/13"
                style={{
                  width: `${hoverPill.width}px`,
                  opacity: hoverPill.opacity,
                  transform: `translate3d(${hoverPill.left}px, 0, 0)`,
                  transition:
                    "transform 0.35s cubic-bezier(.77,0,.175,1), width 0.35s cubic-bezier(.77,0,.175,1), opacity 0.25s cubic-bezier(.77,0,.175,1)",
                }}
              />

              {/* Layer 3: Dead-Center Brew Corner Logo Sitting in the Cutout */}
              <Link
                href="/"
                aria-label="Brew Corner หน้าแรก"
                onMouseEnter={() => {
                  clearTimers();
                  setHoverPill((prev) => ({ ...prev, opacity: 0 }));
                  setActiveMega(null);
                }}
                className="pointer-events-auto absolute top-1/2 left-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-transform duration-300 hover:scale-110 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#edd1bd]/50"
              >
                <BrandLogo variant="filled" size={46} />
              </Link>

              {/* Layer 4: Interactive 46px Nav Pill Strip (px-[22px] -> 22-18 = 4px exact concentric inset at both curved caps!) */}
              <nav
                aria-label="หลัก"
                onMouseEnter={clearTimers}
                onMouseLeave={handleBarLeave}
                className="pointer-events-auto relative top-[24px] z-10 flex h-[46px] w-full items-center justify-between px-[22px]"
              >
                {/* Left Group (3 links, symmetric 42.5% width) */}
                <ul className="flex w-[42.5%] items-center justify-between">
                  {LEFT_LINKS.map((item) => {
                    const active =
                      (item.megaKey && activeMega === item.megaKey) ||
                      (!item.megaKey && isActive(item.href));
                    return (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          onMouseEnter={(e) => handleLinkEnter(e, item.megaKey)}
                          onClick={() => setActiveMega(null)}
                          className={`relative inline-flex items-center gap-1.5 py-2 text-[12px] font-medium tracking-[0.07em] whitespace-nowrap uppercase transition-colors xl:text-[12.5px] ${
                            active
                              ? "text-[#fcf3ed]"
                              : "text-[#f8eae0]/90 hover:text-[#fcf3ed]"
                          }`}
                        >
                          <span>{item.label}</span>
                          {item.megaKey && (
                            <svg
                              width="11"
                              height="11"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              className={`transition-transform duration-300 ${
                                activeMega === item.megaKey ? "rotate-180" : ""
                              }`}
                              aria-hidden="true"
                            >
                              <path d="M6 9l6 6 6-6" />
                            </svg>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                {/* Right Group (3 links, symmetric 42.5% width) */}
                <ul className="flex w-[42.5%] items-center justify-between">
                  {RIGHT_LINKS.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onMouseEnter={(e) => handleLinkEnter(e, null)}
                        onClick={() => setActiveMega(null)}
                        className={`relative inline-flex items-center py-2 text-[12px] font-medium tracking-[0.07em] whitespace-nowrap uppercase transition-colors xl:text-[12.5px] ${
                          isActive(item.href)
                            ? "text-[#fcf3ed]"
                            : "text-[#f8eae0]/90 hover:text-[#fcf3ed]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Hover Bridge (ONLY active when Mega-Menu is open, closes 10px gap seamlessly) */}
            {activeMega && (
              <div
                aria-hidden="true"
                onMouseEnter={clearTimers}
                onMouseLeave={handleBarLeave}
                className="pointer-events-auto absolute top-[68px] right-0 left-0 h-[16px]"
              />
            )}

            {/* Exact Brew Corner 292px Frosted Mega-Menu Popup (tight 10px gap below 70px bar) */}
            <div
              onMouseEnter={clearTimers}
              onMouseLeave={handleBarLeave}
              className={`brew-submenu absolute top-[80px] right-0 left-0 flex w-full flex-col border border-[#fcf3ed]/10 text-[#fcf3ed] shadow-[0_32px_68px_-20px_rgba(0,0,0,0.82)] ${
                activeMega ? "is-open" : ""
              }`}
            >
              {/* Top Row: Left Condensed Title + Right 3 Rounded Photo Cards */}
              <div className="flex flex-1 items-start justify-between px-[25px] pt-[25px] pb-[22px]">
                <div className="brew-sub-title w-[150px] flex-none">
                  <h2 className="font-display text-4xl font-bold leading-[0.94] tracking-[-0.02em] text-[#fcf3ed] uppercase">
                    {megaData.titleLines[0]}
                    <br />
                    {megaData.titleLines[1]}
                  </h2>
                </div>

                <ul className="brew-sub-cards flex items-start gap-6">
                  {megaData.cards.map((card) => (
                    <li key={card.title} className="brew-sub-card">
                      <Link
                        href={card.href}
                        onClick={() => setActiveMega(null)}
                        className="flex flex-col items-center gap-3 text-center"
                      >
                        <div className="brew-sub-media relative h-[138px] w-[205px] overflow-hidden rounded-xl border border-[#fcf3ed]/10 bg-[#2b1b14] xl:h-[156px] xl:w-[238px]">
                          <Image
                            src={card.image}
                            alt={card.title}
                            fill
                            sizes="240px"
                            className="object-cover"
                          />
                        </div>
                        <p className="brew-sub-card-title text-sm font-normal text-[#f8eae0]/92">
                          {card.title}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Row: Double-Hairline Separator + Socials + Copyright (0.25s delay) */}
              <div className="brew-sub-bottom relative flex h-[52px] items-center justify-between px-[25px]">
                <span
                  aria-hidden="true"
                  className="brew-sub-sep absolute top-0 right-0 left-0"
                />
                <div className="flex items-center gap-3">
                  {["FB", "IG", "YT", "LI"].map((soc) => (
                    <a
                      key={soc}
                      href="#top"
                      className="brew-footer-link grid h-[26px] w-[26px] place-items-center rounded-full bg-[#fcf3ed]/85 text-[10px] font-semibold text-[#2b1b14]"
                    >
                      {soc}
                    </a>
                  ))}
                </div>
                <span className="text-xs font-light tracking-[0.06em] text-[#fcf3ed]/70">
                  2026 © Brew Corner
                </span>
              </div>
            </div>
          </div>

          {/* Mobile Center Logo */}
          <Link
            href="/"
            aria-label="Brew Corner หน้าแรก"
            className="pointer-events-auto flex items-center justify-center rounded-full border border-[#fcf3ed]/14 bg-[#120c09]/72 p-2 backdrop-blur-md lg:hidden"
          >
            <BrandLogo variant="filled" size={34} />
          </Link>

          {/* Far Right Pill (Hours on Desktop / MENU on Mobile) */}
          <div className="pointer-events-auto flex justify-end">
            <Link
              href="/menu"
              className="hidden h-10 items-center rounded-full border border-[#fcf3ed]/15 bg-[#0e0a08]/72 px-5 text-xs font-normal tracking-[0.1em] text-[#f8eae0] tabular-nums backdrop-blur-md transition-colors hover:border-[#fcf3ed]/35 hover:bg-[#fcf3ed]/15 lg:inline-flex"
            >
              08:00 – 18:00
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 items-center rounded-full border border-[#fcf3ed]/15 bg-[#0e0a08]/76 px-6 text-xs font-medium tracking-[0.14em] text-[#f8eae0] uppercase backdrop-blur-md lg:hidden"
            >
              {mobileOpen ? "CLOSE" : "MENU"}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Frosted Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex flex-col justify-between bg-[#1c1410]/96 px-6 pt-28 pb-10 text-[#f8eae0] backdrop-blur-2xl lg:hidden">
          <nav className="flex flex-col divide-y divide-[#f8eae0]/12 border-t border-b border-[#f8eae0]/12">
            {[
              { href: "/", label: "หน้าแรก" },
              { href: "/menu", label: "เมนูทั้งหมด (12)" },
              { href: "/#coffee-cycle", label: "เส้นทางกาแฟ" },
              { href: "/#brew-culture", label: "วัฒนธรรมกาแฟ" },
              { href: "/#brew-quiz", label: "Brew Quiz" },
              { href: "/about", label: "เกี่ยวกับร้าน" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-4 text-xl font-light tracking-tight text-[#edd1bd]"
              >
                <span>{item.label}</span>
                <span className="text-sm text-[#e3c1ad]/60">→</span>
              </Link>
            ))}
          </nav>
          <div className="flex items-center justify-between text-xs font-light tracking-[0.12em] text-[#f8eae0]/60 uppercase">
            <span>Brew Corner · Modern Coffee</span>
            <span>08:00 – 18:00 น.</span>
          </div>
        </div>
      )}
    </>
  );
}
