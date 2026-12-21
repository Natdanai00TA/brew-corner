import { Kanit } from "next/font/google";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import "./globals.css";

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["thai", "latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "Brew Corner — Modern Coffee",
  description: "ร้านกาแฟสมมติสำหรับฝึกทำเว็บ",
};

export default function RootLayout({ children }) {
  return (
    <html lang="th" className={`${kanit.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-brand-50 font-sans text-brand-900 selection:bg-brand-900 selection:text-brand-50">
        <Navbar />
        <div className="flex-1">{children}</div>
        <footer className="border-t border-brand-900/15 bg-brand-900 text-brand-50">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-14 sm:grid-cols-3">
            <div>
              <p className="text-sm font-semibold tracking-[0.22em] uppercase">
                Brew Corner
              </p>
              <p className="mt-3 max-w-xs text-sm font-light leading-relaxed text-brand-100/75">
                ร้านกาแฟขนาดเล็กที่ตั้งใจชงทุกแก้วอย่างพิถีพิถัน
                ด้วยเมล็ดกาแฟคั่วสดใหม่ทุกสัปดาห์
              </p>
            </div>
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-brand-100/50 uppercase">
                นำทาง
              </p>
              <ul className="mt-3 space-y-2 text-sm font-light text-brand-100/85">
                <li>
                  <Link href="/" className="transition-colors hover:text-white">
                    หน้าแรก
                  </Link>
                </li>
                <li>
                  <Link
                    href="/menu"
                    className="transition-colors hover:text-white"
                  >
                    เมนูทั้งหมด
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="transition-colors hover:text-white"
                  >
                    เกี่ยวกับร้าน
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-brand-100/50 uppercase">
                เวลาเปิดบริการ
              </p>
              <p className="mt-3 text-sm font-light text-brand-100/85">
                เปิดบริการทุกวัน 08:00 – 18:00 น.
              </p>
              <p className="mt-1 text-xs font-light text-brand-100/55">
                Modern Coffee · Brewed to Order
              </p>
            </div>
          </div>
          <div className="border-t border-white/10">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-5 text-xs font-light text-brand-100/60 sm:flex-row">
              <span>© 2026 Brew Corner · นายณัฐดนัย โพธิ์บัว</span>
              <span className="tracking-[0.16em] uppercase">
                Modern Coffee House
              </span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
