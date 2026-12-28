import BrewCoffeeCycle from "@/components/landing/BrewCoffeeCycle";
import BrewEditorialSections from "@/components/landing/BrewEditorialSections";
import BrewHero from "@/components/landing/BrewHero";
import BrewHistoryConstellation from "@/components/landing/BrewHistoryConstellation";
import BrewProductMarquee from "@/components/landing/BrewProductMarquee";
import { products } from "@/lib/products";

export default function Home() {
  return (
    <main className="bg-[#2b1b14]">
      {/* 1. Full-Bleed 3-Video Hero + Frosted Glass Bento + 7s Auto Progress Bar */}
      <BrewHero totalProducts={products.length} />

      {/* 2. Infinite Colorful Product Marquee with Transparent Cutouts & Hover Reveal */}
      <BrewProductMarquee items={products} />

      {/* 3. History — 3D Perspective Photo Constellation with Dark Frosted Hover Popups */}
      <BrewHistoryConstellation />

      {/* 4. The Coffee Cycle — Full-Bleed Stage + Animated Pale-Green SVG Arc Dial */}
      <BrewCoffeeCycle />

      {/* 5–9. B de Brew Dual Marquee, Culture of Coffee, Brew Quiz (#ffd300), Journal & Sustainability */}
      <BrewEditorialSections products={products} />
    </main>
  );
}
