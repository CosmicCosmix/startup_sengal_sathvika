import { INCUBATION_HIGHLIGHT, REWARDS, THEMES } from '../data/hackathonData';
import { ScrollReveal } from './ScrollReveal';
import { SectionLabel } from './SectionLabel';

export function ThemesRewardsSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-0">
          {/* Left Column: Themes */}
          <div
            id="themes"
            className="scroll-mt-8 lg:col-span-6 lg:border-r lg:border-[#E5DBD3] lg:pr-12 xl:pr-14"
          >
            <ScrollReveal>
              <SectionLabel label="THEMES" />

              <h2 className="mt-4 font-sans text-[1.95rem] font-extrabold leading-tight tracking-[-0.025em] text-[#111111] sm:text-[2.4rem] lg:text-[2.6rem]">
                Themes
              </h2>

              <p className="mt-3 max-w-[390px] text-[15px] font-medium leading-[1.55] text-[#262423] sm:text-[16px]">
                Explore ideas across diverse domains and build for a better
                tomorrow.
              </p>
            </ScrollReveal>

            {/* 3x2 Domain Grid */}
            <ScrollReveal delay={0.12} className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4">
              {THEMES.map((theme) => (
                <div
                  key={theme}
                  className="flex min-h-[46px] items-center justify-center rounded-[14px] bg-[#EFEBE7] px-4 py-2.5 text-center text-[13.5px] font-bold text-[#141414] transition-colors duration-150 hover:bg-[#FFE1CE] sm:text-[14px]"
                >
                  {theme}
                </div>
              ))}
            </ScrollReveal>
          </div>

          {/* Right Column: Rewards */}
          <div
            id="rewards"
            className="scroll-mt-8 lg:col-span-6 lg:pl-12 xl:pl-14"
          >
            <ScrollReveal delay={0.08}>
              <SectionLabel label="REWARDS" />

              <h2 className="mt-4 font-sans text-[1.95rem] font-extrabold leading-tight tracking-[-0.025em] text-[#111111] sm:text-[2.4rem] lg:text-[2.6rem]">
                Rewards
              </h2>

              <p className="mt-3 text-[15px] font-medium leading-[1.55] text-[#262423] sm:text-[16px]">
                Exciting prizes await the top teams!
              </p>
            </ScrollReveal>

            {/* 3 Trophy Cards */}
            <ScrollReveal delay={0.18} className="mt-7 grid grid-cols-3 gap-2.5 sm:gap-5">
              {REWARDS.map((reward) => (
                <div
                  key={reward.label}
                  className="flex flex-col items-center justify-center rounded-[14px] bg-[#FEE4D0] px-2 py-4 text-center sm:rounded-[16px] sm:px-5 sm:py-6"
                >
                  <img
                    src={reward.image}
                    alt={reward.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-[52px] w-auto object-contain sm:h-[74px]"
                  />
                  <span className="mt-2.5 font-sans text-[12.5px] font-bold text-[#111111] sm:mt-3 sm:text-[15px]">
                    {reward.label}
                  </span>
                  <span className="mt-1 font-sans text-[14px] font-extrabold text-[#F36B16] sm:text-[18px]">
                    {reward.amount}
                  </span>
                </div>
              ))}
            </ScrollReveal>

            {/* Incubation Highlight */}
            <ScrollReveal delay={0.24} className="mt-4 sm:mt-5">
              <div className="rounded-[14px] border border-[#E8DFD8] bg-[#EFEBE7]/75 px-4 py-3.5 sm:px-5">
                <p className="text-[13.5px] font-semibold leading-snug text-[#111111] sm:text-[14.5px]">
                  {INCUBATION_HIGHLIGHT}
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
