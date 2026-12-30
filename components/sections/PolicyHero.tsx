import Eyebrow from "@/components/ui/Eyebrow";

export default function PolicyHero({
  label,
  title,
  titleId,
  description = "We protect your data and respect your privacy.",
  variant = "privacy",
  hasWidget = false,
  image,
  mobileImage,
}: {
  label: string;
  title: string;
  titleId?: string;
  description?: React.ReactNode;
  variant?: "refund" | "privacy";
  hasWidget?: boolean;
  image?: string;
  mobileImage?: string;
}) {
  const effectiveMobileImage = mobileImage || image;
  const photoMobile = Boolean(effectiveMobileImage);
  const photoDesktop = Boolean(image);
  void variant;
  void hasWidget;

  return (
    <section
      aria-label={`${title} Banner`}
      className={`policy-hero relative flex h-[320px] w-full overflow-x-clip overflow-y-visible px-5 pt-[119.99px] pb-[59.01px] sm:h-[370px] sm:px-8 sm:pt-[128px] sm:pb-16 lg:h-[480px] lg:w-full lg:max-w-full lg:items-center lg:justify-center lg:p-0 ${
        photoMobile ? "items-center justify-start bg-[#dce8f8] text-left" : "items-center justify-center bg-[#1d6fff] text-center text-white"
      } ${photoDesktop ? "lg:bg-[#dce8f8]" : "lg:bg-[#1d6fff]"}`}
      style={
        photoDesktop && photoMobile
          ? undefined
          : {
              backgroundImage:
                "repeating-linear-gradient(90deg,transparent 0,transparent 67px,rgba(0,0,0,.12) 68px),repeating-linear-gradient(0deg,transparent 0,transparent 67px,rgba(0,0,0,.12) 68px),linear-gradient(272deg,#0e2f6d -63.51%,#1d6fff 87.23%)",
            }
      }
    >
      {effectiveMobileImage && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 bg-cover lg:hidden"
          style={{ backgroundImage: `url('${effectiveMobileImage}')`, backgroundPosition: "center 70%" }}
        />
      )}
      {photoMobile && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 z-0 h-[70%] bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.45)_50%,rgba(255,255,255,0.85)_100%)] lg:hidden"
        />
      )}
      {image && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 hidden bg-cover bg-no-repeat lg:top-[64px] lg:block"
          style={{ backgroundImage: `url('${image}')`, backgroundPosition: "center top" }}
        />
      )}

      <div
        className={`relative z-10 mx-auto flex w-full max-w-[1440px] flex-col gap-3 lg:h-[480px] lg:w-full lg:max-w-full lg:justify-center lg:gap-3.5 lg:px-[max(80px,calc((100vw-1440px)/2+80px))] lg:pt-14 lg:pb-0 ${
          photoMobile ? "mt-12 items-start text-left text-[#121212]" : "items-center text-center text-white"
        } ${
          photoDesktop ? "lg:mt-0 lg:items-start lg:text-left lg:text-[#121212]" : "lg:mt-0 lg:items-center lg:text-center lg:text-white"
        }`}
      >
        <div
          className={`flex flex-col gap-3 lg:inline-flex lg:flex-col lg:gap-3.5 ${
            photoMobile ? "items-start" : "items-center"
          } ${photoDesktop ? "lg:items-start" : "lg:items-center"}`}
        >
          {/* Eyebrow badge */}
          {photoMobile === photoDesktop ? (
            <Eyebrow
              label={label}
              dark={!photoDesktop}
              icons={photoDesktop ? "navy" : "white"}
            />
          ) : (
            <>
              <Eyebrow
                label={label}
                dark={!photoMobile}
                icons={photoMobile ? "navy" : "white"}
                className="lg:hidden"
              />
              <Eyebrow
                label={label}
                dark={!photoDesktop}
                icons={photoDesktop ? "navy" : "white"}
                className="hidden lg:inline-flex"
              />
            </>
          )}
          {/* Heading */}
          <h1
            id={titleId}
            className={`font-display text-[32px] font-semibold leading-[1.15] tracking-[-0.64px] sm:text-[40px] sm:tracking-[-0.8px] lg:text-[52px] lg:tracking-[-1.04px] ${
              photoMobile ? "text-[#121212]" : "text-white"
            } ${photoDesktop ? "lg:text-left lg:text-[#121212]" : "lg:text-center lg:text-white"}`}
          >
            {title}
          </h1>
          {/* Description */}
          <p
            className={`max-w-[311px] font-sans text-[12px] font-normal leading-normal sm:max-w-[420px] sm:text-[14px] lg:text-[16px] lg:leading-[1.4] ${
              photoMobile ? "text-[#121212]" : "text-white"
            } ${
              photoDesktop
                ? "lg:max-w-[380px] lg:text-left lg:text-[#121212]"
                : "lg:max-w-none lg:text-center lg:text-white"
            }`}
          >
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
