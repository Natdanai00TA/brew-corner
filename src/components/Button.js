export default function Button({ children }) {
  const styles =
    "inline-flex items-center justify-center bg-brand-600 px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-brand-50 uppercase transition-all duration-200 hover:bg-brand-700 active:scale-[0.98] cursor-pointer";

  return <button className={styles}>{children}</button>;
}
