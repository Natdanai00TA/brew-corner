import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "เกี่ยวกับร้าน | Brew Corner" };

export default function AboutPage() {
  return (
    <main className="animate-fade-up mx-auto w-full max-w-5xl px-6 pt-28 pb-16 sm:pt-32 sm:pb-24">
      <p className="text-[11px] font-medium tracking-[0.22em] text-accent uppercase">
        Our House
      </p>
      <h1 className="mt-3 text-4xl font-light tracking-tight text-brand-900 sm:text-5xl">
        เกี่ยวกับร้าน Brew Corner
      </h1>

      <div className="relative mt-10 aspect-[16/8] w-full overflow-hidden border border-brand-900/15 bg-brand-100">
        <Image
          src="/images/hero-2.jpg"
          alt="บรรยากาศการสกัดกาแฟของ Brew Corner"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 1024px"
          className="animate-ken-burns object-cover"
        />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 border-t border-brand-900/15 pt-10 lg:grid-cols-12">
        <div className="space-y-4 text-base font-light leading-relaxed text-stone-600 lg:col-span-7">
          <p>
            Brew Corner
            คือร้านกาแฟสมมติที่ใช้เป็นโปรเจกต์ตัวอย่างในวิชาการพัฒนาเว็บแอปพลิเคชันสมัยใหม่
            ข้อมูลทั้งหมดเป็นข้อมูลสมมติ
          </p>
          <p className="font-normal text-brand-900">
            ร้านกาแฟขนาดเล็กที่เน้นเมล็ดกาแฟคั่วใหม่ทุกวัน เปิดบริการ 08:00 –
            18:00 น.
          </p>
        </div>

        <div className="border border-brand-900/12 bg-white p-7 lg:col-span-5">
          <p className="text-[11px] font-medium tracking-[0.2em] text-stone-400 uppercase">
            House Information
          </p>
          <dl className="mt-5 divide-y divide-brand-900/10 text-sm">
            <div className="flex justify-between py-3">
              <dt className="font-light text-stone-500">เวลาเปิดบริการ</dt>
              <dd className="font-normal text-brand-900">08:00 – 18:00 น.</dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="font-light text-stone-500">สไตล์ร้าน</dt>
              <dd className="font-normal text-brand-900">Modern Coffee</dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="font-light text-stone-500">ผู้จัดทำ</dt>
              <dd className="font-normal text-brand-900">
                นายณัฐดนัย โพธิ์บัว
              </dd>
            </div>
          </dl>

          <Link
            href="/menu"
            className="mt-6 inline-flex w-full items-center justify-center bg-brand-600 px-5 py-3 text-xs font-medium tracking-[0.16em] text-brand-50 uppercase transition-colors hover:bg-brand-700"
          >
            เลือกชมเมนูทั้งหมด →
          </Link>
        </div>
      </div>
    </main>
  );
}
