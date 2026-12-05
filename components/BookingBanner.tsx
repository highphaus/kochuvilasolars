"use client";

import React from "react";
import { CalendarCheck, Phone, ArrowRight, MessageSquare } from "lucide-react";
import { CONTACT_INFO, DEFAULT_WHATSAPP_URL } from "@/lib/whatsapp";

interface BookingBannerProps {
  onOpenQuote: () => void;
}

export default function BookingBanner({ onOpenQuote }: BookingBannerProps) {
  return (
    <section
      id="booking-cta"
      className="py-10 sm:py-14 lg:py-16 bg-[#F5F9FD] border-t border-[#D8E7F3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#102D46] via-[#13385C] to-[#0F4C81] border border-[#1E4E79] p-5 xs:p-6 sm:p-8 lg:p-10 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-5 lg:gap-8">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#38BDF8] text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.16em] mb-2.5 sm:mb-3">
              <CalendarCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Book Your Solar Consultation</span>
            </span>
            <h2 className="font-display text-lg xs:text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
              Ready to Power Your Property with Sunlight?
            </h2>
            <p className="text-xs sm:text-sm text-[#D6EAF8]/85 mt-2 leading-relaxed">
              Book a free on-site roof inspection, shadow analysis & custom solar savings report.
            </p>
          </div>

          <div className="flex flex-row flex-wrap sm:flex-nowrap items-center gap-2 xs:gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenQuote}
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 xs:px-4 sm:px-6 py-3 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#FBBF24] hover:to-[#F59E0B] text-[#0C233C] font-bold text-[11.5px] xs:text-xs sm:text-sm whitespace-nowrap transition-all shadow-md hover:shadow-lg active:scale-95 cursor-pointer min-h-[44px]"
            >
              <CalendarCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>Book Free Survey</span>
              <ArrowRight className="w-3.5 h-3.5 hidden sm:inline shrink-0" />
            </button>

            <a
              href={DEFAULT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 xs:px-4 sm:px-5 py-3 rounded-full bg-[#168052] hover:bg-[#126641] text-white font-semibold text-[11.5px] xs:text-xs sm:text-sm whitespace-nowrap transition-all cursor-pointer min-h-[44px]"
            >
              <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>

            <a
              href={`tel:${CONTACT_INFO.primaryPhoneTel}`}
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 xs:px-4 sm:px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-[11.5px] xs:text-xs sm:text-sm whitespace-nowrap transition-all cursor-pointer min-h-[44px]"
            >
              <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#38BDF8] shrink-0" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
