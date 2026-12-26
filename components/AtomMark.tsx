export default function AtomMark({
  className = "atom-mark",
}: {
  className?: string;
}) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <ellipse cx="16" cy="16" rx="12.5" ry="4.8" />
        <ellipse
          cx="16"
          cy="16"
          rx="12.5"
          ry="4.8"
          transform="rotate(60 16 16)"
        />
        <ellipse
          cx="16"
          cy="16"
          rx="12.5"
          ry="4.8"
          transform="rotate(120 16 16)"
        />
      </g>
      <circle cx="16" cy="16" r="2.4" fill="var(--stamp)" />
    </svg>
  );
}
