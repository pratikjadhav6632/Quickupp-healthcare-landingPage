import { useState } from "react";
import { Container } from "./ui/Container";
import doctorConsultImg from "../assets/doctor-consultation.jpg";

const FAQS = [
  {
    question: "Do you specialize in healthcare digital marketing?",
    answer:
      "Yes. We have over 5 years of healthcare marketing experience and have worked with 100+ hospitals and clinics.",
  },
  {
    question: "Can you generate patient enquiries through Google Ads?",
    answer:
      "We create targeted Google Ads campaigns to help hospitals and clinics reach people searching for relevant treatments and specialities.",
  },
  {
    question: "Do you work with individual speciality clinics?",
    answer:
      "Yes. We work with dental, dermatology, IVF, eye, orthopaedic and other speciality clinics, along with multi-speciality hospitals.",
  },
  {
    question: "Do you provide website and landing page development?",
    answer:
      "Yes. We develop healthcare websites and campaign-specific landing pages designed to improve the patient enquiry journey.",
  },
  {
    question: "Can you track how many enquiries convert into appointments?",
    answer:
      "Yes. We offer customised enquiry tracking and CRM solutions to help hospitals monitor leads, follow-ups and appointment status.",
  },
  {
    question: "Do you guarantee patient footfall?",
    answer:
      "We focus on building measurable digital marketing strategies and improving enquiry generation. Actual patient appointments depend on several factors, including demand, location, service offering and the hospital's follow-up process.",
  },
];

function ChevronIcon({ open }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
        open ? "rotate-180" : ""
      }`}
      aria-hidden="true"
    >
      <path d="M4 6L8 10L12 6" />
    </svg>
  );
}

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-cream section-padding">
      <Container>
        {/* Centered Header */}
        <div className="mx-auto max-w-[700px] text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="h-[1px] w-10 bg-sage-muted/70" aria-hidden="true" />
            <span className="font-sans text-[11.5px] font-semibold uppercase tracking-[0.2em] text-forest">
              Frequently Asked Questions
            </span>
            <span className="h-[1px] w-10 bg-sage-muted/70" aria-hidden="true" />
          </div>

          <h2 className="mt-5 font-serif text-[34px] sm:text-[42px] lg:text-[46px] font-semibold leading-[1.14] tracking-[-0.015em] text-ink">
            Have Questions? We&apos;ve Got Answers.
          </h2>

          <p className="mt-4 font-sans text-[15px] sm:text-[15.5px] leading-[1.6] text-ink/80">
            Everything you need to know about our healthcare digital marketing services.
          </p>
        </div>

        {/* Two-Column Consultation Photo + Interactive Accordion */}
        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Doctor Consultation Photo with subtle sage accent */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-start">
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute -left-5 top-1/3 h-44 w-16 rounded-full bg-sage-muted/35"
            />
            <div className="relative z-10 w-full max-w-[440px] aspect-[4/4.6] overflow-hidden rounded-[12px] bg-sage-tint shadow-sm">
              <img
                src={doctorConsultImg}
                alt="Doctor smiling during a patient consultation"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          {/* Right Column: Accordion */}
          <div className="lg:col-span-7 space-y-3">
            {FAQS.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={item.question}
                  className={`overflow-hidden rounded-[8px] border transition-colors duration-200 ${
                    isOpen
                      ? "border-forest/25 bg-white shadow-xs"
                      : "border-sage-muted/25 bg-white/75 hover:border-sage-muted/50"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors cursor-pointer ${
                      isOpen
                        ? "bg-forest text-cream"
                        : "bg-transparent text-ink"
                    }`}
                  >
                    <span className="font-serif text-[16px] sm:text-[17px] font-semibold leading-snug">
                      {item.question}
                    </span>
                    <ChevronIcon open={isOpen} />
                  </button>

                  {isOpen && (
                    <div className="px-5 py-4 font-sans text-[13.5px] sm:text-[14px] leading-[1.6] text-ink/85">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
