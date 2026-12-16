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

export function ProblemsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <SectionAtmosphere
      id="problems"
      variant="ice"
      coralPosition="left"
      bluePosition="right"
      className="py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        {/* Sequential Scroll-Triggered Section Entrance */}
        <div className="mx-auto max-w-[780px] text-center">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, ease: SMOOTH_EASE }}
          >
            <SectionBadge>{PROBLEMS_CONTENT.eyebrow}</SectionBadge>
          </motion.div>

          <motion.h2
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, delay: 0.1, ease: SMOOTH_EASE }}
            className="mt-5 type-section text-[#101B35]"
          >
            {PROBLEMS_CONTENT.heading}
          </motion.h2>
        </div>

        {/* Clean 12-Column Asymmetric Bento Grid (Zero redundant callout boxes) */}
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
                    <IconTile icon={Icon} tone={idx === 2 || idx === 4 ? "coral" : "royal"} />
                    <span className="font-ui text-[12px] font-semibold tracking-[0.06em] text-[#848E9F]">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-6 type-card text-[#101B35]">{item.title}</h3>
                </div>

                <ul
                  className={`mt-5 pt-5 border-t border-[#E4EAF3] space-y-2.5 ${
                    isWide ? "max-w-[540px]" : ""
                  }`}
                >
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
              </ProgressiveCard>
            );
          })}
        </div>
      </div>
    </SectionAtmosphere>
  );
}
