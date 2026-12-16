export default function ProductCard({ name, price }) {
  return (
    <div className="rounded-lg bg-white p-4 shadow">
      <h3 className="text-xl font-semibold">{name}</h3>
      <p className="text-stone-600">{price} บาท</p>
    </div>
  );
}
