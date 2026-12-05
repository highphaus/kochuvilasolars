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
    <footer className="bg-[#102D46] text-white pt-10 sm:pt-16 pb-8 sm:pb-12 border-t border-[#163B5C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Responsive Footer Booking CTA Banner */}
        <div className="mb-10 sm:mb-14 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#163B5C] via-[#13385C] to-[#0F4C81] border border-white/15 p-4 xs:p-5 sm:p-8 lg:p-10 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-5 lg:gap-8">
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

          <div className="flex flex-row flex-wrap xs:flex-nowrap items-center gap-2 xs:gap-3 shrink-0">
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

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 pb-10 sm:pb-12 border-b border-white/10">
          {/* Brand & Mission */}
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="light" />
            <p className="text-xs sm:text-sm text-[#D6EAF8]/80 leading-relaxed max-w-sm pt-1">
              Kochuvila Solars is dedicated to delivering durable, high-efficiency solar energy
              systems. From residential rooftop arrays to megawatt industrial projects, we help you
              harness everyday sunlight for decades of clean savings.
            </p>

            <div className="pt-1 flex items-center gap-2 text-xs text-[#E8F3EC]">
              <ShieldCheck className="w-4 h-4 text-[#34815B] shrink-0" />
              <span>Govt. Empaneled • Tier-1 Photovoltaic Quality</span>
            </div>
          </div>

          {/* Navigation & Solutions (2-col on mobile/tablet >=375px, 5 cols within 12-col desktop grid) */}
          <div className="lg:col-span-5 grid grid-cols-1 xs:grid-cols-2 gap-8">
            {/* Explore */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#D6EAF8] mb-3">
                Explore
              </h4>
              <ul className="space-y-1 text-xs sm:text-sm text-[#D6EAF8]/75">
                <li>
                  <a href="#hero" className="hover:text-white transition-colors py-1.5 inline-block">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-white transition-colors py-1.5 inline-block">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors py-1.5 inline-block">
                    Solar Solutions
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="hover:text-white transition-colors py-1.5 inline-block">
                    Portfolio Projects
                  </a>
                </li>
                <li>
                  <a href="#why-us" className="hover:text-white transition-colors py-1.5 inline-block">
                    Why Choose Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Solar Services */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#D6EAF8] mb-3">
                Solutions
              </h4>
              <ul className="space-y-1 text-xs sm:text-sm text-[#D6EAF8]/75">
                <li>
                  <a href="#services" className="hover:text-white transition-colors py-1.5 inline-block">
                    Residential Rooftop Solar
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors py-1.5 inline-block">
                    Commercial Net-Metered
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors py-1.5 inline-block">
                    Industrial Mega-Arrays
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors py-1.5 inline-block">
                    Solar Water Heating (ETC)
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors py-1.5 inline-block">
                    Subsidies & Net-Metering
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Regional Office */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#D6EAF8] mb-3.5">
              Regional Office
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-[#D6EAF8]/75">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>
                  Renewable Energy Plaza, NH Bypass, Trivandrum / Kollam, Kerala
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <a href="tel:+919447012345" className="hover:text-white transition-colors py-1 inline-block">
                  +91 94470 12345
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <a
                  href="mailto:enquiry@kochuvilasolars.com"
                  className="hover:text-white transition-colors py-1 inline-block break-all"
                >
                  enquiry@kochuvilasolars.com
                </a>
              </div>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={handleBookClick}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] hover:text-white transition-colors py-1.5 cursor-pointer"
                >
                  <span>Book Free Site Inspection</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Attribution */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#D6EAF8]/60 gap-3 sm:gap-4 text-center sm:text-left">
          <p>© 2026 Kochuvila Solars. All rights reserved.</p>
          <div className="flex flex-wrap justify-center sm:justify-end items-center gap-4 sm:gap-6">
            <a href="#hero" className="hover:text-white transition-colors py-1.5 inline-block">
              Privacy Policy
            </a>
            <a href="#hero" className="hover:text-white transition-colors py-1.5 inline-block">
              Terms of Service
            </a>
            <a href="#contact" className="hover:text-white transition-colors py-1.5 inline-block">
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
