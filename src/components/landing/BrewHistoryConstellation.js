"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import BrewButton from "@/components/BrewButton";
import Reveal from "@/components/Reveal";

const VB_W = 1236;
const VB_H = 1040;
const CX = 618;
const CY = 520;

// Exact Brew Corner deterministic per-card base tilt in [-3deg, +3deg]
function getBaseTilt(i) {
  const frac = Math.abs(Math.sin((i + 1) * 12.9898) * 43758.5453) % 1;
  return (frac * 2 - 1) * 3;
}

/**
 * 2-Ring Non-Overlapping Constellation Geometry inside 1236 x 1040 SVG viewBox:
 * - Outer Ring (6 items, scale 1): 3 on left arc, 3 on right arc — leaves top wedge clear for intro text
 * - Inner Ring (4 items, scale 0.8): tucked neatly inside the orbit (includes mini video & milestone pill)
 * - Every card has exact percentage coords (left%, top%) + matching SVG rope anchor (ax, ay)
 */
const RING_ITEMS = [
  // --- OUTER RING (6 items, all have live wave-ropes) ---
  {
    id: "outer-tr",
    ring: "outer",
    hasRope: true,
    x: 1096,
    y: 196,
    w: 158,
    h: 198,
    image: "/images/roast-macro.jpg",
    year: "01 · ROAST",
    title: "คั่วสดทุกสัปดาห์",
    desc: "อาราบิก้าคั่วกลางเข้ม 204°C หอมคาราเมลและดาร์กโกโก้",
  },
  {
    id: "outer-mr",
    ring: "outer",
    hasRope: true,
    x: 1126,
    y: 510,
    w: 152,
    h: 162,
    image: "/images/dirty-coffee.jpg",
    year: "02 · SIGNATURE",
    title: "Dirty Coffee 4°C",
    desc: "เอสเปรสโซ่ช็อตสกัดช้าราดบนนมสดเย็นจัดแยกชั้นชัดเจน",
  },
  {
    id: "outer-br",
    ring: "outer",
    hasRope: true,
    x: 1068,
    y: 830,
    w: 164,
    h: 132,
    image: "/images/butter-croissant.jpg",
    year: "03 · BAKERY",
    title: "ครัวซองต์อบใหม่",
    desc: "ครัวซองต์เนยสดฝรั่งเศส อบกรอบหอมเนยทุกเช้าคู่กาแฟ",
  },
  {
    id: "outer-tl",
    ring: "outer",
    hasRope: true,
    x: 144,
    y: 204,
    w: 170,
    h: 138,
    image: "/images/hero-1.jpg",
    year: "04 · THE BAR",
    title: "บาร์ชงสดทุกแก้ว",
    desc: "เห็นทุกขั้นตอนการชั่งตวงและสกัดสดใหม่ต่อหน้า",
  },
  {
    id: "outer-ml",
    ring: "outer",
    hasRope: true,
    x: 112,
    y: 518,
    w: 154,
    h: 168,
    image: "/images/americano.jpg",
    year: "05 · DAILY BREW",
    title: "อเมริกาโน่คั่วกลาง",
    desc: "เมล็ดอาราบิก้าจากน่าน ดื่มง่าย สดชื่น ตื่นเต็มตา",
  },
  {
    id: "outer-bl",
    ring: "outer",
    hasRope: true,
    x: 168,
    y: 834,
    w: 150,
    h: 172,
    image: "/images/matcha-latte.jpg",
    year: "06 · UJI MATCHA",
    title: "มัทฉะเกรดพิธีการ",
    desc: "ชาเขียวมัทฉะอูจิแท้นำเข้า ตีสดผสานนมนุ่มละมุน",
  },

  // --- INNER RING (4 items, scale ~0.82; bottom 2 also have live wave-ropes for visual depth) ---
  {
    id: "inner-tl",
    ring: "inner",
    hasRope: false,
    x: 348,
    y: 356,
    w: 126,
    h: 150,
    image: "/images/yuzu-espresso.jpg",
    year: "07 · CITRUS",
    title: "Yuzu Espresso",
    desc: "กาแฟคั่วอ่อนผสานน้ำผึ้งยูซุ ซ่าสดชื่นยามบ่าย",
  },
  {
    id: "inner-tr",
    ring: "inner",
    hasRope: false,
    x: 890,
    y: 364,
    w: 132,
    h: 146,
    image: "/images/cold-brew.jpg",
    year: "08 · 16 HOURS",
    title: "Cold Brew 16 ชม.",
    desc: "สกัดเย็นยาวนาน 16 ชั่วโมง นุ่มลึกไม่เปรี้ยวบาด",
  },
  {
    id: "inner-bl",
    ring: "inner",
    hasRope: true,
    x: 392,
    y: 786,
    w: 168,
    h: 122,
    video: "/videos/hero-1.mp4",
    poster: "/images/hero-2.jpg",
    year: "09 · LATTE ART",
    title: "ศิลปะฟองนม 60°C",
    desc: "สตีมนมสดเนื้อเนียนละเอียด เทลายสดทุกแก้ว",
  },
  {
    id: "inner-br",
    ring: "inner",
    hasRope: true,
    x: 850,
    y: 742,
    w: 224,
    h: 48,
    isTagFlag: true,
    tagYear: "2026",
    tagText: "คั่วสดทุกสัปดาห์",
    year: "EST. 2026",
    title: "Brew Corner Roastery",
    desc: "เริ่มต้นความตั้งใจในการชงกาแฟคุณภาพทุกวัน 08:00 – 18:00 น.",
  },
];

const CENTER_ITEM = {
  id: "center",
  year: "BREW CORNER · 9 BAR",
  title: "หัวใจของทุกช็อต",
  desc: "สกัดเอสเปรสโซ่แรงดัน 9 บาร์ 93°C 28 วินาที เพื่อครีม่าสีทองเนียนละเอียด",
};

const ROPE_INDICES = RING_ITEMS.map((item, idx) => (item.hasRope ? idx : -1)).filter(
  (idx) => idx >= 0
);

export default function BrewHistoryConstellation() {
  const stageRef = useRef(null);
  const pathRefs = useRef([]);
  const itemRefs = useRef([]);
  const popupRef = useRef(null);

  const [activePopup, setActivePopup] = useState(null);

  // Mutable physics & popup tracking state (zero React re-renders during rAF)
  const physRef = useRef({
    hoveredIdx: -1,
    popupOpen: false,
    scrollStartY: 0,
    targetX: 0,
    targetY: 0,
    curX: 0,
    curY: 0,
    rot: 0,
    lastMouse: null,
  });

  // 1. Live SVG Wave-Rope Physics (createPhotosGridWave exact spring-damper simulation)
  //    + Cursor-following velocity-tilting Popup rAF loop
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let visible = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { rootMargin: "180px 0px" }
    );
    io.observe(stage);

    const N_PTS = 40;
    const ropes = ROPE_INDICES.map((itemIdx, r) => {
      const item = RING_ITEMS[itemIdx];
      // Pin rope anchor slightly inward toward center for outer cards
      const dx = CX - item.x;
      const dy = CY - item.y;
      const dist = Math.hypot(dx, dy) || 1;
      const inset = item.ring === "outer" ? 54 : 0;
      const baseX = item.x + (dx / dist) * inset;
      const baseY = item.y + (dy / dist) * inset;

      return {
        itemIdx,
        baseX,
        baseY,
        startX: baseX,
        startY: baseY,
        startVx: 0,
        startVy: 0,
        hoverMix: 0,
        driveTarget: 0,
        driveResponse: 0.08,
        offsets: new Float32Array(N_PTS + 1),
        vels: new Float32Array(N_PTS + 1),
        windPhase: (r * 1.9 + 0.7) % (Math.PI * 2),
        windSpeed: 0.62 + (r % 4) * 0.09,
        windAmp: 6 + (r % 3) * 2.8,
        wavePhase: (r * 2.4 + 1.1) % (Math.PI * 2),
        waveCycles: 1.9 + (r % 4) * 0.35,
        waveAmp: 10 + (r % 3) * 3.5,
        waveDrift: 0.18 + (r % 3) * 0.06,
      };
    });

    const buildPath = (rope, timeSec) => {
      const sx = rope.startX;
      const sy = rope.startY;
      const dx = CX - sx;
      const dy = CY - sy;
      const len = Math.hypot(dx, dy) || 1;
      // Unit perpendicular vector
      const nx = -dy / len;
      const ny = dx / len;
      const phase = rope.wavePhase + timeSec * rope.waveDrift;

      let d = `M ${sx.toFixed(1)} ${sy.toFixed(1)}`;
      for (let i = 1; i <= N_PTS; i++) {
        const u = i / N_PTS;
        // Smoothstep ramp near card end over u in [0, 0.16]
        const endRamp =
          u < 0.16 ? (u / 0.16) * (u / 0.16) * (3 - 2 * (u / 0.16)) : 1;
        const standing =
          Math.sin(Math.PI * u) *
          rope.waveAmp *
          (1 + rope.hoverMix * 0.12) *
          (Math.sin(2 * Math.PI * u * rope.waveCycles + phase) +
            0.28 *
              Math.sin(
                2 * Math.PI * u * (rope.waveCycles * 0.52 + 0.35) + phase * 1.41
              ));
        const perp = (rope.offsets[i] + standing) * endRamp;
        const px = sx + dx * u + nx * perp;
        const py = sy + dy * u + ny * perp;
        d += ` L ${px.toFixed(1)} ${py.toFixed(1)}`;
      }
      return d;
    };

    const onStageMouseMove = (e) => {
      const p = physRef.current;
      const rect = stage.getBoundingClientRect();

      // Update cursor-following popup target (centered horizontally, 42px above cursor)
      const popEl = popupRef.current;
      const popW = popEl ? popEl.offsetWidth : 240;
      const popH = popEl ? popEl.offsetHeight : 110;
      p.targetX = e.clientX - rect.left - popW / 2;
      p.targetY = e.clientY - rect.top - popH - 36;

      // Feed pointer velocity impulse into hovered card's wave-rope
      if (p.lastMouse && p.hoveredIdx >= 0) {
        const dx = Math.max(-18, Math.min(18, e.clientX - p.lastMouse.x));
        const dy = Math.max(-18, Math.min(18, e.clientY - p.lastMouse.y));
        const scaleX = VB_W / Math.max(rect.width, 1);
        const scaleY = VB_H / Math.max(rect.height, 1);

        for (let r = 0; r < ropes.length; r++) {
          const rope = ropes[r];
          if (rope.itemIdx === p.hoveredIdx) {
            rope.startVx = Math.max(
              -42,
              Math.min(42, rope.startVx + dx * scaleX * 3.8)
            );
            rope.startVy = Math.max(
              -42,
              Math.min(42, rope.startVy + dy * scaleY * 3.8)
            );
          }
        }
      }
      p.lastMouse = { x: e.clientX, y: e.clientY };
    };

    const onScrollCheck = () => {
      const p = physRef.current;
      if (p.popupOpen && Math.abs((window.scrollY || 0) - p.scrollStartY) >= 50) {
        p.popupOpen = false;
        p.hoveredIdx = -1;
        setActivePopup(null);
      }
    };

    stage.addEventListener("pointermove", onStageMouseMove);
    window.addEventListener("scroll", onScrollCheck, { passive: true });

    let rafId = 0;
    let last = performance.now();

    const tick = (now) => {
      const frameDt = Math.max(1 / 240, Math.min((now - last) / 1000, 1 / 15));
      last = now;
      const tSec = now * 0.001;
      const p = physRef.current;

      if (visible && !reduced) {
        const subSteps = Math.max(1, Math.ceil(frameDt / (1 / 120)));
        const dt = frameDt / subSteps;

        for (let r = 0; r < ropes.length; r++) {
          const rope = ropes[r];
          const isHov = p.hoveredIdx === rope.itemIdx;
          rope.hoverMix += ((isHov ? 1 : 0) - rope.hoverMix) * 0.12;

          // Anchor spring pull-back (k = 16, damping = 6.5, decay = 0.986)
          const ax = 16 * (rope.baseX - rope.startX) - 6.5 * rope.startVx;
          const ay = 16 * (rope.baseY - rope.startY) - 6.5 * rope.startVy;
          rope.startVx = (rope.startVx + ax * frameDt) * 0.986;
          rope.startVy = (rope.startVy + ay * frameDt) * 0.986;
          rope.startX += rope.startVx * frameDt;
          rope.startY += rope.startVy * frameDt;

          // Normal offset from base position
          const dx0 = CX - rope.baseX;
          const dy0 = CY - rope.baseY;
          const len0 = Math.hypot(dx0, dy0) || 1;
          const normalOff =
            ((rope.startX - rope.baseX) * -dy0 +
              (rope.startY - rope.baseY) * dx0) /
            len0;

          const ambientWind =
            (Math.sin(tSec * rope.windSpeed + rope.windPhase) +
              0.55 *
                Math.sin(tSec * rope.windSpeed * 0.41 + rope.windPhase * 1.7)) *
            rope.windAmp;

          rope.driveTarget +=
            (normalOff + ambientWind * (1 - rope.hoverMix) - rope.driveTarget) *
            (0.08 + 0.12 * rope.hoverMix);
          rope.driveResponse +=
            (0.08 + 0.24 * rope.hoverMix - rope.driveResponse) * 0.16;

          // Step 40-segment spring-damper rope (k = 640, progressive damping 0.55..5.35)
          const off = rope.offsets;
          const vel = rope.vels;
          for (let s = 0; s < subSteps; s++) {
            off[0] += (rope.driveTarget - off[0]) * rope.driveResponse;
            for (let i = 1; i < N_PTS; i++) {
              const u = i / N_PTS;
              const tail = Math.max(0, (u - 0.72) / 0.28);
              const damp = 0.55 + 4.8 * tail * tail;
              const force = 640 * (off[i - 1] + off[i + 1] - 2 * off[i]) - damp * vel[i];
              vel[i] += force * dt;
            }
            const tipForce = -120 * off[N_PTS] - 17.35 * vel[N_PTS];
            vel[N_PTS] += tipForce * dt;
            for (let i = 1; i <= N_PTS; i++) {
              off[i] += vel[i] * dt;
            }
            if (off[N_PTS] > 6 || off[N_PTS] < -6) {
              off[N_PTS] = Math.max(-6, Math.min(6, off[N_PTS]));
              vel[N_PTS] *= 0.45;
            }
          }

          const pathEl = pathRefs.current[r];
          if (pathEl) {
            pathEl.setAttribute("d", buildPath(rope, tSec));
          }

          // Subtle physical micro-sway of the card anchored to the rope
          const cardEl = itemRefs.current[rope.itemIdx];
          if (cardEl) {
            const shiftX = (rope.startX - rope.baseX) * 0.35;
            const shiftY = (rope.startY - rope.baseY) * 0.35;
            cardEl.style.translate = `${shiftX.toFixed(2)}px ${shiftY.toFixed(2)}px`;
          }
        }
      }

      // Smooth cursor-following popup lerp (0.2) + velocity tilt (clamp ±10deg, lerp 0.25)
      const popEl = popupRef.current;
      if (popEl && p.popupOpen) {
        p.curX += (p.targetX - p.curX) * 0.2;
        p.curY += (p.targetY - p.curY) * 0.2;
        const targetRot = Math.max(-10, Math.min(10, (p.curX - p.targetX) * 0.5));
        p.rot += (targetRot - p.rot) * 0.25;
        popEl.style.transform = `translate3d(${p.curX.toFixed(1)}px, ${p.curY.toFixed(1)}px, 0) rotate(${p.rot.toFixed(2)}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      stage.removeEventListener("pointermove", onStageMouseMove);
      window.removeEventListener("scroll", onScrollCheck);
    };
  }, []);

  // Direction-aware ±6deg hover tilt & instant popup anchor
  const handleCardEnter = (e, item, idx) => {
    const stage = stageRef.current;
    const p = physRef.current;

    if (idx >= 0) {
      const cardEl = itemRefs.current[idx];
      if (cardEl) {
        const r = cardEl.getBoundingClientRect();
        const dir = e.clientX < r.left + r.width / 2 ? -1 : 1;
        const baseTilt = getBaseTilt(idx);
        cardEl.style.transition = "transform 0.64s cubic-bezier(.25,.46,.45,.94)";
        cardEl.style.transform = `translate(-50%, -50%) rotate(${(baseTilt + dir * 6).toFixed(2)}deg)`;
      }
    }

    if (stage) {
      const sr = stage.getBoundingClientRect();
      const tx = e.clientX - sr.left - 125;
      const ty = e.clientY - sr.top - 146;
      if (!p.popupOpen) {
        p.curX = tx;
        p.curY = ty + 10;
        p.rot = 8;
      }
      p.targetX = tx;
      p.targetY = ty;
    }

    p.hoveredIdx = idx;
    p.popupOpen = true;
    p.scrollStartY = window.scrollY || 0;
    setActivePopup(item);
  };

  const handleCardLeave = (idx) => {
    if (idx >= 0) {
      const cardEl = itemRefs.current[idx];
      if (cardEl) {
        const baseTilt = getBaseTilt(idx);
        cardEl.style.transition = "transform 0.44s cubic-bezier(.165,.84,.44,1)";
        cardEl.style.transform = `translate(-50%, -50%) rotate(${baseTilt.toFixed(2)}deg)`;
      }
    }
    physRef.current.hoveredIdx = -1;
    physRef.current.popupOpen = false;
    setActivePopup(null);
  };

  return (
    <section className="overflow-x-clip bg-[#2b1b14] px-4 pt-8 pb-12 text-center text-[#edd1bd] sm:px-8 sm:pt-10">
      <div className="mx-auto max-w-[1320px]">
        {/* Header Title & CTA */}
        <Reveal>
          <h2 className="font-display mx-auto max-w-4xl text-5xl font-bold leading-[1.16] tracking-[-0.02em] text-[#edd1bd] uppercase sm:text-7xl lg:text-[84px]">
            <em className="mx-1.5 align-middle font-normal not-italic text-[0.6em]">
              SINCE
            </em>
            2026,
            <br />
            กาแฟ
            <em className="mx-1 align-middle font-normal not-italic text-[0.6em]">
              ที่
            </em>
            ปลุก
            <em className="mx-1 align-middle font-normal not-italic text-[0.6em]">
              ทุก
            </em>
            เรื่องราว
          </h2>
          <div className="mt-11 flex justify-center">
            <BrewButton href="/about">เรื่องราวของ Brew Corner</BrewButton>
          </div>
        </Reveal>

        {/* ================================================================
            DESKTOP 1236x1040 2-RING WAVE-ROPE CONSTELLATION STAGE
           ================================================================ */}
        <div
          ref={stageRef}
          className="relative mx-auto -mt-4 hidden w-full max-w-[1160px] select-none lg:block"
          style={{ aspectRatio: `${VB_W} / ${VB_H}`, perspective: "1500px" }}
        >
          {/* Intro Description tucked cleanly inside the Top Wedge Gap */}
          <p className="pointer-events-none absolute top-[5%] left-1/2 z-10 w-full max-w-md -translate-x-1/2 text-center text-sm font-light leading-relaxed text-[#edd1bd]/75">
            Brew Corner เกิดขึ้นจากความตั้งใจเล็กๆ
            ที่อยากให้ทุกเช้าเริ่มต้นด้วยกาแฟคั่วสดที่ซื่อสัตย์
            คัดเมล็ดอย่างพิถีพิถันและชงสดใหม่ทุกแก้ว
          </p>

          {/* Live Animated SVG Wave-Ropes + Static Orbital Ring */}
          <svg
            viewBox={`0 0 ${VB_W} ${VB_H}`}
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <circle
              cx={CX}
              cy={CY}
              r="519.5"
              stroke="#deb89f"
              strokeWidth="1"
              opacity="0.16"
            />
            {ROPE_INDICES.map((itemIdx, r) => {
              const item = RING_ITEMS[itemIdx];
              return (
                <path
                  key={item.id}
                  ref={(el) => {
                    pathRefs.current[r] = el;
                  }}
                  d={`M ${item.x} ${item.y} L ${CX} ${CY}`}
                  stroke="#deb89f"
                  strokeWidth="1"
                  opacity="0.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              );
            })}
          </svg>

          {/* Center Archival Portrait (Main Photo) */}
          <div
            onPointerEnter={(e) => handleCardEnter(e, CENTER_ITEM, -1)}
            onPointerLeave={() => handleCardLeave(-1)}
            className="absolute top-1/2 left-1/2 z-10 w-[23%] -translate-x-1/2 -translate-y-1/2 cursor-pointer"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-md bg-[#1a100c] shadow-[0_28px_60px_-20px_rgba(0,0,0,0.75)] ring-1 ring-[#edd1bd]/15">
              <Image
                src="/images/espresso-crema.jpg"
                alt="Brew Corner 9 Bar Extraction"
                fill
                sizes="300px"
                className="object-cover"
              />
            </div>
          </div>

          {/* 10 Surrounding Non-Overlapping Cards (6 Outer + 4 Inner) */}
          {RING_ITEMS.map((item, idx) => {
            const leftPct = (item.x / VB_W) * 100;
            const topPct = (item.y / VB_H) * 100;
            const baseTilt = getBaseTilt(idx);

            if (item.isTagFlag) {
              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  onPointerEnter={(e) => handleCardEnter(e, item, idx)}
                  onPointerLeave={() => handleCardLeave(idx)}
                  style={{
                    left: `${leftPct}%`,
                    top: `${topPct}%`,
                    transform: `translate(-50%, -50%) rotate(${baseTilt.toFixed(2)}deg)`,
                  }}
                  className="absolute z-10 flex h-11 cursor-pointer items-center gap-3 rounded-full border border-[#edd1bd]/18 bg-[#110b08]/55 px-5 text-xs text-[#f8eae0] backdrop-blur-md"
                >
                  <span className="font-semibold tracking-[0.12em] text-[#ffd300] tabular-nums">
                    {item.tagYear}
                  </span>
                  <span className="h-3 w-px bg-[#edd1bd]/25" />
                  <span className="font-light whitespace-nowrap">
                    {item.tagText}
                  </span>
                </div>
              );
            }

            const widthPct = (item.w / VB_W) * 100;

            return (
              <div
                key={item.id}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                onPointerEnter={(e) => handleCardEnter(e, item, idx)}
                onPointerLeave={() => handleCardLeave(idx)}
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                  width: `${widthPct}%`,
                  transform: `translate(-50%, -50%) rotate(${baseTilt.toFixed(2)}deg)`,
                }}
                className="absolute z-10 cursor-pointer rounded-[5px] bg-[#f5ede6] p-1.5 pb-4 shadow-[0_20px_44px_-16px_rgba(0,0,0,0.72)]"
              >
                <div
                  className="relative w-full overflow-hidden rounded-[2px] bg-[#1a100c]"
                  style={{ aspectRatio: `${item.w} / ${item.h}` }}
                >
                  {item.video ? (
                    <video
                      src={item.video}
                      poster={item.poster}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="180px"
                      className="object-cover"
                    />
                  )}
                </div>
              </div>
            );
          })}

          {/* Brew Corner Cursor-Following Frosted Speech-Bubble Popup with Arrow Tail */}
          <div
            ref={popupRef}
            className={`pointer-events-none absolute top-0 left-0 z-40 origin-bottom will-change-transform ${
              activePopup
                ? "visible opacity-100"
                : "invisible opacity-0"
            }`}
            style={{
              transition: "opacity 0.28s cubic-bezier(.19,1,.22,1), visibility 0.28s",
            }}
          >
            <div className="relative flex flex-col items-center">
              <div className="w-[250px] rounded-[12px] border border-[#edd1bd]/16 bg-[#1a100c]/86 px-5 py-3.5 text-center text-[#edd1bd] shadow-[0_24px_48px_-14px_rgba(0,0,0,0.75)] backdrop-blur-md">
                {activePopup && (
                  <>
                    <p className="text-[11px] font-medium tracking-[0.16em] text-[#e3c1ad]/80 uppercase">
                      {activePopup.year}
                    </p>
                    <p className="mt-1 text-base font-medium leading-snug text-[#fcf3ed]">
                      {activePopup.title}
                    </p>
                    <p className="mt-1 text-xs font-light leading-relaxed text-[#edd1bd]/85">
                      {activePopup.desc}
                    </p>
                  </>
                )}
              </div>
              {/* Curved Brew Speech-Bubble Arrow Tail */}
              <svg
                width="38"
                height="15"
                viewBox="0 0 45 18"
                fill="none"
                className="-mt-px drop-shadow-md"
                aria-hidden="true"
              >
                <path
                  d="M44.818 0a6 6 0 0 0-4.243 1.758L26.651 15.682a6 6 0 0 1-8.484 0L4.243 1.758A6 6 0 0 0 0 0z"
                  fill="rgba(26, 16, 12, 0.88)"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Clean Horizontal Scroll Archive Cards */}
        <div className="mt-10 lg:hidden">
          <p className="mx-auto mb-8 max-w-md text-sm font-light leading-relaxed text-[#edd1bd]/75">
            Brew Corner เกิดขึ้นจากความตั้งใจเล็กๆ
            ที่อยากให้ทุกเช้าเริ่มต้นด้วยกาแฟคั่วสดที่ซื่อสัตย์
            คัดเมล็ดอย่างพิถีพิถันและชงสดใหม่ทุกแก้ว
          </p>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {RING_ITEMS.filter((i) => !i.isTagFlag).slice(0, 6).map((card) => (
              <div
                key={card.id}
                className="w-56 flex-none rounded-lg bg-[#f5ede6] p-2.5 pb-4 text-left text-[#35221a]"
              >
                <div className="relative h-40 w-full overflow-hidden rounded-sm">
                  <Image
                    src={card.image || card.poster}
                    alt={card.title}
                    fill
                    sizes="224px"
                    className="object-cover"
                  />
                </div>
                <p className="mt-2.5 text-[10px] font-semibold tracking-[0.08em] text-[#9a4a2e]">
                  {card.year}
                </p>
                <p className="mt-0.5 text-sm font-medium">{card.title}</p>
                <p className="mt-1 text-xs font-light text-[#56372a]">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
