import Link from "next/link";

export default function MenuNotFound() {
  return (
    <main className="px-4 py-16 text-center">
      <h1 className="text-2xl font-bold">ไม่พบเมนูนี้</h1>
      <p className="mt-2 text-stone-600">
        เมนูที่คุณหาอาจถูกนำออกแล้ว หรือพิมพ์ลิงก์ผิด
      </p>
      <Link
        href="/menu"
        className="mt-6 inline-block text-brand-600 hover:underline"
      >
        กลับไปหน้าเมนู
      </Link>
    </main>
  );
}
