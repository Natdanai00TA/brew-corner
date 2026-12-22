import LikeButton from "@/components/LikeButton";
import QuantityPicker from "@/components/QuantityPicker";
import MenuMorphCard from "@/components/ui/MenuMorphCard";

export default function ProductCard({
  id,
  name,
  description,
  price,
  category,
  inStock,
  calories,
  image,
}) {
  const formattedId = String(id).padStart(2, "0");

  const stats = [
    { value: category.toUpperCase(), label: "หมวด" },
    { value: `${calories}`, label: "kcal" },
    {
      value: inStock ? "● พร้อมขาย" : "● หมด",
      label: "สถานะ",
      tone: inStock ? "ok" : "out",
    },
    { value: `${price} ฿`, label: "ราคา", highlight: true },
  ];

  const scenes = image ? [{ src: image, alt: name }] : [];

  return (
    <article className="flex flex-col gap-3">
      <MenuMorphCard
        title={name}
        subtitle={`NO. ${formattedId} · ${category}`}
        synopsis={description}
        stats={stats}
        scenes={scenes}
        actionLabel={inStock ? "ดูเมนู" : "หมดชั่วคราว"}
        href={`/menu/${id}`}
        inStock={inStock}
        height="420px"
      />
      <div className="flex items-center justify-between rounded-xl border border-brand-900/10 bg-white/85 px-4 py-2.5">
        <LikeButton />
        <QuantityPicker />
      </div>
    </article>
  );
}
