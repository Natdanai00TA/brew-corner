import ProductCard from "@/components/ProductCard";

export default function MenuSection({ title, items }) {
  return (
    <section className="px-10 pb-10">
      <h2 className="mb-4 text-2xl font-bold">{title}</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {items.map((item) => (
          <ProductCard key={item.name} name={item.name} price={item.price} />
        ))}
      </div>
    </section>
  );
}
