import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-20 border-b border-brand-900/12 bg-brand-50/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="group flex items-baseline gap-3">
          <span className="text-base font-semibold tracking-[0.22em] text-brand-900 uppercase transition-opacity group-hover:opacity-70">
            Brew Corner
          </span>
          <span className="hidden text-[11px] font-light tracking-[0.18em] text-stone-500 uppercase sm:inline">
            Modern Coffee
          </span>
        </Link>

        <div className="flex items-center gap-8 text-sm font-normal text-brand-900">
          <Link
            href="/menu"
            className="relative py-1 tracking-wide transition-colors hover:text-accent after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-brand-900 after:transition-all after:duration-200 hover:after:w-full"
          >
            เมนู
          </Link>
          <Link
            href="/about"
            className="relative py-1 tracking-wide transition-colors hover:text-accent after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-brand-900 after:transition-all after:duration-200 hover:after:w-full"
          >
            เกี่ยวกับร้าน
          </Link>
          <span className="hidden border-l border-brand-900/15 pl-6 text-xs font-light tracking-[0.12em] text-stone-500 md:inline">
            08:00 – 18:00
          </span>
        </div>
      </div>
    </nav>
  );
}
