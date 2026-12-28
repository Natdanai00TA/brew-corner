import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { products } from "@/lib/products";

export const metadata = { title: "เมนู | Brew Corner" };

export default function MenuPage() {
  const availableCount = products.filter((item) => item.inStock).length;

  return (
    <main className="mx-auto w-full max-w-6xl px-6 pt-28 pb-16 sm:pt-32 sm:pb-20">
      {/* WatchHouse Editorial Header */}
      <div className="animate-fade-up flex flex-col items-start justify-between gap-6 border-b border-brand-900/15 pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-medium tracking-[0.22em] text-accent uppercase">
            House Menu
          </p>
          <h1 className="mt-2 text-4xl font-light tracking-tight text-brand-900 sm:text-5xl">
            เมนูทั้งหมด
          </h1>
          <p className="mt-3 max-w-xl text-sm font-light text-stone-600">
            เครื่องดื่มและเบเกอรี่ที่ชงสดและอบใหม่ทุกวัน
            กดที่ภาพหรือชื่อเมนูเพื่อดูรายละเอียดเพิ่มเติม
          </p>
        </div>

        <div className="flex items-center gap-6 text-xs tracking-[0.14em] text-stone-500 uppercase">
          <div>
            <span className="font-medium text-brand-900">
              {String(products.length).padStart(2, "0")}
            </span>{" "}
            รายการ
          </div>
          <span className="text-brand-900/20">|</span>
          <div>
            <span className="font-medium text-olive">
              {String(availableCount).padStart(2, "0")}
            </span>{" "}
            พร้อมขาย
          </div>
        </div>
      </div>

      {/* Responsive 1 / 2 / 3 Column Architectural Grid with Staggered Reveal */}
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product, index) => (
          <Reveal key={product.id} delay={(index % 3) * 90}>
            <ProductCard
              id={product.id}
              name={product.name}
              description={product.description}
              price={product.price}
              category={product.category}
              inStock={product.inStock}
              calories={product.calories}
              image={product.image}
            />
          </Reveal>
        ))}
      </div>
    </main>
  );
}
