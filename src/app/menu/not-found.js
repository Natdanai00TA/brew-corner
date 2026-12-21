import Link from "next/link";

export default function MenuNotFound() {
  return (
    <main className="mx-auto flex max-w-xl flex-col items-center px-6 py-24 text-center">
      <p className="text-[11px] font-medium tracking-[0.24em] text-accent uppercase">
        404 / Not Found
      </p>
      <h1 className="mt-4 text-4xl font-light tracking-tight text-brand-900">
        ไม่พบเมนูนี้
      </h1>
      <p className="mt-3 text-sm font-light text-stone-600">
        เมนูที่คุณหาอาจถูกนำออกแล้ว หรือพิมพ์ลิงก์ผิด
      </p>
      <Link
        href="/menu"
        className="mt-8 inline-flex items-center gap-2 bg-brand-600 px-6 py-3 text-xs font-medium tracking-[0.16em] text-brand-50 uppercase transition-colors hover:bg-brand-700"
      >
        <span>←</span>
        <span>กลับไปหน้าเมนู</span>
      </Link>
    </main>
  );
}
