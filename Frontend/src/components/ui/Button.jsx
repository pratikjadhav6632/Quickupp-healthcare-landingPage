/**
 * Reusable editorial Button component aligned with Quickupp Softech design tokens.
 * Variants: "primary" | "outline" | "link"
 */
export function Button({
  children,
  variant = "primary",
  href,
  className = "",
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2.5 font-sans font-medium transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest";

  const variants = {
    primary:
      "bg-forest text-cream hover:bg-forest-hover rounded-[6px] px-4 sm:px-6 py-3 sm:py-3.5 text-[12.5px] sm:text-[14.5px] whitespace-nowrap shadow-xs",
    outline:
      "border border-sage-muted/85 bg-transparent text-ink hover:bg-forest hover:text-cream hover:border-forest rounded-[5px] px-4.5 py-2 text-[13.5px] whitespace-nowrap",
    link:
      "bg-transparent text-ink hover:text-forest border-b border-forest/70 pb-1 text-[14px] sm:text-[14.5px] rounded-none px-0 py-0 whitespace-nowrap",
  };

  const classes = `${baseStyles} ${variants[variant] || variants.primary} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
