"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, ChevronRight, X } from "lucide-react";
import { useMobileCarousel } from "@/lib/useMobileCarousel";

interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  specs: string;
  idealFor: string;
  image: string;
}

const servicesData: ServiceItem[] = [
  {
    id: "residential",
    number: "01",
    title: "Residential Solar",
    shortDesc: "Power your home with clean, renewable energy.",
    fullDesc:
      "Engineered for modern villas and residential bungalows. Enjoy up to 90% savings on domestic electricity bills with smart net-metering and sleek monocrystalline panels that elevate your home's architecture.",
    features: [
      "On-grid, Hybrid, and Off-grid configurations",
      "KSEB / State DISCOM Net-Metering approval handled end-to-end",
      "Tier-1 All-Black Monocrystalline PERC/TOPCon Panels",
      "Smartphone companion app for live solar generation tracking",
    ],
    specs: "3 kW to 15 kW Systems",
    idealFor: "Individual Homes, Villas, and Apartments",
    image: "/kerala-residential-solar.jpg",
  },
  {
    id: "commercial",
    number: "02",
    title: "Commercial Solar",
    shortDesc: "Reduce operational costs and increase sustainability.",
    fullDesc:
      "Transform idle rooftop space into a profitable clean power asset. Our commercial rooftop installations deliver rapid payback, accelerated depreciation tax benefits, and stable predictable energy costs for businesses.",
    features: [
      "Commercial tariff cost reduction of up to 75%",
      "Engineered non-penetrative mounting structures for flat roofs",
      "High-efficiency three-phase commercial string inverters",
      "Custom safety walkways, life-lines, and lightning protection",
    ],
    specs: "20 kW to 250 kW Systems",
    idealFor: "Offices, Hospitals, Educational Campuses, Retail Malls",
    image: "/kerala-commercial-solar.jpg",
  },
  {
    id: "industrial",
    number: "03",
    title: "Industrial Solar",
    shortDesc: "Power your business for a brighter future.",
    fullDesc:
      "High-capacity solar infrastructure designed to withstand demanding industrial loads. Engineered for warehouses, manufacturing units, cold storage facilities, and processing plants with heavy daytime power demands.",
    features: [
      "Heavy load synchronization with existing HT transformers and DG sets",
      "Corrosion-resistant anodized aluminium & hot-dip galvanized racking",
      "SCADA-integrated cloud monitoring with automated fault alerts",
      "String-level diagnostics and automated solar cleaning system options",
    ],
    specs: "100 kW to Megawatt (MW) Scale",
    idealFor: "Manufacturing Plants, Warehouses, Cold Storage, Factories",
    image: "/industrial-solar.jpg",
  },
  {
    id: "water-heating",
    number: "04",
    title: "Solar Water Heating",
    shortDesc: "Hot water, naturally.",
    fullDesc:
      "Zero-electricity hot water solutions utilizing advanced evacuated tube collector (ETC) technology and food-grade stainless steel storage tanks. Perfect for domestic use, hospitality, hostels, and hospitals.",
    features: [
      "High-efficiency Borosilicate 3.3 triple-layer evacuated glass tubes",
      "Pressurized and non-pressurized configurations for all water head heights",
      "High-density PUF insulation for 72+ hour heat retention overnight",
      "Backup electrical heating element with digital thermostat for monsoon season",
    ],
    specs: "100 LPD to 5,000+ LPD Capacities",
    idealFor: "Bungalows, Boutique Resorts, Hostels, and Clinics",
    image: "/kerala-resort-solar.jpg",
  },
];

interface ServicesProps {
  onOpenQuote: (serviceTitle?: string) => void;
}

const highlightPillars = [
  {
    eyebrow: "Guaranteed Performance",
    eyebrowColor: "text-[#2878B5]",
    title: "25-Year Linear Warranty",
    desc: "Tier-1 photovoltaic modules designed to deliver over 85% generation capacity even after a quarter of a century.",
  },
  {
    eyebrow: "Govt. Subsidies & Approvals",
    eyebrowColor: "text-[#34815B]",
    title: "Hassle-Free Net Metering",
    desc: "We handle the entire DISCOM application, inspection documentation, meter replacement, and MNRE subsidy disbursement.",
  },
  {
    eyebrow: "Engineering Precision",
    eyebrowColor: "text-[#2878B5]",
    title: "Wind Load Rated Structures",
    desc: "Structural frameworks certified to withstand cyclone-level wind velocities up to 160 km/h without rooftop punctures.",
  },
];

export default function Services({ onOpenQuote }: ServicesProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  // Close modal on Escape & prevent background scroll when open
  React.useEffect(() => {
    if (!selectedService) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedService(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [selectedService]);

  const serviceCarousel = useMobileCarousel({
    itemCount: servicesData.length,
    maxWidth: 640,
    intervalMs: 3500,
    pausedExternally: Boolean(selectedService),
  });

  const highlightCarousel = useMobileCarousel({
    itemCount: highlightPillars.length,
    maxWidth: 768,
    intervalMs: 3800,
    pausedExternally: Boolean(selectedService),
  });

  return (
    <section id="services" className="py-14 sm:py-20 lg:py-28 bg-[#FFFFFF] border-t border-[#D8E7F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header matching the reference image layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12 sm:mb-16">
          {/* Left Column: Heading & Description */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F1FC] text-[#0F67B1] text-[11px] sm:text-[11.5px] font-bold tracking-[0.16em] uppercase mb-3.5 sm:mb-4">
              Our Solutions
            </div>
            <h2 className="font-display text-2xl xs:text-3xl sm:text-4xl font-extrabold text-[#0C233C] tracking-tight leading-[1.16] mb-4 sm:mb-5">
              Smart Solar Solutions
              <br />
              for Every Space
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#4A657D] leading-relaxed mb-6 sm:mb-7">
              From homes to large-scale commercial projects, we design and deliver solar systems
              that fit your energy needs and budget.
            </p>
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-full border border-[#D8E7F3] hover:border-[#0F67B1] bg-[#F5F9FD] hover:bg-[#E6F1FC] text-[#0C233C] hover:text-[#0F67B1] text-[13.5px] sm:text-[14px] font-semibold transition-all group shadow-2xs min-h-[44px]"
            >
              <span>Explore Our Projects</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          {/* Right Column: Auto-scrolling Carousel on Mobile (<640px), 2x2 Bento Grid on Tablet & Desktop */}
          <div className="lg:col-span-7">
            <div
              ref={serviceCarousel.trackRef}
              onScroll={serviceCarousel.handleScroll}
              {...serviceCarousel.interactionProps}
              className="flex sm:grid sm:grid-cols-2 gap-4 sm:gap-5 overflow-x-auto sm:overflow-visible snap-x snap-mandatory sm:snap-none scroll-smooth -mx-4 px-4 scroll-px-4 sm:mx-0 sm:px-0 pb-2 sm:pb-0 no-scrollbar"
            >
              {servicesData.map((service) => {
                return (
                  <div
                    key={service.id}
                    onClick={() => setSelectedService(service)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedService(service);
                      }
                    }}
                    className="snap-start shrink-0 w-[82vw] max-w-[320px] sm:w-auto sm:max-w-none group cursor-pointer flex flex-col p-5 sm:p-6 rounded-2xl bg-[#FFFFFF] border border-[#D8E7F3] hover:border-[#0F67B1]/60 hover:bg-[#F5F9FD]/60 transition-all duration-300 sm:hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-12px_rgba(15,103,177,0.18)] text-left focus:outline-none focus:ring-2 focus:ring-[#0F67B1]"
                  >
                    <div className="flex items-center justify-between gap-2 mb-4 sm:mb-5">
                      <span className="font-mono text-xs font-bold text-[#0F67B1] bg-[#E6F1FC] px-2.5 py-1 rounded-md tracking-wider shrink-0">
                        {service.number}
                      </span>
                      <span className="text-[10.5px] xs:text-[11px] font-semibold text-[#4A657D] bg-[#F5F9FD] border border-[#D8E7F3] px-2.5 py-0.5 rounded-full truncate max-w-[170px]">
                        {service.specs}
                      </span>
                    </div>

                    <h3 className="font-display text-[17px] sm:text-[18px] font-bold text-[#0C233C] group-hover:text-[#0F67B1] transition-colors mb-2">
                      {service.title}
                    </h3>

                    <p className="text-[13px] sm:text-[13.5px] text-[#4A657D] leading-relaxed mb-4 sm:mb-5 flex-grow">
                      {service.shortDesc}
                    </p>

                    <div className="flex items-center text-[12px] sm:text-[12.5px] font-semibold text-[#0F67B1] pt-3 border-t border-[#D8E7F3]/70 group-hover:translate-x-0.5 transition-transform min-h-[36px]">
                      <span>View Specifications</span>
                      <ChevronRight className="w-4 h-4 ml-0.5" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile Carousel Indicators */}
            <div className="flex sm:hidden items-center justify-center gap-2 mt-4">
              {servicesData.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => serviceCarousel.scrollToSlide(idx)}
                  aria-label={`View ${s.title}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    serviceCarousel.activeSlide === idx ? "w-6 bg-[#0F67B1]" : "w-2 bg-[#D8E7F3]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Highlight Grid Feature: Auto-scroll carousel on Mobile (<768px), 3-col Grid on Tablet/Desktop */}
        <div className="pt-6 border-t border-[#D8E7F3]">
          <div
            ref={highlightCarousel.trackRef}
            onScroll={highlightCarousel.handleScroll}
            {...highlightCarousel.interactionProps}
            className="flex md:grid md:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none scroll-smooth -mx-4 px-4 scroll-px-4 md:mx-0 md:px-0 pb-2 md:pb-0 no-scrollbar"
          >
            {highlightPillars.map((item) => (
              <div
                key={item.title}
                className="snap-start shrink-0 w-[82vw] max-w-[330px] md:w-auto md:max-w-none p-5 sm:p-6 rounded-2xl bg-[#F0F8FF] border border-[#D8E7F3]/70"
              >
                <div className={`text-[11px] sm:text-[12px] font-bold uppercase tracking-wider mb-1 ${item.eyebrowColor}`}>
                  {item.eyebrow}
                </div>
                <div className="text-lg sm:text-xl font-bold text-[#163B5C] mb-2">{item.title}</div>
                <p className="text-xs sm:text-sm text-[#58758E] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="flex md:hidden items-center justify-center gap-2 mt-3">
            {highlightPillars.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => highlightCarousel.scrollToSlide(idx)}
                aria-label={`View ${item.title}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  highlightCarousel.activeSlide === idx ? "w-6 bg-[#0F67B1]" : "w-2 bg-[#D8E7F3]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Service Detailed Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
          <div
            className="fixed inset-0 bg-[#0C233C]/60 backdrop-blur-xs transition-opacity"
            onClick={() => setSelectedService(null)}
            aria-hidden="true"
          />

          <div
            className="relative bg-white rounded-2xl max-w-2xl w-full p-4 sm:p-6 md:p-8 shadow-2xl border border-[#D8E7F3] z-10 max-h-[88vh] overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedService.title} details`}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#D8E7F3]">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 pr-2">
                <span className="font-mono text-xs sm:text-sm font-bold text-[#0F67B1] bg-[#E6F1FC] px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg tracking-wider shrink-0">
                  {selectedService.number}
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg sm:text-xl font-bold text-[#163B5C] truncate">{selectedService.title}</h3>
                  <span className="text-[11px] sm:text-xs font-medium text-[#2878B5] bg-[#E4F2FC] px-2.5 py-0.5 rounded-full inline-block truncate max-w-full">
                    {selectedService.specs}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setSelectedService(null)}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-[#58758E] hover:text-[#163B5C] hover:bg-[#F0F8FF] transition-colors shrink-0 cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <p className="text-[14px] sm:text-[15px] text-[#58758E] leading-relaxed">
                {selectedService.fullDesc}
              </p>

              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#163B5C] uppercase tracking-wider mb-2.5">
                  System Highlights & Engineering:
                </h4>
                <ul className="space-y-2">
                  {selectedService.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#58758E]">
                      <CheckCircle2 className="w-4 h-4 text-[#34815B] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3 sm:p-3.5 rounded-xl bg-[#F0F8FF] border border-[#D8E7F3] text-xs sm:text-sm text-[#163B5C]">
                <strong className="text-[#2878B5]">Ideal For:</strong> {selectedService.idealFor}
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
                <button
                  onClick={() => {
                    const title = selectedService.title;
                    setSelectedService(null);
                    onOpenQuote(title);
                  }}
                  className="flex-1 py-3 px-5 sm:px-6 rounded-full bg-gradient-to-r from-[#0F5298] to-[#1D74C2] hover:from-[#0C427B] hover:to-[#155FA0] text-white font-semibold text-xs sm:text-sm transition-all text-center min-h-[44px] cursor-pointer"
                >
                  Request Quote for {selectedService.title}
                </button>
                <button
                  onClick={() => setSelectedService(null)}
                  className="py-3 px-5 sm:px-6 rounded-full border border-[#D8E7F3] text-[#58758E] hover:text-[#163B5C] text-xs sm:text-sm font-semibold transition-colors min-h-[44px] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
