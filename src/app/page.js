import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import Footer from "@/components/Footer";

const menu = [
  { name: "Espresso", price: 60 },
  { name: "Latte", price: 75 },
  { name: "Mocha", price: 80 },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-amber-50 text-stone-800">
      <Navbar shopName="Brew Corner" />
      <Hero title="Brew Corner" owner="นายณัฐดนัย โพธิ์บัว" />
      <MenuSection title="เมนูแนะนำ" items={menu} />
      <Footer owner="นายณัฐดนัย โพธิ์บัว" />
    </div>
  );
}
