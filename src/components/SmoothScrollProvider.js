"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { emitScroll, registerScrollTo } from "@/lib/smoothScroll";

/**
 * Exact Lenis 1.3.1 Weighted Inertia Scroll Engine
 * Formula from Brew Corner:
 *   lerp factor = 1 - Math.exp(-(0.1 * 60) * dt) = 1 - Math.exp(-6 * dt)
 * Provides velvety weighted scroll feel with zero native CSS smooth-scroll conflict.
 */
export default function SmoothScrollProvider() {
  const pathname = usePathname();
  const stateRef = useRef({
    current: 0,
    target: 0,
    velocity: 0,
    direction: 1,
    isWheelActive: false,
  });

  // Reset scroll cleanly on route navigation
  useEffect(() => {
    const s = stateRef.current;
    const y = window.scrollY || 0;
    s.current = y;
    s.target = y;
    s.velocity = 0;
    const limit = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );
    emitScroll(y, y, 0, 1, limit);
  }, [pathname]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      const onNative = () => {
        const y = window.scrollY || 0;
        const limit = Math.max(
          0,
          document.documentElement.scrollHeight - window.innerHeight
        );
        emitScroll(y, y, 0, 1, limit);
      };
      window.addEventListener("scroll", onNative, { passive: true });
      return () => window.removeEventListener("scroll", onNative);
    }

    const s = stateRef.current;
    s.current = window.scrollY || 0;
    s.target = s.current;

    const getLimit = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const clampTarget = (v) => Math.max(0, Math.min(getLimit(), v));

    registerScrollTo((y) => {
      s.target = clampTarget(y);
      s.isWheelActive = true;
    });

    const isInsideScrollable = (el) => {
      let node = el;
      while (node && node !== document.body && node !== document.documentElement) {
        const style = window.getComputedStyle(node);
        const overflowY = style.overflowY;
        if (
          (overflowY === "auto" || overflowY === "scroll") &&
          node.scrollHeight > node.clientHeight + 2
        ) {
          return true;
        }
        node = node.parentElement;
      }
      return false;
    };

    const onWheel = (e) => {
      if (e.ctrlKey || e.metaKey) return; // preserve browser pinch-zoom
      if (isInsideScrollable(e.target)) return;

      // Ignore predominantly horizontal trackpad gestures (e.g. horizontal carousels)
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.2) return;

      e.preventDefault();

      // Normalize deltaMode (pixels / lines / pages)
      let dy = e.deltaY;
      if (e.deltaMode === 1) dy *= 32;
      else if (e.deltaMode === 2) dy *= window.innerHeight;

      s.target = clampTarget(s.target + dy);
      s.isWheelActive = true;
    };

    const onScroll = () => {
      const y = window.scrollY || 0;
      // If user dragged native scrollbar or touched on mobile, sync smoothly
      if (!s.isWheelActive && Math.abs(y - s.current) > 1.5) {
        const delta = y - s.current;
        s.current = y;
        s.target = y;
        s.velocity = delta;
        if (Math.abs(delta) > 0.1) s.direction = delta > 0 ? 1 : -1;
        emitScroll(s.current, s.target, s.velocity, s.direction, getLimit());
      }
    };

    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      const step =
        e.key === "ArrowDown"
          ? 120
          : e.key === "ArrowUp"
            ? -120
            : e.key === "PageDown"
              ? window.innerHeight * 0.85
              : e.key === "PageUp"
                ? -window.innerHeight * 0.85
                : e.key === " "
                  ? (e.shiftKey ? -1 : 1) * window.innerHeight * 0.85
                  : e.key === "Home"
                    ? -s.target
                    : e.key === "End"
                      ? getLimit() - s.target
                      : 0;
      if (step !== 0) {
        e.preventDefault();
        s.target = clampTarget(s.target + step);
        s.isWheelActive = true;
      }
    };

    const onAnchorClick = (e) => {
      const link = e.target?.closest?.('a[href*="#"]');
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      const hashIdx = href.indexOf("#");
      const targetPath = href.slice(0, hashIdx);
      const hash = href.slice(hashIdx + 1);
      if (targetPath && targetPath !== "/" && targetPath !== window.location.pathname) {
        return;
      }
      if (targetPath === "/" && window.location.pathname !== "/") return;
      const targetEl = document.getElementById(hash);
      if (targetEl) {
        e.preventDefault();
        const top = targetEl.getBoundingClientRect().top + (window.scrollY || 0);
        s.target = clampTarget(top);
        s.isWheelActive = true;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onAnchorClick);

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const limit = getLimit();
      if (s.target > limit) s.target = limit;

      const prev = s.current;
      // Exact Lenis damping: 1 - exp(-(0.1 * 60) * dt) = 1 - exp(-6 * dt)
      const factor = 1 - Math.exp(-6.0 * dt);
      const diff = s.target - s.current;

      if (Math.abs(diff) > 0.08) {
        s.current += diff * factor;
        window.scrollTo(0, s.current);
      } else if (s.isWheelActive) {
        s.current = s.target;
        window.scrollTo(0, s.current);
        s.isWheelActive = false;
      }

      const frameBrew = s.current - prev;
      // Normalize velocity to ~60fps pixels-per-frame matching Lenis velocity units
      const instVel = dt > 0 ? frameBrew / (dt * 60) : 0;
      s.velocity += (instVel - s.velocity) * Math.min(1, dt * 14);
      if (Math.abs(s.velocity) < 0.005) s.velocity = 0;
      if (Math.abs(s.velocity) > 0.1) {
        s.direction = s.velocity > 0 ? 1 : -1;
      }

      emitScroll(s.current, s.target, s.velocity, s.direction, limit);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      registerScrollTo(null);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onAnchorClick);
    };
  }, []);

  return null;
}
