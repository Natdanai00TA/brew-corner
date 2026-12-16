export default function Hero({ title, owner }) {
  return (
    <header className="p-10">
      <h1 className="text-4xl font-bold">{title}</h1>
      <p className="mt-2 text-lg">ร้านกาแฟของ {owner}</p>
    </header>
  );
}
