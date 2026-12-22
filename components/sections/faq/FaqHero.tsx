import Eyebrow from "@/components/ui/Eyebrow";
import type { StrapiFaqHero } from "@/types/strapi";
import { mediaUrl } from "@/lib/strapi/client";

/**
 * FAQ Hero / Banner Section — Figma node 3538:26147 (Desktop) & 2979:7907 (Mobile)
 * Blue tech grid gradient banner with Help Centre eyebrow, heading, and description.
 * Copy is powered by the Strapi `faq-page` single type (hero component).
 */
export default function FaqHero({ data }: { data?: StrapiFaqHero }) {
  const eyebrow = data?.eyebrow || "Help centre";
  const title = data?.title || "Frequently asked questions";
  const description =
    data?.description ||
    "Find answers to the most common questions about our vehicles, charging, service, warranty and more.";
  const heroImage = data?.image ? mediaUrl(data.image) : undefined;
  const heroMobileImage = data?.mobileImage ? mediaUrl(data.mobileImage) : heroImage;
  const photoMobile = Boolean(heroMobileImage);
  const photoDesktop = Boolean(heroImage);

  return (
    <div className="faq-mobile-hero">
      <section
        aria-label="FAQ Banner"
        className={`relative flex h-[320px] w-full overflow-x-clip overflow-y-visible bg-[#1d6fff] px-5 pt-[119.99px] pb-[59.01px] sm:h-[370px] sm:px-8 sm:pt-[128px] sm:pb-16 lg:block lg:h-[480px] lg:w-full lg:max-w-full lg:p-0 ${
          photoMobile ? "items-center justify-start text-left" : "items-center justify-center text-center text-white"
        }`}
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg,transparent 0,transparent 67px,rgba(0,0,0,.12) 68px),repeating-linear-gradient(0deg,transparent 0,transparent 67px,rgba(0,0,0,.12) 68px),linear-gradient(272deg,#0e2f6d -63.51%,#1d6fff 87.23%)",
        }}
      >
        {heroMobileImage && (
          <div
            aria-hidden="true"
            className="absolute inset-0 z-0 bg-cover lg:hidden"
            style={{ backgroundImage: `url('${heroMobileImage}')`, backgroundPosition: "center 70%" }}
          />
        )}
        {photoMobile && (
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 z-0 h-[70%] bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.45)_50%,rgba(255,255,255,0.85)_100%)] lg:hidden"
          />
        )}
        {heroImage && (
          <div
            aria-hidden="true"
            className="absolute inset-0 z-0 hidden bg-cover lg:block"
            style={{ backgroundImage: `url('${heroImage}')`, backgroundPosition: "center 70%" }}
          />
        )}

        {/* Content Container — photo treatment (left-aligned black text) when a
            hero image is uploaded; centered white text on gradient otherwise */}
        <div
          className={`relative z-10 mx-auto flex w-full max-w-[1440px] flex-col gap-3 lg:h-[480px] lg:w-full lg:max-w-full lg:justify-center lg:gap-6 lg:px-[max(80px,calc((100vw-1440px)/2+80px))] ${
            photoMobile ? "mt-12 items-start text-left text-[#121212]" : "items-center text-center text-white"
          } ${
            photoDesktop ? "lg:mt-0 lg:items-start lg:text-left lg:text-[#121212]" : "lg:mt-0 lg:items-center lg:text-center lg:text-white"
          }`}
        >
          <div className="contents lg:inline-flex lg:flex-col lg:gap-6 lg:items-[inherit]">
            {/* Eyebrow */}
            <div className="flex h-6 items-center">
              {photoMobile === photoDesktop ? (
                <Eyebrow
                  label={eyebrow}
                  dark={!photoDesktop}
                  icons={photoDesktop ? "navy" : "white"}
                  className="text-[12px] font-bold uppercase tracking-[0.6px] sm:text-[13px] lg:text-[14px] lg:tracking-[0.7px]"
                />
              ) : (
                <>
                  <Eyebrow
                    label={eyebrow}
                    dark={!photoMobile}
                    icons={photoMobile ? "navy" : "white"}
                    className="text-[12px] font-bold uppercase tracking-[0.6px] sm:text-[13px] lg:hidden"
                  />
                  <Eyebrow
                    label={eyebrow}
                    dark={!photoDesktop}
                    icons={photoDesktop ? "navy" : "white"}
                    className="hidden text-[14px] font-bold uppercase tracking-[0.7px] lg:inline-flex"
                  />
                </>
              )}
            </div>

            {/* Heading */}
            <h1
              className={`font-display text-[32px] font-semibold leading-[1.15] tracking-[-0.64px] sm:text-[40px] sm:tracking-[-0.8px] lg:text-[52px] lg:tracking-[-1.04px] ${
                photoMobile ? "text-[#121212]" : "text-white"
              } ${photoDesktop ? "lg:text-[#121212]" : "lg:w-[788.543px] lg:text-white"}`}
            >
              {title}
            </h1>

            {/* Description */}
            <p
              className={`max-w-[311px] font-sans text-[12px] font-normal leading-normal sm:max-w-[420px] sm:text-[14px] lg:max-w-none lg:text-[16px] lg:leading-normal ${
                photoMobile ? "text-[#121212]" : "text-white"
              } ${photoDesktop ? "lg:text-[#121212]" : "lg:w-[493.019px] lg:text-white"}`}
            >
              {description}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
