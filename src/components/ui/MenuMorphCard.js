"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";

const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const lerp = (a, b, t) => a + (b - a) * t;

function seg(x, a, b) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function springStep(x, v, target, omega, dt) {
  const d = x - target;
  const c = v + omega * d;
  const e = Math.exp(-omega * dt);
  return [target + (d + c * dt) * e, (c - omega * (d + c * dt)) * e];
}

function ringOffset(j, s, n) {
  const k = j + n * Math.round((s - j) / n);
  return k - s;
}

const lead = (p, k) => 1 - Math.pow(1 - clamp01(p), k);

function inkCut(y, h, fb) {
  const cut = Math.min(Math.max(fb - y, 0), h);
  return [h - cut, cut];
}

const R_OUT = 16;
const INSET = 7;
const R_IN = R_OUT - INSET;
const OMEGA = 6;

export default function MenuMorphCard({
  title,
  subtitle,
  synopsis,
  stats = [],
  scenes = [],
  actionLabel = "ดูเมนู",
  href,
  inStock = true,
  open,
  width = "100%",
  height = "420px",
  className = "",
}) {
  const cardRef = React.useRef(null);
  const ghostA = React.useRef(null);
  const ghostB = React.useRef(null);
  const live = React.useRef({
    frame: null,
    scrim: null,
    ctl: null,
    title: null,
    author: null,
    btn: null,
    btnShadow: null,
    glass: null,
    solid: null,
    labelL: null,
    labelD: null,
    syn: null,
    slides: [],
    stats: [],
    dividers: [],
  });
  const geo = React.useRef(null);
  const anim = React.useRef({
    m: 0,
    mv: 0,
    s: 0,
    sv: 0,
    raf: 0,
    last: 0,
    reduced: false,
  });
  const target = React.useRef({ m: 0, s: 0 });

  const [hovered, setHovered] = React.useState(false);
  const [focusOpen, setFocusOpen] = React.useState(false);
  const [tapped, setTapped] = React.useState(false);
  const [touchOpen, setTouchOpen] = React.useState(false);
  const [index, setIndex] = React.useState(0);

  const isOpen = open ?? (touchOpen || hovered || focusOpen || tapped);
  const n = Math.max(scenes.length, 1);

  const draw = React.useCallback(() => {
    const g = geo.current;
    const L = live.current;
    const card = cardRef.current;
    if (!g || !card) return;

    const { s } = anim.current;
    const m = seg(anim.current.m, 0, 1);
    const mf = lead(m, 1.5);
    const mt = lead(m, 2.4);
    const mb = lead(m, 3);

    const at = (p, k) => ({
      x: lerp(p[0].x, p[1].x, k),
      y: lerp(p[0].y, p[1].y, k),
      w: lerp(p[0].w, p[1].w, k),
      h: lerp(p[0].h, p[1].h, k),
    });

    const place = (el, b) => {
      el.style.transform = `translate3d(${b.x}px,${b.y}px,0)`;
    };

    const ink = (el, b, fb) => {
      const c = inkCut(b.y, b.h, fb);
      const l = el.children[0];
      const d = el.children[1];
      if (l) l.style.clipPath = `inset(0 -40px ${c[0]}px -40px)`;
      if (d) d.style.clipPath = `inset(${c[1]}px -40px 0 -40px)`;
    };

    const f = at(g.frame, mf);
    const fb = f.y + f.h;
    if (L.frame) {
      place(L.frame, f);
      L.frame.style.width = `${f.w}px`;
      L.frame.style.height = `${f.h}px`;
      L.frame.style.borderRadius = `${lerp(R_OUT + 1, R_IN, mf)}px`;
    }
    if (L.scrim) L.scrim.style.opacity = String(1 - seg(m, 0, 0.5));

    const ctl = n > 1 ? seg(m, 0.9, 1) : 0;
    if (L.ctl) {
      L.ctl.style.opacity = String(ctl);
      L.ctl.style.pointerEvents = ctl > 0.6 ? "auto" : "none";
    }

    L.slides.forEach((slideEl, j) => {
      if (!slideEl) return;
      const o = ringOffset(j, s, n);
      const near = Math.abs(o) < 0.999;
      slideEl.style.transform = `translate3d(${near ? o * f.w : 2 * f.w}px,0,0)`;
      slideEl.style.visibility = near ? "visible" : "hidden";
    });

    const t = at(g.title, mt);
    if (L.title) {
      place(L.title, t);
      L.title.style.width = `${t.w + 1}px`;
      L.title.style.fontSize = `${lerp(21, 24, mt)}px`;
      ink(L.title, t, fb);
    }

    const a = at(g.author, mt);
    if (L.author) {
      place(L.author, a);
      L.author.style.width = `${a.w + 1}px`;
      ink(L.author, a, fb);
    }

    const b = at(g.btn, mb);
    const cut = inkCut(b.y, b.h, fb);
    if (L.btn) {
      place(L.btn, b);
      L.btn.style.width = `${b.w}px`;
      L.btn.style.height = `${b.h}px`;
    }
    if (L.btnShadow) {
      place(L.btnShadow, b);
      L.btnShadow.style.width = `${b.w}px`;
      L.btnShadow.style.height = `${b.h}px`;
      L.btnShadow.style.opacity = String(cut[1] / Math.max(b.h, 1));
    }

    const top = `inset(0 0 ${cut[0]}px 0)`;
    const bottom = `inset(${cut[1]}px 0 0 0)`;
    if (L.glass) L.glass.style.clipPath = top;
    if (L.labelL) L.labelL.style.clipPath = top;
    if (L.solid) L.solid.style.clipPath = bottom;
    if (L.labelD) L.labelD.style.clipPath = bottom;

    g.stats.forEach((p, i) => {
      const el = L.stats[i];
      if (!el) return;
      const r = at(p, m);
      place(el, r);
      if (stats[i] && stats[i].highlight) {
        el.style.fontSize = `${lerp(20, 26, mt)}px`;
      }
      el.style.opacity = String(
        stats[i] && stats[i].restOnly ? 1 - seg(m, 0, 0.25) : 1
      );
      ink(el, r, fb);
    });

    g.dividers.forEach((d, i) => {
      const el = L.dividers[i];
      if (!el) return;
      place(el, d);
      el.style.height = `${d.h}px`;
      el.style.opacity = String(1 - seg(m, 0, 0.2));
    });

    const syn = seg(m, 0.84, 1);
    if (L.syn) {
      L.syn.style.transform = `translate3d(${g.synopsis.x}px,${
        g.synopsis.y + (1 - syn) * 8
      }px,0)`;
      L.syn.style.width = `${g.synopsis.w}px`;
      L.syn.style.opacity = String(syn);
    }
  }, [n, stats]);

  const measure = React.useCallback(() => {
    const card = cardRef.current;
    const A = ghostA.current;
    const B = ghostB.current;
    if (!card || !A || !B) return;

    const cr = card.getBoundingClientRect();
    const r = (el) => {
      if (!el) return { x: 0, y: 0, w: 0, h: 0 };
      const q = el.getBoundingClientRect();
      return {
        x: q.left - cr.left,
        y: q.top - cr.top,
        w: q.width,
        h: q.height,
      };
    };

    const q = (root, sel) => root.querySelector(sel);
    const qa = (root, sel) => Array.from(root.querySelectorAll(sel));

    const statsA = qa(A, ".rmc-gs").map(r);
    const pairs = statsA.map((sa, i) => {
      const targetEl = B.querySelector(`[data-stat-idx="${i}"]`);
      if (targetEl) {
        return [sa, r(targetEl)];
      }
      const prevEl = B.querySelector(`[data-stat-idx="${Math.max(i - 1, 0)}"]`);
      const prev = prevEl ? r(prevEl) : sa;
      const prevA = statsA[Math.max(i - 1, 0)];
      return [
        sa,
        { x: prev.x + (sa.x - prevA.x), y: prev.y, w: sa.w, h: sa.h },
      ];
    });

    const dividers = qa(A, ".rmc-gdiv").map(r);
    geo.current = {
      frame: [
        { x: -1, y: -1, w: cr.width + 2, h: cr.height + 2 },
        r(q(B, ".rmc-gframe")),
      ],
      title: [r(q(A, ".rmc-t")), r(q(B, ".rmc-t"))],
      author: [r(q(A, ".rmc-a")), r(q(B, ".rmc-a"))],
      btn: [r(q(A, ".rmc-gbtn")), r(q(B, ".rmc-gbtn"))],
      stats: pairs,
      dividers,
      synopsis: r(q(B, ".rmc-syn")),
    };
    draw();
  }, [draw]);

  const kick = React.useCallback(() => {
    const st = anim.current;
    if (st.raf) return;
    st.last = 0;
    const step = (now) => {
      const dt = st.last ? Math.min((now - st.last) / 1000, 1 / 30) : 1 / 60;
      st.last = now;
      const tg = target.current;
      if (st.reduced) {
        st.m = tg.m;
        st.mv = 0;
        st.s = tg.s;
        st.sv = 0;
      } else {
        const mm = springStep(st.m, st.mv, tg.m, OMEGA, dt);
        st.m = mm[0];
        st.mv = mm[1];
        const ss = springStep(st.s, st.sv, tg.s, 7.5, dt);
        st.s = ss[0];
        st.sv = ss[1];
      }
      const settled =
        Math.abs(st.m - tg.m) < 5e-4 &&
        Math.abs(st.mv) < 5e-3 &&
        Math.abs(st.s - tg.s) < 5e-4 &&
        Math.abs(st.sv) < 5e-3;
      if (settled) {
        st.m = tg.m;
        st.mv = 0;
        st.s = tg.s;
        st.sv = 0;
      }
      draw();
      st.raf = settled ? 0 : requestAnimationFrame(step);
    };
    st.raf = requestAnimationFrame(step);
  }, [draw]);

  React.useEffect(() => {
    target.current.m = isOpen ? 1 : 0;
    kick();
  }, [isOpen, kick]);

  React.useEffect(() => {
    target.current.s = index;
    kick();
  }, [index, kick]);

  React.useLayoutEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => {
      anim.current.reduced = mq.matches;
    };
    onMq();
    mq.addEventListener("change", onMq);

    const touchMq = window.matchMedia("(hover: none), (pointer: coarse)");
    const onTouchMq = () => {
      const isTouch = touchMq.matches;
      setTouchOpen(isTouch);
      if (isTouch && open === undefined) {
        anim.current.m = 1;
        target.current.m = 1;
      }
    };
    onTouchMq();
    touchMq.addEventListener("change", onTouchMq);

    if (open) {
      anim.current.m = 1;
      target.current.m = 1;
    }
    measure();

    const ro = new ResizeObserver(() => measure());
    if (cardRef.current) ro.observe(cardRef.current);
    for (const gh of [ghostA.current, ghostB.current]) {
      if (gh) {
        gh.querySelectorAll(
          ".rmc-t,.rmc-a,.rmc-gbtn,.rmc-gs,.rmc-syn,.rmc-gframe"
        ).forEach((el) => ro.observe(el));
      }
    }

    let alive = true;
    const onFonts = () => {
      if (alive) measure();
    };
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(onFonts);
    }
    if (document.fonts) {
      document.fonts.addEventListener("loadingdone", onFonts);
    }

    const st = anim.current;
    return () => {
      alive = false;
      ro.disconnect();
      if (document.fonts) {
        document.fonts.removeEventListener("loadingdone", onFonts);
      }
      mq.removeEventListener("change", onMq);
      touchMq.removeEventListener("change", onTouchMq);
      if (st.raf) cancelAnimationFrame(st.raf);
      st.raf = 0;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [measure]);

  React.useEffect(() => {
    if (!tapped) return;
    const onDown = (e) => {
      if (cardRef.current && !cardRef.current.contains(e.target)) {
        setTapped(false);
      }
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [tapped]);

  const go = (d) => setIndex((i) => i + d);
  const goTo = (j) =>
    setIndex((i) => {
      const cur = ((i % n) + n) % n;
      let d = j - cur;
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;
      return i + d;
    });
  const current = ((index % n) + n) % n;
  const stop = (e) => e.stopPropagation();

  const L = live.current;
  const statBlock = (s) => {
    const cls = [
      s.highlight ? "rmc-stat-hi" : "",
      s.tone === "ok" ? "rmc-stat-ok" : "",
      s.tone === "out" ? "rmc-stat-out" : "",
    ]
      .filter(Boolean)
      .join(" ");
    return (
      <span className={cls || undefined}>
        <span className="rmc-sv">{s.value}</span>
        <span className="rmc-sl">{s.label}</span>
      </span>
    );
  };

  return (
    <div
      ref={cardRef}
      className={`rmc-card ${inStock ? "" : "opacity-75"} ${className}`}
      style={{ width, height }}
      tabIndex={0}
      role="group"
      aria-label={`${title}, ${subtitle}`}
      data-open={isOpen ? "true" : "false"}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setHovered(false);
      }}
      onPointerUp={(e) => {
        if (e.pointerType === "mouse" || touchOpen) return;
        if (e.target.closest("a, button")) return;
        setTapped((v) => !v);
      }}
      onFocus={(e) => {
        let visible = false;
        try {
          visible = e.target.matches(":focus-visible");
        } catch {
          visible = true;
        }
        if (visible) setFocusOpen(true);
      }}
      onBlur={(e) => {
        if (!cardRef.current || !cardRef.current.contains(e.relatedTarget)) {
          setFocusOpen(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setFocusOpen(false);
          setTapped(false);
          return;
        }
        if (!isOpen || n <= 1) return;
        if (e.key === "ArrowRight") {
          e.preventDefault();
          go(1);
        }
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          go(-1);
        }
      }}
    >
      {/* Ghost Face A (Dark Full-Bleed) */}
      <div ref={ghostA} className="rmc-ghost rmc-ghost-a" aria-hidden="true">
        <div className="rmc-head">
          <div className="rmc-headtxt">
            <span className="rmc-t" style={{ fontSize: 21 }}>
              {title}
            </span>
            <span className="rmc-a">{subtitle}</span>
          </div>
          <span className="rmc-gbtn">{actionLabel}</span>
        </div>
        <div className="rmc-gstats">
          {stats.map((s, i) => (
            <div key={i} style={{ position: "relative" }}>
              {i > 0 ? (
                <span
                  className="rmc-gdiv"
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 2,
                    bottom: 2,
                    width: 1,
                  }}
                />
              ) : null}
              <div className="rmc-gstat">
                <span className="rmc-gs">{statBlock(s)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ghost Face B (Light Editorial Detail) */}
      <div ref={ghostB} className="rmc-ghost rmc-ghost-b" aria-hidden="true">
        <div className="rmc-gframe" />
        <div className="rmc-body">
          <div className="rmc-bhead">
            <div className="rmc-bheadtxt">
              <span className="rmc-t" style={{ fontSize: 24 }}>
                {title}
              </span>
              <span className="rmc-a">{subtitle}</span>
            </div>
            {stats.map((s, i) =>
              s.highlight && !s.restOnly ? (
                <div key={i} className="rmc-bprice">
                  <span className="rmc-gs" data-stat-idx={i}>
                    {statBlock(s)}
                  </span>
                </div>
              ) : null
            )}
          </div>
          <p className="rmc-syn">{synopsis}</p>
          <div className="rmc-foot">
            <div className="rmc-gstats">
              {stats.map((s, i) =>
                !s.restOnly && !s.highlight ? (
                  <div key={i} className="rmc-gstat">
                    <span className="rmc-gs" data-stat-idx={i}>
                      {statBlock(s)}
                    </span>
                  </div>
                ) : null
              )}
            </div>
            <span className="rmc-gbtn">{actionLabel}</span>
          </div>
        </div>
      </div>

      {/* Live Frame & Slides */}
      <div
        className="rmc-frame"
        ref={(el) => {
          L.frame = el;
        }}
      >
        {scenes.map((sc, j) => (
          <div
            key={sc.src + j}
            ref={(el) => {
              L.slides[j] = el;
            }}
            className="rmc-slide-wrap"
            aria-hidden={j === current ? undefined : true}
          >
            <Image
              src={sc.src}
              alt={j === current ? sc.alt : ""}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              draggable={false}
              className={`rmc-slide ${inStock ? "" : "grayscale-[40%]"}`}
            />
          </div>
        ))}
        <div
          className="rmc-scrim"
          ref={(el) => {
            L.scrim = el;
          }}
        />
        {n > 1 && (
          <div
            className="rmc-ctl"
            ref={(el) => {
              L.ctl = el;
            }}
            style={{ opacity: 0 }}
          >
            <button
              type="button"
              className="rmc-arrow"
              style={{ left: 10 }}
              aria-label="ภาพก่อนหน้า"
              onClick={() => go(-1)}
              onPointerUp={stop}
            >
              <svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10 3.5 5.5 8l4.5 4.5" />
              </svg>
            </button>
            <button
              type="button"
              className="rmc-arrow"
              style={{ right: 10 }}
              aria-label="ภาพถัดไป"
              onClick={() => go(1)}
              onPointerUp={stop}
            >
              <svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 3.5 10.5 8 6 12.5" />
              </svg>
            </button>
            <div className="rmc-dots">
              {scenes.map((_, j) => (
                <button
                  key={j}
                  type="button"
                  className="rmc-dot"
                  aria-label={`ภาพที่ ${j + 1}`}
                  aria-current={j === current ? "true" : "false"}
                  onClick={() => goTo(j)}
                  onPointerUp={stop}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Live Dual-Ink Layers */}
      <div
        className="rmc-live rmc-ink"
        ref={(el) => {
          L.title = el;
        }}
        style={{ zIndex: 2 }}
      >
        <span className="rmc-inkl">
          <span className="rmc-t" style={{ fontSize: "inherit" }}>
            {title}
          </span>
        </span>
        <span className="rmc-inkd" aria-hidden="true">
          <span className="rmc-t" style={{ fontSize: "inherit" }}>
            {title}
          </span>
        </span>
      </div>

      <div
        className="rmc-live rmc-ink"
        ref={(el) => {
          L.author = el;
        }}
        style={{ zIndex: 2 }}
      >
        <span className="rmc-inkl">
          <span className="rmc-a" style={{ marginTop: 0 }}>
            {subtitle}
          </span>
        </span>
        <span className="rmc-inkd" aria-hidden="true">
          <span className="rmc-a" style={{ marginTop: 0 }}>
            {subtitle}
          </span>
        </span>
      </div>

      <p
        className="rmc-live rmc-syn"
        ref={(el) => {
          L.syn = el;
        }}
        style={{ margin: 0, opacity: 0, zIndex: 1 }}
      >
        {synopsis}
      </p>

      {stats.map((s, i) => (
        <div
          key={i}
          className="rmc-live rmc-ink"
          ref={(el) => {
            L.stats[i] = el;
          }}
          style={{ zIndex: 2 }}
        >
          <span className="rmc-inkl">{statBlock(s)}</span>
          <span className="rmc-inkd" aria-hidden="true">
            {statBlock(s)}
          </span>
        </div>
      ))}

      {stats.slice(1).map((_, i) => (
        <div
          key={i}
          className="rmc-live rmc-div"
          ref={(el) => {
            L.dividers[i] = el;
          }}
          style={{ width: 1, zIndex: 2 }}
          aria-hidden="true"
        />
      ))}

      <div
        className="rmc-btnshadow"
        ref={(el) => {
          L.btnShadow = el;
        }}
        aria-hidden="true"
      />

      <Link
        href={href || "/menu"}
        className={`rmc-btn ${inStock ? "" : "rmc-btn-out"}`}
        ref={(el) => {
          L.btn = el;
        }}
        onPointerUp={stop}
      >
        <span
          className="rmc-glass"
          ref={(el) => {
            L.glass = el;
          }}
        />
        <span
          className="rmc-solid"
          ref={(el) => {
            L.solid = el;
          }}
        />
        <span
          className="rmc-bl rmc-bl-l"
          ref={(el) => {
            L.labelL = el;
          }}
        >
          {actionLabel}
        </span>
        <span
          className="rmc-bl rmc-bl-d"
          ref={(el) => {
            L.labelD = el;
          }}
          aria-hidden="true"
        >
          {actionLabel}
        </span>
      </Link>
    </div>
  );
}
