import { Container } from "./ui/Container";
import hospitalBuildingImg from "../assets/hospital-building.jpg";
import dentalClinicImg from "../assets/dental-clinic.jpg";
import dermatologyClinicImg from "../assets/dermatology-clinic.jpg";
import ivfCentreImg from "../assets/ivf-centre.jpg";
import eyeHospitalImg from "../assets/eye-hospital.jpg";
import diagnosticCentreImg from "../assets/diagnostic-centre.jpg";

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

function DermatologyIcon({ className = "w-8 h-8" }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12.5 6.5C8.9 6.5 6.5 9.2 6.5 12.5C6.5 15.8 8.3 17.8 9.2 19.5C9.8 20.6 10 22 10 22H16.5" />
      <path d="M12.5 6.5C15.5 6.5 17.8 8.2 18.4 10.8L19.6 13.2C19.9 13.8 19.5 14.5 18.8 14.7L18 15V17.2C18 18.4 17.1 19.3 15.9 19.3H14" />
      <path d="M20.5 6.5V9.5M19 8H22" />
      <path d="M15.5 10.5V12.5M14.5 11.5H16.5" />
    </svg>
  );
}

function FertilityIcon({ className = "w-8 h-8" }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="14" cy="14" r="9" />
      <path d="M13.5 9.5C15.5 9.5 17 11 17 13C17 15.5 15.2 17.8 12.5 18.2C11.2 18.4 10.2 17.6 10.2 16.5C10.2 15.6 10.9 15 11.8 15C12.7 15 13.2 14.3 13.2 13.5C13.2 12.8 12.6 12.3 11.9 12.3C11.1 12.3 10.6 11.6 10.9 10.8C11.3 10 12.3 9.5 13.5 9.5Z" />
      <circle cx="13.8" cy="11.2" r="0.6" fill="currentColor" />
    </svg>
  );
}

function EyeOutlineIcon({ className = "w-8 h-8" }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4.5 14C6.8 9.8 10.1 8 14 8C17.9 8 21.2 9.8 23.5 14C21.2 18.2 17.9 20 14 20C10.1 20 6.8 18.2 4.5 14Z" />
      <circle cx="14" cy="14" r="3.2" />
      <circle cx="14" cy="14" r="1" fill="currentColor" />
    </svg>
  );
}

function MicroscopeIcon({ className = "w-8 h-8" }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7.5 22.5H20.5" />
      <path d="M11 18.5H17" />
      <path d="M13.5 7.5L16.5 9L13.5 15L10.5 13.5L13.5 7.5Z" />
      <path d="M15.5 11.5C18 12.2 19.5 14.5 19.5 17.2C19.5 19.8 17.8 21.5 15.5 22.5" />
      <path d="M9.5 22.5V20.5" />
    </svg>
  );
}

const SPECIALTIES = [
  {
    title: "Multi-speciality Hospitals",
    image: hospitalBuildingImg,
    alt: "Modern multi-speciality hospital exterior",
    Icon: HospitalOutlineIcon,
  },
  {
    title: "Dental Clinics",
    image: dentalClinicImg,
    alt: "Modern dental clinic treatment room",
    Icon: ToothOutlineIcon,
  },
  {
    title: "Dermatology Clinics",
    image: dermatologyClinicImg,
    alt: "Minimalist dermatology clinic interior",
    Icon: DermatologyIcon,
  },
  {
    title: "IVF & Fertility Centres",
    image: ivfCentreImg,
    alt: "Modern IVF and fertility ultrasound room",
    Icon: FertilityIcon,
  },
  {
    title: "Eye Hospitals",
    image: eyeHospitalImg,
    alt: "Optometry and eye examination room",
    Icon: EyeOutlineIcon,
  },
  {
    title: "Diagnostic Centres",
    image: diagnosticCentreImg,
    alt: "Diagnostic laboratory test tubes",
    Icon: MicroscopeIcon,
  },
];

export function SpecialtiesSection() {
  return (
    <section id="specialties" className="bg-cream section-padding">
      <Container>
        {/* Centered Header */}
        <div className="mx-auto max-w-[700px] text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="h-[1px] w-10 bg-sage-muted/70" aria-hidden="true" />
            <span className="font-sans text-[11.5px] font-semibold uppercase tracking-[0.2em] text-forest">
              Who We Work With
            </span>
            <span className="h-[1px] w-10 bg-sage-muted/70" aria-hidden="true" />
          </div>

          <h2 className="mt-5 font-serif text-[34px] sm:text-[42px] lg:text-[46px] font-semibold leading-[1.14] tracking-[-0.015em] text-ink">
            Specialized Digital Marketing
            <br className="hidden sm:inline" /> for Healthcare Businesses.
          </h2>

          <p className="mt-4 mx-auto max-w-[520px] font-sans text-[15px] sm:text-[15.5px] leading-[1.6] text-ink/80">
            We understand that every healthcare speciality has different patient
            acquisition requirements.
          </p>
        </div>

        {/* 6 Specialty Cards */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:auto-rows-fr">
          {SPECIALTIES.map(({ title, image, alt, Icon }) => (
            <article
              key={title}
              className="group flex h-full flex-col justify-between overflow-hidden rounded-[12px] border border-sage-muted/25 bg-white/80 transition-all duration-200 hover:border-sage-muted/60 hover:shadow-sm"
            >
              <div className="flex flex-col items-center px-3.5 pt-6 pb-3 text-center">
                <Icon className="h-8 w-8 text-forest transition-transform duration-200 group-hover:scale-105" />
                <h3 className="mt-3 font-serif text-[15px] sm:text-[16px] font-semibold leading-[1.3] text-ink">
                  {title}
                </h3>
              </div>

              <div className="relative h-32 sm:h-36 w-full overflow-hidden">
                <img
                  src={image}
                  alt={alt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-white/95 via-white/40 to-transparent"
                />
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Tagline Strip */}
        <div className="mt-12 flex items-center gap-6">
          <span className="hidden sm:block h-[1px] flex-1 bg-sage-muted/35" aria-hidden="true" />
          <p className="font-serif italic text-[14.5px] sm:text-[15px] text-ink/80 text-center">
            Also serving orthopaedic clinics, speciality hospitals and independent
            healthcare professionals.
          </p>
          <span className="hidden sm:block h-[1px] flex-1 bg-sage-muted/35" aria-hidden="true" />
        </div>
      </Container>
    </section>
  );
}
