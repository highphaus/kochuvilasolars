"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";

interface HeroProps {
  onOpenQuote: () => void;
  onOpenVideo: () => void;
}

export default function Hero({ onOpenQuote, onOpenVideo }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative lg:min-h-[88vh] flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#F5F9FD] via-[#EBF4FC]/60 to-[#F5F9FD] pt-4 sm:pt-6 lg:pt-8 pb-12 sm:pb-16"
    >
      {/* Ambient sky & warm solar glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full bg-[#0F67B1]/10 blur-3xl" />
        <div className="absolute top-12 right-0 w-[440px] h-[440px] rounded-full bg-[#F59E0B]/10 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-6 sm:gap-y-8 lg:gap-x-10 lg:gap-y-6 items-center">
          {/* Block 1: Eyebrow & Main Headline (stays first on mobile & top-left on desktop) */}
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-end flex flex-col justify-end text-left pt-2 lg:pt-0">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/90 border border-[#D8E7F3] shadow-2xs w-fit mb-4 sm:mb-5">
              <span className="w-2 h-2 rounded-full bg-[#F59E0B] animate-pulse shrink-0" />
              <span className="text-[10.5px] xs:text-[11.5px] sm:text-[12px] font-bold tracking-[0.14em] text-[#0F2E4D] uppercase">
                Clean Energy • Brighter Tomorrow
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-[30px] xs:text-4xl sm:text-5xl lg:text-[62px] xl:text-[64px] font-extrabold text-[#0C233C] tracking-[-0.03em] leading-[1.08]">
              Sunlight Today.
              <br />
              <span className="bg-gradient-to-r from-[#0F67B1] via-[#1D74C2] to-[#0EA5E9] bg-clip-text text-transparent">
                Savings
              </span>{" "}
              Tomorrow.
            </h1>
          </div>

          {/* Block 2: Hero Visual — positioned right under "Sunlight Today. Savings Tomorrow." on mobile/tablet, and right column on desktop */}
          <div className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2 lg:self-center relative pt-8 sm:pt-9 lg:pt-0">
            {/* Handwritten cursive accent top right */}
            <div className="absolute top-0 sm:-top-1 lg:-top-8 right-2 sm:right-6 lg:right-8 z-20 pointer-events-none transform rotate-[-8deg] select-none scale-80 xs:scale-85 sm:scale-100 origin-top-right">
              <span className="font-handwriting text-xl xs:text-2xl sm:text-3xl text-[#2878B5]/90 tracking-wide font-semibold drop-shadow-xs leading-tight block">
                Clean Energy
                <br />
                <span className="pl-3">for a Greener</span>
                <br />
                <span className="pl-6">Tomorrow</span>
              </span>
            </div>

            {/* Architectural Solar Image Showcase Container */}
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] rounded-2xl lg:rounded-3xl overflow-hidden shadow-xl border border-[#D8E7F3]/80 bg-[#0C233C] group">
              <Image
                src="/hero-kerala-solar.jpg"
                alt="High-efficiency monocrystalline solar panels installed on a modern Kerala home"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
              />

              {/* Subtle gentle gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C233C]/45 via-transparent to-transparent pointer-events-none" />

              {/* Floating verified badge in bottom left */}
              <div className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 max-w-[calc(100%-24px)] bg-white/95 backdrop-blur-md px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl border border-[#D8E7F3] shadow-sm flex items-center gap-2.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#168052] animate-pulse shrink-0" />
                <div className="min-w-0">
                  <div className="text-[10px] sm:text-[11px] uppercase tracking-wider font-bold text-[#4A657D] truncate">
                    Solar Grid Connected
                  </div>
                  <div className="text-[11.5px] sm:text-[13px] font-bold text-[#0C233C] truncate">
                    High Efficiency Tier-1 PV
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Block 3: Supporting Copy, CTAs & Value Badges — follows hero image on mobile/tablet, bottom-left on desktop */}
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start flex flex-col justify-start text-left">
            {/* Supporting Copy */}
            <p className="text-[15px] sm:text-[17px] leading-relaxed text-[#4A657D] max-w-xl mb-6 sm:mb-8 font-normal">
              Kochuvila Solars provides reliable, high-performance solar solutions for homes and
              businesses. Clean energy for a smarter, greener future.
            </p>

            {/* Actions: Get a Free Quote + Watch How It Works — horizontal across all screen sizes */}
            <div className="flex flex-row items-center gap-2 xs:gap-3.5 sm:gap-6 mb-7 sm:mb-9">
              <button
                type="button"
                onClick={onOpenQuote}
                className="inline-flex items-center justify-center gap-1.5 xs:gap-2 px-3 xs:px-4.5 sm:px-7 py-2.5 sm:py-3.5 rounded-full bg-gradient-to-r from-[#0F5298] to-[#1D74C2] hover:from-[#0C427B] hover:to-[#155FA0] text-white text-[11.5px] xs:text-[13px] sm:text-[15px] font-semibold whitespace-nowrap transition-all duration-200 shadow-[0_10px_25px_-8px_rgba(15,103,177,0.55)] hover:shadow-[0_14px_30px_-8px_rgba(15,103,177,0.65)] transform active:scale-95 group cursor-pointer min-h-[44px] sm:min-h-[48px] shrink-0"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-1 shrink-0" />
              </button>

              <button
                type="button"
                onClick={onOpenVideo}
                className="inline-flex items-center gap-1.5 xs:gap-2.5 sm:gap-3 text-left group cursor-pointer focus:outline-none min-h-[44px] shrink-0"
              >
                <div className="w-8 h-8 xs:w-9 xs:h-9 sm:w-11 sm:h-11 rounded-full border border-[#D8E7F3] bg-white group-hover:border-[#0F67B1] group-hover:bg-[#E6F1FC] flex items-center justify-center transition-all shadow-xs shrink-0">
                  <Play className="w-3 h-3 xs:w-3.5 xs:h-3.5 sm:w-4 sm:h-4 text-[#0F67B1] fill-[#0F67B1] translate-x-0.5" />
                </div>
                <div>
                  <div className="text-[11px] xs:text-[12px] sm:text-[14px] font-semibold text-[#0C233C] group-hover:text-[#0F67B1] transition-colors leading-tight whitespace-nowrap">
                    Watch How It Works
                  </div>
                  <div className="text-[10px] xs:text-[11px] sm:text-[12px] text-[#4A657D] whitespace-nowrap">2 min video</div>
                </div>
              </button>
            </div>

            {/* Supporting Mini Value Badges */}
            <div className="flex flex-wrap sm:grid sm:grid-cols-3 gap-2.5 sm:gap-3 pt-5 border-t border-[#D8E7F3]/80 max-w-xl">
              <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/80 border border-[#D8E7F3]/80 shadow-2xs whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-[#168052] shrink-0" />
                <span className="text-[12px] font-semibold text-[#0C233C]">Lower Power Bills</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/80 border border-[#D8E7F3]/80 shadow-2xs whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-[#F59E0B] shrink-0" />
                <span className="text-[12px] font-semibold text-[#0C233C]">Clean Solar Energy</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/80 border border-[#D8E7F3]/80 shadow-2xs whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-[#0F67B1] shrink-0" />
                <span className="text-[12px] font-semibold text-[#0C233C]">25-Yr Warranty</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator matching reference image */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-10 hidden sm:flex items-center gap-3">
        <div className="w-[1.5px] h-9 bg-[#2878B5]" />
        <a
          href="#services"
          className="text-[11px] font-bold tracking-[0.2em] text-[#58758E] hover:text-[#2878B5] transition-colors flex items-center gap-1 uppercase"
        >
          <span>SCROLL</span>
          <span>↓</span>
        </a>
      </div>
    </section>
  );
}
