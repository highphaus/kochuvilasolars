"use client";

import React from "react";
import { Phone, Mail, MapPin, ArrowRight, ShieldCheck, MessageSquare } from "lucide-react";
import Logo from "./Logo";
import { CONTACT_INFO, DEFAULT_WHATSAPP_URL } from "@/lib/whatsapp";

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
        {/* Main Footer Content: Horizontal columns across mobile, tablet, and desktop */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-6 sm:gap-8 pb-8 sm:pb-10 border-b border-white/10">
          {/* Brand & Mission */}
          <div className="col-span-2 md:col-span-3 lg:col-span-4 flex flex-col sm:flex-row sm:items-center lg:flex-col lg:items-start justify-between gap-4 pb-4 lg:pb-0 border-b border-white/10 lg:border-b-0">
            <div className="space-y-3 max-w-sm">
              <Logo variant="light" />
              <p className="text-xs sm:text-sm text-[#D6EAF8]/80 leading-relaxed">
                Durable, high efficiency solar energy systems for homes, commercial campuses, and
                industries across Kerala.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs text-[#E8F3EC] bg-white/6 border border-white/10 px-3 py-2 rounded-xl w-fit shrink-0">
              <ShieldCheck className="w-4 h-4 text-[#34815B] shrink-0" />
              <span>Government Empaneled & Tier 1 Solar PV</span>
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
                <a href="#calculator" className="hover:text-white transition-colors py-1 inline-block">
                  Unit Calculator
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
                  Net Metering & Subsidies
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Regional Office */}
          <div className="col-span-2 md:col-span-1 lg:col-span-3 pt-2 md:pt-0 border-t border-white/10 md:border-t-0">
            <h4 className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#D6EAF8] mb-2.5 sm:mb-3">
              Regional Office
            </h4>
            <div className="flex flex-wrap md:flex-col items-start gap-x-5 gap-y-2.5 text-xs sm:text-sm text-[#D6EAF8]/75">
              <div className="flex items-start gap-2 min-w-0">
                <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>Pangode, Thiruvananthapuram, Keralam 695609</span>
              </div>
              <div className="flex flex-wrap md:flex-col items-start gap-x-4 gap-y-2 text-xs sm:text-sm text-[#D6EAF8]/75">
                <a
                  href={`tel:${CONTACT_INFO.primaryPhoneTel}`}
                  className="flex items-center gap-2 hover:text-white transition-colors py-0.5 whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>{CONTACT_INFO.primaryPhoneDisplay}</span>
                </a>
                <a
                  href={`tel:${CONTACT_INFO.secondaryPhoneTel}`}
                  className="flex items-center gap-2 hover:text-white transition-colors py-0.5 whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>{CONTACT_INFO.secondaryPhoneDisplay}</span>
                </a>
              </div>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-2 hover:text-white transition-colors py-0.5 break-all"
              >
                <Mail className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span>{CONTACT_INFO.email}</span>
              </a>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <a
                  href={DEFAULT_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#34D399] hover:text-white transition-colors py-1 whitespace-nowrap"
                >
                  <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                  <span>WhatsApp Enquiry</span>
                </a>
                <button
                  type="button"
                  onClick={handleBookClick}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] hover:text-white transition-colors py-1 cursor-pointer whitespace-nowrap"
                >
                  <span>Request Free Site Inspection</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Horizontal layout across viewports */}
        <div className="pt-5 sm:pt-6 flex flex-row flex-wrap items-center justify-between gap-x-4 gap-y-2 text-[11px] sm:text-xs text-[#D6EAF8]/60">
          <p className="whitespace-nowrap">© 2026 Kochuvila Solars | All rights reserved</p>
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
