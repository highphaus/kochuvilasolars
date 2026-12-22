"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ArrowRight, Menu } from "lucide-react";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";

interface HeaderProps {
  onOpenQuote: () => void;
}

export default function Header({ onOpenQuote }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const handleCloseMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

  useEffect(() => {
    const handleScroll = () => {
      const heroEl = document.getElementById("hero");
      const scrollTop =
        window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
      const threshold = heroEl ? Math.max(180, Math.min(440, heroEl.offsetHeight * 0.45)) : 300;
      setIsScrolled(scrollTop >= threshold);

      // Track active section for nav indicator
      const sections = ["hero", "about", "services", "portfolio", "calculator", "contact"];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("scroll", handleScroll, { passive: true, capture: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("scroll", handleScroll, { capture: true });
    };
  }, []);

  const navLinks = [
    { label: "Home", href: "#hero", id: "hero" },
    { label: "About", href: "#about", id: "about" },
    { label: "Services", href: "#services", id: "services" },
    { label: "Projects", href: "#portfolio", id: "portfolio" },
    { label: "Calculator", href: "#calculator", id: "calculator" },
    { label: "Contact", href: "#contact", id: "contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-xl border-b border-[#D8E7F3]/80 py-2.5 sm:py-3 shadow-[0_4px_24px_rgba(12,35,60,0.08)]"
            : "bg-transparent py-3.5 sm:py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2">
            {/* Left: Brand Logo */}
            <div className="shrink-0">
              <Logo />
            </div>

            {/* Center: Desktop Navigation */}
            <nav
              className={`hidden lg:flex items-center space-x-6 xl:space-x-8 text-[14px] xl:text-[14.5px] font-semibold transition-colors ${
                isScrolled ? "text-[#4A657D]" : "text-[#0C233C]/90"
              }`}
              aria-label="Primary navigation"
            >
              {navLinks.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`relative py-1.5 whitespace-nowrap transition-colors hover:text-[#0C233C] ${
                      isActive ? "text-[#0C233C] font-semibold" : ""
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#0F67B1] to-[#38BDF8] rounded-full" />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Right: Get a Free Quote Button + Hamburger Menu */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                onClick={onOpenQuote}
                className="hidden sm:inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-gradient-to-r from-[#0F5298] to-[#1D74C2] hover:from-[#0C427B] hover:to-[#155FA0] text-white text-[13px] sm:text-[13.5px] font-semibold whitespace-nowrap transition-all shadow-sm hover:shadow-md transform active:scale-95 group cursor-pointer min-h-[42px]"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 shrink-0" />
              </button>

              {/* Hamburger Button for mobile & tablet (<1024px), min 44px touch target */}
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden w-11 h-11 rounded-xl text-[#0C233C] hover:bg-[#E6F1FC] active:bg-[#D8E7F3] flex items-center justify-center transition-colors cursor-pointer border border-transparent hover:border-[#D8E7F3]"
                aria-label="Open mobile navigation menu"
              >
                <Menu className="w-6 h-6 text-[#0C233C]" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile / Side drawer */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={handleCloseMobileMenu}
        onOpenQuote={onOpenQuote}
      />
    </>
  );
}
