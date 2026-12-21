import Image from "next/image";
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
  image,
}) {
  const formattedId = String(id).padStart(2, "0");

  return (
    <article
      className={`group flex h-full flex-col justify-between border border-brand-900/12 bg-white/90 transition-all duration-300 hover:-translate-y-1 hover:border-brand-900/35 hover:bg-white hover:shadow-sm ${
        inStock ? "" : "opacity-65"
      }`}
    >
      <div>
        {/* Product Photograph */}
        {image && (
          <Link
            href={`/menu/${id}`}
            className="relative block aspect-[4/3] w-full overflow-hidden border-b border-brand-900/10 bg-brand-100/60"
          >
            <Image
              src={image}
              alt={name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                inStock ? "" : "grayscale-[35%]"
              }`}
            />
          </Link>
        )}

        <div className="p-6">
          {/* Top Architectural Meta Row */}
          <div className="flex items-center justify-between border-b border-brand-900/10 pb-3 text-[11px] tracking-[0.16em] uppercase">
            <div className="flex items-center gap-2">
              <span className="font-medium text-stone-400">{formattedId}</span>
              <span className="text-brand-900/20">/</span>
              <span className="font-medium text-accent">{category}</span>
            </div>
            <span className="font-light text-stone-500">{calories} KCAL</span>
          </div>

          {/* Title + Link to Detail */}
          <h3 className="mt-4 text-2xl font-medium tracking-tight text-brand-900">
            <Link
              href={`/menu/${id}`}
              className="inline-flex items-center gap-2 transition-colors group-hover:text-accent"
            >
              <span>{name}</span>
              <span className="text-base font-light text-stone-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent">
                ↗
              </span>
            </Link>
          </h3>

          <p className="mt-1.5 text-sm font-light leading-relaxed text-stone-600">
            {description}
          </p>
        </div>
      </div>

      {/* Price, Primary Action & Interactive Controls */}
      <div className="px-6 pb-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xl font-medium text-brand-900">{price}</span>
            <span className="ml-1 text-xs font-light text-stone-500">บาท</span>
          </div>
          {inStock ? (
            <Button>สั่งเลย</Button>
          ) : (
            <span className="border border-stone-300 px-3 py-1.5 text-xs font-normal tracking-wider text-stone-500">
              หมดชั่วคราว
            </span>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-brand-900/10 pt-4">
          <LikeButton />
          <QuantityPicker />
        </div>
      </div>
    </article>
  );
}
