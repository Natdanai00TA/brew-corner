import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/lib/products";

// บอก Next.js ว่าตอน build ให้สร้างหน้าของ id ไหนบ้าง (ต้องเป็น string)
export function generateStaticParams() {
  return products.map((product) => ({ id: String(product.id) }));
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10">
      <Link href="/menu" className="text-brand-600 hover:underline">
        ← กลับไปหน้าเมนู
      </Link>
      <div className="mt-6 rounded-2xl border border-brand-100 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <p className="mt-2 text-stone-600">{product.description}</p>
        <dl className="mt-6 space-y-3">
          <div className="flex border-b border-brand-100 pb-2">
            <dt className="w-32 font-semibold">หมวด</dt>
            <dd>{product.category}</dd>
          </div>
          <div className="flex border-b border-brand-100 pb-2">
            <dt className="w-32 font-semibold">ราคา</dt>
            <dd className="font-bold text-brand-700">{product.price} บาท</dd>
          </div>
          <div className="flex border-b border-brand-100 pb-2">
            <dt className="w-32 font-semibold">สถานะ</dt>
            <dd>{product.inStock ? "พร้อมขาย" : "หมดชั่วคราว"}</dd>
          </div>
        </dl>
      </div>
    </main>
  );
}
