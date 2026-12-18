"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  CalendarX2,
  Clock,
  PhoneMissed,
  UserCog,
  Repeat,
  ClipboardList,
  Layers,
} from "lucide-react";
import { PROBLEMS_CONTENT, type ProblemItem } from "@/data/clinqoContent";
import {
  IconTile,
  ProgressiveCard,
  RevealBlock,
  SectionAtmosphere,
  SectionBadge,
  SMOOTH_EASE,
} from "./MotionPrimitives";

const ICON_MAP: Record<
  ProblemItem["iconKey"],
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  "no-shows": CalendarX2,
  waiting: Clock,
  "missed-calls": PhoneMissed,
  "people-dependent": UserCog,
  "follow-ups": Repeat,
  "manual-booking": ClipboardList,
  fragmentation: Layers,
};

const BENTO_SPANS = [
  "md:col-span-2 lg:col-span-7", // 01 Wide
  "md:col-span-1 lg:col-span-5", // 02
  "md:col-span-1 lg:col-span-4", // 03
  "md:col-span-1 lg:col-span-4", // 04
  "md:col-span-1 lg:col-span-4", // 05
  "md:col-span-1 lg:col-span-5", // 06
  "md:col-span-2 lg:col-span-7", // 07 Wide
];

/**
 * Grounded micro-visuals built strictly from each card's verbatim data points.
 */
function ProblemCardVisual({ id }: { id: string }) {
  const prefersReducedMotion = useReducedMotion();

  if (id === "appointments-no-shows") {
    return (
      <div className="rounded-xl border border-[#E4EAF3] bg-[#F7FAFF] p-3.5 font-ui space-y-2">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-[#101B35]">Unconverted Bookings</span>
          <span className="font-bold text-[#E66B70]">Up to 30%</span>
        </div>
        <div className="h-2 w-full rounded-full bg-white border border-[#E4EAF3] overflow-hidden flex">
          <motion.div
            initial={{ width: prefersReducedMotion ? "30%" : "0%" }}
            whileInView={{ width: "30%" }}
            viewport={{ once: false, amount: "some" }}
            transition={{ duration: 0.75, ease: SMOOTH_EASE }}
            className="h-full bg-[#E66B70]"
          />
          <div className="h-full flex-1 bg-[#EAF5FF]" />
        </div>
      </div>
    );
  }

  if (id === "manual-booking") {
    return (
      <div className="mt-4 rounded-xl border border-[#E4EAF3] bg-[#F7FAFF] p-3 font-ui flex items-center justify-between text-[11px]">
        <span className="font-medium text-[#101B35]">10:30 AM Phone Slot</span>
        <span className="rounded-full bg-[#FDF2F2] border border-[#F6DADC] px-2.5 py-0.5 font-semibold text-[#E66B70]">
          Double-Booked
        </span>
      </div>
    );
  }

  if (id === "data-fragmentation") {
    return (
      <div className="rounded-xl border border-[#E4EAF3] bg-[#F7FAFF] p-3.5 font-ui">
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#5B6579] mb-2">
          Isolated Silos
        </p>
        <div className="flex flex-wrap gap-1.5">
          {["Patient History", "Billing Metrics", "Records"].map((tag) => (
            <span
              key={tag}
              className="rounded-lg bg-white border border-[#E4EAF3] px-2.5 py-1 text-[11px] font-semibold text-[#174A9B]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return null;
}

export function ProblemsSection() {
  return (
    <SectionAtmosphere
      id="problems"
      variant="ice"
      coralPosition="left"
      bluePosition="right"
      className="py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        {/* Sequential Scroll-Triggered Section Entrance (Replays in both directions) */}
        <div className="mx-auto max-w-[780px] text-center">
          <RevealBlock yOffset={14}>
            <SectionBadge>{PROBLEMS_CONTENT.eyebrow}</SectionBadge>
          </RevealBlock>

          <RevealBlock delay={0.1} yOffset={22}>
            <h2 className="mt-5 type-section text-[#101B35]">
              {PROBLEMS_CONTENT.heading}
            </h2>
          </RevealBlock>
        </div>

        {/* 12-Column Asymmetric Bento Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
          {PROBLEMS_CONTENT.items.map((item, idx) => {
            const Icon = ICON_MAP[item.iconKey];
            const isWide = idx === 0 || idx === 6;
            const direction =
              idx === 0 || idx === 2 || idx === 5
                ? "left"
                : idx === 1 || idx === 4 || idx === 6
                ? "right"
                : "up";

            return (
              <ProgressiveCard
                key={item.id}
                index={idx}
                direction={direction}
                className={`clinqo-card group rounded-[22px] p-7 flex flex-col justify-between ${BENTO_SPANS[idx]}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <IconTile
                      icon={Icon}
                      tone={idx === 2 || idx === 4 ? "coral" : "royal"}
                    />
                    <span className="font-ui text-[12px] font-semibold tracking-[0.06em] text-[#848E9F]">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-6 type-card text-[#101B35]">{item.title}</h3>
                </div>

                <div
                  className={`mt-5 pt-5 border-t border-[#E4EAF3] ${
                    isWide ? "grid grid-cols-1 sm:grid-cols-12 gap-5 items-center" : ""
                  }`}
                >
                  <ul className={`space-y-2.5 ${isWide ? "sm:col-span-7" : ""}`}>
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-[14.5px] leading-[1.6] text-[#5B6579]"
                      >
                        <span className="mt-[9px] h-1.5 w-1.5 rounded-full bg-[#E66B70] shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {isWide ? (
                    <div className="sm:col-span-5">
                      <ProblemCardVisual id={item.id} />
                    </div>
                  ) : (
                    <ProblemCardVisual id={item.id} />
                  )}
                </div>
              </ProgressiveCard>
            );
          })}
        </div>
      </div>
    </SectionAtmosphere>
  );
}
