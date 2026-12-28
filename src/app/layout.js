import { Kanit, Oswald } from "next/font/google";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import "./globals.css";

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["thai", "latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Brew Corner — Modern Coffee House",
  description: "ร้านกาแฟคั่วสดใหม่ทุกสัปดาห์ ชงด้วยความตั้งใจทุกแก้ว",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="th"
      id="top"
      className={`${kanit.variable} ${oswald.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f9f4ee] font-sans text-[#141413] selection:bg-[#2b1b14] selection:text-[#f8eae0]">
        <SmoothScrollProvider />
        <Navbar />
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
