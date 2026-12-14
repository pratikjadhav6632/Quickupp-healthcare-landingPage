import { useEffect } from "react";
import { LEGAL_POLICIES } from "../data/legalPolicies";

const POLICY_TABS = [
  { id: "privacy", label: "Privacy Policy" },
  { id: "terms", label: "Terms & Conditions" },
  { id: "cookies", label: "Cookie Policy" },
];

export function LegalModal({ activePolicyId, onSelectPolicy, onClose }) {
  useEffect(() => {
    if (!activePolicyId) return;
    function handleKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activePolicyId, onClose]);

  if (!activePolicyId || !LEGAL_POLICIES[activePolicyId]) return null;

  const policy = LEGAL_POLICIES[activePolicyId];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[85vh] w-full max-w-[780px] flex-col overflow-hidden rounded-[14px] border border-sage-muted/35 bg-cream shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-sage-muted/25 bg-forest px-6 py-4 text-cream">
          <div>
            <h2 id="legal-modal-title" className="font-serif text-[22px] font-semibold">
              {policy.title}
            </h2>
            <p className="mt-0.5 font-sans text-[12px] text-cream/75">
              Effective Date: {policy.effectiveDate} &middot; Last Updated: {policy.lastUpdated}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal document"
            className="flex h-8 w-8 items-center justify-center rounded-[6px] text-cream/80 transition-colors hover:bg-cream/15 hover:text-cream cursor-pointer"
          >
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
              <path strokeLinecap="round" d="M5 5L15 15M15 5L5 15" />
            </svg>
          </button>
        </div>

        {/* Policy Switcher Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-sage-muted/25 bg-white/60 px-6 py-3">
          {POLICY_TABS.map((tab) => {
            const active = tab.id === activePolicyId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectPolicy(tab.id)}
                className={`rounded-[6px] px-3.5 py-1.5 font-sans text-[12.5px] font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-forest text-cream"
                    : "bg-sage-tint/70 text-ink hover:bg-sage-tint hover:text-forest"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-6 py-6 space-y-6">
          {policy.sections.map((section) => (
            <section key={section.heading} className="space-y-2.5">
              <h3 className="font-serif text-[18px] font-semibold text-ink">
                {section.heading}
              </h3>

              {section.paragraphs?.map((text, idx) => (
                <p key={idx} className="font-sans text-[13.5px] leading-[1.65] text-ink/85">
                  {text}
                </p>
              ))}

              {section.bullets && (
                <ul className="list-disc pl-5 space-y-1.5 font-sans text-[13.5px] leading-[1.55] text-ink/85">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}

              {section.subheadings?.map((sub) => (
                <div key={sub.title} className="mt-3 space-y-1.5">
                  <h4 className="font-sans text-[13.5px] font-semibold text-forest">
                    {sub.title}
                  </h4>
                  <ul className="list-disc pl-5 space-y-1 font-sans text-[13px] leading-[1.55] text-ink/85">
                    {sub.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
