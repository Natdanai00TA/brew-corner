import Link from "next/link";

export function DualArrowIcon({ className = "" }) {
  const arrow = (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );

  return (
    <span className={`brew-arrow-track ${className}`}>
      <span className="brew-arr-main">{arrow}</span>
      <span className="brew-arr-ghost">{arrow}</span>
    </span>
  );
}

export default function BrewButton({
  href,
  onClick,
  children,
  variant = "default",
  className = "",
}) {
  const variantClass =
    variant === "dark-circle"
      ? "brew-btn-dark"
      : variant === "quiz"
        ? "brew-btn-quiz"
        : variant === "leaf"
          ? "brew-btn-leaf"
          : "";

  const content = (
    <>
      <span className="brew-btn-bg" aria-hidden="true" />
      <span className="brew-btn-label">{children}</span>
      <span className="brew-btn-circle" aria-hidden="true">
        <DualArrowIcon />
      </span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={`brew-btn ${variantClass} ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`brew-btn ${variantClass} ${className}`}
    >
      {content}
    </button>
  );
}
