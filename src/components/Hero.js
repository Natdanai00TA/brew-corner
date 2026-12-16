export default function Hero({ title, owner }) {
  return (
    <header className="p-10">
      <h1 className="text-4xl font-bold">{title}</h1>
      <p className="mt-2 text-lg">ร้านกาแฟของ {owner}</p>
      <p className="mt-1 text-sm text-stone-600">เปิดบริการทุกวัน 08:00 – 18:00 น.</p>
    </header>
  );
}
