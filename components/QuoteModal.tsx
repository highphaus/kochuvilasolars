"use client";

import React, { useState, useEffect } from "react";
import { X, Send, CheckCircle2, ShieldCheck } from "lucide-react";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  presetService?: string;
}

export default function QuoteModal({ isOpen, onClose, presetService }: QuoteModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(presetService || "Residential Solar");
  const [monthlyBill, setMonthlyBill] = useState("₹5,000 - ₹10,000");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  // Sync presetService and lock body scroll while modal is open
  useEffect(() => {
    if (presetService) {
      setService(presetService);
    }
  }, [presetService, isOpen]);

  // Close on Escape key & lock background scroll
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsDone(true);
    }, 800);
  };

  const handleClose = () => {
    setIsDone(false);
    setName("");
    setPhone("");
    setEmail("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Get a Free Solar Quote"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0C233C]/60 backdrop-blur-xs transition-opacity"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div className="relative z-10 w-full max-w-lg bg-white rounded-2xl sm:rounded-3xl border border-[#D8E7F3] shadow-2xl p-5 sm:p-7 md:p-8 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-4 border-b border-[#D8E7F3]">
          <div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#0C233C]">Get a Free Solar Quote</h3>
            <p className="text-xs text-[#4A657D]">Fast feasibility report & savings estimate</p>
          </div>

          <button
            onClick={handleClose}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-[#58758E] hover:text-[#163B5C] hover:bg-[#F0F8FF] transition-colors cursor-pointer"
            aria-label="Close quote modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isDone ? (
          <div className="py-6 sm:py-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#E8F3EC] text-[#34815B] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-lg sm:text-xl font-bold text-[#163B5C]">Quote Request Received!</h4>
            <p className="text-xs sm:text-sm text-[#58758E] max-w-xs mx-auto leading-relaxed">
              Thank you, <strong>{name}</strong>. Our solar engineer will review your details and
              reach out at <strong>{phone}</strong> within 2 hours.
            </p>
            <div className="pt-2">
              <button
                onClick={handleClose}
                className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#2878B5] text-white text-xs sm:text-sm font-semibold hover:bg-[#1f659a] transition-colors cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 sm:mt-5 space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#163B5C] mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Thomas Mathew"
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#D8E7F3] focus:border-[#2878B5] outline-none text-base sm:text-xs text-[#163B5C] bg-[#F0F8FF]/30"
              />
            </div>

            <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#163B5C] mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#D8E7F3] focus:border-[#2878B5] outline-none text-base sm:text-xs text-[#163B5C] bg-[#F0F8FF]/30"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#163B5C] mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="thomas@example.com"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#D8E7F3] focus:border-[#2878B5] outline-none text-base sm:text-xs text-[#163B5C] bg-[#F0F8FF]/30"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#163B5C] mb-1.5">
                  System Type
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#D8E7F3] focus:border-[#2878B5] outline-none text-base sm:text-xs text-[#163B5C] bg-[#F0F8FF]/30 cursor-pointer"
                >
                  <option value="Residential Solar">Residential Solar</option>
                  <option value="Commercial Solar">Commercial Solar</option>
                  <option value="Industrial Solar">Industrial Solar</option>
                  <option value="Solar Water Heating">Solar Water Heating</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#163B5C] mb-1.5">
                  Monthly Power Bill
                </label>
                <select
                  value={monthlyBill}
                  onChange={(e) => setMonthlyBill(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#D8E7F3] focus:border-[#2878B5] outline-none text-base sm:text-xs text-[#163B5C] bg-[#F0F8FF]/30 cursor-pointer"
                >
                  <option value="Under ₹3,000">Under ₹3,000</option>
                  <option value="₹3,000 - ₹6,000">₹3,000 - ₹6,000</option>
                  <option value="₹6,000 - ₹12,000">₹6,000 - ₹12,000</option>
                  <option value="₹12,000 - ₹25,000">₹12,000 - ₹25,000</option>
                  <option value="Over ₹25,000">Over ₹25,000</option>
                </select>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[46px] py-3 px-6 rounded-full bg-gradient-to-r from-[#0F5298] to-[#1D74C2] hover:from-[#0C427B] hover:to-[#155FA0] text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
              >
                {isSubmitting ? (
                  <span>Generating Proposal...</span>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Request Free Custom Quote</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center justify-center gap-1.5 text-[10.5px] sm:text-[11px] text-[#58758E] pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#34815B] shrink-0" />
              <span>Includes 100% Free On-Site Shadow Analysis</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
