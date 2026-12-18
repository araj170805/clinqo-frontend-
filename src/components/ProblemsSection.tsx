"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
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

const TOTAL_STAGES = PROBLEMS_CONTENT.items.length; // 7

export function ProblemsSection() {
  const prefersReducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const mobileListRef = useRef<HTMLDivElement>(null);
  const mobileStageRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0);

  // Desktop sticky scroll progress across all 7 problem stages
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // Progress arc draws smoothly from marker 01 through marker 07 (0.015 -> 6/7)
  const arcProgress = useTransform(
    scrollYProgress,
    [0, 6 / TOTAL_STAGES, 1],
    [0.015, 6 / TOTAL_STAGES, 6 / TOTAL_STAGES]
  );

  // Mobile vertical line progress
  const { scrollYProgress: mobileProgress } = useScroll({
    target: mobileListRef,
    offset: ["start 0.75", "end 0.75"],
  });
  const mobileSpineScaleY = useTransform(mobileProgress, [0, 1], [0.05, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const clamped = Math.min(0.9999, Math.max(0, latest));
    const nextIdx = Math.floor(clamped * TOTAL_STAGES);
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  // Track active stage on mobile using IntersectionObserver (bi-directional)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-mobile-stage"));
            if (!Number.isNaN(idx)) {
              setMobileActiveIndex(idx);
            }
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
    );

    mobileStageRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const jumpToStage = (idx: number) => {
    setActiveIndex(idx);
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const scrollable = trackRef.current.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const targetProgress = (idx + 0.35) / TOTAL_STAGES;
    window.scrollTo({
      top: trackTop + scrollable * targetProgress,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const activeProblem = PROBLEMS_CONTENT.items[activeIndex] ?? PROBLEMS_CONTENT.items[0];
  const ActiveIcon = ICON_MAP[activeProblem.iconKey];

  return (
    <SectionAtmosphere
      id="problems"
      variant="ice"
      coralPosition="left"
      bluePosition="right"
      className="py-20 sm:py-24 lg:py-0"
    >
      {/* ============================================================
          DESKTOP: Sticky Scroll-Driven Circular Storytelling (lg+)
          ============================================================ */}
      <div
        ref={trackRef}
        className="hidden lg:block relative"
        style={{ height: "350vh" }}
      >
        <div className="sticky top-[72px] h-[calc(100vh-72px)] min-h-[600px] flex flex-col justify-center">
          <div className="mx-auto w-full max-w-[1160px] px-6 lg:px-8">
            {/* Section Header (Reveals cleanly on scroll) */}
            <div className="mx-auto max-w-[760px] text-center mb-8 xl:mb-10">
              <RevealBlock yOffset={12}>
                <SectionBadge>{PROBLEMS_CONTENT.eyebrow}</SectionBadge>
              </RevealBlock>

              <RevealBlock delay={0.08} yOffset={18}>
                <h2 className="mt-3.5 font-display text-[clamp(1.65rem,2.6vw,2.3rem)] font-bold tracking-[-0.025em] leading-[1.16] text-[#101B35]">
                  {PROBLEMS_CONTENT.heading}
                </h2>
              </RevealBlock>
            </div>

            {/* Circular Composition + Minimal Stage Index */}
            <div className="grid grid-cols-12 gap-8 items-center">
              {/* Left 7 Cols: Large Static Circular Outline + Progress Arc + 7 Markers + Central Content */}
              <div className="col-span-7 flex justify-center">
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 0.96 }
                  }
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: false, amount: "some" }}
                  transition={{ duration: 0.65, ease: SMOOTH_EASE }}
                  className="relative w-[430px] h-[430px] xl:w-[480px] xl:h-[480px] flex items-center justify-center"
                >
                  {/* Static Circle Outline + Scroll-Driven Progress Arc */}
                  <svg
                    viewBox="0 0 500 500"
                    className="absolute inset-0 h-full w-full -rotate-90 pointer-events-none"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient
                        id="problems-arc-grad"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="#174A9B" />
                        <stop offset="100%" stopColor="#E66B70" />
                      </linearGradient>
                    </defs>

                    {/* Static Outer Track Circle */}
                    <circle
                      cx="250"
                      cy="250"
                      r="214"
                      fill="none"
                      stroke="#DCE4F0"
                      strokeWidth="2"
                    />

                    {/* Subtle Inner Hairline Ring */}
                    <circle
                      cx="250"
                      cy="250"
                      r="172"
                      fill="none"
                      stroke="#E4EAF3"
                      strokeWidth="1"
                    />

                    {/* Scroll-Driven Progress Arc */}
                    {prefersReducedMotion ? (
                      <circle
                        cx="250"
                        cy="250"
                        r="214"
                        fill="none"
                        stroke="url(#problems-arc-grad)"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        pathLength={1}
                        strokeDasharray="1"
                        strokeDashoffset={
                          activeIndex === 0
                            ? 0.985
                            : 1 - activeIndex / TOTAL_STAGES
                        }
                      />
                    ) : (
                      <motion.circle
                        cx="250"
                        cy="250"
                        r="214"
                        fill="none"
                        stroke="url(#problems-arc-grad)"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        style={{ pathLength: arcProgress }}
                      />
                    )}
                  </svg>

                  {/* 7 Perimeter Step Markers (Static positions, active scale & color transition) */}
                  {PROBLEMS_CONTENT.items.map((item, idx) => {
                    const angleDeg = -90 + (idx * 360) / TOTAL_STAGES;
                    const angleRad = (angleDeg * Math.PI) / 180;
                    const radiusPct = 42.8; // 214 / 500 = 42.8%
                    const xPct = 50 + radiusPct * Math.cos(angleRad);
                    const yPct = 50 + radiusPct * Math.sin(angleRad);

                    const isActive = idx === activeIndex;
                    const isVisited = idx < activeIndex;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => jumpToStage(idx)}
                        aria-label={`Stage ${item.number}: ${item.title}`}
                        aria-current={isActive ? "step" : undefined}
                        style={{
                          left: `${xPct}%`,
                          top: `${yPct}%`,
                          transform: "translate(-50%, -50%)",
                        }}
                        className="absolute z-20 focus:outline-none cursor-pointer group"
                      >
                        <motion.span
                          animate={{
                            scale: isActive ? 1.18 : 1,
                          }}
                          transition={{ duration: 0.35, ease: SMOOTH_EASE }}
                          className={`flex h-9 w-9 items-center justify-center rounded-full font-ui text-[11.5px] font-bold transition-colors duration-300 ${
                            isActive
                              ? "bg-[#174A9B] text-white ring-4 ring-[#E66B70]/25 shadow-[0_8px_20px_-4px_rgba(23,74,155,0.45)]"
                              : isVisited
                              ? "bg-[#EAF5FF] text-[#174A9B] border border-[#174A9B]/35"
                              : "bg-white text-[#697386] border border-[#DCE4F0] group-hover:border-[#174A9B]/40 group-hover:text-[#174A9B]"
                          }`}
                        >
                          {item.number}
                        </motion.span>
                      </button>
                    );
                  })}

                  {/* Central Active Problem Stage */}
                  <div className="relative z-10 w-[276px] xl:w-[306px] rounded-full aspect-square bg-white/95 border border-[#E4EAF3] shadow-xenity-frame flex flex-col items-center justify-center text-center px-6 py-6">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeProblem.id}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: 10, scale: 0.98 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: -8, scale: 0.98 }
                        }
                        transition={{ duration: 0.24, ease: SMOOTH_EASE }}
                        className="flex flex-col items-center"
                      >
                        <div className="flex items-center gap-2.5">
                          <motion.div
                            initial={
                              prefersReducedMotion ? {} : { scale: 0.9, opacity: 0 }
                            }
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.22, ease: SMOOTH_EASE }}
                          >
                            <IconTile
                              icon={ActiveIcon}
                              tone={activeIndex % 2 === 1 ? "coral" : "royal"}
                              interactive={false}
                            />
                          </motion.div>
                          <span className="rounded-full bg-[#F4F7FC] border border-[#E4EAF3] px-2.5 py-0.5 font-ui text-[11px] font-bold text-[#174A9B]">
                            {activeProblem.number} / 0{TOTAL_STAGES}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-[19px] xl:text-[21px] font-bold tracking-[-0.02em] leading-[1.22] text-[#101B35]">
                          {activeProblem.title}
                        </h3>

                        <ul className="mt-3.5 space-y-2 text-left w-full">
                          {activeProblem.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2 text-[12.5px] xl:text-[13px] leading-[1.48] text-[#4B5565]"
                            >
                              <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-[#E66B70] shrink-0" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </motion.div>
              </div>

              {/* Right 5 Cols: Clean 7-Stage Progress Rail */}
              <div className="col-span-5">
                <div className="rounded-[24px] border border-[#E4EAF3] bg-white/90 backdrop-blur-md p-5 xl:p-6 shadow-xenity-pill">
                  <div className="flex items-center justify-between pb-3.5 mb-3 border-b border-[#E4EAF3]">
                    <span className="font-ui text-[11px] font-bold uppercase tracking-[0.07em] text-[#5B6579]">
                      Scroll Through 7 Friction Points
                    </span>
                    <span className="font-ui text-[11.5px] font-bold text-[#E66B70]">
                      Stage {activeProblem.number}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    {PROBLEMS_CONTENT.items.map((item, idx) => {
                      const isActive = idx === activeIndex;
                      const isVisited = idx < activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => jumpToStage(idx)}
                          className={`w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-all duration-300 cursor-pointer ${
                            isActive
                              ? "bg-[#EAF5FF] text-[#174A9B] shadow-sm"
                              : isVisited
                              ? "text-[#101B35] hover:bg-[#F7FAFF]"
                              : "text-[#697386] hover:bg-[#F7FAFF] hover:text-[#101B35]"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`h-2 w-2 rounded-full shrink-0 transition-all duration-300 ${
                                isActive
                                  ? "bg-[#E66B70] scale-125"
                                  : isVisited
                                  ? "bg-[#174A9B]"
                                  : "bg-[#DCE4F0]"
                              }`}
                            />
                            <span
                              className={`text-[13.5px] truncate ${
                                isActive ? "font-bold" : "font-medium"
                              }`}
                            >
                              {item.title}
                            </span>
                          </div>
                          <span
                            className={`font-ui text-[11px] font-bold shrink-0 ${
                              isActive ? "text-[#174A9B]" : "text-[#848E9F]"
                            }`}
                          >
                            {item.number}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================
          MOBILE & TABLET: Vertical Scroll Storytelling (< lg)
          ============================================================ */}
      <div className="lg:hidden mx-auto max-w-[680px] px-4 sm:px-6">
        <div className="text-center">
          <RevealBlock yOffset={12}>
            <SectionBadge>{PROBLEMS_CONTENT.eyebrow}</SectionBadge>
          </RevealBlock>

          <RevealBlock delay={0.08} yOffset={18}>
            <h2 className="mt-4 type-section text-[#101B35]">
              {PROBLEMS_CONTENT.heading}
            </h2>
          </RevealBlock>
        </div>

        <div ref={mobileListRef} className="relative mt-12 pl-8 space-y-5">
          {/* Vertical Progress Track */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] top-4 bottom-4 w-[2px] bg-[#DCE4F0]"
          >
            <motion.div
              style={
                prefersReducedMotion
                  ? { scaleY: 1 }
                  : { scaleY: mobileSpineScaleY, transformOrigin: "top" }
              }
              className="w-full h-full bg-gradient-to-b from-[#174A9B] to-[#E66B70]"
            />
          </div>

          {PROBLEMS_CONTENT.items.map((item, idx) => {
            const Icon = ICON_MAP[item.iconKey];
            const isActive = idx === mobileActiveIndex;

            return (
              <div
                key={item.id}
                ref={(el) => {
                  mobileStageRefs.current[idx] = el;
                }}
                data-mobile-stage={idx}
                className="relative"
              >
                {/* Stage Marker on Vertical Line */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[28px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white transition-all duration-300 ${
                    isActive
                      ? "bg-[#E66B70] scale-115 ring-4 ring-[#E66B70]/20"
                      : "bg-[#174A9B]"
                  }`}
                />

                <motion.article
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 20, scale: 0.97 }
                  }
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false, amount: "some" }}
                  transition={{ duration: 0.55, ease: SMOOTH_EASE }}
                  className={`rounded-[22px] border bg-white p-6 transition-all duration-300 ${
                    isActive
                      ? "border-[#174A9B]/40 shadow-xenity-frame"
                      : "border-[#E4EAF3] shadow-xenity-pill"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <IconTile icon={Icon} tone={isActive ? "coral" : "royal"} interactive={false} />
                    <span
                      className={`font-ui text-[11.5px] font-bold px-2.5 py-0.5 rounded-full ${
                        isActive
                          ? "bg-[#EAF5FF] text-[#174A9B]"
                          : "text-[#848E9F]"
                      }`}
                    >
                      {item.number} / 0{TOTAL_STAGES}
                    </span>
                  </div>

                  <h3 className="mt-4 type-card text-[#101B35]">{item.title}</h3>

                  <ul className="mt-4 pt-4 border-t border-[#E4EAF3] space-y-2">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-[#5B6579]"
                      >
                        <span className="mt-[8px] h-1.5 w-1.5 rounded-full bg-[#E66B70] shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              </div>
            );
          })}
        </div>
      </div>
    </SectionAtmosphere>
  );
}
