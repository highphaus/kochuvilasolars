"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, MessageSquare } from "lucide-react";
import { DEFAULT_WHATSAPP_URL } from "@/lib/whatsapp";

interface HeroProps {
  onOpenQuote: () => void;
}

export default function Hero({ onOpenQuote }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden bg-[#CBE4FA] px-4 sm:px-6 lg:px-8 pt-24 pb-7 xs:pb-9 sm:pb-11 lg:pb-12"
    >
      {/* Full-Bleed Hero Background Photography using your new desktop & mobile images */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <Image
          src="/solar hero image/mobile perfect.png"
          alt="Elevated bifacial solar panel array installed on a modern Kerala residence"
          fill
          priority
          loading="eager"
          sizes="100vw"
          className="sm:hidden object-cover object-center"
        />

        <Image
          src="/solar hero image/desktoplaptop.png"
          alt="Elevated bifacial solar panel array installed on a modern Kerala residence"
          fill
          priority
          loading="eager"
          sizes="100vw"
          className="hidden sm:block object-cover object-center"
        />

        {/* Targeted bottom ground gradient only (keeps sky, solar roof & upper villa 100% crisp and untouched) */}
        <div className="absolute inset-x-0 bottom-0 h-[56%] sm:h-[48%] lg:h-[44%] bg-gradient-to-t from-[#071728]/95 via-[#071728]/65 via-58% to-transparent" />
      </div>

      {/* Foreground Copy & CTAs — transparent background directly over Hero photo */}
      <div className="max-w-7xl mx-auto w-full z-10 mt-auto">
        <div className="max-w-xl text-left">
          <div
            className="w-12 sm:w-14 h-1.5 rounded-full bg-gradient-to-r from-[#F59E0B] via-[#38BDF8] to-[#0F67B1] mb-3 sm:mb-3.5 shadow-sm"
            aria-hidden="true"
          />

          <h1 className="font-display text-[32px] xs:text-[38px] sm:text-5xl lg:text-[52px] xl:text-[58px] font-extrabold text-white tracking-[-0.03em] leading-[1.06] mb-2.5 sm:mb-3.5 drop-shadow-[0_2px_12px_rgba(7,23,40,0.5)]">
            Sunlight Today
            <br />
            <span className="text-[#38BDF8]">Savings</span> Tomorrow
          </h1>

          <p className="text-[13.5px] xs:text-[14.5px] sm:text-[16px] lg:text-[17px] leading-relaxed text-[#EBF4FC] max-w-lg mb-5 sm:mb-6 font-normal drop-shadow-[0_1px_8px_rgba(7,23,40,0.5)]">
            Kochuvila Solars provides reliable, high efficiency solar solutions for homes and
            businesses, delivering clean energy for a smarter, greener future.
          </p>

          {/* Dual Horizontal CTA Buttons across all screen sizes */}
          <div className="flex flex-row items-center gap-2 xs:gap-2.5 sm:gap-4">
            <button
              type="button"
              onClick={onOpenQuote}
              className="inline-flex items-center justify-center gap-1.5 xs:gap-2 px-3.5 xs:px-4.5 sm:px-7 py-2.5 sm:py-3.5 rounded-full bg-gradient-to-r from-[#0F67B1] to-[#1D84DB] hover:from-[#1D74C2] hover:to-[#2993EC] text-white text-[11.5px] xs:text-[13px] sm:text-[15px] font-semibold whitespace-nowrap transition-all duration-200 shadow-[0_12px_28px_-6px_rgba(14,165,233,0.55)] transform hover:-translate-y-0.5 active:scale-95 group cursor-pointer min-h-[44px] sm:min-h-[48px] shrink-0"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-1 shrink-0" />
            </button>

            <a
              href={DEFAULT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 xs:gap-2 px-3.5 xs:px-4.5 sm:px-6 py-2.5 sm:py-3.5 rounded-full bg-[#168052] hover:bg-[#126641] text-white border border-white/25 text-[11.5px] xs:text-[13px] sm:text-[15px] font-semibold whitespace-nowrap transition-all duration-200 shadow-md transform hover:-translate-y-0.5 active:scale-95 min-h-[44px] sm:min-h-[48px] shrink-0"
            >
              <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
