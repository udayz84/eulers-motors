import React from "react";

interface TeamMember {
  name: string;
  image: string;
  imgWidth: number;
  imgHeight: number;
  topOffset: string;
  leftOffset?: string;
  innerCrop?: {
    height: string;
    top: string;
  };
}

const row1Members: TeamMember[] = [
  {
    name: "Tarun Sharma",
    image: "/assets/neo/about/people-person-1.png",
    imgWidth: 238,
    imgHeight: 270,
    topOffset: "calc(50% + 2.97px)",
    leftOffset: "calc(50% - 0.41px)",
  },
  {
    name: "Ravneet Kaur",
    image: "/assets/neo/about/people-person-2.png",
    imgWidth: 278,
    imgHeight: 315,
    topOffset: "calc(50% + 30.47px)",
    leftOffset: "calc(50% - 0.14px)",
  },
  {
    name: "Swapnil Joshi",
    image: "/assets/neo/about/people-person-3.png",
    imgWidth: 222,
    imgHeight: 286,
    topOffset: "calc(50% + 29.97px)",
    leftOffset: "calc(50% - 0.86px)",
    innerCrop: {
      height: "116.4%",
      top: "-2.2%",
    },
  },
  {
    name: "Sohil Khan",
    image: "/assets/neo/about/people-person-4.png",
    imgWidth: 238,
    imgHeight: 318,
    topOffset: "calc(50% + 38.97px)",
    leftOffset: "calc(50% - 0.59px)",
    innerCrop: {
      height: "130.97%",
      top: "-7.94%",
    },
  },
];

const row2Members: TeamMember[] = [
  {
    name: "Milind Sharma",
    image: "/assets/neo/about/people-person-4.png",
    imgWidth: 238,
    imgHeight: 318,
    topOffset: "calc(50% + 40.85px)",
    leftOffset: "calc(50% - 0.27px)",
    innerCrop: {
      height: "130.97%",
      top: "-7.94%",
    },
  },
  {
    name: "Sanjeev K.",
    image: "/assets/neo/about/people-person-1.png",
    imgWidth: 238,
    imgHeight: 270,
    topOffset: "calc(50% + 2.85px)",
    leftOffset: "50%",
  },
  {
    name: "Harendra Thakur",
    image: "/assets/neo/about/people-person-2.png",
    imgWidth: 278,
    imgHeight: 315,
    topOffset: "calc(50% + 32.85px)",
    leftOffset: "calc(50% - 0.73px)",
  },
];

function CardBackgroundWave() {
  return (
    <div
      className="absolute bottom-[-166.38px] flex h-[302.114px] items-center justify-center left-[-183px] w-[462.689px] pointer-events-none select-none"
    >
      <div className="flex-none" style={{ transform: "rotate(-19.63deg)" }}>
        <div className="h-[166.794px] relative w-[431.749px]">
          <div
            className="absolute"
            style={{
              top: "-117%",
              right: "-152.9%",
              bottom: "-116.85%",
              left: "-30.27%",
            }}
          >
            <img
              alt=""
              className="block max-w-none size-full"
              src="/assets/neo/about/people-card-bg-wave.svg"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function MemberCard({ member }: { member: TeamMember }) {
  return (
    <div className="bg-white flex flex-col gap-[16.271px] items-center pb-[10.847px] relative rounded-[14px] shrink-0 w-[303.729px]">
      <div className="bg-[#121212] h-[265px] overflow-clip relative rounded-[12px] shrink-0 w-full">
        <CardBackgroundWave />
        <div
          className="-translate-x-1/2 -translate-y-1/2 absolute"
          style={{
            width: `${member.imgWidth}px`,
            height: `${member.imgHeight}px`,
            top: member.topOffset,
            left: member.leftOffset || "50%",
          }}
        >
          {member.innerCrop ? (
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img
                alt={member.name}
                className="absolute left-0 max-w-none w-full object-cover"
                style={{
                  height: member.innerCrop.height,
                  top: member.innerCrop.top,
                }}
                src={member.image}
              />
            </div>
          ) : (
            <img
              alt={member.name}
              className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
              src={member.image}
            />
          )}
        </div>
      </div>
      <p className="font-display font-semibold text-[#121212] text-[28px] text-center tracking-[-0.56px] leading-[32px] h-[32px] w-full">
        {member.name}
      </p>
    </div>
  );
}

export default function NeoAboutPeople() {
  return (
    <section className="flex w-full flex-col items-center overflow-x-clip bg-[#f3f4f5]">
      <div className="flex w-full max-w-[1440px] flex-col items-center gap-[32px] px-[20px] py-[40px] min-[640px]:max-[1023px]:px-8 min-[640px]:max-[1023px]:py-12 min-[1024px]:gap-[40px] min-[1024px]:px-[80px] min-[1024px]:py-[60px]">
        {/* Header */}
        <div className="flex w-full max-w-[1280px] shrink-0 items-end justify-center min-[1024px]:h-[127px]">
          <div className="flex w-full max-w-[652px] shrink-0 flex-col items-center gap-[14px] text-center min-[1024px]:h-[127px] min-[1024px]:justify-between">
            <div className="flex h-[22px] shrink-0 items-center gap-[12px]">
              <div className="relative size-[14px] shrink-0">
                <img
                  alt="Euler icon"
                  className="absolute inset-0 block size-full"
                  src="/assets/neo/about/people-logo.svg"
                />
              </div>
              <p className="font-sans text-[12px] font-normal uppercase leading-[22px] text-[#121212] whitespace-nowrap min-[1024px]:text-[16px]">
                The people
              </p>
            </div>
            <h2 className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.56px] text-[#121212] min-[640px]:max-[1023px]:text-[36px] min-[1024px]:h-[48px] min-[1024px]:whitespace-nowrap min-[1024px]:text-[42px] min-[1024px]:leading-[48px] min-[1024px]:tracking-[-0.84px]">
              The people building what’s next.
            </h2>
            <p className="font-sans text-[12px] font-normal leading-[16px] text-[#121212] min-[640px]:max-[1023px]:text-[14px] min-[1024px]:h-[25px] min-[1024px]:whitespace-nowrap min-[1024px]:text-[18px] min-[1024px]:leading-[25px]">
              Different teams, one goal: making everyday electric driving better.
            </p>
          </div>
        </div>

        {/* Members Grid (Responsive < lg, exact 4+3 rows >= lg) */}
        <div className="flex w-full max-w-[760px] flex-wrap items-center justify-center gap-[20px] min-[1024px]:hidden">
          {[...row1Members, ...row2Members].map((member) => (
            <MemberCard key={`resp-${member.name}`} member={member} />
          ))}
        </div>

        <div className="hidden w-[1280px] max-w-full shrink-0 flex-col items-center gap-[20px] min-[1024px]:flex">
          {/* Row 1: 4 cards */}
          <div className="flex w-full shrink-0 items-center justify-center gap-[20px]">
            {row1Members.map((member) => (
              <MemberCard key={member.name} member={member} />
            ))}
          </div>

          {/* Row 2: 3 cards */}
          <div className="flex shrink-0 items-center justify-center gap-[20px]">
            {row2Members.map((member) => (
              <MemberCard key={member.name} member={member} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
