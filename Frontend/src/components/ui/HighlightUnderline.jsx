/**
 * Editorial curved brush underline positioned cleanly below heading text
 * so it never overlaps letter descenders.
 */
export function HighlightUnderline({ children, dark = false }) {
  return (
    <span className="relative inline-block">
      <span className="relative z-10">{children}</span>
      <svg
        viewBox="0 0 200 12"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 right-0 -bottom-2 h-2.5 w-full ${
          dark ? "text-sage-muted/45" : "text-sage-tint"
        }`}
      >
        <path
          d="M2 9.5C58 3.5 142 3.5 198 9.5C142 6.5 58 6.5 2 9.5Z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
