import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16 text-center sm:py-24">
      <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
        กาแฟหอม ๆ เริ่มต้นวันดี ๆ
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-lg text-stone-600">
        Brew Corner ร้านกาแฟสมมติสำหรับฝึกทำเว็บ
      </p>
      <Link
        href="/menu"
        className="mt-8 inline-block rounded-full bg-brand-600 px-6 py-3 font-medium text-white transition-colors hover:bg-brand-700"
      >
        ดูเมนูทั้งหมด
      </Link>
    </main>
  );
}
