import { Container } from "./ui/Container";
import { Button } from "./ui/Button";
import { HighlightUnderline } from "./ui/HighlightUnderline";
import officeWallImg from "../assets/office-wall.jpg";

function CalendarIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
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

function UsersGroupIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="8.5" r="2.6" />
      <path d="M7 18C7 15.2 9.2 13.5 12 13.5C14.8 13.5 17 15.2 17 18" />
      <circle cx="6" cy="10.5" r="1.8" />
      <path d="M3.2 18C3.2 16 4.4 14.7 6 14.7" />
      <circle cx="18" cy="10.5" r="1.8" />
      <path d="M20.8 18C20.8 16 19.6 14.7 18 14.7" />
    </svg>
  );
}

function LayersIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 4L3.5 8.5L12 13L20.5 8.5L12 4Z" />
      <path d="M3.5 12.25L12 16.75L20.5 12.25" />
      <path d="M3.5 16L12 20.5L20.5 16" />
    </svg>
  );
}

function RoiTrendIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="4.5" y="15.5" width="3" height="4" rx="0.5" />
      <rect x="10.5" y="13" width="3" height="6.5" rx="0.5" />
      <rect x="16.5" y="10" width="3" height="9.5" rx="0.5" />
      <path d="M4.5 11.5L10.5 7L14 9L19.5 4.5" />
      <path d="M16 4.5H19.5V8" />
    </svg>
  );
}

function HeadsetIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5.5 12.5V11C5.5 7.4 8.4 4.5 12 4.5C15.6 4.5 18.5 7.4 18.5 11V12.5" />
      <rect x="3.8" y="11.5" width="2.7" height="4.5" rx="1.2" />
      <rect x="17.5" y="11.5" width="2.7" height="4.5" rx="1.2" />
      <path d="M18.5 16C18.5 18.2 16.5 19.5 13.5 19.5H12" />
      <circle cx="11.5" cy="19.5" r="1" />
    </svg>
  );
}

function TargetIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
      <path d="M18.5 5.5L13 11" />
      <path d="M16 5.5H18.5V8" />
    </svg>
  );
}

function ArrowRightIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3.5 8H12.5" />
      <path d="M8.5 4L12.5 8L8.5 12" />
    </svg>
  );
}

const REASONS = [
  {
    title: "Healthcare Marketing Experience",
    description: "5+ years of experience in healthcare marketing.",
    Icon: CalendarIcon,
  },
  {
    title: "Industry Trust",
    description: "Trusted by 100+ hospitals and clinics.",
    Icon: UsersGroupIcon,
  },
  {
    title: "Integrated Expertise",
    description: "Marketing, technology, websites and automation under one roof.",
    Icon: LayersIcon,
  },
  {
    title: "Data-Driven Decisions",
    description: "Focus on measurable campaign performance and enquiry tracking.",
    Icon: RoiTrendIcon,
  },
  {
    title: "Dedicated Account Management",
    description: "Structured communication, reporting and performance reviews.",
    Icon: HeadsetIcon,
  },
  {
    title: "Customized Strategies",
    description:
      "Solutions aligned with your specialities, business goals and marketing requirements.",
    Icon: TargetIcon,
  },
];

export function WhyQuickuppSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-cream section-padding"
    >
      {/* Subtle bottom-right organic sage curve */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 -right-24 h-72 w-[460px] rounded-full bg-sage-tint/55"
      />

      <Container className="relative z-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-[720px] text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="h-[1px] w-10 bg-sage-muted/70" aria-hidden="true" />
            <span className="font-sans text-[11.5px] font-semibold uppercase tracking-[0.2em] text-forest">
              Why Quickupp Softech?
            </span>
            <span className="h-[1px] w-10 bg-sage-muted/70" aria-hidden="true" />
          </div>

          <h2 className="mt-5 font-serif text-[34px] sm:text-[42px] lg:text-[46px] font-semibold leading-[1.14] tracking-[-0.015em] text-ink">
            A Healthcare Growth Partner
            <br className="hidden sm:inline" /> That Understands{" "}
            <HighlightUnderline>Your Business.</HighlightUnderline>
          </h2>
        </div>

        {/* Two-Column Content Grid */}
        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Office Reception Photo */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[12px] bg-sage-tint shadow-sm aspect-[4/4.2] w-full">
              <img
                src={officeWallImg}
                alt="Quickupp Softech office reception wall"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Right Column: 2x3 Value Pillars */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2">
              {REASONS.map(({ title, description, Icon }, index) => (
                <div
                  key={title}
                  className={`flex items-start gap-4.5 ${
                    index < 4 ? "sm:border-b sm:border-sage-muted/20 sm:pb-7" : ""
                  }`}
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[10px] bg-sage-tint text-forest">
                    <Icon className="h-7 w-7" />
                  </div>

                  <div>
                    <h3 className="font-serif text-[18px] sm:text-[19px] font-bold leading-[1.28] text-ink">
                      {title}
                    </h3>
                    <p className="mt-1.5 font-sans text-[13.5px] leading-[1.55] text-ink/80">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Centered CTA */}
        <div className="mt-12 flex justify-center">
          <Button variant="primary" href="#growth-audit">
            <span>Get Your Free Healthcare Growth Audit</span>
            <ArrowRightIcon className="w-4 h-4" />
          </Button>
        </div>
      </Container>
    </section>
  );
}
