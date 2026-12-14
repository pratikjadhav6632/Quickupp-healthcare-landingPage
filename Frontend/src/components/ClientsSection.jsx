import { Container } from "./ui/Container";
import { Button } from "./ui/Button";
import { HighlightUnderline } from "./ui/HighlightUnderline";
import { CountUpNumber } from "./ui/CountUpNumber";

function HospitalOutlineIcon({ className = "w-8 h-8" }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 23H24" />
      <path d="M6.5 23V11.5C6.5 10.95 6.95 10.5 7.5 10.5H10" />
      <path d="M18 10.5H20.5C21.05 10.5 21.5 10.95 21.5 11.5V23" />
      <path d="M10 23V6.5C10 5.95 10.45 5.5 11 5.5H17C17.55 5.5 18 5.95 18 6.5V23" />
      <path d="M14 8.2V11.8" />
      <path d="M12.2 10H15.8" />
      <path d="M12.5 23V18.5H15.5V23" />
    </svg>
  );
}

function ToothOutlineIcon({ className = "w-8 h-8" }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M9.5 6C7.2 6 5.5 8 5.5 10.8C5.5 13.6 7 15.8 7.5 19.2C7.8 21.3 8.8 23 10.2 23C11.4 23 12 21.3 12.6 19.3C13 18 13.5 17.3 14 17.3C14.5 17.3 15 18 15.4 19.3C16 21.3 16.6 23 17.8 23C19.2 23 20.2 21.3 20.5 19.2C21 15.8 22.5 13.6 22.5 10.8C22.5 8 20.8 6 18.5 6C16.8 6 15.4 7 14 7C12.6 7 11.2 6 9.5 6Z" />
    </svg>
  );
}

function StethoscopeIcon({ className = "w-8 h-8" }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7.5 5.5V11C7.5 14 9.7 16.2 12.5 16.2C15.3 16.2 17.5 14 17.5 11V5.5" />
      <path d="M12.5 16.2V18.8C12.5 21 14.3 22.5 16.5 22.5C18.7 22.5 20.5 20.7 20.5 18.5V15.5" />
      <circle cx="20.5" cy="13.8" r="1.7" />
    </svg>
  );
}

function LabFlaskIcon({ className = "w-8 h-8" }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M10.5 5.5H17.5" />
      <path d="M11.8 5.5V10.5L6.8 19.8C6.3 20.8 7 22 8.2 22H19.8C21 22 21.7 20.8 21.2 19.8L16.2 10.5V5.5" />
      <path d="M8.5 17.5H19.5" />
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

const CLIENT_CATEGORIES = [
  {
    title: "Hospital Clients",
    subtitle: "Multi-speciality & speciality hospitals",
    Icon: HospitalOutlineIcon,
  },
  {
    title: "Dental Clinics",
    subtitle: "Dental & oral healthcare practices",
    Icon: ToothOutlineIcon,
  },
  {
    title: "Speciality Clinics",
    subtitle: "Dermatology, IVF & other specialities",
    Icon: StethoscopeIcon,
  },
  {
    title: "Diagnostic Centres",
    subtitle: "Diagnostics & healthcare services",
    Icon: LabFlaskIcon,
  },
];

const CLIENT_LOGOS = [
  {
    name: "Sahyadri Hospitals",
    render: () => (
      <div className="flex items-center gap-1.5">
        <div className="leading-none">
          <div className="font-sans text-[17px] font-extrabold italic tracking-tight text-[#C82333]">
            Sahyadri
          </div>
          <div className="font-sans text-[8.5px] font-semibold tracking-[0.3em] text-[#4A5A55] uppercase mt-1">
            Hospitals<sup className="text-[6px]">®</sup>
          </div>
        </div>
        <svg viewBox="0 0 20 20" className="w-5 h-5 -mt-2.5 shrink-0" aria-hidden="true">
          <path d="M10 2L11.8 8.2L18 10L11.8 11.8L10 18L8.2 11.8L2 10L8.2 8.2Z" fill="#0077B6" />
          <circle cx="10" cy="10" r="2.1" fill="#C82333" />
        </svg>
      </div>
    ),
  },
  {
    name: "Manipal Hospitals",
    render: () => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 24 24" className="w-7 h-7 shrink-0" aria-hidden="true">
          <circle cx="12" cy="5.5" r="2.3" fill="#F26522" />
          <path d="M5 10.5C5 9.2 7 8.5 12 8.5C17 8.5 19 9.2 19 10.5V18H16V12.5H13.5V18H10.5V12.5H8V18H5V10.5Z" fill="#F26522" />
        </svg>
        <div className="leading-tight">
          <div className="font-sans text-[14.5px] font-bold text-[#1B4B72]">Manipal</div>
          <div className="font-sans text-[13.5px] font-semibold text-[#1B4B72]">Hospitals<sup className="text-[8px]">®</sup></div>
        </div>
      </div>
    ),
  },
  {
    name: "Aster Hospitals",
    render: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 24 24" className="w-7 h-7 shrink-0" aria-hidden="true">
          <path d="M4 17C6 9 13 5 20 6C17 13 11 17 4 17Z" fill="#00A676" />
          <path d="M6 19C10 13 15 11 20 12C16 17 11 19 6 19Z" fill="#1B4B72" opacity="0.85" />
        </svg>
        <div className="leading-tight">
          <div className="font-sans text-[17px] font-bold text-[#1B4B72]">Aster</div>
          <div className="font-sans text-[9px] font-semibold tracking-[0.22em] text-[#00A676] uppercase">HOSPITALS<sup className="text-[7px]">®</sup></div>
        </div>
      </div>
    ),
  },
  {
    name: "Motherhood Hospitals",
    render: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 24 24" className="w-7 h-7 shrink-0" aria-hidden="true">
          <path d="M12 20C7.5 17 5 13.2 5 9.5C5 6.8 7 5 9.5 5C11 5 12 6 12 6C12 6 13 5 14.5 5C17 5 19 6.8 19 9.5C19 13.2 16.5 17 12 20Z" fill="none" stroke="#9B287B" strokeWidth="1.8" />
          <circle cx="11" cy="9.5" r="1.5" fill="#9B287B" />
          <circle cx="14" cy="12" r="1.2" fill="#E84A5F" />
        </svg>
        <div className="leading-tight">
          <div className="font-serif text-[15px] font-bold text-[#2D2A4A]">Motherhood</div>
          <div className="font-sans text-[7.5px] text-[#5C587A] whitespace-nowrap">Women &amp; Children&apos;s Hospital</div>
        </div>
      </div>
    ),
  },
  {
    name: "Narayana Health",
    render: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
          <path d="M5 17V9H9V13H15V9H19V17H15V14.5H9V17H5Z" fill="#0077C8" />
          <circle cx="7" cy="6.5" r="1.6" fill="#0077C8" />
          <circle cx="17" cy="6.5" r="1.6" fill="#00A676" />
        </svg>
        <div className="leading-tight">
          <div className="font-sans text-[14.5px] font-bold text-[#0077C8]">Narayana</div>
          <div className="font-sans text-[13px] font-medium text-[#1B4B72]">Health<sup className="text-[7px]">®</sup></div>
        </div>
      </div>
    ),
  },
  {
    name: "Apollo Hospitals",
    render: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 24 24" className="w-7 h-7 shrink-0" aria-hidden="true">
          <path d="M12 3L4 20H8.5L12 12L15.5 20H20L12 3Z" fill="#007C91" />
          <path d="M9 15H15" stroke="#F2A900" strokeWidth="2.2" />
        </svg>
        <div className="leading-tight">
          <div className="font-sans text-[15.5px] font-bold text-[#007C91]">Apollo</div>
          <div className="font-sans text-[11px] font-semibold text-[#007C91]">Hospitals<sup className="text-[7px]">®</sup></div>
        </div>
      </div>
    ),
  },
  {
    name: "Fortis Hospitals",
    render: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
          <path d="M8 6C6.5 9 6.5 14 8 18" stroke="#1E9E6B" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <path d="M16 6C17.5 9 17.5 14 16 18" stroke="#1E9E6B" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <circle cx="12" cy="7" r="1.9" fill="#1E9E6B" />
        </svg>
        <div className="leading-tight">
          <div className="font-sans text-[16.5px] font-bold text-[#1E9E6B]">Fortis<sup className="text-[8px]">®</sup></div>
          <div className="font-sans text-[11.5px] font-medium text-[#4A5A55]">Hospitals</div>
        </div>
      </div>
    ),
  },
  {
    name: "Kokilaben Dhirubhai Ambani Hospital",
    render: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
          <circle cx="12" cy="4.5" r="2" fill="#E63946" />
          <circle cx="18" cy="7.5" r="1.8" fill="#F4A261" />
          <circle cx="19" cy="14" r="1.8" fill="#2A9D8F" />
          <circle cx="14" cy="19" r="1.8" fill="#264653" />
          <circle cx="7.5" cy="17.5" r="1.8" fill="#457B9D" />
          <circle cx="5.5" cy="11" r="1.8" fill="#9B5DE5" />
        </svg>
        <div className="leading-tight">
          <div className="font-serif text-[10px] sm:text-[10.5px] font-bold text-[#1D3557] sm:whitespace-nowrap">
            Kokilaben Dhirubhai Ambani
          </div>
          <div className="font-sans text-[8.5px] sm:text-[9px] font-semibold text-[#C82333] text-right">
            Hospital
          </div>
        </div>
      </div>
    ),
  },
  {
    name: "Max Healthcare",
    render: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" fill="#0B3C5D" />
          <path d="M12 6.5V17.5M6.5 12H17.5" stroke="#48CAE4" strokeWidth="2.3" strokeLinecap="round" />
        </svg>
        <div className="leading-tight">
          <div className="font-sans text-[15.5px] font-extrabold tracking-wide text-[#0B3C5D]">MAX</div>
          <div className="font-sans text-[10.5px] font-medium text-[#4A5A55]">Healthcare<sup className="text-[7px]">®</sup></div>
        </div>
      </div>
    ),
  },
  {
    name: "Vijaya Diagnostic Centre",
    render: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 24 24" className="w-7 h-7 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="none" stroke="#C82333" strokeWidth="1.5" />
          <path d="M12 7V17M7 12H17" stroke="#C82333" strokeWidth="2.8" />
        </svg>
        <div className="leading-tight">
          <div className="font-sans text-[13.5px] font-extrabold tracking-wide text-[#101E1B]">VIJAYA</div>
          <div className="font-sans text-[7.5px] font-bold tracking-wider text-[#4A5A55] uppercase whitespace-nowrap">
            Diagnostic Centre<sup className="text-[6px]">®</sup>
          </div>
        </div>
      </div>
    ),
  },
];

export function ClientsSection() {
  return (
    <section
      id="clients"
      className="relative overflow-hidden bg-cream section-padding"
    >
      {/* Subtle organic sage corner waves */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 -left-24 h-72 w-[420px] rounded-full bg-sage-tint/55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 -right-24 h-72 w-[420px] rounded-full bg-sage-tint/55"
      />

      <Container className="relative z-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-[740px] text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="h-[1px] w-10 bg-sage-muted/70" aria-hidden="true" />
            <span className="font-sans text-[11.5px] font-semibold uppercase tracking-[0.2em] text-forest">
              Our Clients
            </span>
            <span className="h-[1px] w-10 bg-sage-muted/70" aria-hidden="true" />
          </div>

          <h2 className="mt-5 font-serif text-[34px] sm:text-[42px] lg:text-[46px] font-semibold leading-[1.14] tracking-[-0.015em] text-ink">
            Trusted by Healthcare Businesses.
            <br className="hidden sm:inline" />{" "}
            <HighlightUnderline>Driven by Growth.</HighlightUnderline>
          </h2>

          <p className="mt-4 mx-auto max-w-[580px] font-sans text-[15px] sm:text-[15.5px] leading-[1.6] text-ink/80">
            We partner with hospitals, speciality clinics and healthcare professionals to
            strengthen their digital presence and build sustainable patient acquisition
            systems.
          </p>
        </div>

        {/* 4 Category Strip Cards with vertical icon-text divider */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CLIENT_CATEGORIES.map(({ title, subtitle, Icon }) => (
            <div
              key={title}
              className="flex items-center gap-4 rounded-[8px] border border-sage-muted/25 bg-[#FAF9F5] px-5 py-4"
            >
              <Icon className="h-8 w-8 shrink-0 text-forest" />
              <span className="h-10 w-[1px] shrink-0 bg-sage-muted/30" aria-hidden="true" />
              <div>
                <h3 className="font-serif text-[15.5px] font-semibold leading-snug text-ink">
                  {title}
                </h3>
                <p className="mt-0.5 font-sans text-[12px] leading-[1.45] text-ink-muted">
                  {subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Featured 100+ Client Logo Showcase */}
        <div className="mt-7 flex flex-col overflow-hidden rounded-[14px] border border-sage-muted/25 bg-white shadow-xs lg:flex-row">
          {/* Left Dark Forest Highlight with seamless curved right edge on desktop */}
          <div className="relative bg-forest px-8 py-8 text-cream sm:px-10 lg:w-[240px] lg:shrink-0 lg:py-10 flex flex-col justify-center">
            <div className="relative z-10">
              <div className="font-serif text-[46px] sm:text-[50px] font-bold leading-none text-cream">
                <CountUpNumber target={100} suffix="+" />
              </div>
              <div className="mt-2 font-sans text-[14.5px] font-semibold text-cream">
                Hospitals &amp; Clinics
              </div>
              <p className="mt-4 font-sans text-[12.5px] leading-[1.55] text-cream/85">
                Trusted healthcare businesses we&apos;ve partnered with.
              </p>
            </div>

            {/* Seamless opaque white concave curve matching card bg-white */}
            <svg
              viewBox="0 0 32 200"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 h-full w-7 text-white"
            >
              <path
                d="M32 0H26C8 60 8 140 26 200H32V0Z"
                fill="currentColor"
              />
            </svg>
          </div>

          {/* Right 2x5 Client Logos Grid with subtle cell dividers */}
          <div className="flex-1 px-4 py-4 sm:px-6 sm:py-5">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
              {CLIENT_LOGOS.map((logo, index) => {
                const isFirstRow = index < 5;
                const isLastInRowDesktop = (index + 1) % 5 === 0;
                return (
                  <div
                    key={logo.name}
                    className={`flex h-20 sm:h-24 items-center justify-center px-2 sm:px-3 py-2.5 transition-opacity hover:opacity-85 border-b border-sage-muted/15 lg:border-b-0 ${
                      isFirstRow ? "lg:border-b lg:border-sage-muted/20" : ""
                    } ${!isLastInRowDesktop ? "lg:border-r lg:border-sage-muted/20" : ""}`}
                  >
                    {logo.render()}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Prompt & CTA */}
        <div className="mt-11 text-center">
          <p className="font-serif text-[22px] sm:text-[25px] font-semibold text-ink">
            Want to be our next healthcare growth partner?
          </p>
          <div className="mt-5 flex justify-center">
            <Button variant="primary" href="#growth-audit">
              <span>Get Your Free Healthcare Growth Audit</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
