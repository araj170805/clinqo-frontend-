"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  BellRing,
  CalendarClock,
  Layers3,
  Building2,
  Stethoscope,
  Hospital,
  Check,
  CheckCircle2,
} from "lucide-react";
import { COVERS_CONTENT } from "@/data/clinqoContent";
import { ClinQoLogo } from "./ClinQoLogo";
import {
  IconTile,
  ProgressiveCard,
  RevealBlock,
  SectionAtmosphere,
  SectionBadge,
  SMOOTH_EASE,
} from "./MotionPrimitives";

const SETTING_ICONS = [Stethoscope, Building2, Hospital];

export function CoverageSection() {
  const prefersReducedMotion = useReducedMotion();
  const [noShows, utilisation, frontDesk] = COVERS_CONTENT.benefits;

  return (
    <SectionAtmosphere
      variant="white"
      coralPosition="right"
      bluePosition="left"
      className="py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        {/* Eyebrow & Heading */}
        <div className="mx-auto max-w-[740px] text-center">
          <RevealBlock yOffset={14}>
            <SectionBadge>{COVERS_CONTENT.eyebrow}</SectionBadge>
          </RevealBlock>

          <RevealBlock delay={0.1} yOffset={20}>
            <h2 className="mt-5 type-section text-[#101B35]">
              {COVERS_CONTENT.heading}
            </h2>
          </RevealBlock>
        </div>

        {/* Asymmetric 2-Column Bento for Benefits */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Featured Panel: 25-35% fewer no-shows */}
          <ProgressiveCard
            index={0}
            direction="left"
            className="clinqo-card group lg:col-span-6 rounded-[24px] p-7 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <IconTile icon={BellRing} tone="coral" />

              <h3 className="mt-6 font-display text-[26px] sm:text-[30px] font-bold tracking-[-0.025em] leading-[1.2] text-[#174A9B]">
                {noShows.title}
              </h3>
              <p className="mt-3 type-body text-[#5B6579]">
                {noShows.description}
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-[#E4EAF3] bg-[#F7FAFF] p-4 font-ui space-y-2.5">
              {[
                { label: "Inbound WhatsApp Enquiry", tag: "Captured" },
                { label: "24h Pre-Visit Confirmation", tag: "Verified" },
                { label: "2h Queue Readiness Ping", tag: "On Time" },
              ].map((step) => (
                <div
                  key={step.label}
                  className="flex items-center justify-between rounded-xl bg-white border border-[#E4EAF3] px-3.5 py-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 text-[#174A9B] shrink-0"
                      strokeWidth={1.75}
                    />
                    <span className="text-[12.5px] font-medium text-[#101B35]">
                      {step.label}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-[#174A9B]">
                    {step.tag}
                  </span>
                </div>
              ))}
            </div>
          </ProgressiveCard>

          {/* Right Stacked Complementary Panels */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <ProgressiveCard
              index={1}
              direction="right"
              className="clinqo-card group rounded-[24px] p-7 flex-1 flex flex-col justify-between"
            >
              <div>
                <IconTile icon={CalendarClock} />
                <h3 className="mt-5 font-display text-[22px] sm:text-[24px] font-bold tracking-[-0.02em] text-[#174A9B]">
                  {utilisation.title}
                </h3>
                <p className="mt-2 type-body text-[#5B6579]">
                  {utilisation.description}
                </p>
              </div>

              <div className="mt-6 rounded-xl border border-[#E4EAF3] bg-[#F7FAFF] p-3.5 font-ui space-y-2">
                <div className="flex justify-between text-[11.5px] font-medium text-[#101B35]">
                  <span>Automated Repeat Visit Retention</span>
                  <span className="font-semibold text-[#174A9B]">+20% Capacity</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white border border-[#E4EAF3] overflow-hidden">
                  <motion.div
                    initial={{ width: prefersReducedMotion ? "86%" : "0%" }}
                    whileInView={{ width: "86%" }}
                    viewport={{ once: false, amount: "some" }}
                    transition={{ duration: 0.9, ease: SMOOTH_EASE }}
                    className="h-full rounded-full bg-[#174A9B]"
                  />
                </div>
              </div>
            </ProgressiveCard>

            <ProgressiveCard
              index={2}
              direction="right"
              className="clinqo-card group rounded-[24px] p-7 flex-1 flex flex-col justify-between"
            >
              <div>
                <IconTile icon={Layers3} />
                <h3 className="mt-5 font-display text-[22px] sm:text-[24px] font-bold tracking-[-0.02em] text-[#174A9B]">
                  {frontDesk.title}
                </h3>
                <p className="mt-2 type-body text-[#5B6579]">
                  {frontDesk.description}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-ui">
                {["Intake", "Check-in", "Reminders", "Records"].map((mod) => (
                  <div
                    key={mod}
                    className="flex items-center justify-center rounded-xl border border-[#E4EAF3] bg-[#F7FAFF] py-2 text-[12px] font-semibold text-[#101B35]"
                  >
                    {mod}
                  </div>
                ))}
              </div>
            </ProgressiveCard>
          </div>
        </div>

        {/* Radial Healthcare Ecosystem Hub + Animated Connector Paths for Settings */}
        <div className="mt-14 pt-12 border-t border-[#E4EAF3]">
          <div className="flex flex-col items-center">
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: "some" }}
              transition={{ duration: 0.55, ease: SMOOTH_EASE }}
              className="relative flex items-center justify-center"
            >
              <motion.svg
                width="124"
                height="124"
                viewBox="0 0 124 124"
                className="overflow-visible"
                aria-hidden="true"
                animate={prefersReducedMotion ? {} : { rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
              >
                <circle
                  cx="62"
                  cy="62"
                  r="58"
                  fill="none"
                  stroke="#E4EAF3"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                />
                <circle
                  cx="62"
                  cy="62"
                  r="46"
                  fill="none"
                  stroke="#174A9B"
                  strokeOpacity="0.2"
                  strokeWidth="1.5"
                  strokeDasharray="20 10"
                />
                <circle cx="62" cy="4" r="3.5" fill="#E66B70" />
                <circle cx="120" cy="62" r="3" fill="#174A9B" />
              </motion.svg>

              <div className="absolute flex h-[70px] w-[70px] items-center justify-center rounded-full border border-[#E4EAF3] bg-white shadow-xenity-pill">
                <ClinQoLogo showWordmark={false} size="sm" />
              </div>
            </motion.div>

            {/* Animated SVG Branches connecting Core -> 3 Healthcare Settings */}
            <svg
              viewBox="0 0 900 50"
              className="hidden md:block w-full max-w-[820px] h-[50px]"
              fill="none"
              aria-hidden="true"
            >
              <motion.path
                d="M 450 0 L 450 22 L 150 22 L 150 50"
                stroke="#174A9B"
                strokeOpacity="0.32"
                strokeWidth="1.75"
                initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: false, amount: "some" }}
                transition={{ duration: 0.7, ease: SMOOTH_EASE }}
              />
              <motion.path
                d="M 450 0 L 450 50"
                stroke="#174A9B"
                strokeOpacity="0.32"
                strokeWidth="1.75"
                initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: false, amount: "some" }}
                transition={{ duration: 0.6, ease: SMOOTH_EASE }}
              />
              <motion.path
                d="M 450 0 L 450 22 L 750 22 L 750 50"
                stroke="#E66B70"
                strokeOpacity="0.45"
                strokeWidth="1.75"
                initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: false, amount: "some" }}
                transition={{ duration: 0.7, ease: SMOOTH_EASE }}
              />
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4 md:mt-0">
            {COVERS_CONTENT.settings.map((setting, idx) => {
              const Icon = SETTING_ICONS[idx];
              const dir = idx === 0 ? "left" : idx === 2 ? "right" : "up";
              return (
                <ProgressiveCard
                  key={setting.id}
                  index={idx}
                  direction={dir}
                  className="clinqo-card group rounded-[22px] p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <IconTile icon={Icon} />
                      <span className="rounded-full bg-[#EAF5FF] border border-[#D4E6FA] px-3 py-1 text-[11px] font-semibold text-[#174A9B]">
                        {setting.tag}
                      </span>
                    </div>

                    <p className="mt-5 text-[11px] font-semibold tracking-[0.08em] text-[#848E9F]">
                      {setting.subtitle}
                    </p>
                    <h3 className="mt-1 type-card text-[#101B35]">
                      {setting.label}
                    </h3>

                    <ul className="mt-5 space-y-2.5 border-t border-[#E4EAF3] pt-4">
                      {setting.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#101B35]"
                        >
                          <Check
                            className="h-3.5 w-3.5 text-[#E66B70] shrink-0"
                            strokeWidth={2.2}
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ProgressiveCard>
              );
            })}
          </div>
        </div>
      </div>
    </SectionAtmosphere>
  );
}
