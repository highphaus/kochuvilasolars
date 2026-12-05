"use client";

import React from "react";
import { Phone, Mail, MapPin, ArrowRight, ShieldCheck, CalendarCheck } from "lucide-react";
import Logo from "./Logo";

interface FooterProps {
  onOpenQuote?: () => void;
}

export default function Footer({ onOpenQuote }: FooterProps) {
  const handleBookClick = () => {
    if (onOpenQuote) {
      onOpenQuote();
    } else {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#102D46] text-white pt-10 sm:pt-14 pb-8 sm:pb-10 border-t border-[#163B5C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Responsive Footer Booking CTA Banner */}
        <div className="mb-8 sm:mb-12 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#163B5C] via-[#13385C] to-[#0F4C81] border border-white/15 p-4 xs:p-5 sm:p-8 lg:p-9 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-5 lg:gap-8">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#38BDF8] text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.16em] mb-2.5 sm:mb-3">
              <CalendarCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Book Your Solar Consultation</span>
            </span>
            <h3 className="font-display text-lg xs:text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
              Ready to Power Your Property with Sunlight?
            </h3>
            <p className="text-xs sm:text-sm text-[#D6EAF8]/85 mt-2 leading-relaxed">
              Book a free on-site roof inspection, shadow analysis & custom solar savings report.
            </p>
          </div>

          <div className="flex flex-row items-center gap-2 xs:gap-3 shrink-0">
            <button
              type="button"
              onClick={handleBookClick}
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 xs:px-5 sm:px-6 py-3 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#FBBF24] hover:to-[#F59E0B] text-[#0C233C] font-bold text-[11.5px] xs:text-xs sm:text-sm whitespace-nowrap transition-all shadow-md hover:shadow-lg active:scale-95 cursor-pointer min-h-[44px]"
            >
              <CalendarCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>Book Free Survey</span>
              <ArrowRight className="w-3.5 h-3.5 hidden sm:inline shrink-0" />
            </button>

            <a
              href="tel:+919447012345"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 xs:px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-[11.5px] xs:text-xs sm:text-sm whitespace-nowrap transition-all cursor-pointer min-h-[44px]"
            >
              <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#38BDF8] shrink-0" />
              <span>Call Now</span>
            </a>
          </div>
        </div>

        {/* Main Footer Content: Horizontal columns across mobile, tablet, and desktop */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-6 sm:gap-8 pb-8 sm:pb-10 border-b border-white/10">
          {/* Brand & Mission */}
          <div className="col-span-2 md:col-span-3 lg:col-span-4 flex flex-col sm:flex-row sm:items-center lg:flex-col lg:items-start justify-between gap-4 pb-4 lg:pb-0 border-b border-white/10 lg:border-b-0">
            <div className="space-y-3 max-w-sm">
              <Logo variant="light" />
              <p className="text-xs sm:text-sm text-[#D6EAF8]/80 leading-relaxed">
                Durable, high-efficiency solar energy systems for homes, commercial campuses, and
                industries across Kerala.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs text-[#E8F3EC] bg-white/6 border border-white/10 px-3 py-2 rounded-xl w-fit shrink-0">
              <ShieldCheck className="w-4 h-4 text-[#34815B] shrink-0" />
              <span>Govt. Empaneled • Tier-1 PV</span>
            </div>
          </div>

          {/* Col 1: Explore */}
          <div className="col-span-1 lg:col-span-2">
            <h4 className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#D6EAF8] mb-2.5 sm:mb-3">
              Explore
            </h4>
            <ul className="space-y-1 text-xs sm:text-sm text-[#D6EAF8]/75">
              <li>
                <a href="#hero" className="hover:text-white transition-colors py-1 inline-block">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors py-1 inline-block">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors py-1 inline-block">
                  Solar Solutions
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-white transition-colors py-1 inline-block">
                  Projects
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white transition-colors py-1 inline-block">
                  Why Choose Us
                </a>
              </li>
            </ul>
          </div>

          {/* Col 2: Solar Services */}
          <div className="col-span-1 lg:col-span-3">
            <h4 className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#D6EAF8] mb-2.5 sm:mb-3">
              Solutions
            </h4>
            <ul className="space-y-1 text-xs sm:text-sm text-[#D6EAF8]/75">
              <li>
                <a href="#services" className="hover:text-white transition-colors py-1 inline-block">
                  Residential Solar
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors py-1 inline-block">
                  Commercial Solar
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors py-1 inline-block">
                  Industrial Arrays
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors py-1 inline-block">
                  Solar Water Heating
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors py-1 inline-block">
                  Net-Metering & Subsidies
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Regional Office (horizontal wrap on mobile, vertical column on tablet/desktop) */}
          <div className="col-span-2 md:col-span-1 lg:col-span-3 pt-2 md:pt-0 border-t border-white/10 md:border-t-0">
            <h4 className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#D6EAF8] mb-2.5 sm:mb-3">
              Regional Office
            </h4>
            <div className="flex flex-wrap md:flex-col items-start gap-x-5 gap-y-2.5 text-xs sm:text-sm text-[#D6EAF8]/75">
              <div className="flex items-start gap-2 min-w-0">
                <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>Renewable Plaza, NH Bypass, Kerala</span>
              </div>
              <a
                href="tel:+919447012345"
                className="flex items-center gap-2 hover:text-white transition-colors py-0.5 whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span>+91 94470 12345</span>
              </a>
              <a
                href="mailto:enquiry@kochuvilasolars.com"
                className="flex items-center gap-2 hover:text-white transition-colors py-0.5 break-all"
              >
                <Mail className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span>enquiry@kochuvilasolars.com</span>
              </a>
              <button
                type="button"
                onClick={handleBookClick}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] hover:text-white transition-colors py-1 cursor-pointer whitespace-nowrap"
              >
                <span>Book Free Site Inspection</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Horizontal layout across viewports */}
        <div className="pt-5 sm:pt-6 flex flex-row flex-wrap items-center justify-between gap-x-4 gap-y-2 text-[11px] sm:text-xs text-[#D6EAF8]/60">
          <p className="whitespace-nowrap">© 2026 Kochuvila Solars. All rights reserved.</p>
          <div className="flex flex-row items-center gap-4 sm:gap-6">
            <a href="#hero" className="hover:text-white transition-colors py-1 whitespace-nowrap">
              Privacy
            </a>
            <a href="#hero" className="hover:text-white transition-colors py-1 whitespace-nowrap">
              Terms
            </a>
            <a href="#contact" className="hover:text-white transition-colors py-1 whitespace-nowrap">
              Support
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
