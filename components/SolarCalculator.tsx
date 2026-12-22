"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, MessageSquare, Zap } from "lucide-react";
import { buildWhatsAppEnquiryUrl } from "@/lib/whatsapp";

export interface SolarEstimateDetails {
  units: number;
  billingCycle: "monthly" | "bimonthly";
  currentCharge: number;
  reducedCharge: number;
  kw: number;
  savings: number;
  type: "residential" | "commercial";
}

interface SolarCalculatorProps {
  onOpenQuoteWithEstimate: (details: SolarEstimateDetails) => void;
}

/**
 * Estimates electricity bill (INR) from units consumed (kWh) and property type,
 * scaling slab thresholds automatically for monthly vs 2-month KSEB billing cycles.
 */
function calculateElectricityCharge(
  units: number,
  propertyType: "residential" | "commercial",
  billingCycle: "monthly" | "bimonthly"
): { totalCharge: number; fixedCharge: number; monthlyUnits: number } {
  const months = billingCycle === "bimonthly" ? 2 : 1;
  const safeUnits = Math.max(0, units);
  const monthlyUnits = safeUnits / months;

  if (propertyType === "commercial") {
    const fixedPerMonth = monthlyUnits <= 500 ? 320 : 480;
    const rate = monthlyUnits <= 500 ? 9.8 : 10.6;
    const fixedCharge = fixedPerMonth * months;
    const totalCharge = Math.round(safeUnits * rate + fixedCharge);
    return { totalCharge, fixedCharge, monthlyUnits };
  }

  // Residential progressive slab estimate (KSEB style)
  const fixedPerMonth = monthlyUnits <= 150 ? 110 : monthlyUnits <= 300 ? 180 : 250;
  const fixedCharge = fixedPerMonth * months;

  let energyChargeMonthly = 0;
  if (monthlyUnits <= 250) {
    const s1 = Math.min(monthlyUnits, 50);
    const s2 = Math.max(0, Math.min(monthlyUnits - 50, 50));
    const s3 = Math.max(0, Math.min(monthlyUnits - 100, 50));
    const s4 = Math.max(0, Math.min(monthlyUnits - 150, 50));
    const s5 = Math.max(0, Math.min(monthlyUnits - 200, 50));
    energyChargeMonthly = s1 * 3.35 + s2 * 4.25 + s3 * 5.35 + s4 * 7.0 + s5 * 8.2;
  } else {
    const nonTelescopicRate =
      monthlyUnits <= 300
        ? 6.9
        : monthlyUnits <= 400
          ? 7.85
          : monthlyUnits <= 500
            ? 8.45
            : 9.0;
    energyChargeMonthly = monthlyUnits * nonTelescopicRate;
  }

  const totalCharge = Math.round(energyChargeMonthly * months + fixedCharge);
  return { totalCharge, fixedCharge, monthlyUnits };
}

export default function SolarCalculator({ onOpenQuoteWithEstimate }: SolarCalculatorProps) {
  const [propertyType, setPropertyType] = useState<"residential" | "commercial">("residential");
  const [billingCycle, setBillingCycle] = useState<"monthly" | "bimonthly">("monthly");
  const [unitsUsed, setUnitsUsed] = useState<number>(400);

  const cycleMonths = billingCycle === "bimonthly" ? 2 : 1;
  const minUnits =
    propertyType === "residential" ? 100 * cycleMonths : 300 * cycleMonths;
  const maxUnits =
    propertyType === "residential" ? 2000 * cycleMonths : 12000 * cycleMonths;
  const stepUnits = propertyType === "residential" ? 25 : 100;

  const handleCycleChange = (nextCycle: "monthly" | "bimonthly") => {
    if (nextCycle === billingCycle) return;
    const scaled =
      nextCycle === "bimonthly" ? Math.round(unitsUsed * 2) : Math.round(unitsUsed / 2);
    setBillingCycle(nextCycle);
    setUnitsUsed(Math.max(50, scaled));
  };

  const handlePropertyChange = (nextType: "residential" | "commercial") => {
    if (nextType === propertyType) return;
    setPropertyType(nextType);
    if (nextType === "commercial") {
      setUnitsUsed(Math.max(500 * cycleMonths, unitsUsed));
    } else {
      setUnitsUsed(Math.min(1800 * cycleMonths, Math.max(150 * cycleMonths, unitsUsed)));
    }
  };

  const { totalCharge: currentCharge, fixedCharge, monthlyUnits } = calculateElectricityCharge(
    unitsUsed,
    propertyType,
    billingCycle
  );

  // 1 kW rooftop solar generates ~120 units (kWh) per month
  const recommendedKW = Math.max(
    1,
    Math.min(100, Math.round((monthlyUnits / 120) * 2) / 2)
  );
  const solarUnitsGenerated = Math.round(recommendedKW * 120 * cycleMonths);

  // Remaining net grid units after solar offset (usually 0 for appropriately sized systems)
  const netGridUnits = Math.max(0, unitsUsed - solarUnitsGenerated);
  const extraEnergyCharge =
    netGridUnits > 0
      ? Math.round(netGridUnits * (propertyType === "residential" ? 4.5 : 9.8))
      : 0;
  const reducedCharge = Math.min(currentCharge, fixedCharge + extraEnergyCharge);
  const costReduced = Math.max(0, currentCharge - reducedCharge);
  const reductionPercent =
    currentCharge > 0 ? Math.min(98, Math.round((costReduced / currentCharge) * 100)) : 0;

  const monthlySavings = Math.round(costReduced / cycleMonths);
  const annualSavings = monthlySavings * 12;
  const lifetime25YearSavings = Math.round(annualSavings * 25 * 1.15);

  const periodLabel = billingCycle === "bimonthly" ? "2 months" : "month";
  const presets =
    propertyType === "residential"
      ? [200, 400, 600, 1000].map((v) => v * cycleMonths)
      : [500, 1500, 3000, 6000].map((v) => v * cycleMonths);

  const directWhatsAppUrl = buildWhatsAppEnquiryUrl({
    name: "Website Visitor",
    phone: "Enquiry via Calculator",
    serviceType: propertyType === "commercial" ? "Commercial Solar" : "Residential Solar",
    monthlyBill: `₹${Math.round(currentCharge / cycleMonths).toLocaleString("en-IN")} / month`,
    message: `Units used: ${unitsUsed.toLocaleString("en-IN")} units per ${periodLabel} | Current electricity charge: ₹${currentCharge.toLocaleString("en-IN")} | Estimated reduced bill with ${recommendedKW} kW solar: ₹${reducedCharge.toLocaleString("en-IN")} (saves ₹${costReduced.toLocaleString("en-IN")} per ${periodLabel})`,
  });

  return (
    <section id="calculator" className="py-14 sm:py-20 lg:py-24 bg-[#FFFFFF] border-t border-[#D8E7F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#FEF3C7] text-[#B45309] text-[11px] sm:text-[12px] font-bold uppercase tracking-wider mb-2.5 sm:mb-3">
            <Zap className="w-3.5 h-3.5 shrink-0" />
            <span>Electricity Unit Calculator</span>
          </div>
          <h2 className="font-display text-2xl xs:text-3xl sm:text-4xl font-extrabold text-[#0C233C] tracking-tight">
            Calculate Your Electricity Cost Reduction
          </h2>
          <p className="text-[14.5px] sm:text-[16px] text-[#4A657D] mt-2.5 sm:mt-3">
            Enter the electricity units you consume to see your current charge, recommended solar
            capacity, and how much your electricity bill drops with solar
          </p>
        </div>

        {/* Calculator Container */}
        <div className="max-w-5xl mx-auto rounded-2xl sm:rounded-3xl bg-[#F5F9FD] border border-[#D8E7F3] p-4 xs:p-6 sm:p-9 lg:p-11 shadow-[0_12px_40px_-15px_rgba(12,35,60,0.08)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-stretch">
            {/* Left: Interactive Unit Controls */}
            <div className="lg:col-span-6 space-y-5 flex flex-col justify-between">
              {/* Property Type Toggle */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#163B5C] mb-2">
                  Property Type
                </label>
                <div className="grid grid-cols-2 gap-2 bg-white p-1.5 rounded-2xl border border-[#D8E7F3]">
                  <button
                    type="button"
                    onClick={() => handlePropertyChange("residential")}
                    className={`py-2.5 px-2.5 sm:px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer min-h-[44px] ${
                      propertyType === "residential"
                        ? "bg-[#0F67B1] text-white shadow-xs"
                        : "text-[#4A657D] hover:text-[#0C233C]"
                    }`}
                  >
                    Residential Home
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePropertyChange("commercial")}
                    className={`py-2.5 px-2.5 sm:px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer min-h-[44px] ${
                      propertyType === "commercial"
                        ? "bg-[#0F67B1] text-white shadow-xs"
                        : "text-[#4A657D] hover:text-[#0C233C]"
                    }`}
                  >
                    Commercial
                  </button>
                </div>
              </div>

              {/* Billing Cycle Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#163B5C] mb-2">
                  Electricity Billing Cycle
                </label>
                <div className="grid grid-cols-2 gap-2 bg-white p-1.5 rounded-2xl border border-[#D8E7F3]">
                  <button
                    type="button"
                    onClick={() => handleCycleChange("monthly")}
                    className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer min-h-[40px] ${
                      billingCycle === "monthly"
                        ? "bg-[#E6F1FC] text-[#0F67B1] border border-[#0F67B1]/25"
                        : "text-[#4A657D] hover:text-[#0C233C]"
                    }`}
                  >
                    Monthly Units
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCycleChange("bimonthly")}
                    className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer min-h-[40px] ${
                      billingCycle === "bimonthly"
                        ? "bg-[#E6F1FC] text-[#0F67B1] border border-[#0F67B1]/25"
                        : "text-[#4A657D] hover:text-[#0C233C]"
                    }`}
                  >
                    2 Months (KSEB Bill)
                  </button>
                </div>
              </div>

              {/* Units Input + Slider */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <label
                    htmlFor="units-used-input"
                    className="text-xs font-bold uppercase tracking-wider text-[#163B5C]"
                  >
                    Units Used ({periodLabel})
                  </label>
                  <div className="flex items-center gap-1.5 bg-white border border-[#D8E7F3] focus-within:border-[#0F67B1] focus-within:ring-2 focus-within:ring-[#0F67B1]/20 rounded-xl px-3 py-1.5">
                    <input
                      id="units-used-input"
                      type="number"
                      min={1}
                      max={50000}
                      value={unitsUsed || ""}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setUnitsUsed(Number.isFinite(val) ? Math.max(0, Math.min(50000, val)) : 0);
                      }}
                      className="w-20 sm:w-24 text-right font-display font-extrabold text-base sm:text-lg text-[#0F67B1] outline-none bg-transparent"
                      aria-label="Enter electricity units consumed"
                    />
                    <span className="text-xs font-semibold text-[#4A657D]">kWh</span>
                  </div>
                </div>

                <input
                  id="units-used-range"
                  type="range"
                  aria-label="Electricity units consumed slider"
                  min={minUnits}
                  max={maxUnits}
                  step={stepUnits}
                  value={Math.min(maxUnits, Math.max(minUnits, unitsUsed))}
                  onChange={(e) => setUnitsUsed(Number(e.target.value))}
                  className="w-full h-3 bg-[#D8E7F3] rounded-lg appearance-none cursor-pointer accent-[#0F67B1]"
                />

                <div className="flex justify-between text-[11px] sm:text-xs text-[#4A657D] mt-2 font-medium">
                  <span>{minUnits.toLocaleString("en-IN")} units</span>
                  <span>{Math.round((minUnits + maxUnits) / 2).toLocaleString("en-IN")} units</span>
                  <span>{maxUnits.toLocaleString("en-IN")}+ units</span>
                </div>
              </div>

              {/* Quick Unit Presets */}
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="text-xs text-[#4A657D] py-1 shrink-0">Common Usage:</span>
                {presets.map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setUnitsUsed(val)}
                    className={`text-xs px-2.5 py-1.5 rounded-lg border transition-colors min-h-[34px] cursor-pointer font-medium ${
                      unitsUsed === val
                        ? "bg-[#0F67B1] text-white border-[#0F67B1]"
                        : "bg-white text-[#4A657D] border-[#D8E7F3] hover:border-[#0F67B1]"
                    }`}
                  >
                    {val.toLocaleString("en-IN")} units
                  </button>
                ))}
              </div>

              {/* Note */}
              <div className="space-y-1.5 pt-1 text-xs text-[#4A657D]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#168052] shrink-0" />
                  <span>Based on KSEB / Indian slab estimates & 120 units per kW monthly yield</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#168052] shrink-0" />
                  <span>Includes Net Metering grid export credit adjustment</span>
                </div>
              </div>
            </div>

            {/* Right: Electricity Cost Before vs After & Total Reduction */}
            <div className="lg:col-span-6 bg-gradient-to-br from-[#0C233C] to-[#13385C] text-white rounded-2xl p-5 sm:p-7 md:p-8 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                  <div>
                    <span className="text-[11px] sm:text-xs uppercase font-bold tracking-wider text-[#93C5FD]">
                      Recommended Solar Plant
                    </span>
                    <div className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
                      {recommendedKW} kW System
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[10.5px] sm:text-xs text-[#BFDBFE] block">Solar Output</span>
                    <span className="px-2.5 py-1 rounded-xl text-[11px] sm:text-xs font-bold bg-[#F59E0B]/20 text-[#FBBF24] border border-[#F59E0B]/30 inline-block mt-1">
                      ~{solarUnitsGenerated.toLocaleString("en-IN")} units / {periodLabel}
                    </span>
                  </div>
                </div>

                {/* Current Electricity Charge vs Reduced Charge */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4 my-4 sm:my-5">
                  <div className="p-3.5 sm:p-4 rounded-xl bg-white/8 border border-white/10">
                    <div className="text-[11px] sm:text-xs text-[#BFDBFE] mb-1">
                      Current Electricity Charge
                    </div>
                    <div className="font-display text-lg sm:text-2xl font-bold text-white/95 line-through decoration-[#F87171]/80 decoration-2">
                      ₹{currentCharge.toLocaleString("en-IN")}
                    </div>
                    <div className="text-[10px] sm:text-[11px] text-[#93C5FD] mt-0.5">
                      For {unitsUsed.toLocaleString("en-IN")} units / {periodLabel}
                    </div>
                  </div>

                  <div className="p-3.5 sm:p-4 rounded-xl bg-white/8 border border-white/10">
                    <div className="text-[11px] sm:text-xs text-[#BFDBFE] mb-1">
                      Reduced Charge With Solar
                    </div>
                    <div className="font-display text-lg sm:text-2xl font-bold text-[#38BDF8]">
                      ₹{reducedCharge.toLocaleString("en-IN")}
                    </div>
                    <div className="text-[10px] sm:text-[11px] text-[#93C5FD] mt-0.5">
                      {netGridUnits === 0 ? "Minimum meter charge only" : `${netGridUnits} net grid units`}
                    </div>
                  </div>
                </div>

                {/* Highlighted Cost Reduction Banner */}
                <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-r from-[#168052]/35 to-[#168052]/20 border border-[#34D399]/35 mb-4 sm:mb-5">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs sm:text-sm font-semibold text-[#D1FAE5]">
                      Electricity Cost Reduced (You Save)
                    </span>
                    <span className="text-[11px] font-bold bg-[#34D399]/20 text-[#34D399] px-2.5 py-0.5 rounded-full shrink-0">
                      {reductionPercent}% Lower
                    </span>
                  </div>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#34D399]">
                    ₹{costReduced.toLocaleString("en-IN")}
                    <span className="text-xs sm:text-sm font-medium text-[#D1FAE5] ml-1.5">
                      / {periodLabel}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-[#D1FAE5]/90 mt-2 pt-2 border-t border-white/10">
                    <span>
                      Annual Savings: <strong className="text-white">₹{annualSavings.toLocaleString("en-IN")}</strong>
                    </span>
                    <span>
                      25 Year Total: <strong className="text-[#FBBF24]">₹{(lifetime25YearSavings / 100000).toFixed(1)} Lakhs</strong>
                    </span>
                  </div>
                </div>
              </div>

              {/* Action CTAs */}
              <div className="flex flex-col xs:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuoteWithEstimate({
                      units: unitsUsed,
                      billingCycle,
                      currentCharge,
                      reducedCharge,
                      kw: recommendedKW,
                      savings: monthlySavings,
                      type: propertyType,
                    })
                  }
                  className="flex-1 min-h-[46px] py-3 px-4 sm:px-5 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#FBBF24] hover:to-[#F59E0B] text-[#0C233C] font-bold text-xs sm:text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>Get Quote for {recommendedKW} kW</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] py-3 px-4 sm:px-5 rounded-full bg-white/12 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 text-[#34D399] shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
