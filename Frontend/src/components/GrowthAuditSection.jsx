import { Container } from "./ui/Container";
import { Button } from "./ui/Button";
import { HighlightUnderline } from "./ui/HighlightUnderline";
import hospitalBuildingImg from "../assets/hospital-building.jpg";

function RoiTrendIcon({ className = "w-6 h-6" }) {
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

function TargetIcon({ className = "w-6 h-6" }) {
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

function CalendarCheckIcon({ className = "w-6 h-6" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M8 3.5V6.5" />
      <path d="M16 3.5V6.5" />
      <path d="M3.5 9.5H20.5" />
      <path d="M9 14.5L11 16.5L15.5 12" />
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

const AUDIT_BENEFITS = [
  { line1: "Higher", line2: "Patient Enquiries", Icon: TargetIcon },
  { line1: "More", line2: "Appointments", Icon: CalendarCheckIcon },
  { line1: "Sustainable", line2: "Practice Growth", Icon: RoiTrendIcon },
];

export function GrowthAuditSection() {
  return (
    <section
      id="growth-audit"
      className="relative overflow-hidden bg-cream"
    >
      {/* Right-side full-bleed curved hospital image on desktop */}
      <div className="relative hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-[52%] bg-forest">
        <img
          src={hospitalBuildingImg}
          alt="Modern hospital entrance exterior"
          className="h-full w-full object-cover object-center"
        />

        {/* Deep forest accent wedge at upper-left roofline matching reference */}
        <svg
          viewBox="0 0 280 200"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-52 w-80 text-forest"
        >
          <path d="M0 0H280L0 200V0Z" fill="currentColor" />
        </svg>

        {/* Smooth round cream arc separating left copy from right photo */}
        <svg
          viewBox="0 0 240 600"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 h-full w-56 xl:w-72 text-cream"
        >
          <path
            d="M0 0H240Q40 240 0 600Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <Container className="relative z-10 section-padding">
        <div className="lg:w-[50%] lg:pr-6">
          {/* Eyebrow */}
          <div className="flex items-center gap-3.5">
            <span className="h-[1px] w-7 bg-ink/60" aria-hidden="true" />
            <span className="font-sans text-[11.5px] font-semibold uppercase tracking-[0.2em] text-ink">
              Grow Your Healthcare Practice
            </span>
          </div>

          {/* Main Headline */}
          <h2 className="mt-5 font-serif text-[36px] sm:text-[44px] lg:text-[48px] font-semibold leading-[1.12] tracking-[-0.015em] text-ink">
            Ready to Grow Your{" "}
            <HighlightUnderline>Hospital or Clinic?</HighlightUnderline>
          </h2>

          {/* Subtitle */}
          <p className="mt-5 max-w-[490px] font-sans text-[15.5px] sm:text-[16px] leading-[1.6] text-ink/85">
            Let&apos;s identify what&apos;s limiting your digital growth and build a
            strategy to attract more relevant patient enquiries.
          </p>

          {/* Sage Highlight Card */}
          <div className="mt-7 flex max-w-[500px] items-center gap-4 rounded-[10px] bg-sage-tint px-5 py-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[8px] bg-[#DCE5D9] text-forest">
              <RoiTrendIcon className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-sans text-[15px] sm:text-[15.5px] font-bold leading-snug text-ink">
                Get Your Free Healthcare Growth Audit
              </h3>
              <p className="mt-1 font-sans text-[12.5px] sm:text-[13px] leading-[1.5] text-ink/80">
                Discover opportunities across Google Ads, SEO, website performance and
                your patient enquiry journey.
              </p>
            </div>
          </div>

          {/* 3-Item Benefit Strip */}
          <div className="mt-7 grid max-w-[500px] grid-cols-3 gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-6">
            {AUDIT_BENEFITS.map(({ line1, line2, Icon }, index) => (
              <div
                key={line2}
                className={`flex items-center sm:gap-6 ${
                  index > 0 ? "border-l border-sage-muted/40 pl-3 sm:border-l-0 sm:pl-0" : ""
                }`}
              >
                <div className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:gap-2.5">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6 shrink-0 text-forest" />
                  <div className="font-sans text-[11.5px] sm:text-[12.5px] font-semibold leading-[1.3] text-ink">
                    <div>{line1}</div>
                    <div>{line2}</div>
                  </div>
                </div>
                {index < AUDIT_BENEFITS.length - 1 && (
                  <span
                    className="hidden sm:block h-7 w-[1px] bg-sage-muted/40"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>

          {/* Primary CTA + Microcopy */}
          <div className="mt-8 max-w-[460px]">
            <Button
              variant="primary"
              href="#schedule-call"
              className="w-full py-4 text-[15.5px] font-semibold rounded-[8px]"
            >
              <span>Request Your Free Audit</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Button>
            <p className="mt-3 text-center font-sans text-[12px] text-ink-muted">
              No-obligation consultation &middot; Personalized growth recommendations
            </p>
          </div>

          {/* Mobile/Tablet Hospital Image */}
          <div className="mt-10 overflow-hidden rounded-[12px] aspect-[16/10] lg:hidden">
            <img
              src={hospitalBuildingImg}
              alt="Modern hospital entrance exterior"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
