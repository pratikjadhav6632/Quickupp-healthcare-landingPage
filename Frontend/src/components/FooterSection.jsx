import { Container } from "./ui/Container";
import { BrandLogo } from "./ui/BrandLogo";
import { HighlightUnderline } from "./ui/HighlightUnderline";
import footerDoctorImg from "../assets/footer-doctor.jpg";

function ArrowRightIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3.5 8H12.5" />
      <path d="M8.5 4L12.5 8L8.5 12" />
    </svg>
  );
}

function PhoneOutlineIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5.5 3.5H8L9.2 6.8L7.4 8C8.3 9.9 9.8 11.4 11.7 12.3L12.9 10.5L16.2 11.7V14.2C16.2 15.2 15.4 16 14.4 16C8.8 15.7 4.3 11.2 4 5.6C4 4.4 4.6 3.5 5.5 3.5Z" />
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

function CalendarCheckIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M8 3.5V6.5M16 3.5V6.5M3.5 9.5H20.5" />
      <path d="M9 14.5L11 16.5L15.5 12" />
    </svg>
  );
}

function UsersGroupIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="8.5" r="2.6" />
      <path d="M7 18C7 15.2 9.2 13.5 12 13.5C14.8 13.5 17 15.2 17 18" />
      <circle cx="6" cy="10.5" r="1.8" />
      <circle cx="18" cy="10.5" r="1.8" />
    </svg>
  );
}

function LocationPinIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M10 17C10 17 15 12.5 15 8.5C15 5.7 12.8 3.5 10 3.5C7.2 3.5 5 5.7 5 8.5C5 12.5 10 17 10 17Z" />
      <circle cx="10" cy="8.5" r="1.8" />
    </svg>
  );
}

function MailIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2.5" y="4.5" width="15" height="11" rx="2" />
      <path d="M3 5.5L10 10.5L17 5.5" />
    </svg>
  );
}

function GlobeIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="10" cy="10" r="7.5" />
      <ellipse cx="10" cy="10" rx="3.2" ry="7.5" />
      <path d="M2.5 10H17.5" />
    </svg>
  );
}

const BANNER_METRICS = [
  { line1: "Higher", line2: "Patient Enquiries", Icon: RoiTrendIcon },
  { line1: "More", line2: "Appointments", Icon: CalendarCheckIcon },
  { line1: "Sustainable", line2: "Hospital Growth", Icon: UsersGroupIcon },
];

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Who We Work With", href: "#specialties" },
  { label: "Our Clients", href: "#clients" },
  { label: "Contact Us", href: "#schedule-call" },
];

const SERVICE_LINKS = [
  { label: "Patient Acquisition (Ads)", href: "#services" },
  { label: "Website Design & Development", href: "#services" },
  { label: "Landing Page Optimization", href: "#services" },
  { label: "Enquiry & Appointment System", href: "#services" },
  { label: "Performance Tracking & Reporting", href: "#services" },
  { label: "Branding & Online Reputation", href: "#services" },
];

export function FooterSection({ onOpenLegal, onOpenCookieSettings }) {
  return (
    <footer id="contact" className="bg-cream pt-8 pb-6">
      <Container>
        {/* Top Dark Forest CTA Banner */}
        <div className="relative overflow-hidden rounded-[16px] bg-forest text-cream shadow-md">
          {/* Right-side Doctor Portrait on Desktop */}
          <div className="relative hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-[46%]">
            <img
              src={footerDoctorImg}
              alt="Smiling doctor in a modern hospital corridor"
              className="h-full w-full object-cover object-top"
            />
            {/* Smooth angled dark forest blend on left edge of photo */}
            <svg
              viewBox="0 0 120 400"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 h-full w-28 text-forest"
            >
              <path d="M0 0H120L0 400V0Z" fill="currentColor" />
            </svg>
          </div>

          <div className="relative z-10 p-8 sm:p-10 lg:w-[58%] lg:p-12">
            {/* Eyebrow */}
            <div className="flex items-center gap-3.5">
              <span className="h-[1px] w-8 bg-cream/55" aria-hidden="true" />
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-cream/90">
                Ready to Grow Your Hospital?
              </span>
              <span className="h-[1px] w-8 bg-cream/55" aria-hidden="true" />
            </div>

            {/* Headline */}
            <h2 className="mt-5 font-serif text-[32px] sm:text-[40px] lg:text-[44px] font-semibold leading-[1.12] tracking-[-0.015em] text-cream">
              Let&apos;s Turn More
              <br />
              Online Enquiries into
              <br />
              <HighlightUnderline dark>Real Appointments.</HighlightUnderline>
            </h2>

            {/* Subtitle */}
            <p className="mt-5 max-w-[460px] font-sans text-[14.5px] sm:text-[15px] leading-[1.6] text-cream/85">
              Get a free, no-obligation healthcare growth audit and a custom plan to
              attract more patients to your hospital or clinic.
            </p>

            {/* Dual CTAs */}
            <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
              <a
                href="#schedule-call"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-[7px] bg-cream px-6 py-3.5 font-sans text-[14.5px] font-semibold text-forest transition-colors hover:bg-sage-tint"
              >
                <span>Request Free Growth Audit</span>
                <ArrowRightIcon className="h-4 w-4" />
              </a>

              <a
                href="tel:+919975683395"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-[7px] border border-cream/45 px-5 py-3.5 font-sans text-[14.5px] font-medium text-cream transition-colors hover:bg-cream/10"
              >
                <PhoneOutlineIcon className="h-4 w-4" />
                <span>Talk to an Expert</span>
              </a>
            </div>

            {/* 3-Item Benefit Strip */}
            <div className="mt-8 grid grid-cols-3 gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-6">
              {BANNER_METRICS.map(({ line1, line2, Icon }, index) => (
                <div
                  key={line2}
                  className={`flex items-center sm:gap-6 ${
                    index > 0 ? "border-l border-cream/20 pl-3 sm:border-l-0 sm:pl-0" : ""
                  }`}
                >
                  <div className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:gap-2.5">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-sage-tint" />
                    <div className="font-sans text-[11px] sm:text-[12px] leading-[1.3] text-cream/90">
                      <div className="font-semibold">{line1}</div>
                      <div>{line2}</div>
                    </div>
                  </div>
                  {index < BANNER_METRICS.length - 1 && (
                    <span className="hidden sm:block h-7 w-[1px] bg-cream/20" aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4-Column Footer Navigation & Contact */}
        <div className="mt-14 grid grid-cols-1 gap-10 border-b border-sage-muted/30 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand & Socials */}
          <div className="lg:col-span-4">
            <BrandLogo />
            <p className="mt-4 max-w-[270px] font-sans text-[13px] leading-[1.6] text-ink/80">
              A healthcare digital marketing company helping hospitals and clinics
              attract more patients, increase appointments and build a stronger digital
              presence.
            </p>

            {/* Social Icons */}
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href="#linkedin"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-[7px] border border-sage-muted/35 bg-white/75 font-sans text-[13px] font-bold text-ink transition-colors hover:border-forest hover:text-forest"
              >
                in
              </a>
              <a
                href="#instagram"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-[7px] border border-sage-muted/35 bg-white/75 text-ink transition-colors hover:border-forest hover:text-forest"
              >
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4" aria-hidden="true">
                  <rect x="3" y="3" width="14" height="14" rx="4" />
                  <circle cx="10" cy="10" r="3.2" />
                  <circle cx="14.2" cy="5.8" r="0.7" fill="currentColor" />
                </svg>
              </a>
              <a
                href="#youtube"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-[7px] border border-sage-muted/35 bg-white/75 text-ink transition-colors hover:border-forest hover:text-forest"
              >
                <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                  <path d="M17.5 6.8C17.3 6 16.7 5.4 15.9 5.2C14.5 4.8 10 4.8 10 4.8C10 4.8 5.5 4.8 4.1 5.2C3.3 5.4 2.7 6 2.5 6.8C2.1 8.2 2.1 10 2.1 10C2.1 10 2.1 11.8 2.5 13.2C2.7 14 3.3 14.6 4.1 14.8C5.5 15.2 10 15.2 10 15.2C10 15.2 14.5 15.2 15.9 14.8C16.7 14.6 17.3 14 17.5 13.2C17.9 11.8 17.9 10 17.9 10C17.9 10 17.9 8.2 17.5 6.8ZM8.4 12.2V7.8L12.5 10L8.4 12.2Z" />
                </svg>
              </a>
              <a
                href="#facebook"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-[7px] border border-sage-muted/35 bg-white/75 font-sans text-[14px] font-bold text-ink transition-colors hover:border-forest hover:text-forest"
              >
                f
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 lg:border-l lg:border-sage-muted/25 lg:pl-8">
            <h3 className="font-serif text-[17px] font-semibold text-ink">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="font-sans text-[13px] text-ink/80 transition-colors hover:text-forest"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Our Services */}
          <div className="lg:col-span-3 lg:border-l lg:border-sage-muted/25 lg:pl-8">
            <h3 className="font-serif text-[17px] font-semibold text-ink">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICE_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="font-sans text-[13px] text-ink/80 transition-colors hover:text-forest"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Get in Touch */}
          <div className="lg:col-span-3 lg:border-l lg:border-sage-muted/25 lg:pl-8">
            <h3 className="font-serif text-[17px] font-semibold text-ink">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3.5">
              <li className="flex items-start gap-2.5 font-sans text-[13px] leading-[1.5] text-ink/85">
                <LocationPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                <span>
                  Office 411, Suratwala Mark Plazzo, Hinjewadi, Phase 1, Pune, 411057
                </span>
              </li>
              <li>
                <a
                  href="tel:+919975683395"
                  className="flex items-center gap-2.5 font-sans text-[13px] text-ink/85 transition-colors hover:text-forest"
                >
                  <PhoneOutlineIcon className="h-4 w-4 shrink-0 text-forest" />
                  <span>+91 9975683395</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@quickuppsoftech.com"
                  className="flex items-center gap-2.5 font-sans text-[13px] text-ink/85 transition-colors hover:text-forest"
                >
                  <MailIcon className="h-4 w-4 shrink-0 text-forest" />
                  <span>info@quickuppsoftech.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.quickuppsoftech.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 font-sans text-[13px] text-ink/85 transition-colors hover:text-forest"
                >
                  <GlobeIcon className="h-4 w-4 shrink-0 text-forest" />
                  <span>www.quickuppsoftech.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="flex flex-col items-center justify-between gap-3 pt-6 font-sans text-[12.5px] text-ink/75 sm:flex-row">
          <p>&copy; 2026 Quickupp Softech Pvt Ltd. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenLegal?.("privacy")}
              className="hover:text-forest transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => onOpenLegal?.("terms")}
              className="hover:text-forest transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
            <span aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => onOpenLegal?.("cookies")}
              className="hover:text-forest transition-colors cursor-pointer"
            >
              Cookie Policy
            </button>
            <span aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => onOpenCookieSettings?.()}
              className="hover:text-forest transition-colors cursor-pointer"
            >
              Cookie Settings
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
