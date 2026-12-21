import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Brew Corner",
  description: "ร้านกาแฟสมมติสำหรับฝึกทำเว็บ",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="th"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-brand-50 text-stone-800">
        <Navbar />
        <div className="flex-1">{children}</div>
        <footer className="bg-brand-900 py-6 text-center text-sm text-brand-100">
          © 2026 Brew Corner · นายณัฐดนัย โพธิ์บัว
        </footer>
      </body>
    </html>
  );
}
