export default function BrandLogo({ variant = "filled", size = 40 }) {
  if (variant === "outline") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        aria-label="Brew Corner"
      >
        <path
          d="M10 38V12H24"
          stroke="#f8eae0"
          strokeWidth="2.2"
          strokeLinecap="square"
        />
        <ellipse
          cx="27"
          cy="25"
          rx="8"
          ry="11"
          transform="rotate(-22 27 25)"
          stroke="#f8eae0"
          strokeWidth="2.2"
        />
        <path
          d="M24.2 15.8C27.5 20.5 26.2 28.2 29.6 34"
          stroke="#f8eae0"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="39" cy="11" r="2.8" fill="#ffd300" />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-label="Brew Corner"
    >
      <path
        d="M10 38V12H24"
        stroke="#edd1bd"
        strokeWidth="2.6"
        strokeLinecap="square"
      />
      <ellipse
        cx="27"
        cy="25"
        rx="8.5"
        ry="11.5"
        transform="rotate(-22 27 25)"
        fill="#e3c1ad"
      />
      <path
        d="M24 15.5C27.5 20.5 26.2 28.5 29.8 34.5"
        stroke="#1c1410"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <circle cx="39" cy="11" r="3" fill="#ffd300" />
    </svg>
  );
}
