"use client";

import React from "react";
import Image from "next/image";

export default function SolarHighlightBanner() {
  return (
    <section className="relative bg-[#F5F9FD] py-10 sm:py-12 lg:py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#D8E7F3] shadow-lg bg-[#FFFFFF]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Left Content Column */}
            <div className="p-6 sm:p-10 md:p-12 lg:p-14 lg:col-span-6 z-10 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#E6F1FC] text-[#0F67B1] text-[11px] sm:text-[12px] font-bold uppercase tracking-wider mb-3.5 sm:mb-4 w-fit">
                <span>Next-Gen Photovoltaic Technology</span>
              </div>

              <h3 className="font-display text-xl xs:text-2xl sm:text-3xl font-extrabold text-[#0C233C] tracking-tight leading-tight mb-3.5 sm:mb-4">
                Engineered for Maximum Solar Yield Under Any Weather
              </h3>

              <p className="text-[14px] sm:text-[15px] text-[#4A657D] leading-relaxed mb-6 sm:mb-8">
                Every panel installed by Kochuvila Solars features dual-glass anti-reflective coating,
                high temperature coefficient resilience, and micro-crack prevention, ensuring uninterrupted
                clean power for decades.
              </p>

              <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4 text-left">
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#168052] shrink-0 mt-1.5" />
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-[#0C233C]">22.8% Module Efficiency</div>
                    <div className="text-[11px] sm:text-xs text-[#4A657D]">Bifacial Monocrystalline</div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#168052] shrink-0 mt-1.5" />
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-[#0C233C]">Zero Shadow Losses</div>
                    <div className="text-[11px] sm:text-xs text-[#4A657D]">Half-cut cell design</div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#168052] shrink-0 mt-1.5" />
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-[#0C233C]">PID & LID Resistant</div>
                    <div className="text-[11px] sm:text-xs text-[#4A657D]">IEC 61215 Certified</div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#168052] shrink-0 mt-1.5" />
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-[#0C233C]">Smart Micro-Inverters</div>
                    <div className="text-[11px] sm:text-xs text-[#4A657D]">Panel-level MPPT</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Solar Panels Photo Column matching reference image lower banner */}
            <div className="relative lg:col-span-6 h-60 xs:h-72 sm:h-96 lg:h-full min-h-[260px] sm:min-h-[360px] w-full overflow-hidden">
              <Image
                src="/solar-panels-closeup.jpg"
                alt="Close-up of angled high-efficiency monocrystalline solar panels against blue sky"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent hidden lg:block" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
