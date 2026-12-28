"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import BrandLogo from "@/components/BrandLogo";
import BrewButton from "@/components/BrewButton";
import { subscribeScroll } from "@/lib/smoothScroll";

function FooterCard() {
  return (
    <footer className="relative z-10 mx-auto w-full max-w-[1360px] rounded-2xl border border-[#f8eae0]/15 bg-[#140e07]/62 px-6 py-8 text-[#f8eae0] backdrop-blur-xl sm:px-10">
      <div className="flex items-center justify-between border-b border-[#f8eae0]/15 pb-6">
        <Link href="/" aria-label="Brew Corner">
          <BrandLogo variant="outline" size={44} />
        </Link>
        <div className="flex items-center gap-2.5">
          {["FB", "IG", "YT", "LI"].map((soc) => (
            <a
              key={soc}
              href="#top"
              className="brew-footer-link grid h-9 w-9 place-items-center rounded-full bg-[#f8eae0] text-xs font-semibold text-[#2b1b14]"
            >
              {soc}
            </a>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8 border-b border-[#f8eae0]/15 py-7 sm:grid-cols-4">
        <div>
          <p className="font-display text-base tracking-[0.06em] text-[#f8eae0] uppercase">
            BREW CORNER
          </p>
          <ul className="mt-3 space-y-2 text-sm font-light text-[#f8eae0]/75">
            <li>
              <Link href="/" className="brew-footer-link inline-block">
                หน้าแรก
              </Link>
            </li>
            <li>
              <Link href="/about" className="brew-footer-link inline-block">
                เรื่องราวของร้าน
              </Link>
            </li>
            <li>
              <Link
                href="/#brew-culture"
                className="brew-footer-link inline-block"
              >
                วัฒนธรรมกาแฟ
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-display text-base tracking-[0.06em] text-[#f8eae0] uppercase">
            HOUSE MENU
          </p>
          <ul className="mt-3 space-y-2 text-sm font-light text-[#f8eae0]/75">
            <li>
              <Link href="/menu" className="brew-footer-link inline-block">
                ดูเมนูทั้งหมด (12)
              </Link>
            </li>
            <li>
              <Link href="/menu/8" className="brew-footer-link inline-block">
                Dirty Coffee · ซิกเนเจอร์
              </Link>
            </li>
            <li>
              <Link href="/menu/11" className="brew-footer-link inline-block">
                Yuzu Espresso
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-display text-base tracking-[0.06em] text-[#f8eae0] uppercase">
            EXPERIENCE
          </p>
          <ul className="mt-3 space-y-2 text-sm font-light text-[#f8eae0]/75">
            <li>
              <Link
                href="/#coffee-cycle"
                className="brew-footer-link inline-block"
              >
                The Coffee Cycle
              </Link>
            </li>
            <li>
              <Link
                href="/#brew-quiz"
                className="brew-footer-link inline-block"
              >
                Brew Quiz
              </Link>
            </li>
            <li>
              <Link
                href="/#coffee-journal"
                className="brew-footer-link inline-block"
              >
                The Coffee Journal
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-display text-base tracking-[0.06em] text-[#f8eae0] uppercase">
            OPEN DAILY
          </p>
          <p className="mt-3 text-sm font-light text-[#f8eae0]/80">
            เปิดบริการทุกวัน 08:00 – 18:00 น.
          </p>
          <p className="mt-1.5 text-xs font-light tracking-[0.12em] text-[#f8eae0]/55 uppercase">
            Roasted Fresh Weekly · 9 Bar
          </p>
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-2 pt-5 text-[11px] tracking-[0.14em] text-[#f8eae0]/55 uppercase sm:flex-row">
        <span>2026 © BREW CORNER · นายณัฐดนัย โพธิ์บัว</span>
        <span>BREW CORNER MODERN COFFEE HOUSE</span>
      </div>
    </footer>
  );
}

export default function SiteFooter() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const contentRef = useRef(null);
  const darkenRef = useRef(null);
  const cardWrapRef = useRef(null);

  // Exact Brew Corner Pre-Footer Parallax + Exit Compression + Footer Rise Scrub
  useEffect(() => {
    if (!isHome) return;
    const sec = sectionRef.current;
    if (!sec) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const update = () => {
      const rect = sec.getBoundingClientRect();
      const vh = window.innerHeight || 900;

      // 1. Entry parallax (top bottom -> bottom bottom): yPercent -18% -> 0%, scale 1.1 -> 1.0
      const enterP = Math.max(0, Math.min(1, (vh - rect.top) / vh));
      if (bgRef.current) {
        const yPct = -18 + enterP * 18;
        const sc = 1.1 - enterP * 0.1;
        bgRef.current.style.transform = `translate3d(0, ${yPct.toFixed(2)}%, 0) scale(${sc.toFixed(3)})`;
      }

      // 2. Exit compression as Footer slides over Sticky Pre-Footer (top top -> bottom bottom)
      const totalOver = Math.max(1, rect.height - vh);
      const exitP = Math.max(0, Math.min(1, -rect.top / totalOver));
      if (contentRef.current) {
        const sc = 1 - exitP * 0.06; // 1.0 -> 0.94
        contentRef.current.style.transform = `scale(${sc.toFixed(3)})`;
      }
      if (darkenRef.current) {
        darkenRef.current.style.opacity = (exitP * 0.42).toFixed(3);
      }
      if (cardWrapRef.current) {
        const yPx = (1 - exitP) * 90;
        const sc = 1 + (1 - exitP) * 0.04;
        cardWrapRef.current.style.transform = `translate3d(0, ${yPx.toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
      }
    };

    update();
    return subscribeScroll(update);
  }, [isHome]);

  if (!isHome) {
    return (
      <div className="bg-[#2b1b14] px-4 py-10 sm:px-8">
        <FooterCard />
      </div>
    );
  }

  // Exact Brew Corner Sticky Pre-Footer with Scrubbed Parallax & Sliding Frosted Glass Footer
  return (
    <section ref={sectionRef} className="relative bg-[#110b08]">
      <div className="sticky top-0 flex h-[88vh] min-h-[600px] w-full flex-col items-center justify-center overflow-hidden px-6 text-center">
        <div
          ref={bgRef}
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <Image
            src="/images/coffee-highlands.jpg"
            alt="ไร่กาแฟอาราบิก้ายอดดอย Brew Corner"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#110b08]/35 via-[#110b08]/45 to-[#110b08]/80" />
        <div
          ref={darkenRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#110b08] opacity-0"
        />

        <div
          ref={contentRef}
          className="relative z-10 max-w-4xl will-change-transform"
        >
          <p className="text-xs font-normal tracking-[0.24em] text-[#f8eae0]/90 uppercase">
            BREW CORNER · MODERN COFFEE
          </p>
          <h2 className="font-display mt-4 text-5xl font-bold leading-[1.16] tracking-[-0.02em] text-[#f8eae0] uppercase sm:text-7xl lg:text-[84px]">
            กาแฟคั่วสด
            <br />
            ทุกวันเพื่อคุณ
          </h2>
          <div className="mt-11 flex justify-center">
            <BrewButton href="/menu" variant="dark-circle">
              สั่งเมนูโปรดเลย
            </BrewButton>
          </div>
        </div>
      </div>

      {/* Sliding Frosted Glass Footer Card with Brew Corner Rise Scrub */}
      <div
        ref={cardWrapRef}
        className="relative z-20 -mt-12 px-4 pb-8 will-change-transform sm:px-8"
      >
        <FooterCard />
      </div>
    </section>
  );
}
