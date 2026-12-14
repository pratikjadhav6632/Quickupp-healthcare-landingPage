import { useState, useRef, useEffect } from "react";
import { Container } from "./ui/Container";
import { BrandLogo } from "./ui/BrandLogo";
import { Button } from "./ui/Button";

const MARKETING_SERVICES = [
  { label: "Google Ads for Healthcare", href: "#google-ads" },
  { label: "Medical & Clinic SEO", href: "#medical-seo" },
  { label: "Patient Lead Generation", href: "#lead-generation" },
  { label: "Hospital Brand Strategy", href: "#brand-strategy" },
];

const NAV_LINKS = [
  { label: "Home", href: "#home", active: true },
  { label: "Healthcare Marketing", href: "#services", hasDropdown: true },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function ArrowUpRightIcon({ className = "w-3.5 h-3.5" }) {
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
      <path d="M4.5 11.5L11.5 4.5" />
      <path d="M5.5 4.5H11.5V10.5" />
    </svg>
  );
}

function ChevronDownIcon({ className = "w-3.5 h-3.5" }) {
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
      <path d="M4 6L8 10L12 6" />
    </svg>
  );
}

export function Navbar({ onNavigateHome }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef(null);

  function handleNavClick() {
    setDropdownOpen(false);
    setMobileOpen(false);
    onNavigateHome?.();
  }

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-cream/95 backdrop-blur-xs border-b border-sage-muted/25">
      <Container>
        <div className="flex h-20 items-center justify-between gap-6">
          <div onClick={handleNavClick}>
            <BrandLogo />
          </div>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8 lg:gap-10">
            {NAV_LINKS.map((item) =>
              item.hasDropdown ? (
                <div key={item.label} className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    aria-expanded={dropdownOpen}
                    className="inline-flex items-center gap-1.5 text-[14px] font-normal text-ink/85 hover:text-ink transition-colors cursor-pointer py-1"
                  >
                    <span>{item.label}</span>
                    <ChevronDownIcon
                      className={`w-3.5 h-3.5 text-ink/70 transition-transform duration-200 ${
                        dropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {dropdownOpen && (
                    <div className="absolute left-0 top-full mt-3 w-60 rounded-[8px] border border-sage-muted/35 bg-cream p-2 shadow-lg">
                      {MARKETING_SERVICES.map((service) => (
                        <a
                          key={service.label}
                          href={service.href}
                          onClick={handleNavClick}
                          className="block rounded-[6px] px-3.5 py-2.5 text-[13.5px] text-ink/85 hover:bg-sage-tint hover:text-forest transition-colors"
                        >
                          {service.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={handleNavClick}
                  className={`text-[14px] transition-colors py-1 ${
                    item.active
                      ? "font-medium text-ink border-b-[1.5px] border-forest"
                      : "font-normal text-ink/85 hover:text-ink"
                  }`}
                >
                  {item.label}
                </a>
              )
            )}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center">
            <Button variant="outline" href="#schedule-call" onClick={handleNavClick}>
              <span>Schedule a Call</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center rounded-[5px] border border-sage-muted/50 p-2 text-ink hover:bg-sage-tint transition-colors"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-sage-muted/25 py-4 space-y-3">
            {NAV_LINKS.map((item) => (
              <div key={item.label}>
                <a
                  href={item.href}
                  onClick={handleNavClick}
                  className={`block py-2 text-[15px] ${
                    item.active ? "font-medium text-forest" : "text-ink/85"
                  }`}
                >
                  {item.label}
                </a>
                {item.hasDropdown && (
                  <div className="pl-4 mt-1 space-y-1.5 border-l border-sage-muted/40">
                    {MARKETING_SERVICES.map((service) => (
                      <a
                        key={service.label}
                        href={service.href}
                        onClick={handleNavClick}
                        className="block py-1 text-[13.5px] text-ink-muted hover:text-forest"
                      >
                        {service.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-2">
              <Button variant="outline" href="#schedule-call" onClick={handleNavClick} className="w-full">
                <span>Schedule a Call</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}
