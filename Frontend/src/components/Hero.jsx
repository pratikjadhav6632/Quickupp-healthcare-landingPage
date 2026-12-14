import { Container } from "./ui/Container";
import { Button } from "./ui/Button";
import { CountUpNumber } from "./ui/CountUpNumber";
import heroDoctorImg from "../assets/hero-doctor.jpg";

const HERO_STATS = [
  { target: 5, suffix: "+", label: "Years Experience" },
  { target: 100, suffix: "+", label: "Healthcare Clients" },
  { target: 360, suffix: "°", label: "Growth Solutions" },
];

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

export function Hero() {
  return (
    <section id="home" className="bg-cream pt-6 pb-8 sm:pt-10 sm:pb-12 lg:pt-12 lg:pb-12">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Copy, CTAs & Stats */}
          <div className="lg:col-span-6 xl:col-span-6">
            {/* Eyebrow */}
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="font-sans text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-forest">
                Healthcare Digital Growth Partner
              </span>
              <span className="h-[1px] w-10 sm:w-14 bg-sage-muted/70 shrink-0" aria-hidden="true" />
            </div>

            {/* Main Display Headline */}
            <h1 className="mt-4 sm:mt-6 font-serif text-[34px] sm:text-[48px] lg:text-[54px] font-semibold leading-[1.12] tracking-[-0.015em] text-ink">
              Helping Hospitals &amp; Clinics Attract More Qualified Patient Enquiries.
            </h1>

            {/* Supporting Body Copy */}
            <p className="mt-4 sm:mt-6 max-w-[490px] font-sans text-[15px] sm:text-[16.5px] leading-[1.65] text-ink/80">
              Strategic Google Ads, SEO and digital marketing solutions designed to help
              healthcare businesses improve online visibility, attract relevant patient
              enquiries and grow sustainably.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 sm:mt-8 flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-8">
              <Button
                variant="primary"
                href="#growth-audit"
                className="w-full sm:w-auto px-5 sm:px-6 text-[13.5px] sm:text-[14.5px]"
              >
                <span>Get Your Free Healthcare Growth Audit</span>
                <ArrowRightIcon className="w-4 h-4 shrink-0" />
              </Button>

              <Button variant="link" href="#schedule-call">
                Schedule a Strategy Call
              </Button>
            </div>

            {/* Key Metrics */}
            <div className="mt-9 sm:mt-11 grid grid-cols-3 gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-9">
              {HERO_STATS.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`flex items-center sm:gap-9 ${
                    index > 0 ? "border-l border-sage-muted/45 pl-3 sm:border-l-0 sm:pl-0" : ""
                  }`}
                >
                  <div>
                    <div className="font-serif text-[24px] sm:text-[32px] font-semibold leading-none text-ink">
                      <CountUpNumber target={stat.target} suffix={stat.suffix} />
                    </div>
                    <div className="mt-1.5 sm:mt-2 font-sans text-[11.5px] sm:text-[12.5px] leading-snug text-ink/75">
                      {stat.label}
                    </div>
                  </div>

                  {index < HERO_STATS.length - 1 && (
                    <span
                      className="hidden sm:block h-10 w-[1px] bg-sage-muted/45"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Doctor Portrait Card with Trust Quote Banner */}
          <div className="lg:col-span-6 xl:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[540px] aspect-[10/11] overflow-hidden rounded-[12px] bg-sage-tint shadow-sm">
              <img
                src={heroDoctorImg}
                alt="Female doctor in a white coat and stethoscope standing in a bright hospital corridor"
                className="h-full w-full object-cover object-top"
              />

              {/* Floating Editorial Quote Banner */}
              <div className="absolute bottom-5 right-5 sm:bottom-6 sm:right-6 bg-forest px-5 py-3 rounded-[2px] shadow-md">
                <p className="font-serif italic text-[14.5px] sm:text-[15.5px] tracking-[0.01em] text-cream">
                  Healthcare growth, built around trust.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Trust Tagline Strip */}
        <div className="mt-14 lg:mt-16 flex items-center gap-6">
          <span className="hidden sm:block h-[1px] flex-1 bg-sage-muted/35" aria-hidden="true" />
          <p className="font-serif italic text-[14.5px] sm:text-[15px] text-ink/80 text-center">
            Trusted by hospitals, speciality clinics, diagnostic centres and healthcare professionals.
          </p>
          <span className="hidden sm:block h-[1px] flex-1 bg-sage-muted/35" aria-hidden="true" />
        </div>
      </Container>
    </section>
  );
}
