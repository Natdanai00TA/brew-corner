"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import BrewButton from "@/components/BrewButton";

/**
 * Perfectly Symmetric Brew Corner "B" Ribbon Geometry (1440 x 540 viewBox):
 * - Origins (left)  : cx = 280,  cy = 270  (exact 280px from left edge)
 * - Roast  (B top)  : cx = 670,  cy = 160  (exact vertical axis x = 670, centered inside y: 58..262)
 * - Blend  (B bot)  : cx = 670,  cy = 374  (exact vertical axis x = 670, centered inside y: 262..486)
 * - Tasting (right) : cx = 1160, cy = 270  (exact 280px from right edge, mirrors Origins!)
 */
const STAGES = [
  {
    id: 0,
    num: "01",
    en: "Origins",
    th: "ต้นกำเนิด",
    image: "/images/coffee-highlands.jpg",
    copy: "กาแฟเริ่มต้นจากเมล็ดอาราบิก้าบนยอดดอย ค้นพบจิตวิญญาณในการคั่วสดใหม่ทุกสัปดาห์ และถ่ายทอดความละมุนอย่างสมบูรณ์แบบในทุกแก้วที่ Brew Corner",
    cx: 280,
    cy: 270,
  },
  {
    id: 1,
    num: "02",
    en: "Roast",
    th: "การคั่วสด",
    image: "/images/roast-macro.jpg",
    copy: "คั่วสดใหม่ในปริมาณน้อยที่อุณหภูมิ 204°C เพื่อดึงกลิ่นคาราเมล ถั่วคั่ว และดาร์กโกโก้ให้หอมสมดุลตั้งแต่เปิดถุง",
    cx: 670,
    cy: 160,
  },
  {
    id: 2,
    num: "03",
    en: "Blend",
    th: "ผสมผสาน",
    image: "/images/espresso-crema.jpg",
    copy: "ชั่งตวงเมล็ดทุกกรัม สกัดด้วยแรงดัน 9 บาร์ อุณหภูมิ 93°C นาน 28 วินาทีอย่างแม่นยำเพื่อให้ได้ครีม่าสีทองเนียนละเอียด",
    cx: 670,
    cy: 374,
  },
  {
    id: 3,
    num: "04",
    en: "Tasting",
    th: "การชิมรส",
    image: "/images/dirty-coffee.jpg",
    copy: "เสิร์ฟสดใหม่แก้วต่อแก้ว ตั้งแต่อเมริกาโน่ใสสะอาดไปจนถึง Dirty Coffee ราดช็อตเอสเปรสโซ่บนนมเย็นจัด 4°C",
    cx: 1160,
    cy: 270,
  },
];

function StageLineIcon({ id }) {
  if (id === 0) {
    return (
      <svg
        width="54"
        height="54"
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 54C23 42 32 29 44 10" />
        <circle cx="36" cy="14" r="5.5" />
        <circle cx="46" cy="25" r="5.5" />
        <circle cx="27" cy="28" r="5.5" />
        <path d="M27 43C36 41 44 46 46 55C37 56 29 51 27 43Z" />
        <path d="M27 43L45 54" />
      </svg>
    );
  }
  if (id === 1) {
    return (
      <svg
        width="52"
        height="54"
        viewBox="0 0 64 68"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <g className="animate-pulse">
          <path d="M22 20C20.5 16 23.5 12.5 22 8" />
          <path d="M29 18C27.5 14 30.5 10.5 29 6" />
          <path d="M36 18C34.5 14 37.5 10.5 36 6" />
          <path d="M43 20C41.5 16 44.5 12.5 43 8" />
        </g>
        <ellipse
          cx="32"
          cy="44"
          rx="11.5"
          ry="17"
          transform="rotate(28 32 44)"
        />
        <path d="M39.5 30C33 37 32.5 47 24.5 58" />
      </svg>
    );
  }
  if (id === 2) {
    return (
      <svg
        width="58"
        height="52"
        viewBox="0 0 72 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <g transform="rotate(26 23 39)">
          <ellipse cx="23" cy="39" rx="8" ry="12.5" />
          <path d="M23 27.5C21 34.5 25 42.5 23 50.5" />
        </g>
        <g transform="rotate(-14 36 22)">
          <ellipse cx="36" cy="22" rx="8" ry="12.5" />
          <path d="M36 10.5C34 17.5 38 25.5 36 33.5" />
        </g>
        <g transform="rotate(34 49 40)">
          <ellipse cx="49" cy="40" rx="8" ry="12.5" />
          <path d="M49 28.5C47 35.5 51 43.5 49 51.5" />
        </g>
      </svg>
    );
  }
  // Visually centered espresso cup & saucer
  return (
    <svg
      width="62"
      height="54"
      viewBox="0 0 74 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 14H52L48.5 43C48 46.8 45 49.5 41 49.5H31C27 49.5 24 46.8 23.5 43L20 14Z" />
      <path d="M51 20H56.5C60.5 20 63 22.8 63 26.5C63 30.5 59.8 33.5 55.2 33.5H49.5" />
      <path d="M21.5 21.5C28.5 24 43.5 24 50.5 21.5" opacity="0.6" />
      <path d="M32 39V31H37.5" strokeWidth="1.2" opacity="0.85" />
      <circle cx="39.5" cy="36" r="2.2" strokeWidth="1.2" opacity="0.85" />
      <path d="M12 51C22 56.5 50 56.5 60 51" />
      <path d="M23 56H49" opacity="0.7" />
    </svg>
  );
}

export default function BrewCoffeeCycle() {
  const sectionRef = useRef(null);
  const bPathRef = useRef(null);
  const orbitPathRef = useRef(null);

  const [revealed, setRevealed] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [bLen, setBLen] = useState(2400);
  const [orbitLen, setOrbitLen] = useState(1100);

  useEffect(() => {
    if (bPathRef.current) {
      const len = bPathRef.current.getTotalLength();
      if (len > 0) setBLen(Math.ceil(len));
    }
    if (orbitPathRef.current) {
      const len = orbitPathRef.current.getTotalLength();
      if (len > 0) setOrbitLen(Math.ceil(len));
    }
  }, []);

  // Replay animation EVERY time the user scrolls back into view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setRevealed(true));
      return () => cancelAnimationFrame(id);
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        setRevealed(entry.isIntersecting);
      },
      { threshold: 0.16 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const current = STAGES[activeIdx];
  const litIdx = hoveredIdx !== null ? hoveredIdx : activeIdx;

  return (
    <section
      id="coffee-cycle"
      ref={sectionRef}
      className="relative flex min-h-[96svh] w-full flex-col items-center justify-between overflow-hidden bg-[#110b08] pt-32 pb-14 text-center sm:pt-36 sm:pb-16"
    >
      {/* Full-Bleed Crossfading Coffee Journey Atmosphere */}
      {STAGES.map((stage) => (
        <Image
          key={stage.id}
          src={stage.image}
          alt={stage.en}
          fill
          sizes="100vw"
          className={`object-cover transition-opacity duration-700 ${
            stage.id === activeIdx ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="pointer-events-none absolute inset-0 bg-[#0d0805]/45" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#110b08]/72 via-transparent to-[#110b08]/88" />

      {/* Top Display Heading */}
      <div className="relative z-10 px-4">
        <h2 className="font-display text-5xl font-bold leading-[0.96] tracking-[-0.03em] text-[#f8eae0] uppercase sm:text-7xl lg:text-[82px]">
          <em className="mx-1.5 align-middle font-normal not-italic text-[0.55em]">
            THE
          </em>
          JOURNEY
          <em className="mx-1.5 align-middle font-normal not-italic text-[0.55em]">
            OF
          </em>
          COFFEE
        </h2>
      </div>

      {/* =================================================================
          SYMMETRIC BREW CORNER "B" RIBBON STAGE (Replays on every scroll!)
         ================================================================= */}
      <div className="relative z-10 my-2 w-full overflow-x-auto overflow-y-hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div
          className="relative mx-auto min-w-[960px] max-w-[1440px]"
          style={{ aspectRatio: "1440 / 540" }}
        >
          <svg
            viewBox="0 0 1440 540"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {/* Interactive Translucent Chamber Glow Fills (illuminate smoothly on hover/active!) */}
            {/* Origins left dashed circle glow */}
            <circle
              cx="280"
              cy="270"
              r="122"
              fill="#d5f2b6"
              opacity={revealed && litIdx === 0 ? 0.08 : 0}
              style={{ transition: "opacity 0.55s cubic-bezier(.19,1,.22,1)" }}
            />
            {/* Roast Upper Bowl of B glow */}
            <path
              d="M 504 58 L 732 58 A 102 102 0 0 1 732 262 L 504 262 Z"
              fill="#d5f2b6"
              opacity={revealed && litIdx === 1 ? 0.09 : 0}
              style={{ transition: "opacity 0.55s cubic-bezier(.19,1,.22,1)" }}
            />
            {/* Blend Lower Bowl of B glow */}
            <path
              d="M 504 262 L 762 262 A 112 112 0 0 1 762 486 L 504 486 Z"
              fill="#d5f2b6"
              opacity={revealed && litIdx === 2 ? 0.09 : 0}
              style={{ transition: "opacity 0.55s cubic-bezier(.19,1,.22,1)" }}
            />
            {/* Tasting Right Orbit Circle glow */}
            <circle
              cx="1160"
              cy="270"
              r="126"
              fill="#d5f2b6"
              opacity={revealed && litIdx === 3 ? 0.09 : 0}
              style={{ transition: "opacity 0.55s cubic-bezier(.19,1,.22,1)" }}
            />

            {/* 1. Left Symmetric Dashed Orbit around Origins (280, 270) flowing cleanly to B Spine */}
            <path
              d="M -10 148 C 80 155, 130 200, 158 270 A 122 122 0 1 0 280 148 A 122 122 0 0 0 158 270"
              stroke="#d5f2b6"
              strokeWidth="1.25"
              strokeDasharray="6 8"
              opacity={revealed ? (litIdx === 0 ? 0.95 : 0.62) : 0}
              style={{
                transition: revealed
                  ? "opacity 0.9s cubic-bezier(.19,1,.22,1)"
                  : "none",
              }}
            />
            <path
              d="M 402 270 C 446 270, 464 468, 504 486"
              stroke="#d5f2b6"
              strokeWidth="1.25"
              strokeDasharray="5 7"
              opacity={revealed ? 0.68 : 0}
              style={{
                transition: revealed
                  ? "opacity 0.9s cubic-bezier(.19,1,.22,1) 0.1s"
                  : "none",
              }}
            />

            {/* 2. Signature Single-Stroke Sculptural "B" Ribbon */}
            <path
              ref={bPathRef}
              d="
                M 504 486
                L 504 58
                L 732 58
                A 102 102 0 0 1 732 262
                L 504 262
                L 762 262
                A 112 112 0 0 1 762 486
                L 504 486
              "
              stroke="#d5f2b6"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={bLen}
              strokeDashoffset={revealed ? 0 : bLen}
              style={{
                transition: revealed
                  ? "stroke-dashoffset 2.1s cubic-bezier(.19,1,.22,1) 0.15s"
                  : "none",
              }}
            />

            {/* 3. Connecting Flow from B's Right Belly -> Symmetric Tasting Orbit Circle (1160, 270) */}
            <path
              ref={orbitPathRef}
              d="
                M 874 374
                C 938 374, 976 270, 1034 270
                A 126 126 0 1 1 1160 396
                A 126 126 0 0 1 1034 270
              "
              stroke="#d5f2b6"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={orbitLen}
              strokeDashoffset={revealed ? 0 : orbitLen}
              style={{
                transition: revealed
                  ? "stroke-dashoffset 1.5s cubic-bezier(.19,1,.22,1) 1.3s"
                  : "none",
              }}
            />
          </svg>

          {/* 4 Unified Dead-Center Interactive Stage Clusters with Rich Hover Micro-Interactions */}
          {STAGES.map((stage, idx) => {
            const leftPct = (stage.cx / 1440) * 100;
            const topPct = (stage.cy / 540) * 100;
            const isLit = litIdx === idx;
            const isHovered = hoveredIdx === idx;
            const delayMs = 220 + idx * 340;

            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => {
                  setHoveredIdx(idx);
                  setActiveIdx(idx);
                }}
                onMouseLeave={() => setHoveredIdx(null)}
                aria-label={`${stage.en} - ${stage.th}`}
                className="group absolute flex cursor-pointer flex-col items-center justify-center rounded-full px-5 py-3 focus:outline-none"
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                  opacity: revealed ? 1 : 0,
                  transform: `translate(-50%, ${revealed ? "-50%" : "calc(-50% + 16px)"})`,
                  transition: revealed
                    ? `opacity 1s cubic-bezier(.19,1,.22,1) ${delayMs}ms, transform 1s cubic-bezier(.19,1,.22,1) ${delayMs}ms`
                    : "none",
                }}
              >
                {/* Hover Stage Number Micro-Pill */}
                <span
                  className={`mb-1 text-[10px] font-medium tracking-[0.22em] text-[#d5f2b6] tabular-nums transition-all duration-400 ${
                    isHovered
                      ? "translate-y-0 opacity-100"
                      : "translate-y-1.5 opacity-0"
                  }`}
                >
                  {stage.num}
                </span>

                {/* Icon Wrapper with Soft Bloom Aura & Rotating Dashed Halo on Hover */}
                <span className="relative flex h-[74px] w-[74px] items-center justify-center">
                  {/* Soft Radial Glow */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 rounded-full bg-[#d5f2b6]/22 blur-xl transition-opacity duration-500 ${
                      isLit ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  {/* Rotating Delicate Dashed Halo Ring */}
                  <svg
                    viewBox="0 0 80 80"
                    fill="none"
                    aria-hidden="true"
                    className={`brew-quiz-ring pointer-events-none absolute -inset-1 h-[82px] w-[82px] transition-opacity duration-500 ${
                      isHovered ? "opacity-80" : "opacity-0"
                    }`}
                  >
                    <circle
                      cx="40"
                      cy="40"
                      r="37"
                      stroke="#d5f2b6"
                      strokeWidth="1"
                      strokeDasharray="4 6"
                    />
                  </svg>

                  {/* Line-Art Icon with Lift, Scale & Soft Glow */}
                  <span
                    className={`relative z-10 flex items-center justify-center transition-all duration-500 ease-out ${
                      isHovered
                        ? "-translate-y-1.5 scale-110 text-[#f0ffdf] drop-shadow-[0_0_14px_rgba(213,242,182,0.55)]"
                        : isLit
                          ? "scale-105 text-[#f0ffdf]"
                          : "scale-100 text-[#f8eae0]/82"
                    }`}
                  >
                    <StageLineIcon id={stage.id} />
                  </span>
                </span>

                {/* Centered Bilingual Label + Expanding Underline Bar */}
                <span className="mt-2 flex flex-col items-center whitespace-nowrap">
                  <span
                    className={`text-sm font-normal tracking-[0.06em] transition-colors duration-300 sm:text-[15px] ${
                      isLit ? "text-[#f0ffdf]" : "text-[#f8eae0]/85"
                    }`}
                  >
                    {stage.en}
                  </span>
                  <span className="mt-0.5 text-[11px] font-light text-[#e3c1ad]/85">
                    {stage.th}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`mt-1.5 h-[1.5px] w-8 origin-center rounded-full bg-[#d5f2b6] transition-transform duration-500 ease-out ${
                      isHovered ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Narrative Copy & Detached Pill+Circle CTA */}
      <div className="relative z-10 mx-auto max-w-2xl px-6">
        <p className="text-sm font-light leading-relaxed text-[#f8eae0]/92 sm:text-base">
          {current.copy}
        </p>
        <div className="mt-9 flex justify-center">
          <BrewButton href="/menu" variant="dark-circle">
            สำรวจเมนูทั้งหมด
          </BrewButton>
        </div>
      </div>
    </section>
  );
}
