"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

interface SolarCalculatorProps {
  onOpenQuoteWithEstimate: (details: { bill: number; kw: number; savings: number; type: string }) => void;
}

export default function SolarCalculator({ onOpenQuoteWithEstimate }: SolarCalculatorProps) {
  const [propertyType, setPropertyType] = useState<"residential" | "commercial">("residential");
  const [monthlyBill, setMonthlyBill] = useState<number>(6500);

  // Estimation formulas (based on standard solar yield ~4 kWh/kWp/day and average tariff)
  // Average residential tariff in Kerala / India ~ ₹7.5/unit; Commercial ~ ₹11/unit
  const ratePerUnit = propertyType === "residential" ? 7.8 : 11.2;
  const unitsConsumed = Math.round(monthlyBill / ratePerUnit);
  // 1 kW solar generates ~ 120 units per month
  const recommendedKW = Math.max(1, Math.min(100, Number((unitsConsumed / 120).toFixed(1))));
  
  // Monthly solar generation value
  const estimatedMonthlyUnits = Math.round(recommendedKW * 120);
  const estimatedMonthlySavings = Math.min(monthlyBill, Math.round(estimatedMonthlyUnits * ratePerUnit * 0.9));
  const estimatedAnnualSavings = estimatedMonthlySavings * 12;
  const lifetime25YearSavings = Math.round(estimatedAnnualSavings * 25 * 1.15); // taking into account tariff escalation
  const treesEquivalent = Math.round(recommendedKW * 18);
  const co2TonnesPerYear = Number((recommendedKW * 1.25).toFixed(1));

  return (
    <section id="calculator" className="py-14 sm:py-20 lg:py-28 bg-[#FFFFFF] border-t border-[#D8E7F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#FEF3C7] text-[#B45309] text-[11px] sm:text-[12px] font-bold uppercase tracking-wider mb-2.5 sm:mb-3">
            <span>Interactive Estimator</span>
          </div>
          <h2 className="font-display text-2xl xs:text-3xl sm:text-4xl font-extrabold text-[#0C233C] tracking-tight">
            Calculate Your Solar Savings & ROI
          </h2>
          <p className="text-[14.5px] sm:text-[16px] text-[#4A657D] mt-2.5 sm:mt-3">
            Slide your average monthly electricity bill to see the recommended system capacity,
            monthly bill reduction, and 25-year financial payoff.
          </p>
        </div>

        {/* Calculator Main Box */}
        <div className="max-w-5xl mx-auto rounded-2xl sm:rounded-3xl bg-[#F5F9FD] border border-[#D8E7F3] p-4 xs:p-6 sm:p-10 lg:p-12 shadow-[0_12px_40px_-15px_rgba(12,35,60,0.08)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left: Interactive Controls */}
            <div className="lg:col-span-6 space-y-5 sm:space-y-6 flex flex-col justify-between">
              {/* Property Type Toggle */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#163B5C] mb-2">
                  1. Select Property Type
                </label>
                <div className="grid grid-cols-1 xs:grid-cols-2 gap-2 sm:gap-3 bg-white p-1.5 rounded-2xl border border-[#D8E7F3]">
                  <button
                    type="button"
                    onClick={() => {
                      setPropertyType("residential");
                      setMonthlyBill((b) => Math.min(35000, Math.max(1500, b)));
                    }}
                    className={`py-2.5 px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer min-h-[44px] ${
                      propertyType === "residential"
                        ? "bg-[#2878B5] text-white shadow-xs"
                        : "text-[#58758E] hover:text-[#163B5C]"
                    }`}
                  >
                    Residential Villa / Home
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPropertyType("commercial");
                      setMonthlyBill((b) => Math.max(8000, b));
                    }}
                    className={`py-2.5 px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer min-h-[44px] ${
                      propertyType === "commercial"
                        ? "bg-[#2878B5] text-white shadow-xs"
                        : "text-[#58758E] hover:text-[#163B5C]"
                    }`}
                  >
                    Commercial / Business
                  </button>
                </div>
              </div>

              {/* Monthly Bill Slider */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <label htmlFor="monthly-bill-range" className="text-xs font-bold uppercase tracking-wider text-[#163B5C]">
                    2. Monthly Power Bill
                  </label>
                  <span className="text-lg sm:text-xl font-extrabold text-[#2878B5]">
                    ₹{monthlyBill.toLocaleString("en-IN")}
                  </span>
                </div>

                <input
                  id="monthly-bill-range"
                  type="range"
                  aria-label="Average monthly power bill"
                  min={propertyType === "residential" ? 1500 : 8000}
                  max={propertyType === "residential" ? 35000 : 250000}
                  step={propertyType === "residential" ? 500 : 2000}
                  value={monthlyBill}
                  onChange={(e) => setMonthlyBill(Number(e.target.value))}
                  className="w-full h-3 bg-[#D8E7F3] rounded-lg appearance-none cursor-pointer accent-[#2878B5]"
                />

                <div className="flex justify-between text-[11px] sm:text-xs text-[#58758E] mt-2 font-medium">
                  <span>{propertyType === "residential" ? "₹1,500" : "₹8,000"}</span>
                  <span>{propertyType === "residential" ? "₹18,000" : "₹1,25,000"}</span>
                  <span>{propertyType === "residential" ? "₹35,000+" : "₹2,50,000+"}</span>
                </div>
              </div>

              {/* Quick Bill Preset Pills */}
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-1">
                <span className="text-xs text-[#58758E] py-1 shrink-0">Quick Select:</span>
                {(propertyType === "residential"
                  ? [3000, 6500, 12000, 20000]
                  : [15000, 45000, 90000, 180000]
                ).map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setMonthlyBill(val)}
                    className={`text-xs px-2.5 py-1 rounded-lg border transition-colors min-h-[34px] cursor-pointer ${
                      monthlyBill === val
                        ? "bg-[#2878B5] text-white border-[#2878B5]"
                        : "bg-white text-[#58758E] border-[#D8E7F3] hover:border-[#2878B5]"
                    }`}
                  >
                    ₹{val.toLocaleString("en-IN")}
                  </button>
                ))}
              </div>

              {/* What is included note */}
              <div className="space-y-2 pt-2 text-xs text-[#58758E]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#34815B] shrink-0" />
                  <span>Includes Tier-1 Panels + Bi-directional Smart Net Metering</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#34815B] shrink-0" />
                  <span>Eligible for Central PM Surya Ghar Subsidies up to ₹78,000</span>
                </div>
              </div>
            </div>

            {/* Right: Calculated Yield Cards */}
            <div className="lg:col-span-6 bg-gradient-to-br from-[#0C233C] to-[#13385C] text-white rounded-2xl p-5 sm:p-7 md:p-8 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div>
                    <span className="text-[11px] sm:text-xs uppercase font-bold tracking-wider text-[#93C5FD]">
                      Recommended Solar Plant
                    </span>
                    <div className="font-display text-2xl sm:text-4xl font-extrabold text-white mt-0.5">
                      {recommendedKW} kWp
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-xl text-[11px] sm:text-xs font-bold uppercase tracking-wider bg-[#F59E0B]/20 text-[#FBBF24] border border-[#F59E0B]/30">
                    Tier-1 PV
                  </span>
                </div>

                <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4 my-4 sm:my-5">
                  <div className="p-3.5 sm:p-4 rounded-xl bg-white/8 border border-white/10">
                    <div className="text-[11px] sm:text-xs text-[#BFDBFE] mb-1">Est. Monthly Savings</div>
                    <div className="font-display text-lg sm:text-2xl font-bold text-[#34D399]">
                      ₹{estimatedMonthlySavings.toLocaleString("en-IN")}
                    </div>
                    <div className="text-[10px] sm:text-[11px] text-[#93C5FD] mt-0.5">
                      ~₹{estimatedAnnualSavings.toLocaleString("en-IN")} / year
                    </div>
                  </div>

                  <div className="p-3.5 sm:p-4 rounded-xl bg-white/8 border border-white/10">
                    <div className="text-[11px] sm:text-xs text-[#BFDBFE] mb-1">25-Year Total Savings</div>
                    <div className="font-display text-lg sm:text-2xl font-bold text-[#FBBF24]">
                      ₹{(lifetime25YearSavings / 100000).toFixed(1)} Lakhs
                    </div>
                    <div className="text-[10px] sm:text-[11px] text-[#93C5FD] mt-0.5">Adjusted for tariff rise</div>
                  </div>
                </div>

                {/* Environmental impact */}
                <div className="flex flex-col xs:flex-row xs:items-center justify-between p-3 sm:p-3.5 rounded-xl bg-[#168052]/25 border border-[#34D399]/30 mb-5 sm:mb-6 text-xs text-[#E6F6EE] gap-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#34D399] shrink-0" />
                    <span>
                      Offsets <strong>{co2TonnesPerYear} tons</strong> CO2 / yr
                    </span>
                  </div>
                  <span className="font-semibold text-[#34D399] pl-4 xs:pl-0">{treesEquivalent} Trees / yr</span>
                </div>
              </div>

              {/* Action Button */}
              <button
                type="button"
                onClick={() =>
                  onOpenQuoteWithEstimate({
                    bill: monthlyBill,
                    kw: recommendedKW,
                    savings: estimatedMonthlySavings,
                    type: propertyType,
                  })
                }
                className="w-full min-h-[46px] py-3.5 px-5 sm:px-6 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:from-[#FBBF24] hover:to-[#F59E0B] text-[#0C233C] font-bold text-xs sm:text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Claim This Quote for {recommendedKW} kWp</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
