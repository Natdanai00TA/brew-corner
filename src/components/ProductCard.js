import LikeButton from "@/components/LikeButton";
import QuantityPicker from "@/components/QuantityPicker";
import MenuMorphCard from "@/components/ui/MenuMorphCard";
import MobileMenuCard from "@/components/ui/MobileMenuCard";

export default function ProductCard({
  id,
  name,
  description,
  price,
  category,
  inStock,
  image,
}) {
  const formattedId = String(id).padStart(2, "0");

  const stats = [
    { value: category.toUpperCase(), label: "หมวด" },
    {
      value: inStock ? "พร้อมขาย" : "● หมด",
      label: "สถานะ",
      tone: inStock ? "ok" : "out",
    },
    { value: `${price} ฿`, label: "ราคา", highlight: true },
  ];

  const scenes = image ? [{ src: image, alt: name }] : [];

  return (
    <article className="flex flex-col gap-3">
      {/* Mobile & Tablet (< 1024px): Full-bleed Glassmorphism Card (No Hover) */}
      <div className="block lg:hidden">
        <MobileMenuCard
          id={id}
          title={name}
          description={description}
          price={price}
          category={category}
          inStock={inStock}
          image={image}
          href={`/menu/${id}`}
        />
      </div>

      {/* Desktop (>= 1024px): Interactive Spring Morph Card */}
      <div className="hidden lg:block">
        <MenuMorphCard
          title={name}
          subtitle={`NO. ${formattedId} · ${category}`}
          synopsis={description}
          stats={stats}
          scenes={scenes}
          actionLabel={inStock ? "ดูเมนู →" : "หมดชั่วคราว"}
          href={`/menu/${id}`}
          inStock={inStock}
          height="420px"
        />
      </div>

      <div className="flex items-center justify-between rounded-xl border border-brand-900/10 bg-white/85 px-4 py-2.5">
        <LikeButton />
        <QuantityPicker />
      </div>
    </article>
  );
}
