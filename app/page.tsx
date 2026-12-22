"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import SolarHighlightBanner from "@/components/SolarHighlightBanner";
import Portfolio from "@/components/Portfolio";
import SolarCalculator, { type SolarEstimateDetails } from "@/components/SolarCalculator";
import About from "@/components/About";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import BookingBanner from "@/components/BookingBanner";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";

export default function HomePage() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [presetService, setPresetService] = useState<string | undefined>(undefined);
  const [initialContactData, setInitialContactData] = useState<{
    serviceTitle?: string;
    projectName?: string;
    units?: number;
    billingCycle?: "monthly" | "bimonthly";
    currentCharge?: number;
    reducedCharge?: number;
    bill?: number;
    kw?: number;
    savings?: number;
    type?: string;
  } | null>(null);

  // Handler when clicking "Get a Free Quote"
  const handleOpenQuote = (serviceTitle?: string) => {
    setPresetService(serviceTitle);
    setIsQuoteModalOpen(true);
  };

  // Handler when clicking "Inquire About Similar Setup" from Portfolio
  const handlePortfolioQuote = (projectName?: string) => {
    setInitialContactData({ projectName });
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Handler when clicking "Get Quote for X kW" from SolarCalculator
  const handleCalculatorQuote = (details: SolarEstimateDetails) => {
    setInitialContactData({
      units: details.units,
      billingCycle: details.billingCycle,
      currentCharge: details.currentCharge,
      reducedCharge: details.reducedCharge,
      bill: details.billingCycle === "bimonthly" ? Math.round(details.currentCharge / 2) : details.currentCharge,
      kw: details.kw,
      savings: details.savings,
      type: details.type,
    });
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen flex flex-col bg-[#F5F9FD] text-[#0C233C] selection:bg-[#0F67B1] selection:text-white w-full overflow-x-hidden">
      {/* Navigation Header */}
      <Header onOpenQuote={() => handleOpenQuote()} />

      {/* Hero Section */}
      <Hero onOpenQuote={() => handleOpenQuote()} />

      {/* Solar Solutions Section matching reference image */}
      <Services onOpenQuote={handleOpenQuote} />

      {/* Angled Solar Panel Highlight Banner */}
      <SolarHighlightBanner />

      {/* Solar Portfolio & Project Showcase */}
      <Portfolio onOpenQuote={handlePortfolioQuote} />

      {/* Electricity Unit & Cost Reduction Calculator */}
      <SolarCalculator onOpenQuoteWithEstimate={handleCalculatorQuote} />

      {/* About Kochuvila Solars */}
      <About onOpenQuote={() => handleOpenQuote()} />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Testimonials */}
      <Testimonials />

      {/* Consultation Booking CTA Section */}
      <BookingBanner onOpenQuote={() => handleOpenQuote()} />

      {/* Contact Section with Office Location & WhatsApp Enquiry */}
      <Contact initialData={initialContactData} />

      {/* Footer */}
      <Footer onOpenQuote={() => handleOpenQuote()} />

      {/* Modals */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        presetService={presetService}
      />
    </main>
  );
}
