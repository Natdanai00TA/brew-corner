export default function Navbar({ shopName }) {
  return (
    <nav className="flex items-center justify-between bg-stone-800 px-10 py-4 text-amber-50">
      <span className="text-xl font-bold">{shopName}</span>
      <span className="text-sm">เมนู · เกี่ยวกับเรา</span>
    </nav>
  );
}
