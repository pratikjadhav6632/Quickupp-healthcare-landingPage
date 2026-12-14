import { useState } from "react";

/**
 * Cookie Consent Banner & Preferences Drawer aligned with Quickupp Softech's
 * Cookie Policy (Accept All, Reject Non-Essential, Customize Analytics/Advertising).
 */
export function CookieConsentBanner({
  isOpen,
  preferences,
  onSavePreferences,
  onOpenCookiePolicy,
  onClose,
}) {
  const [showCustomize, setShowCustomize] = useState(false);
  const [analytics, setAnalytics] = useState(preferences.analytics);
  const [advertising, setAdvertising] = useState(preferences.advertising);

  if (!isOpen) return null;

  function handleAcceptAll() {
    onSavePreferences({ necessary: true, analytics: true, advertising: true });
  }

  function handleRejectNonEssential() {
    onSavePreferences({ necessary: true, analytics: false, advertising: false });
  }

  function handleSaveCustom() {
    onSavePreferences({ necessary: true, analytics, advertising });
  }

  return (
    <aside
      aria-label="Cookie Consent"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-[920px] rounded-[12px] border border-sage-muted/40 bg-cream p-5 sm:p-6 shadow-2xl"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-[560px]">
          <div className="flex items-center gap-2">

            <h3 className="font-serif text-[17px] font-semibold text-ink">
              We Value Your Privacy
            </h3>
          </div>
          <p className="mt-1.5 font-sans text-[12.5px] leading-[1.55] text-ink/80">
            We use strictly necessary cookies for site functionality and optional
            analytics &amp; advertising cookies to measure campaign performance.{" "}
            <button
              type="button"
              onClick={onOpenCookiePolicy}
              className="font-semibold text-forest underline underline-offset-2 cursor-pointer"
            >
              Read Cookie Policy
            </button>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowCustomize((prev) => !prev)}
            className="rounded-[6px] border border-sage-muted/60 bg-white px-3.5 py-2 font-sans text-[12.5px] font-medium text-ink transition-colors hover:border-forest hover:text-forest cursor-pointer"
          >
            {showCustomize ? "Hide Preferences" : "Customize"}
          </button>

          <button
            type="button"
            onClick={handleRejectNonEssential}
            className="rounded-[6px] border border-sage-muted/60 bg-sage-tint/60 px-3.5 py-2 font-sans text-[12.5px] font-medium text-ink transition-colors hover:bg-sage-tint cursor-pointer"
          >
            Reject Non-Essential
          </button>

          <button
            type="button"
            onClick={handleAcceptAll}
            className="rounded-[6px] bg-forest px-4 py-2 font-sans text-[12.5px] font-semibold text-cream transition-colors hover:bg-forest-hover cursor-pointer"
          >
            Accept All
          </button>
        </div>
      </div>

      {showCustomize && (
        <div className="mt-5 border-t border-sage-muted/25 pt-4 space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {/* Strictly Necessary */}
            <div className="rounded-[8px] border border-sage-muted/25 bg-white/70 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-sans text-[13px] font-semibold text-ink">
                  Strictly Necessary
                </span>
                <span className="rounded-full bg-sage-tint px-2 py-0.5 font-sans text-[10.5px] font-semibold text-forest">
                  Always Active
                </span>
              </div>
              <p className="mt-1 font-sans text-[11.5px] leading-[1.45] text-ink-muted">
                Essential for navigation, security, and form functionality.
              </p>
            </div>

            {/* Analytics & Performance */}
            <label className="flex flex-col justify-between rounded-[8px] border border-sage-muted/25 bg-white/70 p-3.5 cursor-pointer">
              <div className="flex items-center justify-between gap-2">
                <span className="font-sans text-[13px] font-semibold text-ink">
                  Analytics &amp; Performance
                </span>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="h-4 w-4 accent-forest cursor-pointer"
                />
              </div>
              <p className="mt-1 font-sans text-[11.5px] leading-[1.45] text-ink-muted">
                Google Analytics 4 insights to improve user experience.
              </p>
            </label>

            {/* Advertising & Marketing */}
            <label className="flex flex-col justify-between rounded-[8px] border border-sage-muted/25 bg-white/70 p-3.5 cursor-pointer">
              <div className="flex items-center justify-between gap-2">
                <span className="font-sans text-[13px] font-semibold text-ink">
                  Advertising &amp; Marketing
                </span>
                <input
                  type="checkbox"
                  checked={advertising}
                  onChange={(e) => setAdvertising(e.target.checked)}
                  className="h-4 w-4 accent-forest cursor-pointer"
                />
              </div>
              <p className="mt-1 font-sans text-[11.5px] leading-[1.45] text-ink-muted">
                Google Ads &amp; Meta Pixel conversion measurement.
              </p>
            </label>
          </div>

          <div className="flex items-center justify-end gap-3 pt-1">
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="font-sans text-[12.5px] text-ink-muted hover:text-ink cursor-pointer"
              >
                Cancel
              </button>
            )}
            <button
              type="button"
              onClick={handleSaveCustom}
              className="rounded-[6px] bg-forest px-4 py-2 font-sans text-[12.5px] font-semibold text-cream transition-colors hover:bg-forest-hover cursor-pointer"
            >
              Save Preferences
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
