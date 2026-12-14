import { useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { StatsBar } from "./components/StatsBar";
import { ChallengeSection } from "./components/ChallengeSection";
import { SolutionsSection } from "./components/SolutionsSection";
import { SpecialtiesSection } from "./components/SpecialtiesSection";
import { StrategicApproachSection } from "./components/StrategicApproachSection";
import { WhyQuickuppSection } from "./components/WhyQuickuppSection";
import { ClientsSection } from "./components/ClientsSection";
import { GrowthAuditSection } from "./components/GrowthAuditSection";
import { AuditFormSection } from "./components/AuditFormSection";
import { FaqSection } from "./components/FaqSection";
import { FooterSection } from "./components/FooterSection";
import { LegalPage } from "./components/LegalPage";
import { CookieConsentBanner } from "./components/CookieConsentBanner";

const COOKIE_STORAGE_KEY = "quickupp_cookie_consent";

const LEGAL_PATHS = {
  privacy: "/privacy-policy",
  terms: "/terms-and-conditions",
  cookies: "/cookie-policy",
};

function getPageFromPath(pathname) {
  if (pathname === LEGAL_PATHS.privacy) return "privacy";
  if (pathname === LEGAL_PATHS.terms) return "terms";
  if (pathname === LEGAL_PATHS.cookies) return "cookies";
  return "home";
}

function getInitialCookieState() {
  try {
    const saved = localStorage.getItem(COOKIE_STORAGE_KEY);
    if (saved) {
      return { showBanner: false, preferences: JSON.parse(saved) };
    }
  } catch {
    // Ignore storage access errors
  }
  return {
    showBanner: true,
    preferences: { necessary: true, analytics: true, advertising: true },
  };
}

export function App() {
  const initialCookies = getInitialCookieState();
  const [activePage, setActivePage] = useState(() =>
    getPageFromPath(window.location.pathname)
  );
  const [showCookieBanner, setShowCookieBanner] = useState(initialCookies.showBanner);
  const [cookiePreferences, setCookiePreferences] = useState(initialCookies.preferences);

  useEffect(() => {
    function handlePopState() {
      setActivePage(getPageFromPath(window.location.pathname));
    }
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  function navigateToPage(pageId) {
    const targetPath = LEGAL_PATHS[pageId] || "/";
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, "", targetPath);
    }
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleNavigateHome() {
    if (activePage !== "home") {
      if (window.location.pathname !== "/") {
        window.history.pushState({}, "", "/");
      }
      setActivePage("home");
    }
  }

  function handleSaveCookiePreferences(nextPrefs) {
    setCookiePreferences(nextPrefs);
    setShowCookieBanner(false);
    try {
      localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(nextPrefs));
    } catch {
      // Ignore storage access errors
    }
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-cream text-ink font-sans">
      <Navbar onNavigateHome={handleNavigateHome} />

      <main>
        {activePage === "home" ? (
          <>
            {/* Section 1: Hero */}
            <Hero />
            {/* Section 2: Trust & Credibility Bar */}
            <StatsBar />
            {/* Section 3: Problem Identification */}
            <ChallengeSection />
            {/* Section 4: Healthcare Marketing Solutions */}
            <SolutionsSection />
            {/* Section 5: Who We Work With */}
            <SpecialtiesSection />
            {/* Section 6: Strategic Approach */}
            <StrategicApproachSection />
            {/* Section 7: Why Quickupp Softech */}
            <WhyQuickuppSection />
            {/* Section 8: Our Clients */}
            <ClientsSection />
            {/* Section 9: Lead Generation CTA */}
            <GrowthAuditSection />
            {/* Section 10: Lead Form */}
            <AuditFormSection />
            {/* Section 11: FAQs */}
            <FaqSection />
          </>
        ) : (
          <LegalPage
            policyId={activePage}
            onSelectPolicy={navigateToPage}
            onBackToHome={() => navigateToPage("home")}
            onOpenCookieSettings={() => setShowCookieBanner(true)}
          />
        )}
      </main>

      {/* Section 12: Final CTA + Footer */}
      <FooterSection
        onOpenLegal={navigateToPage}
        onOpenCookieSettings={() => setShowCookieBanner(true)}
      />

      {/* Cookie Consent Banner & Preferences */}
      <CookieConsentBanner
        isOpen={showCookieBanner}
        preferences={cookiePreferences}
        onSavePreferences={handleSaveCookiePreferences}
        onOpenCookiePolicy={() => navigateToPage("cookies")}
        onClose={() => setShowCookieBanner(false)}
      />
    </div>
  );
}

export default App;
