export function BrandMark({ className = "size-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`shrink-0 ${className}`}
      aria-hidden
    >
      <rect width="64" height="64" rx="14" className="fill-accent" />
      <path
        d="M41 22.5a13 13 0 1 0 0 19M44 32h8"
        fill="none"
        strokeWidth="7"
        strokeLinecap="round"
        className="stroke-ink-foreground"
      />
    </svg>
  );
}
