"use client";

import React, { useEffect } from "react";
import { X, Phone, Mail, MapPin, ArrowRight, ShieldCheck, MessageSquare } from "lucide-react";
import Logo from "./Logo";
import { CONTACT_INFO, DEFAULT_WHATSAPP_URL } from "@/lib/whatsapp";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenQuote: () => void;
}

export default function MobileMenu({ isOpen, onClose, onOpenQuote }: MobileMenuProps) {
  // Prevent background scrolling and handle Escape key
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          onClose();
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "unset";
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const navLinks = [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Portfolio Projects", href: "#portfolio" },
    { label: "Unit Calculator", href: "#calculator" },
    { label: "Why Choose Us", href: "#why-us" },
    { label: "Contact & Enquiry", href: "#contact" },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0C233C]/60 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Menu Drawer */}
      <div className="relative z-10 w-[86vw] max-w-[340px] bg-white h-full shadow-2xl flex flex-col justify-between border-l border-[#D8E7F3] p-5 sm:p-6 overflow-y-auto transform transition-transform duration-300 ease-out">
        <div>
          {/* Header row */}
          <div className="flex items-center justify-between pb-5 border-b border-[#D8E7F3]">
            <Logo />
            <button
              onClick={onClose}
              className="w-11 h-11 rounded-full text-[#0C233C] hover:bg-[#E6F1FC] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav links */}
          <nav className="mt-5 flex flex-col space-y-1" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={onClose}
                className="min-h-[44px] py-2.5 px-3.5 rounded-xl text-[15px] font-medium text-[#0C233C] hover:text-[#0F67B1] hover:bg-[#E6F1FC]/70 transition-colors flex items-center justify-between group"
              >
                <span>{link.label}</span>
                <ArrowRight className="w-4 h-4 text-[#4A657D] opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </a>
            ))}
          </nav>
        </div>

        {/* Bottom Contact / CTA */}
        <div className="pt-5 border-t border-[#D8E7F3] space-y-4">
          <div className="flex flex-col gap-2">
            <button
              onClick={() => {
                onClose();
                onOpenQuote();
              }}
              className="w-full min-h-[44px] flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-gradient-to-r from-[#0F5298] to-[#1D74C2] hover:from-[#0C427B] hover:to-[#155FA0] text-white text-[14px] font-semibold shadow-sm transition-all cursor-pointer"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={DEFAULT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="w-full min-h-[44px] flex items-center justify-center gap-2 py-2.5 px-5 rounded-full bg-[#168052] hover:bg-[#126641] text-white text-[13.5px] font-semibold shadow-xs transition-all cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>

          {/* Quick contact details */}
          <div className="space-y-2 pt-1 text-xs sm:text-sm text-[#4A657D]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <a
                href={`tel:${CONTACT_INFO.primaryPhoneTel}`}
                className="flex items-center gap-2 hover:text-[#0F67B1] transition-colors py-1 whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#0F67B1] shrink-0" />
                <span>{CONTACT_INFO.primaryPhoneDisplay}</span>
              </a>
              <a
                href={`tel:${CONTACT_INFO.secondaryPhoneTel}`}
                className="flex items-center gap-2 hover:text-[#0F67B1] transition-colors py-1 whitespace-nowrap"
              >
                <span>/ {CONTACT_INFO.secondaryPhoneDisplay}</span>
              </a>
            </div>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="flex items-center gap-2.5 hover:text-[#0F67B1] transition-colors py-1"
            >
              <Mail className="w-4 h-4 text-[#0F67B1] shrink-0" />
              <span className="break-all">{CONTACT_INFO.email}</span>
            </a>
            <div className="flex items-start gap-2.5 py-1">
              <MapPin className="w-4 h-4 text-[#0F67B1] shrink-0 mt-0.5" />
              <span>{CONTACT_INFO.fullAddress}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-[#4A657D] pt-2 border-t border-[#D8E7F3]/60">
            <ShieldCheck className="w-4 h-4 text-[#168052] shrink-0" />
            <span>MNRE Approved & KSEB Certified</span>
          </div>
        </div>
      </div>
    </div>
  );
}
