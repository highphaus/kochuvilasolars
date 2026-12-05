"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useMobileCarousel } from "@/lib/useMobileCarousel";

interface AboutProps {
  onOpenQuote: () => void;
}

export default function About({ onOpenQuote }: AboutProps) {
  const strengths = [
    {
      title: "In-House Engineering Team",
      desc: "Zero outsourced subcontractors. Every system is planned, wired, and tested by certified solar engineers.",
    },
    {
      title: "25-Year Performance Warranty",
      desc: "Guaranteed minimum 84.8% power output at Year 25 with comprehensive product coverage.",
    },
    {
      title: "Smart Cloud Telemetry",
      desc: "Live generation tracking on your smartphone with automated inverter health alerts.",
    },
    {
      title: "Turnkey Net-Metering Liaison",
      desc: "Complete documentation, safety inspections, and DISCOM meter replacement managed for you.",
    },
  ];

  const {
    trackRef,
    activeSlide,
    handleScroll,
    scrollToSlide,
    interactionProps,
  } = useMobileCarousel({
    itemCount: strengths.length,
    maxWidth: 640,
    intervalMs: 3600,
  });

  return (
    <section id="about" className="py-14 sm:py-20 lg:py-28 bg-[#FFFFFF] border-t border-[#D8E7F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Image with Engineer photo & Quality Badge */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden border border-[#D8E7F3] shadow-xl bg-white group">
              <Image
                src="/solar-engineers.jpg"
                alt="Kochuvila Solars engineers conducting diagnostic inspection on solar inverter"
                fill
                className="object-cover group-hover:scale-102 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102D46]/30 via-transparent to-transparent pointer-events-none" />

              {/* Floating Engineering Excellence Badge */}
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-6 sm:left-6 sm:right-auto bg-white/95 backdrop-blur-md p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-[#D8E7F3] shadow-md flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-[#168052] shrink-0 animate-pulse" />
                <div className="min-w-0">
                  <div className="text-[10.5px] sm:text-xs uppercase tracking-wider font-bold text-[#58758E]">
                    MNRE Certified
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#163B5C] truncate sm:whitespace-normal">
                    Strict Electrical Safety & IEC Standards
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="text-[11px] sm:text-[12px] font-bold tracking-[0.18em] text-[#2878B5] uppercase mb-2.5 sm:mb-3">
              About Kochuvila Solars
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl font-extrabold text-[#163B5C] tracking-tight leading-[1.2] mb-4 sm:mb-6">
              Powering a Cleaner, More Self-Reliant Future
            </h2>
            <p className="text-[14.5px] sm:text-[16px] text-[#58758E] leading-relaxed mb-6 sm:mb-8">
              At Kochuvila Solars, we believe that making the transition to solar energy should be
              seamless, transparent, and financially rewarding. We engineer high-durability rooftop
              and ground-mount solar power systems that convert abundant everyday sunlight into
              dependable electricity for decades to come.
            </p>

            {/* Strengths: Auto-scrolling Carousel on Mobile (<640px), 2x2 Grid on Tablet & Desktop */}
            <div className="mb-6 sm:mb-8">
              <div
                ref={trackRef}
                onScroll={handleScroll}
                {...interactionProps}
                className="flex sm:grid sm:grid-cols-2 gap-3.5 sm:gap-5 overflow-x-auto sm:overflow-visible snap-x snap-mandatory sm:snap-none scroll-smooth -mx-4 px-4 scroll-px-4 sm:mx-0 sm:px-0 pb-2 sm:pb-0 no-scrollbar"
              >
                {strengths.map((item, idx) => (
                  <div
                    key={idx}
                    className="snap-start shrink-0 w-[80vw] max-w-[300px] sm:w-auto sm:max-w-none p-4 rounded-xl bg-[#F0F8FF] border border-[#D8E7F3]/70 hover:border-[#2878B5]/50 transition-colors"
                  >
                    <div className="w-6 h-1 rounded-full bg-[#0F67B1] mb-2.5 sm:mb-3" />
                    <h3 className="text-xs sm:text-sm font-bold text-[#163B5C] mb-1">{item.title}</h3>
                    <p className="text-[11.5px] sm:text-xs text-[#58758E] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>

              {/* Mobile Carousel Pagination Dots */}
              <div className="flex sm:hidden items-center justify-center gap-2 mt-3">
                {strengths.map((item, idx) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`View ${item.title}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      activeSlide === idx ? "w-6 bg-[#0F67B1]" : "w-2 bg-[#D8E7F3]"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Horizontal action buttons on all screens */}
            <div className="flex flex-row items-center gap-2 xs:gap-3.5 sm:gap-5">
              <button
                type="button"
                onClick={onOpenQuote}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 xs:px-4.5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#1b5d92] hover:bg-[#2878B5] text-white text-[11px] xs:text-xs sm:text-sm font-semibold whitespace-nowrap transition-all shadow-xs min-h-[44px] cursor-pointer shrink-0"
              >
                <span>Consult Our Engineers</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              </button>
              <a
                href="#portfolio"
                className="text-[11px] xs:text-xs sm:text-sm font-semibold text-[#163B5C] hover:text-[#2878B5] transition-colors py-2 whitespace-nowrap min-h-[44px] inline-flex items-center shrink-0"
              >
                Browse Projects →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
