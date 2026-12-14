import { Container } from "./ui/Container";
import { CountUpNumber } from "./ui/CountUpNumber";

function CalendarIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M8 3.5V6.5" />
      <path d="M16 3.5V6.5" />
      <path d="M3.5 9.5H20.5" />
      <path d="M8 13.5H10" />
      <path d="M13.5 13.5H16" />
      <path d="M8 16.5H10" />
    </svg>
  );
}

function HospitalIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3.5 20.5H20.5" />
      <path d="M5.5 20.5V9.5C5.5 8.95 5.95 8.5 6.5 8.5H8.5" />
      <path d="M15.5 8.5H17.5C18.05 8.5 18.5 8.95 18.5 9.5V20.5" />
      <path d="M8.5 20.5V5.5C8.5 4.95 8.95 4.5 9.5 4.5H14.5C15.05 4.5 15.5 4.95 15.5 5.5V20.5" />
      <path d="M12 7.5V11" />
      <path d="M10.25 9.25H13.75" />
      <path d="M10.5 20.5V16.5H13.5V20.5" />
    </svg>
  );
}

function LayersIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 4L3.5 8.5L12 13L20.5 8.5L12 4Z" />
      <path d="M3.5 12.25L12 16.75L20.5 12.25" />
      <path d="M3.5 16L12 20.5L20.5 16" />
    </svg>
  );
}

function RoiTrendIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="4.5" y="15.5" width="3" height="4" rx="0.5" />
      <rect x="10.5" y="13" width="3" height="6.5" rx="0.5" />
      <rect x="16.5" y="10" width="3" height="9.5" rx="0.5" />
      <path d="M4.5 11.5L10.5 7L14 9L19.5 4.5" />
      <path d="M16 4.5H19.5V8" />
    </svg>
  );
}

const STATS = [
  {
    target: 5,
    suffix: "+",
    title: "Years of Experience",
    description: "Healthcare marketing expertise",
    Icon: CalendarIcon,
  },
  {
    target: 100,
    suffix: "+",
    title: "Hospitals & Clinics",
    description: "Trusted healthcare businesses",
    Icon: HospitalIcon,
  },
  {
    target: 360,
    suffix: "°",
    title: "Growth Solutions",
    description: "Marketing, technology & automation",
    Icon: LayersIcon,
  },
  {
    value: "ROI",
    title: "Performance Focused",
    description: "Measurable marketing performance",
    Icon: RoiTrendIcon,
  },
];

export function StatsBar() {
  return (
    <section
      aria-label="Healthcare Growth Highlights"
      className="bg-white/50 border-y border-sage-muted/20 py-8 sm:py-10"
    >
      <Container>
        <div className="grid grid-cols-1 divide-y divide-sage-muted/20 sm:grid-cols-2 sm:divide-y-0 sm:gap-8 lg:grid-cols-4 lg:gap-0">
          {STATS.map(({ value, target, suffix, title, description, Icon }, index) => (
            <div
              key={title}
              className={`flex items-start gap-4 py-5 first:pt-0 last:pb-0 sm:py-0 ${
                index > 0 ? "lg:border-l lg:border-sage-muted/30 lg:pl-8" : ""
              } ${index < STATS.length - 1 ? "lg:pr-8" : ""}`}
            >
              {/* Soft Sage Icon Badge */}
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[8px] bg-sage-tint text-forest">
                <Icon className="h-5 w-5" />
              </div>

              {/* Stat Content */}
              <div>
                <div className="font-serif text-[32px] sm:text-[36px] font-bold leading-none tracking-[-0.01em] text-forest">
                  {target !== undefined ? (
                    <CountUpNumber target={target} suffix={suffix} />
                  ) : (
                    value
                  )}
                </div>
                <div className="mt-2 font-sans text-[14px] font-semibold leading-snug text-ink">
                  {title}
                </div>
                <p className="mt-1 max-w-[185px] font-sans text-[12.5px] leading-[1.45] text-ink-muted">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
