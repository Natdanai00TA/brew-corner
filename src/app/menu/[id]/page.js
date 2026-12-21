import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/Button";
import LikeButton from "@/components/LikeButton";
import QuantityPicker from "@/components/QuantityPicker";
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

  const formattedId = String(product.id).padStart(2, "0");

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-14 sm:py-20">
      <Link
        href="/menu"
        className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-stone-500 uppercase transition-colors hover:text-brand-900"
      >
        <span>←</span>
        <span>กลับไปหน้าเมนู</span>
      </Link>

      <div className="mt-8 grid grid-cols-1 border border-brand-900/15 bg-white lg:grid-cols-12">
        {/* Left Editorial Block */}
        <div className="flex flex-col justify-between border-b border-brand-900/12 p-8 sm:p-12 lg:col-span-7 lg:border-r lg:border-b-0">
          <div>
            <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.2em] uppercase">
              <span className="text-stone-400">NO. {formattedId}</span>
              <span className="text-brand-900/20">/</span>
              <span className="text-accent">{product.category}</span>
            </div>

            <h1 className="mt-5 text-4xl font-light tracking-tight text-brand-900 sm:text-5xl">
              {product.name}
            </h1>

            <p className="mt-4 max-w-md text-base font-light leading-relaxed text-stone-600">
              {product.description}
            </p>
          </div>

          <div className="mt-12 flex items-center justify-between border-t border-brand-900/10 pt-6">
            <div>
              <p className="text-[11px] font-medium tracking-[0.16em] text-stone-400 uppercase">
                Price
              </p>
              <p className="mt-1 text-3xl font-medium text-brand-900">
                {product.price}{" "}
                <span className="text-sm font-light text-stone-500">บาท</span>
              </p>
            </div>
            <LikeButton />
          </div>
        </div>

        {/* Right Spec Sheet & Controls */}
        <div className="flex flex-col justify-between bg-brand-50/50 p-8 sm:p-12 lg:col-span-5">
          <div>
            <p className="text-[11px] font-medium tracking-[0.2em] text-stone-500 uppercase">
              Product Details
            </p>

            <dl className="mt-6 divide-y divide-brand-900/10 border-t border-b border-brand-900/10 text-sm">
              <div className="flex items-center justify-between py-3.5">
                <dt className="font-light text-stone-500">หมวดหมู่</dt>
                <dd className="font-medium tracking-wider text-brand-900 uppercase">
                  {product.category}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3.5">
                <dt className="font-light text-stone-500">พลังงาน</dt>
                <dd className="font-medium text-brand-900">
                  {product.calories} kcal
                </dd>
              </div>
              <div className="flex items-center justify-between py-3.5">
                <dt className="font-light text-stone-500">ราคา</dt>
                <dd className="font-medium text-brand-900">
                  {product.price} บาท
                </dd>
              </div>
              <div className="flex items-center justify-between py-3.5">
                <dt className="font-light text-stone-500">สถานะ</dt>
                <dd className="inline-flex items-center gap-2 font-medium">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      product.inStock ? "bg-olive" : "bg-stone-400"
                    }`}
                  />
                  <span
                    className={
                      product.inStock ? "text-olive" : "text-stone-500"
                    }
                  >
                    {product.inStock ? "พร้อมขาย" : "หมดชั่วคราว"}
                  </span>
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-10 flex items-center justify-between gap-4">
            <QuantityPicker />
            {product.inStock ? (
              <Button>สั่งเลย</Button>
            ) : (
              <span className="border border-stone-300 px-4 py-2 text-xs tracking-wider text-stone-500">
                หมดชั่วคราว
              </span>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
