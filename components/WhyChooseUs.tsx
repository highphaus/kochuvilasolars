"use client";

import React from "react";
import { Check } from "lucide-react";
import { useMobileCarousel } from "@/lib/useMobileCarousel";

export default function WhyChooseUs() {
  const pillars = [
    {
      number: "01",
      title: "Energy Cost Savings",
      tagline: "Up to 90% Bill Reduction",
      desc: "Harness the power of bi-directional net metering. Any excess solar units your panels generate during sunny daylight hours are credited back to your electricity utility account.",
      points: [
        "Shield your household or enterprise against rising electricity utility tariffs",
        "Fast return on investment typically within 3 to 4 years",
        "Accelerated tax depreciation of 40% for commercial and industrial clients",
      ],
    },
    {
      number: "02",
      title: "Quality Installation",
      tagline: "Certified Wind & Water-Tight",
      desc: "We prioritize structural integrity and roof longevity above all. All railings are manufactured using anodized aluminium and hot-dip galvanized SS304 fasteners.",
      points: [
        "Zero roof leakage guarantee with proprietary EPDM rubber flashing",
        "Engineered to withstand tropical monsoon winds up to 160 km/h",
        "IEC 62109 and IEC 61727 certified surge protection & safety isolators",
      ],
    },
    {
      number: "03",
      title: "Reliable Support",
      tagline: "Lifetime System Care",
      desc: "Our relationship doesn't end on commissioning day. Our technical support center continuously monitors system health and schedules periodic health checkups.",
      points: [
        "Dedicated hotline and WhatsApp support for quick queries",
        "Scheduled preventive maintenance and module cleaning guidance",
        "Prompt on-site technician dispatch within 24–48 hours",
      ],
    },
    {
      number: "04",
      title: "Sustainable Energy",
      tagline: "Clean, Carbon-Zero Footprint",
      desc: "Every kilowatt-hour of solar energy your rooftop generates directly replaces fossil fuel combustion, significantly shrinking your carbon footprint.",
      points: [
        "A standard 5kW residential system saves over 150 metric tons of CO2",
        "Equivalent to planting more than 2,400 mature trees over 25 years",
        "Contributes to state and national clean renewable energy targets",
      ],
    },
  ];

  const {
    trackRef,
    activeSlide,
    handleScroll,
    scrollToSlide,
    interactionProps,
  } = useMobileCarousel({
    itemCount: pillars.length,
    maxWidth: 768,
    intervalMs: 3900,
  });

  return (
    <section id="why-us" className="py-14 sm:py-20 lg:py-28 bg-[#F5F9FD] border-t border-[#D8E7F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="text-[11px] sm:text-[12px] font-bold tracking-[0.18em] text-[#0F67B1] uppercase mb-2.5 sm:mb-3">
            The Kochuvila Difference
          </div>
          <h2 className="font-display text-2xl xs:text-3xl sm:text-4xl font-extrabold text-[#0C233C] tracking-tight">
            Why Choose Kochuvila Solars
          </h2>
          <p className="text-[14.5px] sm:text-[16px] text-[#4A657D] mt-2.5 sm:mt-3">
            Engineered precision, authentic solar equipment, and customer-first care from site
            survey through the 25-year lifespan of your installation.
          </p>
        </div>

        {/* Auto-scrolling Carousel on Mobile (<768px), 2-Column Grid on Tablet & Desktop */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          {...interactionProps}
          className="flex md:grid md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none scroll-smooth -mx-4 px-4 scroll-px-4 md:mx-0 md:px-0 pb-2 md:pb-0 no-scrollbar"
        >
          {pillars.map((pillar, idx) => {
            return (
              <div
                key={idx}
                className="snap-start shrink-0 w-[84vw] max-w-[360px] md:w-auto md:max-w-none bg-white rounded-2xl p-5 sm:p-7 md:p-8 border border-[#D8E7F3] hover:border-[#0F67B1]/50 transition-all duration-300 md:hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgba(12,35,60,0.12)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4 sm:mb-5">
                    <span className="font-mono text-xs font-bold text-[#0F67B1] bg-[#E6F1FC] px-2.5 sm:px-3 py-1 rounded-md tracking-wider shrink-0">
                      {pillar.number}
                    </span>
                    <span className="text-[11px] sm:text-xs font-bold text-[#168052] bg-[#E6F6EE] px-2.5 sm:px-3 py-1 rounded-full">
                      {pillar.tagline}
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#0C233C] mb-2 sm:mb-3">{pillar.title}</h3>
                  <p className="text-xs sm:text-sm text-[#4A657D] leading-relaxed mb-5 sm:mb-6">{pillar.desc}</p>
                </div>

                <div className="space-y-2 sm:space-y-2.5 pt-4 sm:pt-5 border-t border-[#D8E7F3]/70">
                  {pillar.points.map((pt, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-2 text-xs text-[#58758E]">
                      <Check className="w-4 h-4 text-[#2878B5] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Carousel Pagination Dots */}
        <div className="flex md:hidden items-center justify-center gap-2 mt-4">
          {pillars.map((pillar, idx) => (
            <button
              key={pillar.number}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`View ${pillar.title}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                activeSlide === idx ? "w-6 bg-[#0F67B1]" : "w-2 bg-[#D8E7F3]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
