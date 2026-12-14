/**
 * Official Quickupp Softech logo mark for navbar and footer placements.
 */
export function BrandLogo({ href = "#home", className = "" }) {
  return (
    <a
      href={href}
      aria-label="Quickupp Softech Home"
      className={`inline-flex items-center gap-2.5 select-none group ${className}`}
    >
      {/* Gradient Q Mark */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-9 w-9 sm:h-10 sm:w-10 shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="quickuppGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1EA1F2" />
            <stop offset="52%" stopColor="#7C4DFF" />
            <stop offset="100%" stopColor="#D632B2" />
          </linearGradient>
        </defs>
        {/* Outer Q ring with top-right leaf slit */}
        <path
          d="M32 7C18.2 7 7 18.2 7 32C7 45.8 18.2 57 32 57C37.6 57 42.8 55.1 47 52L40.5 44.5C38 46.1 35.1 47 32 47C23.7 47 17 40.3 17 32C17 23.7 23.7 17 32 17C35.8 17 39.2 18.4 41.8 20.7C44.5 23.1 46.3 26.4 46.8 30.2C47.1 32.5 46.9 34.8 46.3 37L55.3 41.2C56.4 38.3 57 35.2 57 32C57 18.2 45.8 7 32 7Z"
          fill="url(#quickuppGrad)"
        />
        {/* Sweeping diagonal tail */}
        <path
          d="M30 35.5C33.5 34.5 37.5 36.2 41.5 40.2L54.8 53.5C56.2 54.9 55.2 57 53.2 57H47.5C45.3 57 43.2 56.1 41.6 54.5L32.8 45.7C29.8 42.7 28.4 39.2 30 35.5Z"
          fill="url(#quickuppGrad)"
        />
        {/* Subtle inner white curve accent */}
        <path
          d="M37 14.5C41.5 17.5 44.5 22.5 45.5 28"
          stroke="#F7F5EF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>

      {/* Stacked Brand Wordmark */}
      <span className="flex flex-col leading-[1.02]">
        <span className="font-sans text-[19px] sm:text-[20px] font-extrabold tracking-[-0.02em] text-ink">
          Quickupp
        </span>
        <span className="font-sans text-[18px] sm:text-[19px] font-bold tracking-[-0.015em] text-ink">
          Softech
        </span>
      </span>
    </a>
  );
}
