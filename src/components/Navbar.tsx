import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { DEVFOLIO_URL, NAV_LINKS } from "../data/hackathonData";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="relative z-30 border-b border-[#E8DFD8]/75">
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-3 px-4 sm:h-[88px] sm:gap-4 sm:px-8 lg:px-10">
        {/* Left: Official Logos Lockup */}
        <a
          href="#"
          aria-label="Startup Sengal — SRM e-Cell, R Shivakumar Research Foundation, SRM SEAD"
          className="flex min-w-0 shrink items-center gap-1.5 sm:gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F36B16]"
        >
          <img
            src="/assets/images/logo-ecell.png?v=2"
            alt="SRM e-Cell logo"
            className="h-5 w-auto shrink-0 object-contain sm:h-9 xl:h-10"
          />
          <span
            className="h-5 w-[1.5px] shrink-0 bg-[#1F1F1F]/80 sm:h-7 xl:h-8"
            aria-hidden="true"
          />
          <img
            src="/assets/images/logo-rsrif.png"
            alt="R Shivakumar Research and Innovation Foundation logo"
            className="h-5 w-auto shrink-0 object-contain sm:h-9 xl:h-10"
          />
          <span
            className="h-5 w-[1.5px] shrink-0 bg-[#1F1F1F]/80 sm:h-7 xl:h-8"
            aria-hidden="true"
          />
          <img
            src="/assets/images/logo-sead.png"
            alt="SRM SEAD logo"
            className="h-6 w-auto shrink-0 object-contain sm:h-10 xl:h-11"
          />
          <span
            className="h-5 w-[1.5px] shrink-0 bg-[#1F1F1F]/80 sm:h-7 xl:h-8"
            aria-hidden="true"
          />
          <img
            src="/assets/images/logo-sengal.png?v=2"
            alt="Startup Sengal event logo"
            className="h-7 w-auto shrink-0 object-contain sm:h-12 xl:h-14"
          />
        </a>

        {/* Centre: Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 xl:flex xl:gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[13.5px] font-semibold text-[#111111] transition-colors duration-150 hover:text-[#F36B16] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F36B16]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Primary Register CTA + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <div
            className="apply-button"
            data-hackathon-slug="startup-sengal-2026"
            data-button-theme="dark-inverted"
            style={{ height: "44px", width: "312px" }}
          ></div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5DAD2] bg-[#FFFAF7]/80 text-[#111111] transition-colors hover:border-[#F36B16] hover:text-[#F36B16] xl:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E8DFD8] bg-[#FFFAF7]/98 px-5 py-5 backdrop-blur-sm xl:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-[15px] font-semibold text-[#111111] transition-colors hover:text-[#F36B16]"
              >
                {link.label}
              </a>
            ))}
            <div
              className="apply-button"
              data-hackathon-slug="startup-sengal-2026"
              data-button-theme="light"
              style={{ height: "44px", width: "312px" }}
            ></div>
          </nav>
        </div>
      )}
    </header>
  );
}
