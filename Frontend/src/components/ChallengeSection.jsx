import { Container } from "./ui/Container";
import { Button } from "./ui/Button";
import { HighlightUnderline } from "./ui/HighlightUnderline";
import hospitalBuildingImg from "../assets/hospital-building.jpg";

const CHALLENGE_POINTS = [
  "Your hospital isn't appearing for important Google searches.",
  "Competitors are getting more visibility in your speciality.",
  "Your Google Ads generate enquiries but lack quality.",
  "Your website isn't converting visitors into appointment requests.",
  "You're unable to identify which marketing channels generate appointments.",
  "Your digital presence doesn't reflect your hospital's actual reputation.",
];

function CircleCheckIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="9" cy="9" r="7.5" />
      <path d="M6 9.2L8 11.2L12.2 7" />
    </svg>
  );
}

function TargetIcon({ className = "w-6 h-6" }) {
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

export function ChallengeSection() {
  return (
    <section id="challenge" className="bg-cream section-padding">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Narrative, Checklist, Callout & CTA */}
          <div className="lg:col-span-6">
            {/* Eyebrow */}
            <div className="flex items-center gap-4">
              <span className="font-sans text-[11.5px] font-semibold uppercase tracking-[0.2em] text-forest">
                The Challenge
              </span>
              <span className="h-[1px] w-10 bg-sage-muted/70" aria-hidden="true" />
            </div>

            {/* Headline */}
            <h2 className="mt-5 font-serif text-[34px] sm:text-[42px] lg:text-[46px] font-semibold leading-[1.14] tracking-[-0.015em] text-ink">
              Getting Website Visitors But Not Enough Patient{" "}
              <HighlightUnderline>Enquiries?</HighlightUnderline>
            </h2>

            {/* Intro Copy */}
            <p className="mt-5 max-w-[490px] font-sans text-[15.5px] sm:text-[16px] leading-[1.6] text-ink/85">
              Your hospital may offer excellent medical services, but are the right
              patients discovering you online?
            </p>

            {/* Checklist with subtle left editorial rule */}
            <ul className="mt-6 border-l border-sage-muted/45 pl-4 space-y-3">
              {CHALLENGE_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CircleCheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                  <span className="font-sans text-[14px] sm:text-[14.5px] leading-[1.5] text-ink/85">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            {/* Sage Callout Banner */}
            <div className="mt-8 flex items-center gap-4 rounded-[8px] bg-sage-tint px-5 py-4">
              <TargetIcon className="h-6 w-6 shrink-0 text-forest" />
              <span className="h-9 w-[1px] shrink-0 bg-sage-muted/45" aria-hidden="true" />
              <p className="font-sans text-[14px] sm:text-[14.5px] font-semibold leading-[1.45] text-forest">
                Your hospital deserves a digital growth strategy that works beyond just
                likes, clicks and impressions.
              </p>
            </div>

            {/* Primary CTA */}
            <div className="mt-7">
              <Button variant="primary" href="#growth-opportunities">
                <span>Let&apos;s Identify Your Growth Opportunities</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Right Column: Sunlit Modern Hospital Exterior */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[540px] aspect-[10/11] overflow-hidden rounded-[12px] bg-sage-tint shadow-sm">
              <img
                src={hospitalBuildingImg}
                alt="Modern sunlit hospital building exterior with green cross signage"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
