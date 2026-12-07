"use client";

import React, { useState, useEffect } from "react";
import { X, ArrowRight, Play } from "lucide-react";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenQuote: () => void;
}

export default function VideoModal({ isOpen, onClose, onOpenQuote }: VideoModalProps) {
  const [activeStep, setActiveStep] = useState(0);

  // Close on Escape key & lock background scroll
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const steps = [
    {
      title: "1. Sunlight Harvest",
      time: "0:25",
      desc: "Solar PV panels installed on your rooftop absorb abundant solar irradiation. Our Tier 1 monocrystalline cells convert photon particles into clean Direct Current (DC) power.",
      stat: "Up to 22.8% Conversion Efficiency",
    },
    {
      title: "2. Precision Inversion",
      time: "0:55",
      desc: "The smart inverter instantly converts raw DC power into synchronized Alternating Current (AC) matching the exact frequency and voltage of your grid connection.",
      stat: "98.6% Inverter Conversion Rate",
    },
    {
      title: "3. Direct Daytime Power",
      time: "1:20",
      desc: "Your home or commercial facility powers air conditioners, lighting, computers, and EV chargers directly with zero draw from the electricity grid.",
      stat: "Instant Daytime Bill Neutralization",
    },
    {
      title: "4. Smart Net Metering Export",
      time: "1:50",
      desc: "Any surplus electricity generated is seamlessly exported into the utility grid. Your bidirectional net meter records exports accurately, accumulating financial credits.",
      stat: "Zero Energy Wastage",
    },
    {
      title: "5. Night & Monsoon Continuity",
      time: "2:00",
      desc: "At night or during heavy rains, your accumulated export credits offset your usage, or hybrid battery storage seamlessly powers critical loads without flicker.",
      stat: "24/7 Energy Security",
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="How Solar Energy Works walkthrough"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0C233C]/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div className="relative z-10 w-full max-w-3xl bg-white rounded-2xl sm:rounded-3xl border border-[#D8E7F3] shadow-2xl p-4 sm:p-7 md:p-8 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#D8E7F3]">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 pr-2">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#E4F2FC] flex items-center justify-center text-[#2878B5] shrink-0">
              <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-[#2878B5] translate-x-0.5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-base sm:text-xl font-bold text-[#163B5C] truncate">
                How Solar Energy Works
              </h3>
              <p className="text-[11px] sm:text-xs text-[#58758E] truncate">
                2 Minute Visual Engineering Walkthrough
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-[#58758E] hover:text-[#163B5C] hover:bg-[#F0F8FF] transition-colors shrink-0 cursor-pointer"
            aria-label="Close walkthrough"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video / Interactive Player Stage */}
        <div className="mt-4 sm:mt-6">
          <div className="relative min-h-[300px] w-full rounded-xl sm:rounded-2xl bg-[#0C233C] overflow-hidden p-4 sm:p-6 md:p-8 flex flex-col justify-between text-white border border-[#163B5C]">
            {/* Ambient solar graphic */}
            <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[#2878B5]/30 blur-3xl pointer-events-none" />

            {/* Top progress indicators */}
            <div className="flex items-center gap-1.5 sm:gap-2 relative z-10">
              {steps.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className="flex-1 py-2 cursor-pointer flex items-center group"
                  aria-label={`Step ${idx + 1}`}
                >
                  <span
                    className={`block h-1.5 w-full rounded-full transition-all ${
                      activeStep === idx
                        ? "bg-[#38BDF8]"
                        : activeStep > idx
                        ? "bg-white/75"
                        : "bg-white/25 group-hover:bg-white/45"
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Center animated step info */}
            <div className="relative z-10 my-auto py-4">
              <div className="flex items-center gap-2.5 sm:gap-3 mb-2.5 sm:mb-3">
                <span className="text-[11px] sm:text-xs font-mono font-bold bg-[#2878B5] text-white px-2.5 py-0.5 rounded-md">
                  {steps[activeStep].time}
                </span>
                <span className="text-[11px] sm:text-xs uppercase tracking-wider text-[#D6EAF8]">
                  Engineering Flow
                </span>
              </div>
              <h4 className="text-xl xs:text-2xl sm:text-3xl font-extrabold text-white mb-2">
                {steps[activeStep].title}
              </h4>
              <p className="text-xs sm:text-sm md:text-base text-[#D6EAF8]/90 max-w-xl leading-relaxed">
                {steps[activeStep].desc}
              </p>
              <div className="mt-3 sm:mt-4 inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold text-[#34815B] bg-[#E8F3EC] px-3 py-1 rounded-full">
                <span>{steps[activeStep].stat}</span>
              </div>
            </div>

            {/* Bottom playback navigation */}
            <div className="flex items-center justify-between pt-3 border-t border-white/10 relative z-10 text-xs">
              <button
                onClick={() => setActiveStep((prev) => (prev > 0 ? prev - 1 : steps.length - 1))}
                className="text-[#D6EAF8] hover:text-white transition-colors py-1 cursor-pointer min-h-[36px] flex items-center"
              >
                ← Previous Stage
              </button>
              <span className="text-white/60">
                Stage {activeStep + 1} of {steps.length}
              </span>
              <button
                onClick={() => setActiveStep((prev) => (prev < steps.length - 1 ? prev + 1 : 0))}
                className="text-[#38BDF8] font-semibold hover:text-white transition-colors flex items-center gap-1 py-1 cursor-pointer min-h-[36px]"
              >
                <span>Next Stage</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-5 sm:mt-6 pt-4 border-t border-[#D8E7F3] flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-xs text-[#58758E] text-center sm:text-left">
            Ready to generate your own clean solar power at your premises?
          </p>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => {
                onClose();
                onOpenQuote();
              }}
              className="w-full sm:w-auto min-h-[44px] py-2.5 px-6 rounded-full bg-gradient-to-r from-[#0F5298] to-[#1D74C2] hover:from-[#0C427B] hover:to-[#155FA0] text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Get Free Feasibility Assessment</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
