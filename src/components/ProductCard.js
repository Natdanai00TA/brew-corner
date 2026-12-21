import Link from "next/link";
import Button from "@/components/Button";
import LikeButton from "@/components/LikeButton";
import QuantityPicker from "@/components/QuantityPicker";

export default function ProductCard({
  id,
  name,
  description,
  price,
  category,
  inStock,
  calories,
}) {
  return (
    <div
      className={`rounded-2xl border-2 border-brand-100 bg-white p-6 shadow-md transition-shadow hover:shadow-lg ${
        inStock ? "" : "opacity-60"
      }`}
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-medium text-brand-900">
          {category}
        </span>
        <span className="text-xs font-medium text-stone-500">
          {calories} kcal
        </span>
      </div>
      <h3 className="text-lg font-semibold">
        <Link href={`/menu/${id}`} className="hover:underline">
          {name}
        </Link>
      </h3>
      <p className="mt-1 text-sm text-stone-600">{description}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="font-bold text-brand-900">{price} บาท</span>
        {inStock ? (
          <Button>สั่งเลย</Button>
        ) : (
          <span className="text-sm text-stone-500">หมดชั่วคราว</span>
        )}
      </div>
      <LikeButton />
      <QuantityPicker />
    </div>
  );
}
