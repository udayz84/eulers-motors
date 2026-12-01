import React from "react";

const reports = [
  {
    title: "Annual report.pdf",
    size: "File size: 2.4  MB",
    icon: "/assets/neo/about/reports-pdf-1.svg",
  },
  {
    title: "Sustainability profile.pdf",
    size: "File size: 2.4  MB",
    icon: "/assets/neo/about/reports-pdf-2.svg",
  },
  {
    title: "ESG Report.pdf",
    size: "File size: 5.4  MB",
    icon: "/assets/neo/about/reports-pdf-3.svg",
  },
  {
    title: "CSR Report.pdf",
    size: "File size: 8.4  MB",
    icon: "/assets/neo/about/reports-pdf-4.svg",
  },
];

export default function NeoAboutReports() {
  return (
    <section className="relative flex w-full flex-col items-center overflow-x-clip bg-white">
      <div className="w-full max-w-[1440px] flex flex-col gap-[55px] items-center px-[80px] py-[40px]">
        {/* Header */}
        <div className="w-full max-w-[1280px] h-[148px] flex flex-col gap-[14px] items-center justify-center shrink-0">
          <div className="flex gap-[12px] items-center h-[22px] shrink-0">
            <div className="relative shrink-0 size-[14px]">
              <img
                alt="Euler icon"
                className="absolute block inset-0 size-full"
                src="/assets/neo/about/esg-logo.svg"
              />
            </div>
            <p className="font-sans font-normal text-[16px] text-[#121212] uppercase whitespace-nowrap leading-[22px]">
              REPORTS AND DISCLOSURES
            </p>
          </div>
          <h2 className="font-display font-semibold text-[42px] text-[#121212] tracking-[-0.84px] leading-[48px] h-[48px] whitespace-nowrap text-center">
            ESG Reports &amp; Policies
          </h2>
          <p className="font-sans font-normal text-[18px] text-[#121212] leading-[25px] w-[416px] h-[50px] text-center">
            Browse reports and policies that highlight our environmental, social
            and governance initiatives.
          </p>
        </div>

        {/* Content Row: Image + Reports List */}
        <div className="w-[1280px] h-[593.369px] flex gap-[32px] items-center shrink-0">
          {/* Left: Illustration Image */}
          <div className="w-[678.767px] h-[593.369px] rounded-[12px] relative overflow-hidden shrink-0">
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[12px]">
              <img
                alt="ESG Reports and Disclosures"
                className="absolute h-full left-[-31.09%] max-w-none top-0 w-[131.16%] object-cover"
                src="/assets/neo/about/reports-img.png"
              />
            </div>
          </div>

          {/* Right: Reports Box + View All CTA */}
          <div className="w-[569.233px] h-[593.369px] flex flex-col gap-[16px] items-end shrink-0">
            {/* Box with 4 Report items */}
            <div className="w-full h-[535.369px] bg-[#fafafa] rounded-[12px] border-[1.613px] border-[#bfbfbf] overflow-hidden flex flex-col shrink-0">
              {reports.map((report, index) => (
                <div
                  key={report.title}
                  className={`flex h-[133.842px] items-center justify-between p-[25.801px] w-full shrink-0 ${
                    index < reports.length - 1
                      ? "border-b-[1.613px] border-[rgba(38,51,73,0.2)]"
                      : ""
                  }`}
                >
                  {/* Left: Icon + Text */}
                  <div className="flex gap-[25.801px] items-center shrink-0">
                    <div className="w-[45.152px] h-[51.602px] shrink-0 flex items-center justify-center">
                      <img
                        alt="PDF file"
                        className="size-full"
                        src={report.icon}
                      />
                    </div>
                    <div className="flex flex-col gap-[6.45px] items-start justify-center leading-[1.4] shrink-0">
                      <p className="font-sans font-semibold text-[26px] text-[#121212] tracking-[-0.52px] leading-[1.4] whitespace-nowrap m-0">
                        {report.title}
                      </p>
                      <p className="font-sans font-normal text-[18px] text-[#121212]/80 leading-[1.4] whitespace-pre m-0">
                        {report.size}
                      </p>
                    </div>
                  </div>

                  {/* Right: Actions (Download + View) */}
                  <div className="flex gap-[11.288px] items-center shrink-0">
                    <button
                      type="button"
                      aria-label={`Download ${report.title}`}
                      className="size-[50px] bg-[#121212] rounded-[6px] flex items-center justify-center shrink-0 cursor-pointer transition-opacity hover:opacity-85 border-0"
                    >
                      <div className="size-[25.801px] flex items-center justify-center">
                        <img
                          alt=""
                          className="max-w-none size-auto"
                          src="/assets/neo/about/reports-download.svg"
                        />
                      </div>
                    </button>
                    <button
                      type="button"
                      aria-label={`View ${report.title}`}
                      className="size-[50px] bg-[#f3f4f5] border-[1.613px] border-[rgba(18,18,18,0.5)] rounded-[6px] flex items-center justify-center shrink-0 cursor-pointer transition-colors hover:border-black"
                    >
                      <div className="size-[25.801px] flex items-center justify-center">
                        <img
                          alt=""
                          className="max-w-none size-auto"
                          src="/assets/neo/about/reports-eye.svg"
                        />
                      </div>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* View All Button */}
            <button
              type="button"
              className="bg-[#f3f4f5] border border-[rgba(18,18,18,0.5)] h-[42px] px-[24px] rounded-[4px] flex items-center justify-center shrink-0 cursor-pointer transition-colors hover:border-black"
            >
              <span className="font-display font-semibold text-[16px] text-[#121212] leading-none whitespace-nowrap">
                View All
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
