import { Container } from "./ui/Container";
import { Button } from "./ui/Button";
import { HighlightUnderline } from "./ui/HighlightUnderline";

function MegaphoneBrowserIcon({ className = "w-5 h-5" }) {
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
      <rect x="3.5" y="4.5" width="17" height="14" rx="2" />
      <path d="M3.5 8.5H20.5" />
      <circle cx="6" cy="6.5" r="0.6" fill="currentColor" />
      <circle cx="8.2" cy="6.5" r="0.6" fill="currentColor" />
      <path d="M9 13.5L14.5 11V16L9 13.5Z" />
      <path d="M7.5 13.5H9" />
      <path d="M11 14.5L11.8 17" />
    </svg>
  );
}

function SeoSearchIcon({ className = "w-5 h-5" }) {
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
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.3 15.3L20 20" />
      <path d="M8 12.5V11" />
      <path d="M10.5 12.5V9.5" />
      <path d="M13 12.5V8" />
    </svg>
  );
}

function SocialPhoneIcon({ className = "w-5 h-5" }) {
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
      <rect x="6.5" y="3.5" width="11" height="17" rx="2" />
      <path d="M10.5 17.5H13.5" />
      <path d="M10.5 9.2L14.2 11.5L10.5 13.8V9.2Z" />
    </svg>
  );
}

function LaptopCodeIcon({ className = "w-5 h-5" }) {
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
      <rect x="4.5" y="5.5" width="15" height="10.5" rx="1.5" />
      <path d="M2.5 18.5H21.5" />
      <path d="M9.5 9.2L7.8 10.8L9.5 12.4" />
      <path d="M14.5 9.2L16.2 10.8L14.5 12.4" />
      <path d="M12.6 8.5L11.4 13" />
    </svg>
  );
}

function CrmUsersIcon({ className = "w-5 h-5" }) {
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
      <circle cx="9.5" cy="8.5" r="2.7" />
      <path d="M4.5 17.5C4.5 14.8 6.7 13 9.5 13C11.4 13 13 13.8 13.9 15.1" />
      <circle cx="15.5" cy="9.5" r="2" />
      <circle cx="16.5" cy="16.5" r="3" />
      <path d="M15.3 16.5L16.2 17.4L17.8 15.7" />
    </svg>
  );
}

function DoctorBadgeIcon({ className = "w-5 h-5" }) {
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
      <circle cx="12" cy="7.5" r="3.2" />
      <path d="M5.5 19.5C5.5 15.8 8.3 13.5 12 13.5C15.7 13.5 18.5 15.8 18.5 19.5" />
      <path d="M9.5 14V16.8C9.5 17.9 10.4 18.8 11.5 18.8H12.5C13.6 18.8 14.5 17.9 14.5 16.8V14" />
    </svg>
  );
}

function ArrowRightIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3.5 8H12.5" />
      <path d="M8.5 4L12.5 8L8.5 12" />
    </svg>
  );
}

const SOLUTIONS = [
  {
    title: "Google Ads & Performance Marketing",
    description:
      "Reach people actively searching for your treatments, specialities and healthcare services.",
    Icon: MegaphoneBrowserIcon,
  },
  {
    title: "SEO & AI Search Optimization",
    description:
      "Improve your hospital's visibility across Google and emerging AI-powered search platforms.",
    Icon: SeoSearchIcon,
  },
  {
    title: "Social Media Management",
    description:
      "Build trust through doctor-led content, educational posts, reels and speciality awareness.",
    Icon: SocialPhoneIcon,
  },
  {
    title: "Website & Landing Page Development",
    description:
      "Create professional digital experiences that make it easier for patients to explore services and request appointments.",
    Icon: LaptopCodeIcon,
  },
  {
    title: "CRM & Patient Enquiry Tracking",
    description:
      "Track incoming enquiries, follow-ups, appointment status and marketing performance.",
    Icon: CrmUsersIcon,
  },
  {
    title: "Doctor Personal Branding & Reputation Management",
    description:
      "Strengthen doctors' digital authority and build a credible online presence.",
    Icon: DoctorBadgeIcon,
  },
];

export function SolutionsSection() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-cream section-padding"
    >
      {/* Subtle organic sage corner accents matching editorial layout */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-sage-tint/60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-sage-tint/55"
      />

      <Container className="relative z-10">
        {/* Centered Editorial Header */}
        <div className="mx-auto max-w-[720px] text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="h-[1px] w-10 bg-sage-muted/70" aria-hidden="true" />
            <span className="font-sans text-[11.5px] font-semibold uppercase tracking-[0.2em] text-forest">
              Our Healthcare Marketing Solutions
            </span>
            <span className="h-[1px] w-10 bg-sage-muted/70" aria-hidden="true" />
          </div>

          <h2 className="mt-5 font-serif text-[34px] sm:text-[44px] lg:text-[48px] font-semibold leading-[1.14] tracking-[-0.015em] text-ink">
            Everything Your Hospital Needs to{" "}
            <HighlightUnderline>Grow Digitally.</HighlightUnderline>
          </h2>

          <p className="mt-4 mx-auto max-w-[560px] font-sans text-[15.5px] leading-[1.6] text-ink/80">
            An integrated approach to improve visibility, attract relevant enquiries and
            build long-term digital authority.
          </p>
        </div>

        {/* 6-Card Solutions Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:auto-rows-fr">
          {SOLUTIONS.map(({ title, description, Icon }) => (
            <article
              key={title}
              className="flex h-full items-start gap-4.5 rounded-[10px] border border-sage-muted/25 bg-[#FAF9F5] p-6 transition-all duration-200 hover:border-sage-muted/60 hover:bg-white hover:shadow-xs"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[10px] bg-sage-tint text-forest">
                <Icon className="h-7 w-7" />
              </div>

              <div>
                <h3 className="font-serif text-[18px] sm:text-[19px] font-bold leading-[1.28] text-ink">
                  {title}
                </h3>
                <p className="mt-2 font-sans text-[13.5px] leading-[1.55] text-ink/80">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Centered CTA */}
        <div className="mt-12 flex justify-center">
          <Button variant="primary" href="#schedule-call">
            <span>Discuss Your Hospital&apos;s Growth Strategy</span>
            <ArrowRightIcon className="w-4 h-4" />
          </Button>
        </div>
      </Container>
    </section>
  );
}
