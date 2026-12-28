"use client";

import React, { useState } from "react";
import DecorativeIcon from "@/components/ui/DecorativeIcon";

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  quote: string;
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
    role: "Chief Operating Officer",
    bio: "Runs manufacturing and delivery. Profile copy to be supplied.",
    quote: '"A vehicle is only good if it is on the road earning."',
    image: "/assets/neo/about/people-person-1.png",
    imgWidth: 238,
    imgHeight: 270,
    topOffset: "calc(50% + 2.97px)",
    leftOffset: "calc(50% - 0.41px)",
  },
  {
    name: "Ravneet Kaur",
    role: "Head of Engineering",
    bio: "Leads vehicle engineering and platform reliability across Neo.",
    quote: '"Every component is built for real-world working days."',
    image: "/assets/neo/about/people-person-2.png",
    imgWidth: 278,
    imgHeight: 315,
    topOffset: "calc(50% + 30.47px)",
    leftOffset: "calc(50% - 0.14px)",
  },
  {
    name: "Swapnil Joshi",
    role: "Head of Product",
    bio: "Shapes product strategy around daily driver and fleet needs.",
    quote: '"Good design shows up in lower downtime and higher earnings."',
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
    role: "Head of Operations",
    bio: "Oversees fleet rollouts, charging partnerships, and service uptime.",
    quote: '"Support doesn’t end at delivery—it starts there."',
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
    role: "Lead Systems Engineer",
    bio: "Drives battery, powertrain, and thermal performance engineering.",
    quote: '"Range only matters when it’s predictable every single day."',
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
    role: "Head of Supply Chain",
    bio: "Builds resilient sourcing and localization across India.",
    quote: '"Strong supply chains keep vehicles moving on schedule."',
    image: "/assets/neo/about/people-person-1.png",
    imgWidth: 238,
    imgHeight: 270,
    topOffset: "calc(50% + 2.85px)",
    leftOffset: "50%",
  },
  {
    name: "Harendra Thakur",
    role: "Head of Service",
    bio: "Leads nationwide workshop readiness and rapid field support.",
    quote: '"Fast turnaround keeps every driver’s livelihood on track."',
    image: "/assets/neo/about/people-person-2.png",
    imgWidth: 278,
    imgHeight: 315,
    topOffset: "calc(50% + 32.85px)",
    leftOffset: "calc(50% - 0.73px)",
  },
];

const allMembers: TeamMember[] = [...row1Members, ...row2Members];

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
            <DecorativeIcon
              src="/assets/neo/about/people-card-bg-wave.svg"
              className="size-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function MemberCard({ member, className = "w-[303.729px]" }: { member: TeamMember; className?: string }) {
  return (
    <div className={`bg-white flex flex-col gap-[16.271px] items-center pb-[10.847px] relative rounded-[14px] shrink-0 ${className}`}>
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
      <p className="font-display font-semibold text-[#121212] text-[28px] text-center tracking-[-0.56px] leading-[1.15] h-[32px] w-full">
        {member.name}
      </p>
    </div>
  );
}

export default function NeoAboutPeople() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeMember = allMembers[activeIndex];
  const progressRatio =
    allMembers.length > 1 ? activeIndex / (allMembers.length - 1) : 0;

  return (
    <>
      {/* Mobile Layout (figcraft://node/54052) */}
      <section
        className="flex w-full flex-col items-start gap-[24px] overflow-x-clip bg-white px-[20px] py-[24px] lg:hidden"
        data-node-id="54052"
      >
        {/* Header (54053) */}
        <div
          className="flex w-full flex-col items-start gap-[14px]"
          data-node-id="54053"
        >
          <div className="flex h-[16px] items-center gap-[6px]">
            <div className="relative size-[14px] shrink-0">
              <img
                alt="Euler icon"
                className="absolute inset-0 block size-full"
                src="/assets/neo/about/people-logo.svg"
              />
            </div>
            <p className="whitespace-nowrap font-sans text-[12px] font-normal uppercase leading-[normal] text-[#121212]">
              The people
            </p>
          </div>
          <h2 className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#121212]">
            The people building what’s next.
          </h2>
          <p className="max-w-[319px] font-sans text-[12px] font-normal leading-[normal] text-[#121212]">
            Different teams, one goal: making everyday electric driving better.
          </p>
        </div>

        {/* Featured Portrait Card (54061) */}
        <div
          className="relative h-[400px] w-full overflow-hidden rounded-[25px] bg-[#121212]"
          data-node-id="54061"
        >
          {/* Ambient glow matching 54062-54066 */}
          <div className="pointer-events-none absolute inset-0 select-none">
            <div className="absolute -bottom-[80px] -left-[120px] h-[240px] w-[420px] rounded-full bg-[#0C5A97]/80 blur-[70px]" />
            <div className="absolute -bottom-[40px] -right-[100px] h-[220px] w-[360px] rounded-full bg-[#06DDA2]/70 blur-[75px]" />
            <div className="absolute bottom-[-160px] left-[-140px] h-[360px] w-[620px] opacity-90">
              <DecorativeIcon
                src="/assets/neo/about/people-card-bg-wave.svg"
                className="size-full"
              />
            </div>
          </div>
          <img
            key={activeMember.name}
            alt={activeMember.name}
            src={activeMember.image}
            className="absolute inset-x-0 bottom-0 mx-auto h-[96%] w-full object-contain object-bottom pointer-events-none select-none"
          />
        </div>

        {/* Active Member Details (54068) */}
        <div
          className="flex w-full flex-col items-start gap-[14px]"
          data-node-id="54068"
        >
          <div className="flex w-full flex-col items-start gap-[8px]">
            <h3 className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#121212]">
              {activeMember.name}
            </h3>
            <p className="font-sans text-[16px] font-bold uppercase leading-[normal] tracking-[0.05em] text-[#333333]">
              {activeMember.role}
            </p>
          </div>
          <p className="font-sans text-[12px] font-normal leading-[normal] text-[#121212]">
            {activeMember.bio}
          </p>
          <p className="font-sans text-[18px] font-bold leading-[normal] tracking-[-0.02em] text-[#121212]">
            {activeMember.quote}
          </p>
        </div>

        {/* Circular Thumbnail Strip (54074) */}
        <div
          className="no-scrollbar -mx-[20px] flex w-[calc(100%+40px)] items-end gap-[8px] overflow-x-auto px-[20px]"
          data-node-id="54074"
        >
          {allMembers.map((member, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={`thumb-${member.name}`}
                type="button"
                aria-label={`View ${member.name}`}
                aria-pressed={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`relative size-[80px] shrink-0 cursor-pointer overflow-hidden rounded-full border-0 p-0 transition-transform ${
                  isActive
                    ? "bg-[#afe1dc]/20 p-[2px]"
                    : "bg-[#cfcfcf]/30"
                }`}
                style={
                  isActive
                    ? {
                        backgroundImage:
                          "linear-gradient(135deg, #00FF87 0%, #1D6FFF 100%)",
                      }
                    : undefined
                }
              >
                <span className="relative block size-full overflow-hidden rounded-full bg-white">
                  <img
                    alt={member.name}
                    src={member.image}
                    className={`size-full object-cover object-top ${
                      isActive ? "opacity-100" : "opacity-65"
                    }`}
                  />
                </span>
              </button>
            );
          })}
        </div>

        {/* Progress Pill Indicator (54080) */}
        <div
          className="flex w-full justify-center"
          data-node-id="54080"
        >
          <div className="flex h-[20px] w-[116.2px] items-center justify-start rounded-[14.4px] bg-[#121212] p-[4px]">
            <div
              className="h-full w-[29.89px] rounded-[23.04px] transition-transform duration-200 ease-out"
              style={{
                transform: `translateX(${progressRatio * 78.31}px)`,
                backgroundImage:
                  "linear-gradient(100.2deg, rgb(0, 255, 135) 28.56%, rgb(29, 111, 255) 124.97%)",
              }}
            />
          </div>
        </div>
      </section>

      {/* Desktop Layout (unchanged) */}
      <section className="hidden w-full flex-col items-center overflow-x-clip bg-[#f3f4f5] lg:flex">
        <div className="flex w-full max-w-[1440px] flex-col items-center gap-[40px] px-[80px] py-[60px]">
          {/* Header */}
          <div className="flex w-full max-w-[1280px] shrink-0 items-end justify-center">
            <div className="flex w-full max-w-[652px] shrink-0 flex-col items-center gap-[16px] text-center">
              <div className="flex h-[22px] shrink-0 items-center gap-[12px]">
                <div className="relative size-[14px] shrink-0">
                  <img
                    alt="Euler icon"
                    className="absolute inset-0 block size-full"
                    src="/assets/neo/about/people-logo.svg"
                  />
                </div>
                <p className="whitespace-nowrap font-sans text-[16px] font-normal uppercase leading-[normal] text-[#121212]">
                  The people
                </p>
              </div>
              <h2 className="h-[48px] whitespace-nowrap font-display text-[42px] font-semibold leading-[1.15] tracking-[-0.84px] text-[#121212]">
                The people building what’s next.
              </h2>
              <p className="h-[25px] whitespace-nowrap font-sans text-[18px] font-normal leading-[normal] text-[#121212]">
                Different teams, one goal: making everyday electric driving better.
              </p>
            </div>
          </div>

          <div className="flex w-full shrink-0 flex-col items-center gap-[20px]">
            {/* Row 1: 4 cards */}
            <div className="flex w-full shrink-0 items-center justify-center gap-[20px]">
              {row1Members.map((member) => (
                <MemberCard
                  key={member.name}
                  member={member}
                  className="min-w-0 flex-1 max-w-[303.729px]"
                />
              ))}
            </div>

            {/* Row 2: 3 cards */}
            <div className="flex w-full shrink-0 items-center justify-center gap-[20px]">
              {row2Members.map((member) => (
                <MemberCard
                  key={member.name}
                  member={member}
                  className="min-w-0 w-[calc((100%-60px)/4)] max-w-[303.729px]"
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
