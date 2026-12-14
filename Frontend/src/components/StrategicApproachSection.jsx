import { Container } from "./ui/Container";
import { Button } from "./ui/Button";
import { HighlightUnderline } from "./ui/HighlightUnderline";
import hospitalBuildingImg from "../assets/hospital-building.jpg";

function ClipboardAuditIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="5.5" y="4.5" width="13" height="16" rx="2" />
      <path d="M9.5 4.5V3.5C9.5 3.22 9.72 3 10 3H14C14.28 3 14.5 3.22 14.5 3.5V4.5" />
      <path d="M8.5 10L9.8 11.3L12.2 8.8" />
      <path d="M13.5 10.5H15.8" />
      <path d="M8.5 14.8L9.8 16.1L12.2 13.6" />
      <path d="M13.5 15.2H15.8" />
    </svg>
  );
}

function TargetedAudienceIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="8.5" r="2.5" />
      <path d="M7.5 17.5C7.5 14.9 9.5 13.2 12 13.2C14.5 13.2 16.5 14.9 16.5 17.5" />
      <circle cx="6.2" cy="10.5" r="1.7" />
      <path d="M3.5 17.5C3.5 15.6 4.7 14.3 6.2 14.3" />
      <circle cx="17.8" cy="10.5" r="1.7" />
      <path d="M20.5 17.5C20.5 15.6 19.3 14.3 17.8 14.3" />
      <path d="M12 3.5V5.2" />
    </svg>
  );
}

function LandingCursorIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3.5" y="4.5" width="17" height="12.5" rx="2" />
      <path d="M3.5 8.5H20.5" />
      <path d="M6.5 12H10.5" />
      <path d="M6.5 14.5H9.5" />
      <path d="M13.5 12.5L15 19L16.7 16.7L19.5 16L13.5 12.5Z" fill="currentColor" fillOpacity="0.12" />
    </svg>
  );
}

function HeadsetFollowupIcon({ className = "w-5 h-5" }) {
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

function GrowthChartIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="4.5" y="15" width="3" height="4.5" rx="0.5" />
      <rect x="10.5" y="12.5" width="3" height="7" rx="0.5" />
      <rect x="16.5" y="9.5" width="3" height="10" rx="0.5" />
      <path d="M4.5 11L10.5 6.8L14 8.8L19.5 4.2" />
      <path d="M16 4.2H19.5V7.7" />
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

const APPROACH_STEPS = [
  {
    step: 1,
    title: "Research & Healthcare Growth Audit",
    description:
      "Understand your current digital presence, competitors and growth opportunities.",
    Icon: ClipboardAuditIcon,
  },
  {
    step: 2,
    title: "Targeted Patient Acquisition",
    description:
      "Reach relevant audiences through Google Ads, SEO and local search.",
    Icon: TargetedAudienceIcon,
  },
  {
    step: 3,
    title: "Conversion-Focused Landing Pages",
    description:
      "Make it easier for prospective patients to explore services and contact your hospital.",
    Icon: LandingCursorIcon,
  },
  {
    step: 4,
    title: "Enquiry Tracking & Follow-ups",
    description:
      "Track enquiries, follow-ups and appointment status through structured systems.",
    Icon: HeadsetFollowupIcon,
  },
  {
    step: 5,
    title: "Performance Monitoring & Optimization",
    description:
      "Review campaign performance and continuously identify improvement opportunities.",
    Icon: GrowthChartIcon,
  },
];

export function StrategicApproachSection() {
  return (
    <section
      id="approach"
      className="relative overflow-hidden bg-cream section-padding"
    >
      {/* Subtle bottom-right organic sage curve */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 -right-24 h-72 w-[480px] rounded-full bg-sage-tint/55"
      />

      {/* Subtle bottom-left architectural hospital accent (desktop only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute -bottom-12 -left-10 w-64 h-44 overflow-hidden rounded-tr-[16px] opacity-85"
      >
        <img
          src={hospitalBuildingImg}
          alt=""
          className="h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-cream/20 to-cream/90" />
      </div>

      <Container className="relative z-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-[740px] text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="h-[1px] w-10 bg-sage-muted/70" aria-hidden="true" />
            <span className="font-sans text-[11.5px] font-semibold uppercase tracking-[0.2em] text-forest">
              Our Strategic Approach
            </span>
            <span className="h-[1px] w-10 bg-sage-muted/70" aria-hidden="true" />
          </div>

          <h2 className="mt-5 font-serif text-[34px] sm:text-[42px] lg:text-[46px] font-semibold leading-[1.14] tracking-[-0.015em] text-ink">
            More Than Advertising. A Complete
            <br className="hidden sm:inline" /> Patient Acquisition{" "}
            <HighlightUnderline>Strategy.</HighlightUnderline>
          </h2>

          <p className="mt-4 mx-auto max-w-[580px] font-sans text-[15px] sm:text-[15.5px] leading-[1.6] text-ink/80">
            We focus on the complete digital journey, from the moment a prospective
            patient searches online to when they enquire about an appointment.
          </p>
        </div>

        {/* 5-Step Process Cards */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:auto-rows-fr">
          {APPROACH_STEPS.map(({ step, title, description, Icon }) => (
            <div key={step} className="flex flex-col items-center">
              <article className="flex h-full w-full flex-col rounded-[10px] border border-sage-muted/25 bg-white/65 p-5 sm:p-6 transition-all duration-200 hover:border-sage-muted/60 hover:bg-white/90 hover:shadow-xs">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[8px] bg-sage-tint text-forest">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="lg:hidden inline-flex h-6 w-6 items-center justify-center rounded-full bg-forest text-[11.5px] font-semibold text-cream">
                    {step}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-[16.5px] sm:text-[17px] font-semibold leading-[1.3] text-ink">
                  {title}
                </h3>

                <p className="mt-3 font-sans text-[12.5px] sm:text-[13px] leading-[1.55] text-ink-muted">
                  {description}
                </p>
              </article>
            </div>
          ))}
        </div>

        {/* Desktop Numbered Timeline Connector (1 - 2 - 3 - 4 - 5) */}
        <div className="relative mt-5 hidden lg:grid grid-cols-5 gap-4 items-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[10%] right-[10%] top-1/2 -translate-y-1/2 border-t border-dashed border-sage-muted/60"
          />
          {APPROACH_STEPS.map(({ step }) => (
            <div key={step} className="relative z-10 flex justify-center">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-forest font-sans text-[12px] font-semibold text-cream shadow-xs">
                {step}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom Centered CTA */}
        <div className="mt-10 flex justify-center">
          <Button variant="primary" href="#schedule-call">
            <span>Discuss Your Growth Strategy</span>
            <ArrowRightIcon className="w-4 h-4" />
          </Button>
        </div>
      </Container>
    </section>
  );
}
