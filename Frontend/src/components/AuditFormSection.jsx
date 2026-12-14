import { useState } from "react";
import { Container } from "./ui/Container";
import { CustomSelect } from "./ui/CustomSelect";
import { HighlightUnderline } from "./ui/HighlightUnderline";
import hospitalBuildingImg from "../assets/hospital-building.jpg";

function UserIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="10" cy="6.5" r="3" />
      <path d="M4.5 16.5C4.5 13.5 6.9 11.5 10 11.5C13.1 11.5 15.5 13.5 15.5 16.5" />
    </svg>
  );
}

function PhoneIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5.5 3.5H8L9.2 6.8L7.4 8C8.3 9.9 9.8 11.4 11.7 12.3L12.9 10.5L16.2 11.7V14.2C16.2 15.2 15.4 16 14.4 16C8.8 15.7 4.3 11.2 4 5.6C4 4.4 4.6 3.5 5.5 3.5Z" />
    </svg>
  );
}

function HospitalSmallIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3 17H17" />
      <path d="M5 17V6C5 5.45 5.45 5 6 5H14C14.55 5 15 5.45 15 6V17" />
      <path d="M10 7.5V10.5M8.5 9H11.5" />
      <path d="M8.5 17V13.5H11.5V17" />
    </svg>
  );
}

function LocationIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M10 17C10 17 15 12.5 15 8.5C15 5.7 12.8 3.5 10 3.5C7.2 3.5 5 5.7 5 8.5C5 12.5 10 17 10 17Z" />
      <circle cx="10" cy="8.5" r="1.8" />
    </svg>
  );
}

function TargetSmallIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="10" cy="10" r="7" />
      <circle cx="10" cy="10" r="3.5" />
      <circle cx="10" cy="10" r="0.8" fill="currentColor" />
    </svg>
  );
}

function CoinsIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <ellipse cx="10" cy="6" rx="5.5" ry="2.2" />
      <path d="M4.5 6V10C4.5 11.2 7 12.2 10 12.2C13 12.2 15.5 11.2 15.5 10V6" />
      <path d="M4.5 10V14C4.5 15.2 7 16.2 10 16.2C13 16.2 15.5 15.2 15.5 14V10" />
    </svg>
  );
}

function RoiTrendIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="4.5" y="15.5" width="3" height="4" rx="0.5" />
      <rect x="10.5" y="13" width="3" height="6.5" rx="0.5" />
      <rect x="16.5" y="10" width="3" height="9.5" rx="0.5" />
      <path d="M4.5 11.5L10.5 7L14 9L19.5 4.5" />
      <path d="M16 4.5H19.5V8" />
    </svg>
  );
}

function UsersSmallIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="8.5" r="2.6" />
      <path d="M7 18C7 15.2 9.2 13.5 12 13.5C14.8 13.5 17 15.2 17 18" />
      <circle cx="6" cy="10.5" r="1.8" />
      <circle cx="18" cy="10.5" r="1.8" />
    </svg>
  );
}

function CalendarSmallIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M8 3.5V6.5M16 3.5V6.5M3.5 9.5H20.5" />
      <path d="M8.5 14H15.5" />
    </svg>
  );
}

function BoltIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M13 3L5 14H12L11 21L19 10H12L13 3Z" />
    </svg>
  );
}

function LockIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="5" y="10.5" width="14" height="9.5" rx="2" />
      <path d="M8 10.5V7.5C8 5.3 9.8 3.5 12 3.5C14.2 3.5 16 5.3 16 7.5V10.5" />
      <circle cx="12" cy="15.2" r="1" fill="currentColor" />
    </svg>
  );
}

function ArrowRightIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3.5 8H12.5" />
      <path d="M8.5 4L12.5 8L8.5 12" />
    </svg>
  );
}

const LEFT_HIGHLIGHTS = [
  { line1: "Personalized", line2: "Growth Strategy", Icon: RoiTrendIcon },
  { line1: "Speciality-Focused", line2: "Marketing Plan", Icon: UsersSmallIcon },
  { line1: "Actionable Roadmap", line2: "with Clear Next Steps", Icon: CalendarSmallIcon },
];

const CLINIC_TYPE_OPTIONS = [
  { value: "multi-speciality", label: "Multi-speciality Hospital" },
  { value: "dental", label: "Dental Clinic" },
  { value: "dermatology", label: "Dermatology Clinic" },
  { value: "ivf", label: "IVF & Fertility Centre" },
  { value: "eye", label: "Eye Hospital" },
  { value: "diagnostic", label: "Diagnostic Centre" },
  { value: "other", label: "Other Healthcare Practice" },
];

const SERVICE_OPTIONS = [
  { value: "google-ads", label: "Google Ads & Patient Enquiries" },
  { value: "seo", label: "SEO & Google Visibility" },
  { value: "complete-marketing", label: "Complete Digital Marketing" },
  { value: "website", label: "Website & Landing Pages" },
  { value: "consultation", label: "Need Expert Consultation" },
];

const BUDGET_OPTIONS = [
  { value: "below-40k", label: "Below ₹40,000" },
  { value: "40k-75k", label: "₹40,000 – ₹75,000" },
  { value: "75k-1.5l", label: "₹75,000 – ₹1,50,000" },
  { value: "1.5l+", label: "₹1,50,000+" },
];

export function AuditFormSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    clinicType: "",
    city: "",
    service: "",
    budget: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  const inputWrapperClass =
    "mt-1.5 flex items-center gap-2.5 rounded-[7px] border border-sage-muted/35 bg-white px-3.5 py-2.5 focus-within:border-forest transition-colors";

  return (
    <section
      id="schedule-call"
      className="relative overflow-hidden bg-cream section-padding"
    >
      {/* Subtle organic sage corner accents */}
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
              Request a Free Growth Audit
            </span>
            <span className="h-[1px] w-10 bg-sage-muted/70" aria-hidden="true" />
          </div>

          <h2 className="mt-5 font-serif text-[34px] sm:text-[42px] lg:text-[46px] font-semibold leading-[1.14] tracking-[-0.015em] text-ink">
            Let&apos;s Build a Growth Plan for Your
            <br className="hidden sm:inline" />{" "}
            <HighlightUnderline>Hospital or Clinic.</HighlightUnderline>
          </h2>

          <p className="mt-4 mx-auto max-w-[580px] font-sans text-[15px] sm:text-[15.5px] leading-[1.6] text-ink/80">
            Share a few details about your business and our healthcare marketing team will
            get in touch with a personalized growth plan.
          </p>
        </div>

        {/* Split Card: Curved Image Left + Audit Form Right */}
        <div className="mt-10 flex flex-col overflow-hidden rounded-[14px] border border-sage-muted/25 bg-[#FAF9F5] shadow-sm lg:flex-row">
          {/* Left Hospital Image Panel with Smooth Curve into Form */}
          <div className="relative flex flex-col justify-end min-h-[380px] sm:min-h-[420px] lg:min-h-0 lg:w-[34%] lg:shrink-0 overflow-hidden">
            <img
              src={hospitalBuildingImg}
              alt="Modern hospital entrance"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-forest via-forest/75 to-transparent"
            />

            {/* 3 Key Highlights */}
            <div className="relative z-10 p-6 sm:p-7 space-y-4">
              {LEFT_HIGHLIGHTS.map(({ line1, line2, Icon }) => (
                <div key={line1} className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-sage-tint text-forest">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div className="font-sans text-[13px] font-medium leading-[1.35] text-cream">
                    <div>{line1}</div>
                    <div>{line2}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Smooth round curve separating image from form on desktop */}
            <svg
              viewBox="0 0 48 500"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 h-full w-10 text-[#FAF9F5]"
            >
              <path
                d="M48 0H36Q2 250 36 500H48V0Z"
                fill="currentColor"
              />
            </svg>
          </div>

          {/* Right Form Panel */}
          <div className="flex-1 bg-[#FAF9F5] p-6 sm:p-8 lg:p-10">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sage-tint text-forest">
                  <CalendarSmallIcon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-serif text-[24px] font-semibold text-ink">
                  Audit Request Received
                </h3>
                <p className="mt-2 max-w-[420px] font-sans text-[14px] leading-[1.6] text-ink-muted">
                  Thank you{formData.fullName ? `, ${formData.fullName}` : ""}. Our
                  healthcare growth specialists will review your details and contact you
                  within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 font-sans text-[13.5px] font-semibold text-forest underline underline-offset-4 cursor-pointer"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block font-sans text-[13px] font-semibold text-ink"
                    >
                      Full Name <span className="text-[#C82333]">*</span>
                    </label>
                    <div className={inputWrapperClass}>
                      <UserIcon className="h-4 w-4 text-ink-muted shrink-0" />
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="w-full bg-transparent font-sans text-[13.5px] text-ink placeholder:text-ink-muted/70 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block font-sans text-[13px] font-semibold text-ink"
                    >
                      Phone Number <span className="text-[#C82333]">*</span>
                    </label>
                    <div className={inputWrapperClass}>
                      <PhoneIcon className="h-4 w-4 text-ink-muted shrink-0" />
                      <span className="font-sans text-[13.5px] font-medium text-ink">
                        +91
                      </span>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter your phone number"
                        className="w-full bg-transparent font-sans text-[13.5px] text-ink placeholder:text-ink-muted/70 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Hospital / Clinic Type */}
                  <div>
                    <label
                      htmlFor="clinicType"
                      className="block font-sans text-[13px] font-semibold text-ink"
                    >
                      Hospital / Clinic Type <span className="text-[#C82333]">*</span>
                    </label>
                    <CustomSelect
                      id="clinicType"
                      name="clinicType"
                      required
                      value={formData.clinicType}
                      onChange={handleChange}
                      placeholder="Select hospital / clinic type"
                      icon={<HospitalSmallIcon className="h-4 w-4 text-ink-muted shrink-0" />}
                      options={CLINIC_TYPE_OPTIONS}
                    />
                  </div>

                  {/* City / Location */}
                  <div>
                    <label
                      htmlFor="city"
                      className="block font-sans text-[13px] font-semibold text-ink"
                    >
                      City / Location <span className="text-[#C82333]">*</span>
                    </label>
                    <div className={inputWrapperClass}>
                      <LocationIcon className="h-4 w-4 text-ink-muted shrink-0" />
                      <input
                        id="city"
                        name="city"
                        type="text"
                        required
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="Enter your city"
                        className="w-full bg-transparent font-sans text-[13.5px] text-ink placeholder:text-ink-muted/70 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Interested In */}
                  <div>
                    <label
                      htmlFor="service"
                      className="block font-sans text-[13px] font-semibold text-ink"
                    >
                      Interested In <span className="text-[#C82333]">*</span>
                    </label>
                    <CustomSelect
                      id="service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      placeholder="Select services"
                      icon={<TargetSmallIcon className="h-4 w-4 text-ink-muted shrink-0" />}
                      options={SERVICE_OPTIONS}
                    />
                  </div>

                  {/* Monthly Marketing Budget */}
                  <div>
                    <label
                      htmlFor="budget"
                      className="block font-sans text-[13px] font-semibold text-ink"
                    >
                      Monthly Marketing Budget <span className="text-[#C82333]">*</span>
                    </label>
                    <CustomSelect
                      id="budget"
                      name="budget"
                      required
                      value={formData.budget}
                      onChange={handleChange}
                      placeholder="Select budget range"
                      icon={<CoinsIcon className="h-4 w-4 text-ink-muted shrink-0" />}
                      options={BUDGET_OPTIONS}
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-[8px] bg-forest px-4 sm:px-6 py-3.5 font-sans text-[13.5px] sm:text-[15.5px] font-semibold whitespace-nowrap text-cream shadow-xs transition-colors duration-200 hover:bg-forest-hover cursor-pointer"
                >
                  <span>Request My Free Growth Audit</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </button>

                {/* Trust Assurances */}
                <div className="mt-6 grid grid-cols-1 gap-4 border-t border-sage-muted/20 pt-5 sm:grid-cols-3">
                  <div className="flex items-center gap-2.5">
                    <BoltIcon className="h-5 w-5 shrink-0 text-forest" />
                    <div className="font-sans text-[11.5px] leading-[1.35] text-ink/80">
                      <div className="font-semibold text-ink">Quick Response</div>
                      <div>(Within 24 Hours)</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 sm:border-l sm:border-sage-muted/25 sm:pl-4">
                    <LockIcon className="h-5 w-5 shrink-0 text-forest" />
                    <div className="font-sans text-[11.5px] leading-[1.35] text-ink/80">
                      <div className="font-semibold text-ink">Your Information</div>
                      <div>is 100% Confidential</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 sm:border-l sm:border-sage-muted/25 sm:pl-4">
                    <CalendarSmallIcon className="h-5 w-5 shrink-0 text-forest" />
                    <div className="font-sans text-[11.5px] leading-[1.35] text-ink/80">
                      <div className="font-semibold text-ink">No Obligation</div>
                      <div>Consultation</div>
                    </div>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
