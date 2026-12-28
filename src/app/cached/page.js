import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import BrewButton from "@/components/BrewButton";

export const metadata = {
  title: "Cached Menu (ISR) | Brew Corner",
};

const API_URL = "http://localhost:4010";

const ITEM_VISUALS = {
  Espresso: {
    cutout: "/images/cutouts/espresso.png",
    bg: "#9c1458",
    note: "ช็อตเข้มข้น สกัดสดแรงดัน 9 บาร์",
  },
  Latte: {
    cutout: "/images/cutouts/latte.png",
    bg: "#11594e",
    note: "นมนุ่มละมุน ผสานเอสเปรสโซ่คั่วกลาง",
  },
  "Matcha Latte": {
    cutout: "/images/cutouts/matcha-latte.png",
    bg: "#328524",
    note: "มัทฉะแท้จากอุจิ ตีเนียนกับนมสดเย็น",
  },
};

async function getMenu() {
  "use cache";
  cacheLife({ stale: 30, revalidate: 10, expire: 3600 });

  const res = await fetch(API_URL);
  return res.json();
}

export default async function CachedPage() {
  const data = await getMenu();

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#2b1b14] px-6 pt-32 pb-24 text-[#f8eae0] sm:pt-36">
      {/* Subtle Ambient Sage-Mint Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[#d5f2b6]/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Top Row: ISR Cache Badge + Live/Cached Switcher */}
        <div className="animate-fade-up flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#d5f2b6]/30 bg-[#1a1009]/80 px-4 py-2 text-xs font-medium tracking-[0.16em] text-[#d5f2b6] uppercase backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#d5f2b6]" />
            ISR · &quot;use cache&quot; + cacheLife
          </div>

          <nav
            aria-label="สลับโหมดการเรนเดอร์"
            className="inline-flex items-center rounded-full border border-[#f8eae0]/15 bg-[#1a1009]/80 p-1 text-xs backdrop-blur-md"
          >
            <Link
              href="/live"
              className="rounded-full px-4 py-1.5 font-light tracking-[0.06em] text-[#f8eae0]/75 transition-colors hover:text-[#f8eae0]"
            >
              /live (SSR)
            </Link>
            <span className="rounded-full bg-[#d5f2b6] px-4 py-1.5 font-medium tracking-[0.06em] text-[#142115]">
              /cached (ISR)
            </span>
          </nav>
        </div>

        {/* Editorial Heading */}
        <header className="animate-fade-up mt-8 border-b border-[#f8eae0]/12 pb-8">
          <p className="font-display text-sm tracking-[0.22em] text-[#d5f2b6]/85 uppercase">
            BREW CORNER · STALE-WHILE-REVALIDATE
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold leading-[1.14] tracking-[-0.02em] text-[#f8eae0] sm:text-6xl">
            หน้า Cached (เก็บข้อมูลไว้ใช้ซ้ำ)
          </h1>
          <p className="mt-3 max-w-2xl text-sm font-light leading-relaxed text-[#f8eae0]/75 sm:text-base">
            เก็บผลลัพธ์จาก API ไว้ใช้ซ้ำด้วย{" "}
            <code className="rounded bg-[#d5f2b6]/12 px-1.5 py-0.5 text-xs text-[#d5f2b6]">
              &quot;use cache&quot;
            </code>{" "}
            และ{" "}
            <code className="rounded bg-[#d5f2b6]/12 px-1.5 py-0.5 text-xs text-[#d5f2b6]">
              cacheLife
            </code>{" "}
            — ภายใน 10 วินาทีจะได้ข้อมูลชุดเดิมทันที เมื่อเกิน 10 วินาที
            คำขอแรกได้ข้อมูลเก่าพร้อมสร้างใหม่เบื้องหลัง และคำขอถัดไปจึงได้ข้อมูลใหม่
          </p>
        </header>

        {/* Cached Timestamp & Policy Telemetry Panel */}
        <section
          aria-label="เวลาที่ API สร้างข้อมูล"
          className="animate-fade-up mt-8 grid grid-cols-1 gap-5 rounded-3xl border border-[#d5f2b6]/18 bg-[#1a1009]/80 p-6 backdrop-blur-md sm:grid-cols-12 sm:items-center sm:p-8"
        >
          <div className="sm:col-span-7">
            <p className="text-xs font-light tracking-[0.14em] text-[#f8eae0]/60 uppercase">
              Cached Snapshot Timestamp
            </p>
            <p className="mt-1 text-sm font-light text-[#d5f2b6]">
              เวลาที่ API สร้างข้อมูล:
            </p>
            <p className="mt-2 font-display text-5xl font-bold tracking-[0.04em] text-[#f8eae0] tabular-nums sm:text-6xl">
              {data.time}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 border-t border-[#f8eae0]/10 pt-5 text-xs sm:col-span-5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-7">
            <div className="flex items-center justify-between">
              <span className="font-light text-[#f8eae0]/55">Render Mode</span>
              <span className="rounded-full border border-[#d5f2b6]/35 bg-[#d5f2b6]/10 px-2.5 py-0.5 font-medium text-[#d5f2b6]">
                ○ Static Cache (ISR)
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-light text-[#f8eae0]/55">Revalidate</span>
              <span className="text-[#f8eae0]/90 tabular-nums">10 วินาที (10s)</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-light text-[#f8eae0]/55">Stale / Expire</span>
              <span className="text-[#f8eae0]/90 tabular-nums">30s / 3600s (1h)</span>
            </div>
          </div>
        </section>

        {/* Menu List from Cached API */}
        <section className="mt-10" aria-label="รายการเมนูจาก Cached API">
          <div className="mb-5 flex items-baseline justify-between">
            <h2 className="font-display text-xl tracking-[0.06em] text-[#f8eae0] uppercase">
              CACHED MENU ITEMS ({data.items.length})
            </h2>
            <span className="text-xs font-light text-[#d5f2b6]/75">
              รีเฟรชหลังผ่าน 10 วินาที × 2 ครั้งเพื่อดู SWR
            </span>
          </div>

          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {data.items.map((item, idx) => {
              const visual = ITEM_VISUALS[item.name] || {
                cutout: "/images/cutouts/espresso.png",
                bg: "#7a4427",
                note: "ชงสดใหม่แก้วต่อแก้ว",
              };

              return (
                <li
                  key={item.id}
                  className="group overflow-hidden rounded-2xl border border-[#f8eae0]/12 bg-[#1a1009]/75 transition-transform duration-500 hover:-translate-y-1.5"
                >
                  <div
                    className="relative flex h-52 items-center justify-center overflow-hidden p-6"
                    style={{
                      background: `radial-gradient(circle at 50% 42%, ${visual.bg} 0%, #1d120c 100%)`,
                    }}
                  >
                    <span className="absolute top-3.5 left-4 font-display text-xs tracking-[0.18em] text-[#f8eae0]/65">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="relative h-36 w-36 transition-transform duration-500 ease-out group-hover:scale-110 group-hover:-rotate-3">
                      <Image
                        src={visual.cutout}
                        alt={item.name}
                        fill
                        sizes="160px"
                        className="object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.45)]"
                      />
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-bold tracking-[0.02em] text-[#f8eae0]">
                        {item.name}
                      </h3>
                      <span className="shrink-0 font-display text-xl font-bold text-[#d5f2b6] tabular-nums">
                        {item.price} บาท
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs font-light text-[#f8eae0]/60">
                      {visual.note}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Bottom Actions */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#f8eae0]/12 pt-8">
          <BrewButton href="/live" variant="dark-circle">
            เทียบกับหน้า /live (SSR)
          </BrewButton>
          <Link
            href="/menu"
            className="text-xs font-light tracking-[0.14em] text-[#f8eae0]/70 uppercase transition-colors hover:text-[#d5f2b6]"
          >
            กลับไปหน้าเมนูทั้งหมด →
          </Link>
        </div>
      </div>
    </main>
  );
}
