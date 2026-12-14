import { Container } from "./ui/Container";
import { LEGAL_POLICIES } from "../data/legalPolicies";

function ArrowLeftIcon({ className = "w-4 h-4" }) {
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
      <path d="M12.5 8H3.5" />
      <path d="M7.5 4L3.5 8L7.5 12" />
    </svg>
  );
}

export function LegalPage({
  policyId,
  onBackToHome,
  onOpenCookieSettings,
}) {
  const policy = LEGAL_POLICIES[policyId] || LEGAL_POLICIES.privacy;

  return (
    <section className="bg-cream py-10 sm:py-14 lg:py-16">
      <Container>
        <div>
          {/* Top Back to Home */}
          <div className="border-b border-sage-muted/25 pb-5">
            <button
              type="button"
              onClick={onBackToHome}
              className="inline-flex items-center gap-2 font-sans text-[13.5px] font-medium text-forest transition-colors hover:text-ink cursor-pointer"
            >
              <ArrowLeftIcon className="h-4 w-4" />
              <span>Back to Home</span>
            </button>
          </div>

          {/* Editorial Page Header */}
          <div className="mt-8">
            <div className="flex items-center gap-3.5">
              <span className="h-[1px] w-8 bg-sage-muted/70" aria-hidden="true" />
              <span className="font-sans text-[11.5px] font-semibold uppercase tracking-[0.2em] text-forest">
                Legal &amp; Compliance
              </span>
            </div>

            <h1 className="mt-4 font-serif text-[36px] sm:text-[44px] lg:text-[48px] font-semibold leading-[1.12] tracking-[-0.015em] text-ink">
              {policy.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-sans text-[13px] text-ink-muted">
                <span>
                  <strong className="font-semibold text-ink">Effective Date:</strong>{" "}
                  {policy.effectiveDate}
                </span>
                <span aria-hidden="true">&middot;</span>
                <span>
                  <strong className="font-semibold text-ink">Last Updated:</strong>{" "}
                  {policy.lastUpdated}
                </span>
                <span aria-hidden="true">&middot;</span>
                <span>Quickupp Softech Pvt Ltd</span>
              </div>

              {policy.id === "cookies" && onOpenCookieSettings && (
                <button
                  type="button"
                  onClick={onOpenCookieSettings}
                  className="rounded-[7px] bg-forest px-4 py-2 font-sans text-[13px] font-semibold text-cream transition-colors hover:bg-forest-hover cursor-pointer"
                >
                  Manage Cookie Preferences
                </button>
              )}
            </div>
          </div>

          {/* Single-Column Policy Document */}
          <div className="mt-8 rounded-[12px] border border-sage-muted/25 bg-[#FAF9F5] p-6 sm:p-10 space-y-8">
            {policy.sections.map((section, idx) => (
              <article
                key={section.heading}
                className={`space-y-3 ${
                  idx > 0 ? "border-t border-sage-muted/20 pt-7" : ""
                }`}
              >
                <h2 className="font-serif text-[21px] sm:text-[23px] font-semibold text-ink">
                  {section.heading}
                </h2>

                {section.paragraphs?.map((text, pIdx) => (
                  <p
                    key={pIdx}
                    className="font-sans text-[14.5px] leading-[1.7] text-ink/85"
                  >
                    {text}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="list-disc pl-5 space-y-2 font-sans text-[14px] leading-[1.6] text-ink/85">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}

                {section.subheadings?.map((sub) => (
                  <div
                    key={sub.title}
                    className="mt-4 rounded-[8px] border border-sage-muted/20 bg-white/75 p-4 sm:p-5 space-y-2"
                  >
                    <h3 className="font-sans text-[14px] font-semibold text-forest">
                      {sub.title}
                    </h3>
                    <ul className="list-disc pl-5 space-y-1.5 font-sans text-[13.5px] leading-[1.6] text-ink/85">
                      {sub.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
