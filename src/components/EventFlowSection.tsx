import { EVENT_STAGES } from '../data/hackathonData';
import { ScrollReveal } from './ScrollReveal';
import { SectionLabel } from './SectionLabel';

function LightbulbEditorialIllustration() {
  return (
    <svg
      viewBox="0 0 160 155"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[118px] w-[124px] sm:h-[132px] sm:w-[138px]"
      aria-hidden="true"
    >
      {/* Radiating rays */}
      <line x1="80" y1="10" x2="80" y2="23" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="36" y1="26" x2="46" y2="36" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="124" y1="26" x2="114" y2="36" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="21" y1="68" x2="35" y2="68" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="125" y1="68" x2="139" y2="68" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />

      {/* Bulb outer glass silhouette */}
      <path
        d="M80 35C60.1177 35 44 51.1177 44 71C44 83.7 50.6 94.8 60.5 101.2C63.6 103.2 65.5 106.5 65.5 110.2V114C65.5 116.2 67.3 118 69.5 118H90.5C92.7 118 94.5 116.2 94.5 114V110.2C94.5 106.5 96.4 103.2 99.5 101.2C109.4 94.8 116 83.7 116 71C116 51.1177 99.8823 35 80 35Z"
        stroke="#111111"
        strokeWidth="2.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Inner glass highlight curve */}
      <path
        d="M55 69C55 56.8 64.5 47 76.5 46"
        stroke="#111111"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Inner filament */}
      <path
        d="M72 118V92C72 87 69 83 73 80C76 78 78 82 80 82C82 82 84 78 87 80C91 83 88 87 88 92V118"
        stroke="#111111"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Screw base ridges */}
      <line x1="68" y1="125" x2="92" y2="125" stroke="#111111" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="70" y1="132" x2="90" y2="132" stroke="#111111" strokeWidth="2.6" strokeLinecap="round" />
      <path
        d="M74 139H86C85 143 82.8 145 80 145C77.2 145 75 143 74 139Z"
        stroke="#111111"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function EventFlowSection() {
  return (
    <section
      id="event-flow"
      className="scroll-mt-8 py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left: Rounds at a Glance Timeline */}
          <div className="lg:col-span-8">
            <ScrollReveal>
              <SectionLabel label="EVENT FLOW" />

              <h2 className="mt-4 font-sans text-[1.95rem] font-extrabold leading-tight tracking-[-0.025em] text-[#111111] sm:text-[2.45rem] lg:text-[2.65rem]">
                Rounds at a Glance
              </h2>
            </ScrollReveal>

            {/* 4-Stage Horizontal Timeline */}
            <div className="relative mt-10">
              {/* Continuous subtle horizontal connector line on desktop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 top-[23px] hidden h-px bg-[#DED4CC] sm:block"
              />

              <ol className="relative grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-4 sm:gap-x-6">
                {EVENT_STAGES.map((stage, index) => (
                  <li key={stage.number}>
                    <ScrollReveal
                      delay={index * 0.08}
                      className="flex flex-col items-center text-center"
                    >
                      <div className="relative z-10 flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#FFE1CE] font-sans text-[15px] font-bold tabular-nums text-[#F36B16] ring-4 ring-[#FFFAF7]">
                        {stage.number}
                      </div>
                      <h3 className="mt-4 font-sans text-[15.5px] font-bold text-[#111111] sm:text-[16.5px]">
                        {stage.title}
                      </h3>
                      <p className="mt-1.5 max-w-[155px] text-[12.5px] font-medium leading-[1.45] text-[#4A4542] sm:text-[13px]">
                        {stage.description}
                      </p>
                    </ScrollReveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right: Editorial Peach Lightbulb Card */}
          <ScrollReveal delay={0.18} className="lg:col-span-4">
            <div className="ideas-card-bg flex min-h-[250px] flex-col items-center justify-center rounded-[18px] px-7 py-9 text-center sm:min-h-[275px]">
              <LightbulbEditorialIllustration />
              <p className="mt-5 font-mono text-[13px] font-bold uppercase leading-[1.55] tracking-[0.14em] text-[#111111] sm:text-[14px]">
                IDEAS TODAY.
                <br />
                IMPACT TOMORROW.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
