export default function Button({ children }) {
  const styles =
    "rounded-lg bg-brand-600 px-5 py-2 font-medium text-white transition-colors hover:bg-brand-700";

  return <button className={styles}>{children}</button>;
}
