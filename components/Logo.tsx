/** Crescent mark used in the header. Decorative: the visible name labels the link. */
export function LogoMark() {
  return (
    <svg className="site-logo__mark" viewBox="0 0 32 32" width="28" height="28" aria-hidden focusable="false">
      <defs>
        <linearGradient id="logo-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d8c8ff" />
          <stop offset="1" stopColor="#8b6cf0" />
        </linearGradient>
      </defs>
      <path
        d="M21.5 4.2A12.5 12.5 0 1 0 28 22.6 10.5 10.5 0 0 1 21.5 4.2Z"
        fill="url(#logo-grad)"
      />
    </svg>
  );
}
