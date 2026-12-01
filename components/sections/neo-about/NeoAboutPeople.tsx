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
    <section className="bg-[#f3f4f5] w-full flex flex-col items-center">
      <div className="w-full max-w-[1440px] flex flex-col gap-[40px] items-center px-[80px] py-[60px]">
        {/* Header */}
        <div className="w-[1280px] h-[127px] flex items-end justify-center shrink-0">
          <div className="w-[652px] h-[127px] flex flex-col items-center justify-between shrink-0">
            <div className="flex gap-[12px] items-center h-[22px] shrink-0">
              <div className="relative shrink-0 size-[14px]">
                <img
                  alt="Euler icon"
                  className="absolute block inset-0 size-full"
                  src="/assets/neo/about/people-logo.svg"
                />
              </div>
              <p className="font-sans font-normal text-[16px] text-[#121212] uppercase whitespace-nowrap leading-[22px]">
                The people
              </p>
            </div>
            <h2 className="font-display font-semibold text-[#121212] text-[42px] text-center tracking-[-0.84px] leading-[48px] h-[48px] whitespace-nowrap">
              The people building what’s next.
            </h2>
            <p className="font-sans font-normal text-[#121212] text-[18px] text-center leading-[25px] h-[25px] whitespace-nowrap">
              Different teams, one goal: making everyday electric driving better.
            </p>
          </div>
        </div>

        {/* Members Grid */}
        <div className="w-[1280px] flex flex-col gap-[20px] items-center shrink-0">
          {/* Row 1: 4 cards */}
          <div className="w-full flex gap-[20px] items-center justify-center shrink-0">
            {row1Members.map((member) => (
              <MemberCard key={member.name} member={member} />
            ))}
          </div>

          {/* Row 2: 3 cards */}
          <div className="flex gap-[20px] items-center justify-center shrink-0">
            {row2Members.map((member) => (
              <MemberCard key={member.name} member={member} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
