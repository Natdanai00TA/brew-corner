export default function Footer({ owner }) {
  return (
    <footer className="bg-stone-800 p-6 text-center text-sm text-amber-50">
      © Brew Corner · {owner}
    </footer>
  );
}
