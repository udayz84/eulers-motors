"use client";

import { useState } from "react";
import DecorativeIcon from "@/components/ui/DecorativeIcon";
import type { StrapiProductLoanCalculator } from "@/types/strapi";

type VehicleType = "HiRANGE" | "HiCITY" | "HiLoad";

const VEHICLE_PRICES: Record<VehicleType, number> = {
  HiRANGE: 1149000,
  HiCITY: 999000,
  HiLoad: 392000,
};

const ANNUAL_RATE = 10.5;

function computeMonthlyEmi(price: number, downPaymentPct: number, months: number) {
  const principal = price * (1 - downPaymentPct / 100);
  const r = ANNUAL_RATE / 12 / 100;
  const pow = Math.pow(1 + r, months);
  const emi = (principal * r * pow) / (pow - 1);
  return Math.round(emi);
}

/**
 * NEO Product Loan / EMI Calculator ("Loan — Loan approved in 48 hours.")
 * Figma node 4744:18049 (1440×624 desktop + responsive mobile).
 */
export default function NeoProductLoan({
  data,
}: {
  data?: StrapiProductLoanCalculator;
} = {}) {
  const [vehicle, setVehicle] = useState<VehicleType>("HiRANGE");
  const [downPaymentPct, setDownPaymentPct] = useState(15);
  const [months, setMonths] = useState(data?.defaultTenureMonths ?? 48);

  const eyebrowText = data?.eyebrow || "Loan";
  const headingText = data?.title || "Loan approved in 48 hours.";
  const subtitleText = data?.subtitle;

  const emi = computeMonthlyEmi(VEHICLE_PRICES[vehicle], downPaymentPct, months);
  const formattedEmi = `₹${emi.toLocaleString("en-IN")}`;

  const downPctRatio = Math.min(1, Math.max(0, (downPaymentPct - 5) / (50 - 5)));
  const monthsRatio = Math.min(1, Math.max(0, (months - 12) / (60 - 12)));

  return (
    <section
      aria-label="NEO Loan EMI Calculator"
      data-node-id="4744:18049"
      className="w-full bg-white"
    >
      {/* Mobile Layout (Figma 4736:15333) */}
      <div
        data-node-id="4736:15333"
        className="flex w-full flex-col items-center bg-white p-[10px] lg:hidden"
      >
        <div
          data-node-id="4736:15334"
          className="relative flex w-full flex-col items-center gap-[34px] overflow-hidden rounded-[8px] bg-[#121212] px-[16px] py-[20px]"
        >
          {/* Ambient glow behind calculator (4736:15335) */}
          <div
            aria-hidden
            className="pointer-events-none absolute -left-[110px] top-[320px] h-[420px] w-[600px] -rotate-[11deg] opacity-90"
            style={{
              background:
                "radial-gradient(ellipse at 25% 65%, rgba(0, 255, 135, 0.38) 0%, rgba(16, 185, 129, 0.22) 32%, transparent 65%), radial-gradient(ellipse at 72% 55%, rgba(29, 111, 255, 0.45) 0%, rgba(24, 136, 234, 0.25) 36%, transparent 68%)",
              filter: "blur(36px)",
            }}
          />

          {/* Top Header (4736:15338) */}
          <div
            data-node-id="4736:15338"
            className="relative z-10 flex w-full flex-col items-start gap-[14px]"
          >
            <div className="flex items-center gap-[6px]">
              <div className="relative size-[14px] shrink-0">
                <DecorativeIcon
                  src="/assets/neo/product/neo-logo-icon.svg"
                  className="size-full"
                />
              </div>
              <p className="font-sans text-[12px] font-normal uppercase leading-normal text-white whitespace-nowrap">
                {eyebrowText}
              </p>
            </div>

            <h2 className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.56px] text-white">
              {headingText}
            </h2>

            <p className="max-w-[333px] font-sans text-[12px] font-normal leading-normal text-white">
              {subtitleText ||
                "We work with 14 banks and finance companies. There is a separate desk for you. Move the slider to see your EMI."}
            </p>
          </div>

          {/* Partners, EMI Output & Calculator (4736:15346) */}
          <div
            data-node-id="4736:15346"
            className="relative z-10 flex w-full flex-col items-center justify-center gap-[16px]"
          >
            {/* Partners */}
            <div className="flex w-full flex-col items-start gap-[12px]">
              <p className="font-sans text-[12px] font-semibold leading-normal text-white">
                Partners
              </p>
              <div className="flex w-full items-center justify-between">
                <div className="relative h-[16.401px] w-[87.82px] shrink-0 mix-blend-color-dodge">
                  <img
                    alt="HDFC Bank"
                    src="/assets/neo/product/partner-hdfc.png"
                    className="size-full max-w-none"
                  />
                </div>
                <div className="relative h-[16.401px] w-[54.009px] shrink-0 overflow-hidden">
                  <img
                    alt="Mahindra Finance"
                    src="/assets/neo/product/partner-mahindra.png"
                    className="absolute left-[-19.94%] top-[-180.49%] h-[459.05%] w-[139.4%] max-w-none"
                  />
                </div>
                <div className="relative h-[16.401px] w-[70.322px] shrink-0">
                  <img
                    alt="Tata Capital"
                    src="/assets/neo/product/partner-tata.png"
                    className="size-full max-w-none"
                  />
                </div>
                <div className="relative h-[20px] w-[56.262px] shrink-0 overflow-hidden bg-white px-0.5">
                  <img
                    alt="Shriram Finance"
                    src="/assets/loan/bank-shriram.png"
                    className="size-full object-contain"
                  />
                </div>
                <div className="flex h-[14px] w-[6px] shrink-0 items-center justify-center">
                  <DecorativeIcon
                    src="/assets/neo/product/chevron-right-white.svg"
                    className="h-[6px] w-[14px] -rotate-90 -scale-y-100"
                  />
                </div>
              </div>
            </div>

            {/* EMI Output Box (4736:15355) */}
            <div
              data-node-id="4736:15355"
              className="w-full rounded-[7.578px] border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.08)] p-[7.578px] backdrop-blur-[24.533px]"
            >
              <div className="flex items-center gap-[16px] px-[12.63px] py-[6px] whitespace-nowrap">
                <p className="font-display text-[42px] font-semibold leading-[1.15] tracking-[-2.52px] text-white">
                  {formattedEmi}
                </p>
                <div className="font-display text-[12px] font-semibold tracking-[-0.36px] text-[rgba(255,255,255,0.4)]">
                  <p className="leading-[1.15]">per month</p>
                  <p className="leading-[1.15]">
                    <span className="text-white">at {ANNUAL_RATE}%</span> interest
                  </p>
                </div>
              </div>
            </div>

            {/* Calculator Card (4736:15359) */}
            <div
              data-node-id="4736:15359"
              className="flex w-full flex-col items-center gap-[12px] rounded-[8px] bg-[rgba(0,0,0,0.42)] p-[12px]"
            >
              {/* Select Vehicle */}
              <div className="flex w-full flex-col items-start gap-[10px]">
                <p className="font-sans text-[12px] font-medium leading-[1.15] tracking-[-0.24px] text-white">
                  Select Vehicle
                </p>
                <div className="grid w-full grid-cols-1 gap-[10px] sm:grid-cols-3 sm:gap-[12px]">
                  <button
                    type="button"
                    onClick={() => setVehicle("HiRANGE")}
                    className={`flex items-center gap-[15px] rounded-[4px] border p-[4px] text-left transition-all ${
                      vehicle === "HiRANGE"
                        ? "border-[rgba(29,111,255,0.5)] bg-white text-[#121212]"
                        : "border-[#00ff87] bg-[rgba(255,255,255,0.04)] text-white opacity-60"
                    }`}
                  >
                    <div
                      className="relative flex size-[48px] shrink-0 items-center justify-center overflow-hidden rounded-[4px]"
                      style={{
                        backgroundImage:
                          vehicle === "HiRANGE"
                            ? "linear-gradient(94.13554258205404deg, rgb(0, 255, 135) 28.559%, rgb(29, 111, 255) 124.97%)"
                            : undefined,
                        backgroundColor: vehicle === "HiRANGE" ? undefined : "#ffffff",
                      }}
                    >
                      <img
                        alt="HiRANGE"
                        src="/assets/neo/savings-calculator/desktop/vehicle-hirange.png"
                        className="size-[46px] rounded-[6.627px] object-cover"
                      />
                    </div>
                    <div className="flex flex-col items-start justify-center gap-[6px] whitespace-nowrap">
                      <span className="font-sans text-[16px] font-bold leading-[1.15] tracking-[-0.32px]">
                        HiRANGE
                      </span>
                      <span className="font-sans text-[12px] font-medium leading-[1.15] tracking-[-0.24px]">
                        1,200 kg
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setVehicle("HiCITY")}
                    className={`flex items-center gap-[15px] rounded-[4px] border p-[4px] text-left transition-all ${
                      vehicle === "HiCITY"
                        ? "border-[rgba(29,111,255,0.5)] bg-white text-[#121212]"
                        : "border-[#00ff87] bg-[rgba(255,255,255,0.04)] text-white opacity-60"
                    }`}
                  >
                    <div
                      className="relative flex size-[48px] shrink-0 items-center justify-center overflow-hidden rounded-[4px]"
                      style={{
                        backgroundImage:
                          vehicle === "HiCITY"
                            ? "linear-gradient(94.13554258205404deg, rgb(0, 255, 135) 28.559%, rgb(29, 111, 255) 124.97%)"
                            : undefined,
                        backgroundColor: vehicle === "HiCITY" ? undefined : "#ffffff",
                      }}
                    >
                      <img
                        alt="HiCITY"
                        src="/assets/neo/savings-calculator/desktop/vehicle-hicity.png"
                        className="size-[46px] rounded-[4px] object-cover"
                      />
                    </div>
                    <div className="flex flex-col items-start justify-center gap-[6px] whitespace-nowrap">
                      <span className="font-sans text-[16px] font-bold leading-[1.15] tracking-[-0.32px]">
                        HiCITY
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setVehicle("HiLoad")}
                    className={`flex items-center gap-[15px] rounded-[4px] border p-[4px] text-left transition-all ${
                      vehicle === "HiLoad"
                        ? "border-[rgba(29,111,255,0.5)] bg-white text-[#121212]"
                        : "border-[#00ff87] bg-[rgba(255,255,255,0.04)] text-white opacity-60"
                    }`}
                  >
                    <div
                      className="relative flex size-[48px] shrink-0 items-center justify-center overflow-hidden rounded-[4px]"
                      style={{
                        backgroundImage:
                          vehicle === "HiLoad"
                            ? "linear-gradient(94.13554258205404deg, rgb(0, 255, 135) 28.559%, rgb(29, 111, 255) 124.97%)"
                            : undefined,
                        backgroundColor: vehicle === "HiLoad" ? undefined : "#ffffff",
                      }}
                    >
                      <img
                        alt="HiLoad"
                        src="/assets/neo/savings-calculator/desktop/vehicle-hicity.png"
                        className="size-[46px] rounded-[4px] object-cover"
                      />
                    </div>
                    <div className="flex flex-col items-start justify-center gap-[6px] whitespace-nowrap">
                      <span className="font-sans text-[16px] font-bold leading-[1.15] tracking-[-0.32px]">
                        HiLoad
                      </span>
                    </div>
                  </button>
                </div>
              </div>

              {/* Down payment slider (4736:15374) */}
              <div className="flex w-full flex-col gap-[8px]">
                <div className="flex w-full items-center justify-between text-white">
                  <p className="font-sans text-[14px] font-medium leading-[1.15] tracking-[-0.28px]">
                    Down payment
                  </p>
                  <p className="font-sans text-[18px] font-bold leading-[1.15] tracking-[-0.36px]">
                    {downPaymentPct}%
                  </p>
                </div>
                <div className="relative h-[18px] w-full">
                  <DecorativeIcon
                    src="/assets/neo/product/slider-ticks.svg"
                    fit="cover"
                    className="pointer-events-none absolute inset-x-0 top-1/2 h-[12px] w-full -translate-y-1/2"
                  />
                  <div
                    className="pointer-events-none absolute left-0 top-1/2 h-[12px] -translate-y-1/2 overflow-hidden bg-gradient-to-r from-[#030e19] to-[#1888ea] to-[93.72%]"
                    style={{ width: `calc(${downPctRatio * 100}% + ${12 * (1 - downPctRatio)}px)` }}
                  >
                    <div className="absolute right-[4px] top-[-4px] h-[22px] w-[16px] rounded-full bg-[#07dea3] blur-[3.2px]" />
                  </div>
                  <div
                    className="pointer-events-none absolute top-1/2 flex h-[18px] w-[24px] -translate-y-1/2 items-center justify-center gap-[1.8px] overflow-hidden rounded-[4.5px] border-[1.125px] border-[#00ff87] bg-[#121212] px-[2.7px] py-[1.8px] shadow-[inset_0px_0px_6.75px_0px_#1a62e3]"
                    style={{ left: `calc(${downPctRatio * 100}% - ${downPctRatio * 24}px)` }}
                  >
                    <span className="h-[7.875px] w-[0.9px] rounded-full bg-[#ccc]" />
                    <span className="h-[7.875px] w-[0.9px] rounded-full bg-[#ccc]" />
                    <span className="h-[7.875px] w-[0.9px] rounded-full bg-[#ccc]" />
                  </div>
                  <input
                    type="range"
                    aria-label="Down payment percentage"
                    min={5}
                    max={50}
                    step={1}
                    value={downPaymentPct}
                    onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                    className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                  />
                </div>
              </div>

              {/* Divider */}
              <div className="h-px w-full bg-white/15" />

              {/* Number of months slider (4736:15388) */}
              <div className="flex w-full flex-col gap-[8px]">
                <div className="flex w-full items-center justify-between text-white">
                  <p className="font-sans text-[14px] font-medium leading-[1.15] tracking-[-0.28px]">
                    Number of months
                  </p>
                  <p className="font-sans text-[18px] font-bold leading-[1.15] tracking-[-0.36px]">
                    {months} months
                  </p>
                </div>
                <div className="relative h-[18px] w-full">
                  <DecorativeIcon
                    src="/assets/neo/product/slider-ticks.svg"
                    fit="cover"
                    className="pointer-events-none absolute inset-x-0 top-1/2 h-[12px] w-full -translate-y-1/2"
                  />
                  <div
                    className="pointer-events-none absolute left-0 top-1/2 h-[12px] -translate-y-1/2 overflow-hidden bg-gradient-to-r from-[#030e19] to-[#1888ea] to-[93.72%]"
                    style={{ width: `calc(${monthsRatio * 100}% + ${12 * (1 - monthsRatio)}px)` }}
                  >
                    <div className="absolute right-[4px] top-[-4px] h-[22px] w-[16px] rounded-full bg-[#07dea3] blur-[3.2px]" />
                  </div>
                  <div
                    className="pointer-events-none absolute top-1/2 flex h-[18px] w-[24px] -translate-y-1/2 items-center justify-center gap-[1.8px] overflow-hidden rounded-[4.5px] border-[1.125px] border-[#00ff87] bg-[#121212] px-[2.7px] py-[1.8px] shadow-[inset_0px_0px_6.75px_0px_#1a62e3]"
                    style={{ left: `calc(${monthsRatio * 100}% - ${monthsRatio * 24}px)` }}
                  >
                    <span className="h-[7.875px] w-[0.9px] rounded-full bg-[#ccc]" />
                    <span className="h-[7.875px] w-[0.9px] rounded-full bg-[#ccc]" />
                    <span className="h-[7.875px] w-[0.9px] rounded-full bg-[#ccc]" />
                  </div>
                  <input
                    type="range"
                    aria-label="Number of months"
                    min={12}
                    max={60}
                    step={6}
                    value={months}
                    onChange={(e) => setMonths(Number(e.target.value))}
                    className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                  />
                </div>
              </div>

              {/* Check Eligibility CTA (4736:15401) */}
              <a
                href="#contact"
                className="flex h-[40px] w-full items-center justify-center gap-[8px] rounded-[4px] py-[2px] pl-[12px] pr-[2px] transition-opacity hover:opacity-95"
                style={{
                  backgroundImage:
                    "linear-gradient(119.81325657972525deg, rgb(0, 255, 135) 28.559%, rgb(29, 111, 255) 124.97%)",
                }}
              >
                <span className="font-display text-[12px] font-bold leading-none text-white whitespace-nowrap">
                  Check Eligibility
                </span>
                <span className="flex size-[32px] shrink-0 items-center justify-center rounded-[1.684px] bg-[#121212]">
                  <DecorativeIcon
                    src="/assets/neo/product/arrow-white.svg"
                    className="h-[11.789px] w-[18.526px]"
                  />
                </span>
              </a>

              {/* Disclaimer (4736:15411) */}
              <p className="w-full font-sans text-[12px] font-normal leading-normal text-[#e5e5e5]">
                This is an estimate. Asli rate aapke credit aur bank par depend karta hai.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Layout (Figma 4744:18049) */}
      <div className="mx-auto hidden w-full max-w-[1440px] flex-col items-start px-5 py-8 sm:px-8 sm:py-10 lg:flex lg:p-[42px]">
        {/* Dark Card (4744:18050) */}
        <div
          className="relative flex w-full flex-col items-stretch gap-8 overflow-hidden rounded-[12px] bg-[#121212] px-5 py-7 sm:px-8 sm:py-10 lg:flex-row lg:items-center lg:gap-[120px] lg:px-[42px] lg:py-[53px]"
          data-node-id="4744:18050"
        >
          {/* Ambient radial glow behind right panel (4744:18195 & 4744:18196) */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-[842.32px] top-[206.03px] hidden h-[265.945px] w-[300.904px] lg:block"
          >
            <DecorativeIcon
              src="/assets/neo/product/loan-glow-1.svg"
              className="absolute inset-[-69.07%_-61.05%] size-full"
            />
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute left-[1024px] top-[37px] hidden h-[318px] w-[337px] lg:block"
          >
            <DecorativeIcon
              src="/assets/neo/product/loan-glow-2.svg"
              className="absolute inset-[-57.77%_-54.51%] size-full"
            />
          </div>

          {/* Left Column (4744:18051) */}
          <div
            className="relative z-10 flex w-full flex-col items-start justify-between gap-7 lg:h-[430.355px] lg:w-[492.324px] lg:shrink-0"
            data-node-id="4744:18051"
          >
            <div className="flex w-full flex-col items-start gap-[12px] lg:gap-[14px]" data-node-id="4744:18052">
              {/* Eyebrow */}
              <div className="flex items-center gap-[12px]" data-node-id="4744:18129">
                <div className="relative size-[14px] shrink-0">
                  <DecorativeIcon
                    src="/assets/neo/product/neo-logo-icon.svg"
                    className="size-full"
                  />
                </div>
                <p className="font-sans text-[14px] font-normal uppercase leading-normal text-white whitespace-nowrap lg:text-[16px]">
                  {eyebrowText}
                </p>
              </div>

              {/* Heading */}
              <h2 className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.56px] text-white sm:text-[36px] lg:w-[374px] lg:text-[42px] lg:tracking-[-0.84px]">
                {headingText}
              </h2>

              {/* Description */}
              <div className="font-sans text-[14px] font-normal leading-normal text-[#c3c3c3] lg:w-[483.963px] lg:text-[16px]">
                {subtitleText ? (
                  <p>{subtitleText}</p>
                ) : (
                  <>
                    <p className="mb-0">We work with 14 banks and finance companies.</p>
                    <p>There is a separate desk for you. Move the slider to see your EMI.</p>
                  </>
                )}
              </div>

              {/* Partners */}
              <div className="flex flex-col items-start gap-[12px]" data-node-id="4744:18059">
                <p className="font-sans text-[14px] font-semibold leading-normal text-white">
                  Partners
                </p>
                <div className="flex flex-wrap items-center gap-5 sm:gap-6 lg:gap-[32px]">
                  <div className="relative h-[16.401px] w-[87.82px] shrink-0 mix-blend-color-dodge">
                    <img
                      alt="HDFC Bank"
                      src="/assets/neo/product/partner-hdfc.png"
                      className="size-full max-w-none"
                    />
                  </div>
                  <div className="relative h-[16.401px] w-[54.009px] shrink-0 overflow-hidden">
                    <img
                      alt="Mahindra Finance"
                      src="/assets/neo/product/partner-mahindra.png"
                      className="absolute left-[-19.94%] top-[-180.49%] h-[459.05%] w-[139.4%] max-w-none"
                    />
                  </div>
                  <div className="relative h-[16.401px] w-[70.322px] shrink-0">
                    <img
                      alt="Tata Capital"
                      src="/assets/neo/product/partner-tata.png"
                      className="size-full max-w-none"
                    />
                  </div>
                  <div className="relative h-[20px] w-[56.262px] shrink-0 overflow-hidden rounded-[1px] bg-white px-0.5">
                    <img
                      alt="Shriram Finance"
                      src="/assets/loan/bank-shriram.png"
                      className="size-full object-contain"
                    />
                  </div>
                  <div className="hidden h-[14px] w-[6px] shrink-0 items-center justify-center sm:flex">
                    <DecorativeIcon
                      src="/assets/neo/product/chevron-right-white.svg"
                      className="h-[6px] w-[14px] -rotate-90 -scale-y-100"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Monthly EMI Output Box (4744:18067) */}
            <div
              className="flex h-[100px] w-full items-center gap-[15px] rounded-[12px] border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.04)] p-[16px] lg:h-[125px]"
              data-node-id="4744:18067"
            >
              <p className="font-display text-[40px] font-semibold leading-[1.15] tracking-[-2px] text-white whitespace-nowrap sm:text-[52px] lg:text-[62px] lg:tracking-[-3.72px]">
                {formattedEmi}
              </p>
              <div className="font-display text-[14px] font-semibold tracking-[-0.42px] text-[rgba(255,255,255,0.4)] lg:text-[16px] lg:tracking-[-0.48px]">
                <p className="leading-[1.15]">per month</p>
                <p className="leading-[1.15]">
                  <span className="text-white">at {ANNUAL_RATE}%</span> interest
                </p>
              </div>
            </div>
          </div>

          {/* Right Calculator Panel (4744:18070) */}
          <div
            className="relative z-10 flex w-full flex-1 flex-col items-start gap-[20px] rounded-[16px] bg-[rgba(0,0,0,0.42)] p-4 backdrop-blur-[14.5px] sm:p-6"
            data-node-id="4744:18070"
          >
            {/* Select Vehicle (4744:18071) */}
            <div className="flex w-full flex-col items-start gap-[16px] lg:gap-[24px]">
              <p className="font-sans text-[18px] font-medium leading-[1.15] tracking-[-0.36px] text-white lg:text-[20px] lg:tracking-[-0.4px]">
                Select Vehicle
              </p>

              <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-[18px]">
                {/* HiRANGE */}
                <button
                  type="button"
                  onClick={() => setVehicle("HiRANGE")}
                  className={`flex h-[70px] w-full cursor-pointer items-center gap-[15px] rounded-[16px] border p-[6px] text-left transition-all ${
                    vehicle === "HiRANGE"
                      ? "border-[rgba(29,111,255,0.5)] bg-white text-[#121212]"
                      : "border-[#00ff87] bg-[rgba(255,255,255,0.04)] text-white opacity-60 hover:opacity-85"
                  }`}
                >
                  <div
                    className="relative flex size-[58px] shrink-0 items-center justify-center rounded-[12px]"
                    style={{
                      backgroundImage:
                        vehicle === "HiRANGE"
                          ? "linear-gradient(94.13554258205404deg, rgb(0, 255, 135) 28.559%, rgb(29, 111, 255) 124.97%)"
                          : undefined,
                      backgroundColor: vehicle === "HiRANGE" ? undefined : "#ffffff",
                    }}
                  >
                    <img
                      alt="HiRANGE"
                      src="/assets/neo/savings-calculator/desktop/vehicle-hirange.png"
                      className="h-[55px] w-[56px] rounded-[8px] object-cover"
                    />
                  </div>
                  <div className="flex flex-col items-start justify-center gap-[6px]">
                    <span className="font-sans text-[16px] font-bold leading-[1.15] tracking-[-0.32px]">
                      HiRANGE
                    </span>
                    <span className="font-sans text-[12px] font-medium leading-[1.15] tracking-[-0.24px]">
                      1,200 kg
                    </span>
                  </div>
                </button>

                {/* HiCITY */}
                <button
                  type="button"
                  onClick={() => setVehicle("HiCITY")}
                  className={`flex h-[70px] w-full cursor-pointer items-center gap-[15px] rounded-[16px] border p-[6px] text-left transition-all ${
                    vehicle === "HiCITY"
                      ? "border-[rgba(29,111,255,0.5)] bg-white text-[#121212]"
                      : "border-[#00ff87] bg-[rgba(255,255,255,0.04)] text-white opacity-60 hover:opacity-85"
                  }`}
                >
                  <div
                    className="relative flex size-[58px] shrink-0 items-center justify-center rounded-[12px]"
                    style={{
                      backgroundImage:
                        vehicle === "HiCITY"
                          ? "linear-gradient(94.13554258205404deg, rgb(0, 255, 135) 28.559%, rgb(29, 111, 255) 124.97%)"
                          : undefined,
                      backgroundColor: vehicle === "HiCITY" ? undefined : "#ffffff",
                    }}
                  >
                    <img
                      alt="HiCITY"
                      src="/assets/neo/savings-calculator/desktop/vehicle-hicity.png"
                      className="size-[56px] rounded-[8px] object-cover"
                    />
                  </div>
                  <div className="flex flex-col items-start justify-center gap-[6px]">
                    <span className="font-sans text-[16px] font-bold leading-[1.15] tracking-[-0.32px]">
                      HiCITY
                    </span>
                  </div>
                </button>

                {/* HiLoad */}
                <button
                  type="button"
                  onClick={() => setVehicle("HiLoad")}
                  className={`flex h-[70px] w-full cursor-pointer items-center gap-[15px] rounded-[16px] border p-[6px] text-left transition-all ${
                    vehicle === "HiLoad"
                      ? "border-[rgba(29,111,255,0.5)] bg-white text-[#121212]"
                      : "border-[#00ff87] bg-[rgba(255,255,255,0.04)] text-white opacity-60 hover:opacity-85"
                  }`}
                >
                  <div
                    className="relative flex size-[58px] shrink-0 items-center justify-center rounded-[12px]"
                    style={{
                      backgroundImage:
                        vehicle === "HiLoad"
                          ? "linear-gradient(94.13554258205404deg, rgb(0, 255, 135) 28.559%, rgb(29, 111, 255) 124.97%)"
                          : undefined,
                      backgroundColor: vehicle === "HiLoad" ? undefined : "#ffffff",
                    }}
                  >
                    <img
                      alt="HiLoad"
                      src="/assets/neo/savings-calculator/desktop/vehicle-hicity.png"
                      className="size-[56px] rounded-[8px] object-cover"
                    />
                  </div>
                  <div className="flex flex-col items-start justify-center gap-[6px]">
                    <span className="font-sans text-[16px] font-bold leading-[1.15] tracking-[-0.32px]">
                      HiLoad
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* Down payment slider (4744:18149) */}
            <div className="flex w-full flex-col gap-[20px] py-[8px]">
              <div className="flex w-full items-center justify-between text-white">
                <p className="font-sans text-[16px] font-medium leading-[1.15] tracking-[-0.32px] lg:text-[20px] lg:tracking-[-0.4px]">
                  Down payment
                </p>
                <p className="font-sans text-[20px] font-bold leading-[1.15] tracking-[-0.4px] lg:text-[24px] lg:tracking-[-0.48px]">
                  {downPaymentPct}%
                </p>
              </div>

              <div className="relative h-[22px] w-full">
                {/* Tick marks track */}
                <DecorativeIcon
                  src="/assets/neo/product/slider-ticks.svg"
                  fit="cover"
                  className="pointer-events-none absolute inset-x-0 top-1/2 h-[20px] w-full -translate-y-1/2"
                />
                {/* Filled bar */}
                <div
                  className="pointer-events-none absolute left-0 top-1/2 h-[21px] -translate-y-1/2 overflow-hidden bg-gradient-to-r from-[#030e19] to-[#1888ea] to-[93.72%]"
                  style={{ width: `calc(${downPctRatio * 100}% + ${21 * (1 - downPctRatio)}px)` }}
                >
                  <div className="absolute right-[6px] top-[-6px] h-[34px] w-[28px] rounded-full bg-[#07dea3] blur-[5.55px]" />
                </div>
                {/* Custom Thumb */}
                <div
                  className="pointer-events-none absolute top-1/2 flex h-[32px] w-[43px] -translate-y-1/2 items-center justify-center gap-[3.2px] overflow-hidden rounded-[8px] border-2 border-[#00ff87] bg-[#121212] px-[4.8px] py-[3.2px] shadow-[inset_0px_0px_12px_0px_#1a62e3]"
                  style={{ left: `calc(${downPctRatio * 100}% - ${downPctRatio * 43}px)` }}
                >
                  <span className="h-[14px] w-[1.6px] rounded-full bg-[#ccc]" />
                  <span className="h-[14px] w-[1.6px] rounded-full bg-[#ccc]" />
                  <span className="h-[14px] w-[1.6px] rounded-full bg-[#ccc]" />
                </div>
                {/* Accessible native range input */}
                <input
                  type="range"
                  aria-label="Down payment percentage"
                  min={5}
                  max={50}
                  step={1}
                  value={downPaymentPct}
                  onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                  className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                />
              </div>
            </div>

            {/* Number of months slider (4744:18166) */}
            <div className="flex w-full flex-col gap-[20px] py-[8px]">
              <div className="flex w-full items-center justify-between text-white">
                <p className="font-sans text-[16px] font-medium leading-[1.15] tracking-[-0.32px] lg:text-[20px] lg:tracking-[-0.4px]">
                  Number of months
                </p>
                <p className="font-sans text-[20px] font-bold leading-[1.15] tracking-[-0.4px] lg:text-[24px] lg:tracking-[-0.48px]">
                  {months} months
                </p>
              </div>

              <div className="relative h-[22px] w-full">
                <DecorativeIcon
                  src="/assets/neo/product/slider-ticks.svg"
                  fit="cover"
                  className="pointer-events-none absolute inset-x-0 top-1/2 h-[20px] w-full -translate-y-1/2"
                />
                <div
                  className="pointer-events-none absolute left-0 top-1/2 h-[21px] -translate-y-1/2 overflow-hidden bg-gradient-to-r from-[#030e19] to-[#1888ea] to-[93.72%]"
                  style={{ width: `calc(${monthsRatio * 100}% + ${21 * (1 - monthsRatio)}px)` }}
                >
                  <div className="absolute right-[6px] top-[-6px] h-[34px] w-[28px] rounded-full bg-[#07dea3] blur-[5.55px]" />
                </div>
                <div
                  className="pointer-events-none absolute top-1/2 flex h-[32px] w-[43px] -translate-y-1/2 items-center justify-center gap-[3.2px] overflow-hidden rounded-[8px] border-2 border-[#00ff87] bg-[#121212] px-[4.8px] py-[3.2px] shadow-[inset_0px_0px_12px_0px_#1a62e3]"
                  style={{ left: `calc(${monthsRatio * 100}% - ${monthsRatio * 43}px)` }}
                >
                  <span className="h-[14px] w-[1.6px] rounded-full bg-[#ccc]" />
                  <span className="h-[14px] w-[1.6px] rounded-full bg-[#ccc]" />
                  <span className="h-[14px] w-[1.6px] rounded-full bg-[#ccc]" />
                </div>
                <input
                  type="range"
                  aria-label="Number of months"
                  min={12}
                  max={60}
                  step={6}
                  value={months}
                  onChange={(e) => setMonths(Number(e.target.value))}
                  className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                />
              </div>
            </div>

            {/* Bottom CTA + Disclaimer (4744:18117) */}
            <div className="flex w-full flex-col items-start gap-4 sm:flex-row sm:items-center lg:gap-[20px]">
              <a
                href="#contact"
                className="flex h-[42px] shrink-0 items-center justify-center gap-[20px] rounded-[4px] pl-[24px] pr-[2px] transition-opacity hover:opacity-95"
                style={{
                  backgroundImage:
                    "linear-gradient(110.65724641956311deg, rgb(0, 255, 135) 28.559%, rgb(29, 111, 255) 124.97%)",
                }}
              >
                <span className="font-display text-[16px] font-semibold leading-none text-white whitespace-nowrap">
                  Check Eligibility
                </span>
                <span className="flex size-[38px] shrink-0 items-center justify-center rounded-[2px] bg-[#121212]">
                  <DecorativeIcon
                    src="/assets/neo/product/arrow-white.svg"
                    className="h-[14px] w-[22px]"
                  />
                </span>
              </a>

              <p className="font-sans text-[14px] font-normal leading-normal text-[#c3c3c3] lg:text-[16px]">
                This is an estimate. Asli rate aapke credit aur bank par depend karta hai.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
