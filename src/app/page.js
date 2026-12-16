import Button from "@/components/Button";

export default function Home() {
  return (
    <div className="min-h-screen bg-brand-50 text-stone-800">
      {/* Navbar */}
      <nav className="sticky top-0 z-10 border-b border-brand-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <span className="text-xl font-bold text-brand-900">Brew Corner</span>
          <div className="hidden gap-6 text-sm font-medium sm:flex">
            <a href="#menu" className="hover:text-brand-600">
              เมนู
            </a>
            <a href="#contact" className="hover:text-brand-600">
              ติดต่อ
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className="mx-auto max-w-5xl px-4 py-16 text-center sm:py-24">
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          กาแฟหอม ๆ เริ่มต้นวันดี ๆ
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-stone-600">
          Brew Corner ร้านกาแฟสมมติสำหรับฝึกทำเว็บ
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button>ดูเมนู</Button>
          <button className="rounded-full border border-brand-600 px-5 py-2 font-medium text-brand-600 transition-colors hover:bg-brand-100">
            เกี่ยวกับร้าน
          </button>
        </div>
      </header>

      {/* Menu */}
      <main id="menu" className="mx-auto max-w-5xl px-4 pb-16">
        <h2 className="mb-6 text-2xl font-bold">เมนูแนะนำ</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* การ์ดใบที่ 1 */}
          <div className="rounded-xl border border-brand-100 bg-white p-5 shadow-sm">
            <h3 className="text-lg font-semibold">Espresso</h3>
            <p className="mt-1 text-sm text-stone-600">เข้มข้น หอมกลิ่นคั่ว</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-bold text-brand-900">60 บาท</span>
              <Button>สั่งเลย</Button>
            </div>
          </div>

          {/* การ์ดใบที่ 2 */}
          <div className="rounded-xl border border-brand-100 bg-white p-5 shadow-sm">
            <h3 className="text-lg font-semibold">Americano</h3>
            <p className="mt-1 text-sm text-stone-600">ดื่มง่าย ชื่นใจ</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-bold text-brand-900">55 บาท</span>
              <Button>สั่งเลย</Button>
            </div>
          </div>

          {/* การ์ดใบที่ 3 */}
          <div className="rounded-xl border border-brand-100 bg-white p-5 shadow-sm">
            <h3 className="text-lg font-semibold">Latte</h3>
            <p className="mt-1 text-sm text-stone-600">นมนุ่ม กาแฟละมุน</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-bold text-brand-900">75 บาท</span>
              <Button>สั่งเลย</Button>
            </div>
          </div>

          {/* การ์ดใบที่ 4 */}
          <div className="rounded-xl border border-brand-100 bg-white p-5 shadow-sm">
            <h3 className="text-lg font-semibold">Cappuccino</h3>
            <p className="mt-1 text-sm text-stone-600">ฟองนมหนานุ่ม</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-bold text-brand-900">75 บาท</span>
              <Button>สั่งเลย</Button>
            </div>
          </div>

          {/* การ์ดใบที่ 5 */}
          <div className="rounded-xl border border-brand-100 bg-white p-5 shadow-sm">
            <h3 className="text-lg font-semibold">Mocha</h3>
            <p className="mt-1 text-sm text-stone-600">กาแฟผสมช็อกโกแลต</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-bold text-brand-900">80 บาท</span>
              <Button>สั่งเลย</Button>
            </div>
          </div>

          {/* การ์ดใบที่ 6 */}
          <div className="rounded-xl border border-brand-100 bg-white p-5 shadow-sm">
            <h3 className="text-lg font-semibold">Matcha Latte</h3>
            <p className="mt-1 text-sm text-stone-600">ชาเขียวนมหอมละมุน</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-bold text-brand-900">85 บาท</span>
              <Button>สั่งเลย</Button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer
        id="contact"
        className="bg-brand-900 py-6 text-center text-sm text-brand-100"
      >
        © 2026 Brew Corner · นายณัฐดนัย โพธิ์บัว
      </footer>
    </div>
  );
}
