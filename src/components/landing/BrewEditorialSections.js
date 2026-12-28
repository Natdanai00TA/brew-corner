"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import BrewButton from "@/components/BrewButton";
import Reveal from "@/components/Reveal";
import { getScrollState, subscribeScroll } from "@/lib/smoothScroll";

const DUAL_PHOTOS_TOP = [
  "/images/hero-1.jpg",
  "/images/espresso.jpg",
  "/images/dirty-coffee.jpg",
  "/images/matcha-latte.jpg",
  "/images/cold-brew.jpg",
  "/images/roast-macro.jpg",
];

const DUAL_PHOTOS_BOTTOM = [
  "/images/hero-2.jpg",
  "/images/yuzu-espresso.jpg",
  "/images/caramel-macchiato.jpg",
  "/images/butter-croissant.jpg",
  "/images/espresso-crema.jpg",
  "/images/thai-tea.jpg",
];

const QUIZ_PROFILES = [
  {
    key: "intense",
    label: "เข้มจัด ตื่นเต็มตา",
    productId: 1,
    reason: "สายเข้มที่ชอบบอดี้แน่นและกลิ่นคั่วชัดตั้งแต่จิบแรก",
  },
  {
    key: "cold",
    label: "นุ่มลึก สกัดเย็น 16 ชม.",
    productId: 10,
    reason: "นุ่มสะอาด ไม่เปรี้ยวบาด ดื่มยาวๆ ได้ตลอดบ่าย",
  },
  {
    key: "dirty",
    label: "นมนุ่ม แยกชั้นเย็นจัด",
    productId: 8,
    reason: "ซิกเนเจอร์ของร้าน ช็อตเอสเปรสโซ่ราดบนนมเย็นจัด 4°C",
  },
  {
    key: "refresh",
    label: "ซ่าสดชื่น ยูซุ & ชา",
    productId: 11,
    reason: "กาแฟคั่วอ่อนผสานน้ำผึ้งยูซุ เปรี้ยวหอมสดชื่น",
  },
  {
    key: "bakery",
    label: "เบเกอรี่อบใหม่คู่กาแฟ",
    productId: 9,
    reason: "ครัวซองต์เนยสดฝรั่งเศส กรอบนอกนุ่มใน หอมเนยแท้",
  },
];

const JOURNAL_POSTS = [
  {
    id: "j1",
    tag: "Stories",
    date: "2026-12-18",
    title: "ทำไม Dirty Coffee ถึงต้องใช้นมแช่เย็นจัด 4°C โดยไม่ใส่น้ำแข็ง",
    image: "/images/dirty-coffee.jpg",
    href: "/menu/8",
  },
  {
    id: "j2",
    tag: "Origin",
    date: "2026-12-12",
    title: "เบื้องหลังเมล็ดอาราบิก้าคั่วกลางเข้ม 204°C ประจำสัปดาห์ของ Brew Corner",
    image: "/images/roast-macro.jpg",
    href: "/about",
  },
  {
    id: "j3",
    tag: "Craft",
    date: "2026-12-05",
    title: "สกัดเย็น 16 ชั่วโมง: ความต่างระหว่าง Cold Brew กับ Iced Americano",
    image: "/images/cold-brew.jpg",
    href: "/menu/10",
  },
  {
    id: "j4",
    tag: "Pairing",
    date: "2026-11-28",
    title: "จับคู่ Yuzu Espresso กับครัวซองต์เนยสดอบใหม่ยามเช้า",
    image: "/images/yuzu-espresso.jpg",
    href: "/menu/11",
  },
];

export default function BrewEditorialSections({ products }) {
  const [selectedProfile, setSelectedProfile] = useState(0);
  const activeProfile = QUIZ_PROFILES[selectedProfile];
  const matchedProduct =
    products.find((p) => p.id === activeProfile.productId) || products[0];

  // Refs for Brew Corner Scroll-Velocity Dual Marquee (B de Brew)
  const dualSectionRef = useRef(null);
  const topTrackRef = useRef(null);
  const botTrackRef = useRef(null);

  // Refs for Brew Corner 3-Ring Rotating & Tunnel-Zooming Quiz Background
  const quizSectionRef = useRef(null);
  const ringRefs = useRef([null, null, null]);
  const quizHoverBoostRef = useRef(0);

  // 1. B DE BREW — Exact B de Brew Scroll-Velocity-Coupled Opposing Marquees
  useEffect(() => {
    const sec = dualSectionRef.current;
    const topEl = topTrackRef.current;
    const botEl = botTrackRef.current;
    if (!sec || !topEl || !botEl) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let visible = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(sec);

    let xTop = 0;
    let xBot = 0;
    let dirMul = 1; // flips on upward scroll
    let boost = 1;

    const unsub = subscribeScroll(({ velocity }) => {
      if (velocity < -0.1) dirMul = -1;
      else if (velocity > 0.1) dirMul = 1;
      const b = Math.min(4.5, Math.max(1, 1 + Math.abs(velocity) * 0.15));
      if (b > boost) boost = b;
    });

    const wrap = (val, half) => (half > 0 ? ((((val % half) + half) % half) - half) : 0);

    let rafId = 0;
    let last = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (visible) {
        const curVel = Math.abs(getScrollState().velocity);
        const liveBoost = Math.min(4.5, Math.max(1, 1 + curVel * 0.15));
        if (liveBoost > boost) {
          boost += (liveBoost - boost) * (1 - Math.exp(-10 * dt));
        } else {
          boost += (1 - boost) * (1 - Math.exp(-2.6 * dt));
        }

        const halfTop = topEl.scrollWidth / 2;
        const halfBot = botEl.scrollWidth / 2;

        // Brew Corner durations: top 82s (dir -1), bottom 66s (dir +1)
        if (halfTop > 0) {
          xTop -= (halfTop / 82) * boost * dirMul * dt;
          xTop = wrap(xTop, halfTop);
          topEl.style.transform = `translate3d(${xTop.toFixed(2)}px, 0, 0)`;
        }
        if (halfBot > 0) {
          xBot += (halfBot / 66) * boost * dirMul * dt;
          xBot = wrap(xBot, halfBot);
          botEl.style.transform = `translate3d(${xBot.toFixed(2)}px, 0, 0)`;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      unsub();
    };
  }, []);

  // 2. BREW QUIZ — Brew Corner 3 Concentric Rotating + Tunnel-Zooming Cutout Rings
  useEffect(() => {
    const sec = quizSectionRef.current;
    if (!sec) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let visible = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { rootMargin: "250px 0px" }
    );
    io.observe(sec);

    const ringZoom = [0, 0.33, 0.66];
    const ringAngle = [0, 120, 240];
    let wheelVel = 0;
    let hoverSpin = 0;

    const unsub = subscribeScroll(({ velocity }) => {
      if (Math.abs(velocity) > 0.05) {
        wheelVel = velocity * 0.0014;
      }
    });

    let rafId = 0;
    let last = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (visible) {
        // Decay wheel velocity smoothly (friction ~0.93/frame)
        wheelVel *= Math.exp(-5.0 * dt);
        const delta = Math.max(-0.0225, Math.min(0.0225, wheelVel));

        // Smooth CTA hover vortex boost (1 -> 12x spin, then coast back)
        const targetHoverSpin = quizHoverBoostRef.current;
        hoverSpin += (targetHoverSpin - hoverSpin) * (1 - Math.exp(-4.5 * dt));

        for (let r = 0; r < 3; r++) {
          const el = ringRefs.current[r];
          if (!el) continue;

          // Base 12s zoom cycle + scroll velocity advance
          let p = ringZoom[r] + dt / 12 + delta;
          p = ((p % 1) + 1) % 1;
          ringZoom[r] = p;

          // Base 120s rotation (-3deg/sec) boosted by scroll delta & CTA hover
          const speedMul = 1 + (hoverSpin + Math.abs(delta) * 520) * (1 - p) * (1 - p);
          ringAngle[r] = (ringAngle[r] - 3 * speedMul * dt) % 360;

          // Brew Corner tunnel zoom: scale 0.85 -> 2.05, soft fade in & out at edges
          const scale = 0.85 + p * 1.2;
          const opacity =
            p < 0.18
              ? (p / 0.18) * 0.18
              : p > 0.82
                ? ((1 - p) / 0.18) * 0.18
                : 0.18;

          el.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)}) rotate(${ringAngle[r].toFixed(2)}deg)`;
          el.style.opacity = opacity.toFixed(3);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      unsub();
    };
  }, []);

  const ringProducts = products.slice(0, 8);

  return (
    <>
      {/* ================================================================
          SECTION 6: B DE BREW (Exact B de Brew Scroll-Coupled Dual Marquee)
         ================================================================ */}
      <section
        ref={dualSectionRef}
        className="overflow-hidden bg-[#2b1b14] py-20 text-[#edd1bd] sm:py-24"
      >
        {/* Top Row (scroll-velocity boosted & direction-flipped) */}
        <div className="overflow-hidden">
          <div
            ref={topTrackRef}
            className="flex w-max gap-4 pl-4 will-change-transform"
          >
            {[...DUAL_PHOTOS_TOP, ...DUAL_PHOTOS_TOP].map((src, i) => (
              <div
                key={`top-${i}`}
                className="relative h-40 w-32 flex-none overflow-hidden rounded-xl sm:h-52 sm:w-44"
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="176px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Center Editorial Magazine Focus */}
        <Reveal>
          <div className="mx-auto max-w-3xl px-6 py-14 text-center sm:py-16">
            <h2 className="font-display text-5xl font-bold leading-none tracking-[-0.03em] text-[#edd1bd] uppercase sm:text-7xl">
              B{" "}
              <em className="mx-1 align-middle font-normal not-italic text-[0.6em]">
                DE
              </em>{" "}
              BREW
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm font-light leading-relaxed text-[#edd1bd]/75 sm:text-base">
              นิตยสารภาพถ่ายและแรงบันดาลใจจากหน้าบาร์ บันทึกช่วงเวลาดีๆ
              ของผู้คน เสียงเครื่องบดกาแฟ และแก้วโปรดที่สร้างบรรยากาศในทุกวัน
            </p>
            <div className="mt-10 flex justify-center">
              <BrewButton href="/menu">สำรวจเมนูทั้ง 12 รายการ</BrewButton>
            </div>
          </div>
        </Reveal>

        {/* Bottom Row (opposing scroll-velocity boosted) */}
        <div className="overflow-hidden">
          <div
            ref={botTrackRef}
            className="flex w-max gap-4 pl-4 will-change-transform"
          >
            {[...DUAL_PHOTOS_BOTTOM, ...DUAL_PHOTOS_BOTTOM].map((src, i) => (
              <div
                key={`bot-${i}`}
                className="relative h-40 w-32 flex-none overflow-hidden rounded-xl sm:h-52 sm:w-44"
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="176px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 7: THE CULTURE OF COFFEE (Speckled Cream Paper + Hairline)
         ================================================================ */}
      <section
        id="brew-culture"
        className="brew-paper-bg px-4 py-20 text-[#35221a] sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.2em] text-[#9a4a2e] uppercase">
                The Culture of Coffee
              </p>
              <h2 className="mt-2 text-4xl font-light tracking-[-0.025em] text-[#35221a] sm:text-6xl">
                วัฒนธรรมแห่งการชงกาแฟ
              </h2>
              <p className="mt-4 text-sm font-light leading-relaxed text-[#56372a]/85 sm:text-base">
                มากกว่าเครื่องดื่มหนึ่งแก้ว คือความเข้าใจในเมล็ด อุณหภูมิ
                และรายละเอียดเล็กๆ ที่ทำให้ทุกช็อตมีเอกลักษณ์เฉพาะตัว
              </p>
            </div>
          </Reveal>

          <div className="mt-14 space-y-14">
            {/* Row 1: Coffee Science Lab */}
            <Reveal>
              <div className="grid grid-cols-1 gap-8 border-l border-[#35221a]/20 pl-6 sm:pl-10 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-5">
                  <h3 className="text-3xl font-light tracking-tight text-[#35221a] sm:text-4xl">
                    ศูนย์ทดลองคั่วและสกัด
                  </h3>
                  <p className="mt-1 text-xs font-medium tracking-[0.16em] text-[#9a4a2e] uppercase">
                    Brew Corner Roast Lab
                  </p>
                  <div className="mt-8">
                    <BrewButton href="/about" variant="dark-circle">
                      อ่านเพิ่มเติม
                    </BrewButton>
                  </div>
                </div>
                <div className="lg:col-span-7">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl shadow-[0_24px_48px_-24px_rgba(43,27,20,0.3)]">
                    <Image
                      src="/images/espresso-crema.jpg"
                      alt="ศูนย์ทดลองคั่วและสกัด"
                      fill
                      sizes="(max-width: 1024px) 100vw, 640px"
                      className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-4 max-w-xl text-sm font-light leading-relaxed text-[#56372a]">
                    ทดสอบโปรไฟล์การคั่วและการชั่งตวงทุกสัปดาห์
                    ควบคุมอัตราส่วนกาแฟต่อน้ำอย่างแม่นยำเพื่อให้ได้รสชาติคงที่ทั้งเมนูกาแฟดำและเมนูนม
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Row 2: Barista Craft Academy */}
            <Reveal delay={100}>
              <div className="grid grid-cols-1 gap-8 border-l border-[#35221a]/20 pl-6 sm:pl-10 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-5">
                  <h3 className="text-3xl font-light tracking-tight text-[#35221a] sm:text-4xl">
                    บาริสต้าและศิลปะหน้าบาร์
                  </h3>
                  <p className="mt-1 text-xs font-medium tracking-[0.16em] text-[#9a4a2e] uppercase">
                    Barista Craft Space
                  </p>
                  <div className="mt-8">
                    <BrewButton href="/menu" variant="dark-circle">
                      ดูผลงานหน้าบาร์
                    </BrewButton>
                  </div>
                </div>
                <div className="lg:col-span-7">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl shadow-[0_24px_48px_-24px_rgba(43,27,20,0.3)]">
                    <Image
                      src="/images/hero-2.jpg"
                      alt="บาริสต้าและศิลปะหน้าบาร์"
                      fill
                      sizes="(max-width: 1024px) 100vw, 640px"
                      className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-4 max-w-xl text-sm font-light leading-relaxed text-[#56372a]">
                    ตั้งแต่การเทลาเต้อาร์ต การควบคุมอุณหภูมินมแช่เย็นจัดสำหรับ
                    Dirty Coffee ไปจนถึงการจับคู่ซิตรัสยูซุกับเอสเปรสโซ่คั่วอ่อน
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 8: BREW QUIZ (Exact 3 Concentric Tunnel Rings + #ffd300 CTA)
         ================================================================ */}
      <section
        id="brew-quiz"
        ref={quizSectionRef}
        className="brew-paper-bg relative overflow-hidden border-t border-[#35221a]/10 px-4 py-28 text-center text-[#35221a] sm:px-8 sm:py-36"
      >
        {/* Brew Corner 3 Concentric Rotating + Tunnel-Zooming Cutout Rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {[0, 1, 2].map((rIdx) => (
            <div
              key={rIdx}
              ref={(el) => {
                ringRefs.current[rIdx] = el;
              }}
              className="absolute top-1/2 left-1/2 h-[640px] w-[640px] will-change-transform sm:h-[780px] sm:w-[780px]"
              style={{ opacity: 0.14 }}
            >
              {ringProducts.map((p, idx) => {
                const deg = (idx / ringProducts.length) * 360;
                return (
                  <div
                    key={`${rIdx}-${p.id}`}
                    className="absolute top-1/2 left-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 sm:h-28 sm:w-28"
                    style={{
                      transform: `translate(-50%, -50%) rotate(${deg}deg) translateY(-280px) rotate(${-deg}deg)`,
                    }}
                  >
                    <Image
                      src={p.cutout || p.image}
                      alt=""
                      fill
                      sizes="112px"
                      className="object-contain"
                    />
                  </div>
                );
              })}
            </div>
          ))}
          {/* Soft top & bottom cream paper fade masks */}
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#f8eae0] to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#f8eae0] to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="text-lg font-normal text-[#35221a] sm:text-xl">
            Brew Quiz
          </p>
          <h2 className="mt-2 text-4xl font-light tracking-[-0.025em] text-[#35221a] sm:text-6xl">
            กาแฟสไตล์ไหนที่ใช่สำหรับคุณ?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm font-light text-[#6b5346] sm:text-base">
            ตั้งแต่เข้มจัดตื่นเต็มตา ไปจนถึงนมนุ่มละมุนและยูซุสดชื่น
            กดเลือกอารมณ์วันนี้แล้วดูแก้วที่เหมาะกับคุณทันที
          </p>

          {/* Interactive Mood / Taste Selector */}
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {QUIZ_PROFILES.map((prof, idx) => (
              <button
                key={prof.key}
                type="button"
                onClick={() => setSelectedProfile(idx)}
                className={`cursor-pointer rounded-full border px-5 py-2.5 text-xs transition-all duration-300 sm:px-6 sm:text-sm ${
                  idx === selectedProfile
                    ? "border-[#35221a] bg-[#35221a] font-normal text-[#fcf3ed] shadow-md"
                    : "border-[#35221a]/22 bg-white/75 font-light text-[#35221a] hover:-translate-y-0.5 hover:border-[#35221a]"
                }`}
              >
                {prof.label}
              </button>
            ))}
          </div>

          {/* Live Matched Drink Result Pill + Brew #ffd300 Yellow Circle CTA (triggers vortex spin on hover!) */}
          <div
            onMouseEnter={() => {
              quizHoverBoostRef.current = 12;
            }}
            onMouseLeave={() => {
              quizHoverBoostRef.current = 0;
            }}
            className="mx-auto mt-9 flex max-w-2xl flex-col items-center justify-between gap-5 rounded-3xl bg-white/95 p-5 shadow-[0_22px_48px_-22px_rgba(43,27,20,0.28)] backdrop-blur-sm sm:flex-row sm:rounded-full sm:py-3.5 sm:pr-5 sm:pl-6"
          >
            <div className="flex items-center gap-4 text-left">
              <div className="relative h-16 w-16 flex-none overflow-hidden rounded-full bg-[#f8eae0] p-1">
                <Image
                  src={matchedProduct.cutout || matchedProduct.image}
                  alt={matchedProduct.name}
                  fill
                  sizes="64px"
                  className="object-contain p-1"
                />
              </div>
              <div>
                <p className="text-[11px] font-medium tracking-[0.14em] text-[#9a4a2e] uppercase">
                  แก้วที่ใช่สำหรับคุณ · {matchedProduct.price} บาท
                </p>
                <p className="text-lg font-medium text-[#35221a]">
                  {matchedProduct.name}
                </p>
                <p className="text-xs font-light text-[#6b5346]">
                  {activeProfile.reason}
                </p>
              </div>
            </div>
            <BrewButton href={`/menu/${matchedProduct.id}`} variant="quiz">
              ดูเมนูนี้
            </BrewButton>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 9: THE COFFEE JOURNAL (Horizontal Editorial Cards)
         ================================================================ */}
      <section
        id="coffee-journal"
        className="brew-paper-bg border-t border-[#35221a]/10 px-4 py-20 text-[#35221a] sm:px-8 sm:py-24"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-4xl font-light tracking-[-0.025em] text-[#35221a] sm:text-5xl">
                The Coffee Journal
              </h2>
              <p className="mt-2 max-w-lg text-sm font-light text-[#6b5346]">
                บันทึกเรื่องราวเบื้องหลังแต่ละเมนู สูตรการสกัด
                และเคล็ดลับเล็กๆ จากบาร์ของ Brew Corner
              </p>
            </div>
            <BrewButton href="/menu" variant="dark-circle">
              ดูทั้งหมด
            </BrewButton>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNAL_POSTS.map((post) => (
              <Link
                key={post.id}
                href={post.href}
                className="brew-journal-card group flex flex-col"
              >
                <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xl bg-[#e8dfd3]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 320px"
                    className="brew-journal-img object-cover"
                  />
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#110b08]/65 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <span className="rounded-full bg-[#fcf3ed] px-5 py-2 text-xs font-medium text-[#35221a]">
                      อ่านต่อ →
                    </span>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-xs text-[#6b5346]">
                  <span className="inline-flex h-7 items-center rounded-full border border-[#35221a]/25 px-4 text-[11px] font-medium text-[#35221a]">
                    {post.tag}
                  </span>
                  <span>—</span>
                  <span className="tabular-nums">{post.date}</span>
                </div>
                <h3 className="mt-2.5 text-base font-medium leading-snug text-[#35221a] transition-colors group-hover:text-[#9a4a2e]">
                  {post.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 10: SUSTAINABILITY (#142115 Moss Green + #f0ffdf Leaf)
         ================================================================ */}
      <section className="relative overflow-hidden bg-[#142115] px-4 py-28 text-center text-[#f0ffdf] sm:px-8 sm:py-36">
        <div className="group pointer-events-auto absolute bottom-10 left-8 hidden h-64 w-52 -rotate-[2.4deg] overflow-hidden rounded-md shadow-[0_24px_48px_-18px_rgba(0,0,0,0.75)] lg:block">
          <Image
            src="/images/roast-macro.jpg"
            alt="เมล็ดกาแฟคั่วสด"
            fill
            sizes="208px"
            className="object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-[25%]"
          />
        </div>
        <div className="group pointer-events-auto absolute top-10 right-8 hidden h-64 w-52 rotate-[3.6deg] overflow-hidden rounded-md shadow-[0_24px_48px_-18px_rgba(0,0,0,0.75)] lg:block">
          <Image
            src="/images/hero-1.jpg"
            alt="ความใส่ใจหน้าบาร์"
            fill
            sizes="208px"
            className="object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-[25%]"
          />
        </div>

        <Reveal>
          <div className="relative z-10 mx-auto max-w-3xl">
            <p className="text-xs font-normal tracking-[0.24em] text-[#f0ffdf]/75 uppercase">
              CRAFT &amp; SUSTAINABILITY
            </p>
            <h2 className="font-display mt-4 text-5xl font-bold leading-[1.18] tracking-[-0.02em] text-[#f0ffdf] uppercase sm:text-7xl lg:text-[80px]">
              ใส่ใจ
              <em className="mx-1.5 align-middle font-normal not-italic text-[0.58em]">
                ทุกแก้ว
              </em>
              <br />
              จาก
              <em className="mx-1.5 align-middle font-normal not-italic text-[0.58em]">
                ต้นน้ำ
              </em>
              สู่
              <em className="mx-1.5 align-middle font-normal not-italic text-[0.58em]">
                ปลายแก้ว
              </em>
            </h2>
            <div className="mt-12 flex justify-center">
              <BrewButton href="/about" variant="leaf">
                ความใส่ใจของเรา
              </BrewButton>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
