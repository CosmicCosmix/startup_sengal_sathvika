import { useState } from "react";
import { MapPin, Minus, Plus } from "lucide-react";
import { FAQ_ITEMS } from "../data/hackathonData";
import { ScrollReveal } from "./ScrollReveal";
import { SectionLabel } from "./SectionLabel";

const VENUE_IMAGE_SRC = "/assets/images/geetham-auditorium.webp";

export function VenueFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="pt-12 pb-12 sm:pt-16 lg:pt-20 lg:pb-16">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-0">
          {/* Left Column: Venue */}
          <div
            id="venue"
            className="relative flex scroll-mt-8 flex-col justify-between lg:col-span-6 lg:border-r lg:border-[#E5DBD3] lg:pr-12 xl:pr-14"
          >
            {/* Upper-left Venue header and address in Montserrat */}
            <ScrollReveal className="relative z-20">
              <SectionLabel label="VENUE" />

              <h2 className="mt-3.5 font-sans text-[2rem] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#111111] sm:text-[2.45rem] lg:text-[2.65rem]">
                Venue
              </h2>

              <div className="mt-4 flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-6 w-6 shrink-0 fill-[#111111] text-[#FFFAF7]"
                  strokeWidth={1.75}
                />
                <p className="font-sans text-[15.5px] font-semibold leading-[1.45] text-[#111111] sm:text-[17px]">
                  Geetham Auditorium, SRM University, Chennai Ramapuram
                </p>
              </div>
            </ScrollReveal>

            {/* Geetham Auditorium Photograph */}
            <div className="relative mt-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-6 z-0 h-44 w-44 rounded-full opacity-75"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255, 168, 108, 0.36) 0%, rgba(255, 225, 206, 0.16) 55%, rgba(255, 250, 247, 0) 78%)",
                }}
              />
              <div className="relative z-10 overflow-hidden rounded-[14px] border border-[#E8DFD8] bg-[#F5EDE6]">
                <img
                  src={VENUE_IMAGE_SRC}
                  alt="Geetham Auditorium interior at SRM IST Ramapuram"
                  loading="lazy"
                  decoding="async"
                  className="block aspect-[16/10] w-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Right Column: FAQ */}
          <div id="faq" className="scroll-mt-8 lg:col-span-6 lg:pl-12 xl:pl-14">
            <ScrollReveal delay={0.08}>
              <SectionLabel label="FAQ" />

              <h2 className="mt-3.5 font-sans text-[1.9rem] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#111111] sm:text-[2.3rem] lg:text-[2.45rem]">
                Frequently Asked Questions
              </h2>
            </ScrollReveal>

            <div className="mt-6 space-y-3">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                  <div
                    key={item.question}
                    className="overflow-hidden rounded-[10px] border border-[#EAE1DA] bg-[#FFFDFB]/85 transition-colors duration-150 hover:border-[#DFCBBF]"
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      id={`faq-trigger-${index}`}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#F36B16]"
                    >
                      <span className="font-sans text-[13.5px] font-bold leading-snug text-[#111111] sm:text-[14.5px]">
                        {item.question}
                      </span>
                      <span
                        className="flex h-6 w-6 shrink-0 items-center justify-center text-[#111111] transition-transform duration-150"
                        aria-hidden="true"
                      >
                        {isOpen ? (
                          <Minus
                            className="h-4 w-4 text-[#F36B16]"
                            strokeWidth={2.25}
                          />
                        ) : (
                          <Plus className="h-4 w-4" strokeWidth={2.25} />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div
                        id={`faq-panel-${index}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${index}`}
                        className="border-t border-[#F0E7E0] px-5 pb-4 pt-3 font-sans text-[13.5px] font-medium leading-[1.65] text-[#3B3734] sm:text-[14px]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
