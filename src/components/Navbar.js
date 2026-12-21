import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-10 border-b border-brand-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-xl font-bold text-brand-700">
          Brew Corner
        </Link>
        <div className="flex gap-6 text-sm font-medium">
          <Link href="/menu" className="hover:text-brand-600">
            เมนู
          </Link>
          <Link href="/about" className="hover:text-brand-600">
            เกี่ยวกับร้าน
          </Link>
        </div>
      </div>
    </nav>
  );
}
