"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const slides = [
  {
    src: "/images/hero-1.jpg",
    alt: "บาริสต้าเทลาเต้อาร์ตในถ้วยเซรามิกบนเคาน์เตอร์หินอ่อน",
    label: "01 / Hand-Poured Latte Art",
  },
  {
    src: "/images/hero-2.jpg",
    alt: "การสกัดช็อตเอสเปรสโซ่สีทองจากเครื่องชงกาแฟ",
    label: "02 / Precision Espresso Extraction",
  },
];

export default function HeroMotion() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border border-brand-900/15 bg-brand-100 sm:aspect-[16/9]">
      {slides.map((slide, index) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-[1600ms] ease-in-out ${
            index === active ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={index === 0}
            sizes="(max-width: 1024px) 100vw, 1152px"
            className="animate-ken-burns object-cover"
          />
        </div>
      ))}

      {/* Subtle architectural vignette for legibility */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

      {/* Bottom Minimal Scene Bar */}
      <div className="absolute right-0 bottom-0 left-0 flex items-center justify-between px-6 py-4 text-xs text-brand-50">
        <span className="font-light tracking-[0.18em] uppercase">
          {slides[active].label}
        </span>
        <div className="flex items-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              onClick={() => setActive(index)}
              aria-label={`แสดงภาพที่ ${index + 1}`}
              className={`h-[2px] transition-all duration-500 cursor-pointer ${
                index === active
                  ? "w-10 bg-brand-50"
                  : "w-5 bg-brand-50/40 hover:bg-brand-50/75"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
