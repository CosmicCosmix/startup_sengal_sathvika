import { ExternalLink, Instagram, Linkedin, Mail, Youtube } from 'lucide-react';
import { DEVFOLIO_URL, SOCIAL_LINKS } from '../data/hackathonData';
import { ScrollReveal } from './ScrollReveal';

function XBrandIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function FooterSection() {
  return (
    <footer
      id="contact"
      className="footer-glow-bg relative scroll-mt-8 overflow-hidden border-t border-[#E6DDD6]"
    >
      {/* Soft, wide-radius organic orange corner glow with no hard edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 z-0 h-[340px] w-[420px] sm:h-[420px] sm:w-[540px]"
        style={{
          background:
            'radial-gradient(ellipse 85% 85% at 100% 100%, rgba(243, 107, 22, 0.78) 0%, rgba(255, 150, 80, 0.45) 36%, rgba(255, 225, 206, 0.18) 64%, rgba(255, 250, 247, 0) 92%)',
        }}
      />

      {/* Main 3-Column Footer Band */}
      <ScrollReveal className="relative z-10 mx-auto max-w-[1240px] px-5 py-12 sm:px-8 lg:px-10 lg:py-14">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-0">
          {/* Column 1: Contact Us */}
          <div className="min-w-0 md:col-span-4 md:border-r md:border-[#E5DBD3] md:pr-8">
            <h2 className="font-sans text-[19px] font-extrabold text-[#111111]">
              Contact Us
            </h2>
            <p className="mt-1 text-[12.5px] font-medium text-[#44403D]">
              Got questions? Reach out to us!
            </p>

            <div className="mt-5 space-y-2.5 text-[14px] font-medium text-[#1A1A1A]">
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                className="flex w-fit max-w-full items-center gap-2.5 break-all transition-colors hover:text-[#F36B16]"
              >
                <Mail className="h-[18px] w-[18px] shrink-0 text-[#111111]" strokeWidth={1.9} />
                <span>{SOCIAL_LINKS.email}</span>
              </a>
              <a
                href={SOCIAL_LINKS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-fit items-center gap-2.5 transition-colors hover:text-[#F36B16]"
              >
                <Instagram className="h-[18px] w-[18px] shrink-0 text-[#111111]" strokeWidth={1.9} />
                <span>{SOCIAL_LINKS.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Follow Us */}
          <div className="md:col-span-4 md:border-r md:border-[#E5DBD3] md:px-10">
            <h2 className="font-sans text-[19px] font-extrabold text-[#111111]">
              Follow Us
            </h2>

            <div className="mt-5 flex items-center gap-4">
              <a
                href={SOCIAL_LINKS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow SRM E-Cell on Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#111111] text-[#FFFAF7] transition-colors duration-150 hover:bg-[#F36B16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F36B16]"
              >
                <Instagram className="h-[18px] w-[18px]" strokeWidth={2} />
              </a>

              <a
                href={SOCIAL_LINKS.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow SRM E-Cell on LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#111111] text-[#FFFAF7] transition-colors duration-150 hover:bg-[#F36B16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F36B16]"
              >
                <Linkedin className="h-[18px] w-[18px]" strokeWidth={2} />
              </a>

              <a
                href={SOCIAL_LINKS.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow SRM E-Cell on YouTube"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#111111] text-[#FFFAF7] transition-colors duration-150 hover:bg-[#F36B16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F36B16]"
              >
                <Youtube className="h-[18px] w-[18px]" strokeWidth={2} />
              </a>

              <a
                href={SOCIAL_LINKS.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow SRM E-Cell on X"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#111111] text-[#FFFAF7] transition-colors duration-150 hover:bg-[#F36B16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F36B16]"
              >
                <XBrandIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 3: Devfolio External Link */}
          <div className="flex md:col-span-4 md:justify-end md:pl-8">
            <a
              href={DEVFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-[#594E47] bg-[#FFFAF7]/70 px-7 py-3.5 text-[14.5px] font-bold text-[#111111] transition-colors duration-150 hover:border-[#F36B16] hover:bg-[#F36B16] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F36B16]"
            >
              <ExternalLink className="h-4 w-4 shrink-0" strokeWidth={2.2} />
              <span>Visit Devfolio Page</span>
            </a>
          </div>
        </div>
      </ScrollReveal>

      {/* Bottom Copyright Line */}
      <div className="border-t border-[#E6DDD6]/90">
        <div className="relative z-10 mx-auto max-w-[1240px] px-5 py-5 text-center sm:px-8 lg:px-10">
          <p className="text-[12.5px] font-medium text-[#2E2A28]">
            &copy; 2026 Startup Sengal | SRM SEAD, SRM IST – Ramapuram. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
