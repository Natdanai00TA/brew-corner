import Image from "next/image";
import Link from "next/link";
import HeroMotion from "@/components/HeroMotion";
import Reveal from "@/components/Reveal";
import { products } from "@/lib/products";

export default function Home() {
  const featured = products.filter((item) => item.inStock).slice(0, 3);

  return (
    <main>
      {/* WatchHouse Editorial Hero with Living Motion Visual */}
      <section className="border-b border-brand-900/12">
        <div className="mx-auto max-w-6xl px-6 pt-14 pb-16 sm:pt-20 sm:pb-20">
          <div className="animate-fade-up flex items-center gap-3 text-xs font-normal tracking-[0.22em] text-stone-500 uppercase">
            <span className="inline-block h-2 w-2 bg-accent" />
            <span>Modern Coffee House · Est. 2026</span>
          </div>

          <div
            className="animate-fade-up mt-7 grid grid-cols-1 items-end gap-8 lg:grid-cols-12"
            style={{ animationDelay: "100ms" }}
          >
            <div className="lg:col-span-8">
              <h1 className="text-5xl font-light leading-[1.08] tracking-tight text-brand-900 sm:text-7xl">
                กาแฟหอม ๆ
                <br />
                <span className="font-normal">เริ่มต้นวันดี ๆ ที่นี่</span>
              </h1>
            </div>

            <div className="lg:col-span-4">
              <p className="text-base font-light leading-relaxed text-stone-600">
                Brew Corner ร้านกาแฟขนาดเล็กที่ตั้งใจเลือกเมล็ดคั่วสดใหม่
                และใส่ใจในทุกขั้นตอนการชง เพื่อรสชาติที่เรียบง่ายแต่ชัดเจน
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/menu"
                  className="inline-flex items-center gap-3 bg-brand-600 px-7 py-3.5 text-xs font-medium tracking-[0.16em] text-brand-50 uppercase transition-all duration-200 hover:bg-brand-700 active:scale-[0.98]"
                >
                  <span>ดูเมนูทั้งหมด</span>
                  <span>→</span>
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center border border-brand-900/25 px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-brand-900 uppercase transition-colors hover:border-brand-900 hover:bg-brand-900 hover:text-brand-50"
                >
                  เกี่ยวกับร้าน
                </Link>
              </div>
            </div>
          </div>

          {/* Living Hero Cinema Frame */}
          <div
            className="animate-fade-up mt-12"
            style={{ animationDelay: "220ms" }}
          >
            <HeroMotion />
          </div>
        </div>

        {/* Calm Architectural Marquee Ticker */}
        <div className="overflow-hidden border-t border-brand-900/12 bg-brand-900 py-3.5 text-[11px] font-light tracking-[0.24em] text-brand-100/85 uppercase">
          <div className="animate-marquee">
            <span className="mx-8">Roasted Fresh Weekly</span>
            <span className="text-accent">·</span>
            <span className="mx-8">Brewed to Order</span>
            <span className="text-accent">·</span>
            <span className="mx-8">Modern Coffee House</span>
            <span className="text-accent">·</span>
            <span className="mx-8">Open Daily 08:00 – 18:00</span>
            <span className="text-accent">·</span>
            <span className="mx-8">Roasted Fresh Weekly</span>
            <span className="text-accent">·</span>
            <span className="mx-8">Brewed to Order</span>
            <span className="text-accent">·</span>
            <span className="mx-8">Modern Coffee House</span>
            <span className="text-accent">·</span>
            <span className="mx-8">Open Daily 08:00 – 18:00</span>
            <span className="text-accent">·</span>
          </div>
        </div>
      </section>

      {/* Featured House Selection */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 border-b border-brand-900/12 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-medium tracking-[0.2em] text-accent uppercase">
                House Selection
              </p>
              <h2 className="mt-2 text-3xl font-light tracking-tight text-brand-900 sm:text-4xl">
                เมนูซิกเนเจอร์ประจำร้าน
              </h2>
            </div>
            <Link
              href="/menu"
              className="text-xs font-medium tracking-[0.16em] text-brand-900 uppercase transition-colors hover:text-accent"
            >
              ดูทั้งหมด {products.length} เมนู →
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {featured.map((item, index) => (
            <Reveal key={item.id} delay={index * 110}>
              <Link
                href={`/menu/${item.id}`}
                className="group flex h-full flex-col justify-between border border-brand-900/12 bg-white/85 transition-all duration-300 hover:-translate-y-1 hover:border-brand-900/40 hover:bg-white hover:shadow-sm"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-brand-900/10 bg-brand-100/60">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between text-[11px] tracking-[0.16em] uppercase">
                      <span className="font-medium text-accent">
                        {item.category}
                      </span>
                      <span className="font-light text-stone-500">
                        {item.calories} KCAL
                      </span>
                    </div>
                    <h3 className="mt-4 text-2xl font-medium tracking-tight text-brand-900 transition-colors group-hover:text-accent">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-sm font-light text-stone-600">
                      {item.description}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <div className="flex items-center justify-between border-t border-brand-900/10 pt-4">
                    <span className="text-lg font-medium text-brand-900">
                      {item.price} บาท
                    </span>
                    <span className="text-xs font-medium tracking-[0.14em] text-stone-500 uppercase transition-transform duration-200 group-hover:translate-x-1 group-hover:text-brand-900">
                      รายละเอียด →
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Editorial Story Band */}
      <section className="border-t border-brand-900/12 bg-brand-100/45">
        <Reveal>
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-20 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-medium tracking-[0.2em] text-stone-500 uppercase">
                Our Philosophy
              </p>
              <p className="mt-4 text-3xl font-light leading-snug tracking-tight text-brand-900 sm:text-4xl">
                กาแฟที่ดีไม่จำเป็นต้องซับซ้อน แค่คัดวัตถุดิบที่ซื่อสัตย์
                และชงด้วยความตั้งใจในทุกแก้ว
              </p>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-brand-900/12 lg:pl-10">
              <p className="text-sm font-light leading-relaxed text-stone-600">
                Brew Corner ออกแบบให้เป็นพื้นที่พักสายตาที่สงบและอบอุ่น
                ไม่ว่าจะแวะมาดื่มเอสเปรสโซ่ตอนเช้าหรือสั่งมัทฉะยามบ่าย
                ทุกเมนูผ่านการชั่งตวงและสกัดอย่างแม่นยำ
              </p>
              <Link
                href="/about"
                className="mt-6 inline-block border-b border-brand-900 pb-1 text-xs font-medium tracking-[0.16em] text-brand-900 uppercase transition-colors hover:border-accent hover:text-accent"
              >
                อ่านเรื่องราวของร้าน →
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
