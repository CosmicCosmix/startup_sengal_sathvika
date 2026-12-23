import { ArrowRight, Calendar, MapPin, ExternalLink } from "lucide-react";
import { DEVFOLIO_URL } from "../data/hackathonData";
import { ScrollReveal } from "./ScrollReveal";

const CAMPUS_IMAGE_SRC = "/assets/images/srm-campus-hero.webp";

function FourPointSparkle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M50 0C52.5 34 66 47.5 100 50C66 52.5 52.5 66 50 100C47.5 66 34 52.5 0 50C34 47.5 47.5 34 50 0Z"
        fill="#F36B16"
      />
    </svg>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Subtle low-opacity concentric circular arcs behind hero content */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 720"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute -top-12 right-[12%] z-0 hidden h-[680px] w-[760px] lg:block"
      >
        <circle
          cx="430"
          cy="340"
          r="210"
          stroke="#C8B9AE"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        <circle
          cx="430"
          cy="340"
          r="325"
          stroke="#C8B9AE"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
      </svg>

      {/* Warm radial peach-orange atmospheric glow positioned behind the right-side building */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 right-0 z-0 h-[560px] w-[64%] opacity-95"
        style={{
          background:
            "radial-gradient(ellipse 68% 66% at 88% 22%, rgba(243, 107, 22, 0.30) 0%, rgba(255, 188, 145, 0.24) 38%, rgba(255, 250, 247, 0) 75%)",
        }}
      />

      {/* Desktop Right-Half Campus Building Composition (absolute, seamless left blend) */}
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-[58%] lg:block xl:w-[56%]">
        {/* Subtle vibrant orange four-point sparkle positioned cleanly in open sky upper-left of building */}
        <FourPointSparkle className="absolute left-[14%] top-[4%] z-20 h-14 w-14 xl:left-[15%] xl:top-[5%] xl:h-16 xl:w-16" />

        {/* Subtle warm sunlight halo behind the building facade */}
        <div
          aria-hidden="true"
          className="absolute bottom-[6%] right-[4%] z-0 h-[78%] w-[82%] rounded-full"
          style={{
            background:
              "radial-gradient(circle at 60% 42%, rgba(255, 178, 128, 0.24) 0%, rgba(255, 225, 206, 0.14) 48%, rgba(255, 250, 247, 0) 76%)",
          }}
        />

        {/* Actual SRM IST Ramapuram Campus Building Cutout blended seamlessly into ivory */}
        <div className="hero-building-clip absolute inset-x-0 bottom-0 top-[15%] z-10 overflow-hidden">
          <img
            src={CAMPUS_IMAGE_SRC}
            alt="SRM IST Ramapuram Campus Main Building"
            className="hero-building-mask h-full w-full translate-x-[4%] scale-[1.06] object-cover object-[28%_bottom]"
            decoding="async"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FFFAF7] via-[#FFFAF7]/55 to-transparent"
          />
        </div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-20 mx-auto max-w-[1240px] px-5 pb-12 pt-10 sm:px-8 sm:pt-14 lg:min-h-[630px] lg:px-10 lg:pb-24 lg:pt-16">
        <div className="max-w-[500px] lg:max-w-[490px]">
          {/* Small Kicker Label */}
          <div className="flex items-center gap-2.5">
            <FourPointSparkle className="h-5 w-5 shrink-0" />
            <span className="font-mono text-[12px] font-bold uppercase tracking-[0.15em] text-[#111111] sm:text-[13px]">
              A 24-HOUR HACKATHON
            </span>
          </div>

          {/* Main Display Heading */}
          <ScrollReveal delay={0.05}>
            <h1 className="mt-4 font-sans text-[clamp(2.75rem,12vw,3.5rem)] font-extrabold leading-[0.94] tracking-[-0.035em] sm:text-[4.75rem] lg:text-[5.5rem]">
              <span className="block text-[#0A0A0A]">Startup</span>
              <span className="block text-[#F36B16]">Sengal</span>
              <span className="block text-[#0A0A0A]">2027</span>
            </h1>

            {/* Editorial Italic Tagline */}
            <p className="mt-5 font-serif text-[1.45rem] italic leading-snug text-[#111111] sm:text-[1.75rem]">
              Innovate. Build. Lead.
            </p>
          </ScrollReveal>

          {/* Hairline Divider */}
          <div className="my-5 h-px w-full max-w-[395px] bg-[#E5DBD3]" />

          {/* Supporting Description */}
          <ScrollReveal delay={0.14}>
            <p className="max-w-[405px] font-sans text-[15.5px] font-medium leading-[1.6] text-[#1D1D1D] sm:text-[16.5px]">
              A 24-hour hackathon exclusively for SRM IST SEAD, for the students
              of Chennai Ramapuram campus, where ideas turn into impact.
            </p>
          </ScrollReveal>

          {/* Event Details Metadata Row */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-[13.5px] font-semibold text-[#111111] sm:text-[14px]">
            <div className="flex items-center gap-2 whitespace-nowrap">
              <Calendar
                className="h-[18px] w-[18px] shrink-0 text-[#111111]"
                strokeWidth={2}
              />
              <span>First Week of January</span>
            </div>
            <span
              className="hidden h-5 w-px bg-[#CFC4BC] sm:inline-block"
              aria-hidden="true"
            />
            <div className="flex items-center gap-1.5 whitespace-nowrap">
              <MapPin
                className="h-[19px] w-[19px] shrink-0 fill-[#111111] text-[#FFFAF7]"
                strokeWidth={1.75}
              />
              <span>Geetham Auditorium</span>
            </div>
          </div>

          {/* Column 3: Devfolio External Link */}
          <div className="mt-8">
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
      </div>

      {/* Mobile & Tablet Blended Campus Photo Composition */}
      <div className="relative mt-2 block h-[280px] w-full overflow-hidden sm:mt-4 sm:h-[380px] lg:hidden">
        {/* Warm radial peach-orange glow behind the building */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(circle at 60% 50%, rgba(243, 107, 22, 0.46) 0%, rgba(255, 158, 92, 0.36) 34%, rgba(255, 210, 178, 0.22) 58%, rgba(255, 250, 247, 0) 80%)",
          }}
        />

        {/* Concentric circular arcs echoing desktop hero aesthetic */}
        <svg
          aria-hidden="true"
          viewBox="0 0 420 340"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        >
          <circle
            cx="225"
            cy="185"
            r="105"
            stroke="#B8A394"
            strokeOpacity="0.65"
            strokeWidth="1.25"
          />
          <circle
            cx="225"
            cy="185"
            r="160"
            stroke="#B8A394"
            strokeOpacity="0.48"
            strokeWidth="1.25"
          />
        </svg>

        <FourPointSparkle className="absolute left-[13%] top-[6%] z-20 h-9 w-9 sm:left-[16%] sm:top-[5%] sm:h-12 sm:w-12" />

        <div className="hero-building-clip absolute inset-x-0 bottom-0 top-6 z-10 overflow-hidden sm:top-8">
          <img
            src={CAMPUS_IMAGE_SRC}
            alt="SRM IST Ramapuram Campus Main Building"
            className="hero-building-mask h-full w-full object-cover object-[center_bottom]"
            decoding="async"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#FFFAF7] via-[#FFFAF7]/60 to-transparent sm:h-20"
          />
        </div>
      </div>
    </section>
  );
}
