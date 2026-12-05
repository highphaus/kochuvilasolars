"use client";

import React from "react";
import { Star, CheckCircle, Quote } from "lucide-react";
import { useMobileCarousel } from "@/lib/useMobileCarousel";

interface Testimonial {
  name: string;
  role: string;
  location: string;
  system: string;
  feedback: string;
  savings: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Dr. K. Narayanan",
    role: "Villa Owner",
    location: "Kowdiar, Trivandrum",
    system: "10 kW On-Grid Solar Plant",
    feedback:
      "Kochuvila Solars delivered precisely what they promised. Their engineers took time to analyze our rooftop layout and designed an elevated structure that leaves the terrace usable. Our KSEB bill dropped from ₹12,000 to the minimum tariff charge.",
    savings: "Saved ₹11,500/mo",
  },
  {
    name: "Mathews Thomas",
    role: "Managing Director, Apex Technologies",
    location: "Technopark Area",
    system: "120 kW Commercial Rooftop",
    feedback:
      "Switching to solar was a major corporate milestone for us. Kochuvila's team demonstrated exemplary safety protocols and zero business downtime during the rooftop installation. The live cloud monitoring dashboard is fantastic.",
    savings: "42% Corporate Power Offset",
  },
  {
    name: "Sujatha Pillai",
    role: "Homeowner",
    location: "Asramam, Kollam",
    system: "5 kW Residential Hybrid + Solar Water Heater",
    feedback:
      "We installed both solar panels and the evacuated tube solar water heater. During monsoons and peak summer alike, we have uninterrupted hot water and zero power interruptions. Truly professional service and courteous technicians.",
    savings: "Zero Hot Water Bills",
  },
];

export default function Testimonials() {
  const {
    trackRef,
    activeSlide,
    handleScroll,
    scrollToSlide,
    interactionProps,
  } = useMobileCarousel({
    itemCount: testimonials.length,
    maxWidth: 768,
    intervalMs: 4000,
  });

  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-[#FFFFFF] border-t border-[#D8E7F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="text-[11px] sm:text-[12px] font-bold tracking-[0.18em] text-[#0F67B1] uppercase mb-2.5 sm:mb-3">
            Real Customer Experiences
          </div>
          <h2 className="font-display text-2xl xs:text-3xl sm:text-4xl font-extrabold text-[#0C233C] tracking-tight">
            Trusted by Homeowners & Enterprises
          </h2>
          <p className="text-[14.5px] sm:text-[16px] text-[#4A657D] mt-2.5 sm:mt-3">
            Read what our clients say about their transition to clean solar power and long-term
            savings with Kochuvila Solars.
          </p>
        </div>

        {/* Auto-scrolling Carousel on Mobile (<768px), 3-Column Grid on Tablet & Desktop */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          {...interactionProps}
          className="flex md:grid md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none scroll-smooth -mx-4 px-4 scroll-px-4 md:mx-0 md:px-0 pb-2 md:pb-0 no-scrollbar"
        >
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="snap-start shrink-0 w-[85vw] max-w-[350px] md:w-auto md:max-w-none bg-[#F5F9FD] rounded-2xl p-5 sm:p-7 border border-[#D8E7F3] flex flex-col justify-between hover:border-[#0F67B1]/50 md:hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgba(12,35,60,0.12)] transition-all duration-300"
            >
              <div>
                {/* Top Row: Stars + Quote Icon */}
                <div className="flex items-center justify-between mb-3.5 sm:mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 sm:w-6 sm:h-6 text-[#0F67B1]/25" />
                </div>

                <p className="text-xs sm:text-sm text-[#0C233C] leading-relaxed mb-5 sm:mb-6 italic">
                  "{item.feedback}"
                </p>
              </div>

              <div className="pt-4 border-t border-[#D8E7F3]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h4 className="text-xs sm:text-sm font-bold text-[#163B5C] truncate">{item.name}</h4>
                    <p className="text-[11px] sm:text-xs text-[#58758E] truncate">{item.role} • {item.location}</p>
                  </div>
                  <span className="text-[10.5px] sm:text-[11px] font-bold text-[#34815B] bg-[#E8F3EC] px-2.5 py-1 rounded-full shrink-0">
                    {item.savings}
                  </span>
                </div>

                <div className="mt-2 flex items-center gap-1.5 text-[10.5px] sm:text-[11px] text-[#58758E]">
                  <CheckCircle className="w-3.5 h-3.5 text-[#34815B] shrink-0" />
                  <span className="truncate">Verified: {item.system}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Carousel Pagination Dots */}
        <div className="flex md:hidden items-center justify-center gap-2 mt-4">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`View testimonial ${idx + 1}`}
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
