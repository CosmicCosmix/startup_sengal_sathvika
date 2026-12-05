import { ScrollReveal } from './ScrollReveal';
import { SectionLabel } from './SectionLabel';

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-8 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <ScrollReveal>
          <SectionLabel label="ABOUT" />
        </ScrollReveal>

        <div className="mt-5 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Headline */}
          <ScrollReveal delay={0.1} className="lg:col-span-6">
            <h2 className="font-sans text-[1.95rem] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#111111] sm:text-[2.5rem] lg:text-[2.7rem]">
              A 24-Hour Hackathon
              <br />
              for <span className="text-[#F36B16]">Dreamers, Builders</span>
              <br />
              and Problem Solvers.
            </h2>
          </ScrollReveal>

          {/* Right Editorial Paragraph */}
          <ScrollReveal delay={0.22} className="lg:col-span-6 lg:pl-6">
            <p className="max-w-[520px] font-sans text-[15.5px] font-medium leading-[1.7] text-[#1F1F1F] sm:text-[17px]">
              Startup Sengal is E-Cell&apos;s flagship hackathon that brings
              together bright minds from across SRM SEAD to ideate,
              innovate and create solutions for tomorrow — all in just 24 hours.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
