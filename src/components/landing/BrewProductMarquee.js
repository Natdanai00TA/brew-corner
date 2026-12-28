"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { DualArrowIcon } from "@/components/BrewButton";
import { getScrollState, subscribeScroll } from "@/lib/smoothScroll";

export default function BrewProductMarquee({ items }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const draggedRef = useRef(false);

  const trackItems = [...items, ...items];

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    // Exact Brew Corner products-carousel-infinite physics state
    const st = {
      x: 0,
      direction: 1, // 1 = moves left (scroll down), -1 = moves right (scroll up)
      timeScale: 1,
      targetBoost: 1,
      hoverFactor: 1, // 1 = cruising, 0 = smoothly braked on hover (~1.2s coast)
      hovered: false,
      visible: true,
      dragging: false,
      dragStartX: 0,
      lastPointerX: 0,
      dragMoved: 0,
      throwVel: 0, // px/sec after release
    };

    const wrapX = (val, half) => {
      if (half <= 0) return 0;
      return ((((val % half) + half) % half) - half);
    };

    // Pause rAF work when far offscreen (exact rootMargin: 300px)
    const io = new IntersectionObserver(
      ([entry]) => {
        st.visible = entry.isIntersecting;
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(section);

    // Subscribe to Lenis scroll velocity (exact direction flip + clamp(1, 4.5, 1 + |v| * 0.15))
    const unsub = subscribeScroll(({ velocity }) => {
      if (st.dragging) return;
      if (velocity < -0.1) st.direction = -1;
      else if (velocity > 0.1) st.direction = 1;

      const boost = Math.min(4.5, Math.max(1, 1 + Math.abs(velocity) * 0.15));
      if (boost > st.targetBoost) {
        st.targetBoost = boost;
      }
    });

    // Pointer hover brake (smooth 1.2s power2.out coast)
    const onEnter = () => {
      st.hovered = true;
    };
    const onLeave = () => {
      st.hovered = false;
    };

    // Pointer drag & throw inertia (Brew Corner Draggable feel)
    const onPointerDown = (e) => {
      if (e.button !== 0) return;
      st.dragging = true;
      st.dragStartX = e.clientX;
      st.lastPointerX = e.clientX;
      st.dragMoved = 0;
      st.throwVel = 0;
      draggedRef.current = false;
      section.style.cursor = "grabbing";
    };

    const onPointerMove = (e) => {
      if (!st.dragging) return;
      const dx = e.clientX - st.lastPointerX;
      st.lastPointerX = e.clientX;
      st.dragMoved += Math.abs(dx);
      if (st.dragMoved > 6) {
        draggedRef.current = true;
      }
      // Subtle dragResistance: 0.4 -> 0.85 tactile weight
      const delta = dx * 0.92;
      st.x += delta;
      st.throwVel = delta * 55;
      if (dx > 2) st.direction = -1;
      else if (dx < -2) st.direction = 1;
    };

    const onPointerUp = () => {
      if (!st.dragging) return;
      st.dragging = false;
      section.style.cursor = "";
      // Reset dragged flag cleanly after click event cycle
      setTimeout(() => {
        draggedRef.current = false;
      }, 60);
    };

    // Two-finger trackpad horizontal swipe / Shift+Wheel horizontal scroll
    const onWheelHorizontal = (e) => {
      const horiz =
        Math.abs(e.deltaX) > Math.abs(e.deltaY)
          ? e.deltaX
          : e.shiftKey
            ? e.deltaY
            : 0;
      if (Math.abs(horiz) < 0.5) return;

      e.preventDefault();
      st.x -= horiz * 1.15;
      st.throwVel = -horiz * 8;
      if (horiz > 1) st.direction = 1;
      else if (horiz < -1) st.direction = -1;
    };

    section.addEventListener("pointerenter", onEnter);
    section.addEventListener("pointerleave", onLeave);
    section.addEventListener("pointerdown", onPointerDown);
    section.addEventListener("wheel", onWheelHorizontal, { passive: false });
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);

    let rafId = 0;
    let last = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (st.visible) {
        const totalWidth = track.scrollWidth;
        const half = totalWidth / 2;

        if (half > 0) {
          // Brew Corner base speed: duration = (10 * totalWidth) / windowWidth
          const winW = Math.max(window.innerWidth, 375);
          const baseDuration = Math.max(18, (10 * totalWidth) / winW);
          const baseSpeed = half / baseDuration; // px/sec

          // Smooth hover coast (~1.2s decay to 0 on hover, ~1.2s ramp back to 1 on leave)
          const targetHover = st.hovered ? 0 : 1;
          st.hoverFactor += (targetHover - st.hoverFactor) * (1 - Math.exp(-3.0 * dt));

          // Scroll velocity boost ramp-up (~0.3s) & lazy decay (~0.8s)
          const curVel = Math.abs(getScrollState().velocity);
          const liveBoost = Math.min(4.5, Math.max(1, 1 + curVel * 0.15));
          if (liveBoost > st.targetBoost) {
            st.targetBoost += (liveBoost - st.targetBoost) * (1 - Math.exp(-10 * dt));
          } else {
            st.targetBoost += (1 - st.targetBoost) * (1 - Math.exp(-2.6 * dt));
          }

          if (!st.dragging) {
            // Apply throw inertia decay after drag release
            if (Math.abs(st.throwVel) > 2) {
              st.x += st.throwVel * dt;
              st.throwVel *= Math.exp(-3.8 * dt);
            } else {
              st.throwVel = 0;
            }

            // Apply auto-glide * scroll velocity boost * hover brake
            const effectiveScale =
              st.hovered && st.targetBoost <= 1.05
                ? st.hoverFactor
                : st.hoverFactor * st.targetBoost +
                  (1 - st.hoverFactor) * Math.max(0, st.targetBoost - 1);

            st.x -= baseSpeed * effectiveScale * st.direction * dt;
          }

          st.x = wrapX(st.x, half);
          track.style.transform = `translate3d(${st.x.toFixed(2)}px, 0, 0)`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      unsub();
      section.removeEventListener("pointerenter", onEnter);
      section.removeEventListener("pointerleave", onLeave);
      section.removeEventListener("pointerdown", onPointerDown);
      section.removeEventListener("wheel", onWheelHorizontal);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  const handleLinkClick = (e) => {
    if (draggedRef.current) {
      e.preventDefault();
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-label="แถบเมนูแนะนำ"
      className="cursor-grab overflow-hidden bg-[#2b1b14] pt-8 pb-4 select-none"
    >
      <div
        ref={trackRef}
        className="flex w-max gap-5 pl-5 will-change-transform"
      >
        {trackItems.map((item, idx) => {
          const isDup = idx >= items.length;
          return (
            <Link
              key={`${item.id}-${idx}`}
              href={`/menu/${item.id}`}
              onClick={handleLinkClick}
              draggable={false}
              aria-hidden={isDup ? true : undefined}
              tabIndex={isDup ? -1 : undefined}
              className="brew-marquee-card group flex w-[268px] flex-none flex-col items-center text-center sm:w-[300px]"
            >
              {/* Wide Horizontal Rectangular Solid-Color Card + Transparent Cutout */}
              <div
                className="relative flex h-[176px] w-full items-center justify-center overflow-hidden rounded-2xl px-4 py-2.5 shadow-[0_20px_38px_-18px_rgba(0,0,0,0.68)]"
                style={{ backgroundColor: item.cardColor || "#940047" }}
              >
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 45%, rgba(255,255,255,0.2) 0%, rgba(0,0,0,0.16) 100%)",
                  }}
                />
                <div className="relative z-10 h-[148px] w-[190px]">
                  <Image
                    src={item.cutout || item.image}
                    alt={isDup ? "" : item.name}
                    fill
                    draggable={false}
                    sizes="190px"
                    className="brew-marquee-img object-contain drop-shadow-[0_16px_18px_rgba(0,0,0,0.45)]"
                  />
                </div>
              </div>

              {/* Hover-Only Reveal on Desktop (Always visible on mobile/tablet) */}
              <div className="brew-marquee-meta mt-3.5 flex flex-col items-center">
                <span className="text-xs font-light italic text-[#e3c1ad]">
                  {item.category}
                </span>
                <h3 className="font-display mt-0.5 text-2xl font-bold leading-none tracking-[-0.02em] text-[#f8eae0] uppercase">
                  {item.name}
                </h3>
                <span className="mt-1 text-xs font-light text-[#edd1bd]/75 tabular-nums">
                  {item.price} บาท ·{" "}
                  {item.inStock ? "พร้อมขาย" : "หมดชั่วคราว"}
                </span>
                <span className="mt-2.5 grid h-8 w-8 place-items-center overflow-hidden rounded-full bg-[#edd1bd]/14 text-[#edd1bd] transition-colors duration-300 group-hover:bg-[#e3c1ad] group-hover:text-[#2b1b14]">
                  <DualArrowIcon />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
