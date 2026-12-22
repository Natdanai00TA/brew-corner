import Image from "next/image";
import Link from "next/link";

export default function MobileMenuCard({
  id,
  title,
  description,
  price,
  category,
  inStock = true,
  image,
  href,
}) {
  const formattedId = String(id).padStart(2, "0");

  return (
    <Link
      href={href || `/menu/${id}`}
      className={`relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-brand-900 shadow-md ring-1 ring-black/10 ${
        inStock ? "" : "opacity-80"
      }`}
    >
      {image && (
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, 50vw"
          className={`object-cover ${inStock ? "" : "grayscale-[40%]"}`}
        />
      )}

      {/* Balanced Scrim for Light Travertine Backgrounds */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/75" />

      {/* Card Content */}
      <div className="relative flex h-full flex-col p-4">
        {/* Glassmorphism Header */}
        <div className="flex items-start justify-between gap-3 rounded-xl border border-white/20 bg-black/30 p-3.5 backdrop-blur-md">
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-xl font-medium tracking-tight text-white">
              {title}
            </h3>
            <p className="mt-0.5 line-clamp-2 text-xs font-light leading-relaxed text-white/80">
              {description}
            </p>
          </div>
          <span className="shrink-0 pt-1 text-[10px] font-medium tracking-[0.16em] text-brand-100/90 uppercase">
            {formattedId} · {category}
          </span>
        </div>

        {/* Floating Price Pill (in flow — never overlaps header) */}
        <div className="mt-3 self-start">
          <div className="inline-flex items-baseline gap-1 rounded-full border border-white/15 bg-black/55 px-4 py-1.5 backdrop-blur-md">
            <span className="text-xl font-semibold tracking-tight text-white">
              {price} ฿
            </span>
          </div>
        </div>

        {/* Bottom Status + Action Row */}
        <div className="mt-auto flex items-center justify-between pt-4">
          <span
            className={`text-xs font-medium tracking-wide ${
              inStock ? "text-brand-50/90" : "text-red-400"
            }`}
          >
            {inStock ? "พร้อมขาย" : "● หมด"}
          </span>

          <span className="rounded-full border border-white/25 bg-white/15 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md">
            {inStock ? "ดูเมนู →" : "หมดชั่วคราว"}
          </span>
        </div>
      </div>
    </Link>
  );
}
