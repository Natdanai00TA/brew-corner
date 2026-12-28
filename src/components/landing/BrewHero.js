"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import BrewButton, { DualArrowIcon } from "@/components/BrewButton";
import { subscribeScroll } from "@/lib/smoothScroll";

const HERO_SLIDES = [
  {
    num: "01",
    video: "/videos/hero-2.mp4",
    poster: "/images/roast-macro.jpg",
    thumb: "/images/roast-macro.jpg",
    headlineTop: "Brew Corner,",
    headlineBottom: "กาแฟที่ชงด้วยหัวใจ.",
    thumbLabel: "Brew Corner, กาแฟที่ชงด้วยหัวใจ.",
    ctaLabel: "เกี่ยวกับร้าน",
    ctaHref: "/about",
  },
  {
    num: "02",
    video: "/videos/hero-1.mp4",
    poster: "/images/hero-2.jpg",
    thumb: "/images/hero-2.jpg",
    headlineTop: "นมนุ่มละมุน,",
    headlineBottom: "ผสานช็อตคั่วสดทุกเช้า.",
    thumbLabel: "นมนุ่มละมุน ผสานช็อตคั่วสดทุกเช้า.",
    ctaLabel: "เส้นทางของกาแฟ",
    ctaHref: "/#coffee-cycle",
  },
  {
    num: "03",
    video: "/videos/hero-3.mp4",
    poster: "/images/espresso-crema.jpg",
    thumb: "/images/espresso-crema.jpg",
    headlineTop: "สกัดสดทุกแก้ว,",
    headlineBottom: "เข้มข้นถึงใจแรงดัน 9 บาร์.",
    thumbLabel: "สกัดสดทุกแก้ว แรงดัน 9 บาร์.",
    ctaLabel: "ดูเมนูทั้งหมด",
    ctaHref: "/menu",
  },
];

export default function BrewHero({ totalProducts }) {
  const [active, setActive] = useState(0);
  const bgWrapRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearTimeout(timer);
  }, [active]);

  useEffect(() => {
    return subscribeScroll(({ scroll }) => {
      if (!bgWrapRef.current) return;
      const progress = Math.min(scroll / 900, 1);
      const zoom = 1 + progress * 0.08;
      bgWrapRef.current.style.transform = `scale(${zoom.toFixed(4)})`;
    });
  }, []);

  const current = HERO_SLIDES[active];

  return (
    <section className="relative flex min-h-[95svh] w-full flex-col justify-end overflow-hidden bg-[#110b08] pt-28 pb-7">
      {/* 3 Full-Bleed Real Looping Coffee Videos with 120fps Lenis Scroll Zoom */}
      <div
        ref={bgWrapRef}
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
      >
        {HERO_SLIDES.map((slide, idx) => (
          <video
            key={slide.num}
            src={slide.video}
            poster={slide.poster}
            autoPlay
            muted
            loop
            playsInline
            preload={idx === 0 ? "auto" : "metadata"}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              idx === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        {/* Brew Corner Scrim + Bottom Espresso Vignette */}
        <div className="absolute inset-0 bg-black/32" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#110b08]/55 via-transparent to-[#120a06]/92" />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-end gap-7 px-4 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          {/* Bottom-Left Editorial Headline & Detached Pill+Circle CTA */}
          <div className="max-w-2xl">
            <h1
              key={current.num}
              className="animate-fade-up text-4xl font-light leading-[1.12] tracking-[-0.02em] text-[#e3c1ad] sm:text-6xl lg:text-[74px]"
            >
              {current.headlineTop}
              <br />
              {current.headlineBottom}
            </h1>
            <div className="mt-10">
              <BrewButton href={current.ctaHref} variant="dark-circle">
                {current.ctaLabel}
              </BrewButton>
            </div>
          </div>

          {/* Bottom-Right Brew Corner Frosted Glass Bento Grid */}
          <div className="grid w-full max-w-[440px] grid-cols-12 gap-2.5 lg:w-[436px]">
            {/* Cell 1: Products Full Capsule Pill */}
            <Link
              href="/menu"
              className="brew-bento-arrow group col-span-6 flex h-12 items-center justify-between rounded-full border border-[#fcf3ed]/15 bg-[#140c08]/60 px-6 text-sm text-[#f8eae0] backdrop-blur-md transition-colors duration-300 hover:border-[#fcf3ed]/35 hover:bg-[#1a100c]/75"
            >
              <span className="transition-transform duration-200 ease-out group-hover:translate-x-0.5">
                เมนูทั้งหมด ({totalProducts})
              </span>
              <DualArrowIcon />
            </Link>

            {/* Cell 2: Tall Photo Card (The Coffee Cycle) */}
            <Link
              href="/#coffee-cycle"
              className="group relative col-span-6 row-span-2 min-h-[196px] overflow-hidden rounded-xl border border-[#fcf3ed]/15 bg-[#140c08]/60 backdrop-blur-md transition-colors duration-300 hover:border-[#fcf3ed]/35"
            >
              <Image
                src="/images/coffee-highlands.jpg"
                alt="เส้นทางของกาแฟ"
                fill
                sizes="220px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#110b08]/90 via-[#110b08]/40 to-transparent p-3.5 pt-8">
                <p className="text-xs font-normal text-[#fcf3ed]">
                  เส้นทางของกาแฟ · Bean to Cup
                </p>
              </div>
            </Link>

            {/* Cell 3: Cutout Signature Drink Card */}
            <Link
              href="/menu/8"
              className="group col-span-6 flex h-[142px] flex-col items-center justify-between rounded-xl border border-[#fcf3ed]/15 bg-[#140c08]/60 p-3 text-center backdrop-blur-md transition-colors duration-300 hover:border-[#fcf3ed]/35 hover:bg-[#1a100c]/75"
            >
              <div className="relative h-24 w-24">
                <Image
                  src="/images/cutouts/dirty-coffee.png"
                  alt="Dirty Coffee"
                  fill
                  sizes="96px"
                  className="object-contain drop-shadow-[0_12px_14px_rgba(0,0,0,0.65)] transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <span className="text-xs font-light text-[#edd1bd]">
                Dirty Coffee · 90 ฿
              </span>
            </Link>

            {/* Cell 4: Brew Quiz with 24s Spinning Mandala Ring */}
            <Link
              href="/#brew-quiz"
              className="brew-bento-arrow group col-span-12 flex items-center gap-4 rounded-xl border border-[#fcf3ed]/15 bg-[#140c08]/60 p-4 backdrop-blur-md transition-colors duration-300 hover:border-[#fcf3ed]/35 hover:bg-[#1a100c]/75"
            >
              <svg
                className="brew-quiz-ring h-[70px] w-[70px] flex-none"
                viewBox="0 0 100 100"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  stroke="#c24628"
                  strokeWidth="6"
                  strokeDasharray="10 6"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="32"
                  stroke="#ffd300"
                  strokeWidth="5"
                  strokeDasharray="6 8"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="22"
                  stroke="#edd1bd"
                  strokeWidth="2.5"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="10"
                  fill="#2b1b14"
                  stroke="#c24628"
                  strokeWidth="2"
                />
              </svg>
              <div className="min-w-0 flex-1 transition-transform duration-500 ease-out group-hover:translate-x-0.5">
                <div className="flex items-center justify-between text-sm font-medium text-[#fcf3ed]">
                  <span>Brew Quiz</span>
                  <DualArrowIcon />
                </div>
                <p className="mt-1 text-xs font-light leading-relaxed text-[#f8eae0]/72">
                  ค้นหาแก้วที่ใช่สำหรับสไตล์ของคุณใน 10 วินาที
                </p>
              </div>
            </Link>
          </div>
        </div>

        {/* Bottom 3-Video Selector Bar with Animated 7s Progress Line */}
        <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3 sm:gap-6">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === active;
            return (
              <button
                key={slide.num}
                type="button"
                onClick={() => setActive(idx)}
                className={`group relative flex cursor-pointer items-center gap-3.5 border-t border-[#e3c1ad]/25 pt-3 text-left transition-opacity duration-300 ${
                  isActive ? "opacity-100" : "opacity-60 hover:opacity-95"
                }`}
              >
                {/* Live Progress Bar */}
                {isActive && (
                  <span
                    key={`prog-${active}`}
                    className="brew-slide-fill pointer-events-none absolute -top-px left-0 h-[2px] w-full bg-[#e3c1ad]"
                  />
                )}
                <span className="relative h-12 w-20 flex-none overflow-hidden rounded-md">
                  <Image
                    src={slide.thumb}
                    alt={slide.thumbLabel}
                    fill
                    sizes="80px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                  />
                </span>
                <span className="min-w-0 transition-transform duration-500 ease-out group-hover:translate-x-1">
                  <span className="block text-[11px] font-medium tracking-[0.12em] text-[#e3c1ad] tabular-nums">
                    {slide.num}
                  </span>
                  <span className="mt-0.5 block truncate text-xs font-light text-[#f8eae0] sm:text-[13px]">
                    {slide.thumbLabel}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
