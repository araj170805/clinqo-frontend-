"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useInView, useScroll, useTransform, useReducedMotion } from "framer-motion";
import {
  UserPlus,
  MessageSquare,
  QrCode,
  SlidersHorizontal,
  Tv,
  Stethoscope,
  ArrowUpRight,
  Play,
  CheckCircle2,
} from "lucide-react";
import { HOW_IT_WORKS_PAGE, type HowItWorksStep } from "@/data/clinqoContent";
import { ClinQoLogo } from "./ClinQoLogo";
import {
  IconTile,
  ProgressiveCard,
  RevealBlock,
  SectionAtmosphere,
  SectionBadge,
  SMOOTH_EASE,
} from "./MotionPrimitives";

const STEP_ICONS = [
  UserPlus,
  MessageSquare,
  QrCode,
  SlidersHorizontal,
  Tv,
  Stethoscope,
];

function StepVisual({ visualType }: { visualType: HowItWorksStep["visualType"] }) {
  switch (visualType) {
    case "onboarding":
      return (
        <div className="rounded-2xl border border-[#E4EAF3] bg-[#F7FAFF] p-5 sm:p-6 font-ui">
          <div className="flex items-center justify-between border-b border-[#E4EAF3] pb-3.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5B6579]">
              CLINQO CLINICAL ONBOARDING HUB
            </span>
            <span className="text-[11px] font-semibold text-[#174A9B]">Step 01</span>
          </div>
          <div className="mt-4 space-y-2.5">
            {[
              { name: "Clinic Profile & Doctors", meta: "Specialties & OPD rooms" },
              { name: "OPD Slot Timings", meta: "Morning & evening schedules" },
              { name: "WhatsApp Reception Link", meta: "24/7 automated intake active" },
            ].map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between rounded-xl border border-[#E4EAF3] bg-white px-4 py-3"
              >
                <div>
                  <p className="text-[13px] font-semibold text-[#101B35]">
                    {item.name}
                  </p>
                  <p className="text-[11.5px] text-[#5B6579]">{item.meta}</p>
                </div>
                <CheckCircle2
                  className="h-4 w-4 text-[#174A9B] shrink-0"
                  strokeWidth={1.75}
                />
              </div>
            ))}
          </div>
        </div>
      );

    case "whatsapp-booking":
      return (
        <div className="rounded-2xl border border-[#E4EAF3] bg-[#F7FAFF] p-5 sm:p-6 font-ui">
          <div className="flex items-center justify-between border-b border-[#E4EAF3] pb-3.5">
            <span className="text-[12px] font-semibold text-[#101B35]">
              WhatsApp Appointment Flow
            </span>
            <span className="rounded-full bg-[#FDF2F2] border border-[#F6DADC] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#E66B70]">
              24/7 Self-Serve
            </span>
          </div>
          <div className="mt-4 space-y-3">
            <div className="rounded-xl bg-white border border-[#E4EAF3] px-4 py-3 text-[12.5px] text-[#101B35]">
              &ldquo;Hi, I&apos;d like to book Dr. Sharma for tomorrow 10:30 AM.&rdquo;
            </div>
            <div className="rounded-xl bg-[#174A9B]/[0.07] border border-[#174A9B]/15 px-4 py-3 text-[12.5px] font-medium text-[#174A9B]">
              Confirmed on ClinQo Dashboard • Token #12 reserved with instant calendar sync.
            </div>
          </div>
        </div>
      );

    case "check-in":
      return (
        <div className="rounded-2xl border border-[#E4EAF3] bg-[#F7FAFF] p-5 sm:p-6 font-ui">
          <div className="flex items-center justify-between border-b border-[#E4EAF3] pb-3.5">
            <span className="text-[12px] font-semibold text-[#101B35]">
              Doorstep Arrival Check-In
            </span>
            <span className="text-[11px] font-semibold text-[#174A9B]">
              Real-Time Token
            </span>
          </div>
          <div className="mt-4 flex items-center justify-between rounded-xl border border-[#E4EAF3] bg-white p-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5B6579]">
                ARRIVED &amp; READY
              </p>
              <p className="mt-1 font-display text-[26px] font-bold text-[#174A9B]">
                Token #14
              </p>
              <p className="text-[11.5px] text-[#5B6579]">Checked in at arrival kiosk</p>
            </div>
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#F7FAFF] border border-[#E4EAF3]">
              <QrCode className="h-8 w-8 text-[#101B35]" strokeWidth={1.75} />
            </div>
          </div>
        </div>
      );

    case "priority-flows":
      return (
        <div className="rounded-2xl border border-[#E4EAF3] bg-[#F7FAFF] p-5 sm:p-6 font-ui">
          <div className="flex items-center justify-between border-b border-[#E4EAF3] pb-3.5">
            <span className="text-[12px] font-semibold text-[#101B35]">
              Priority Queue Controls
            </span>
            <span className="text-[11px] font-semibold text-[#E66B70]">
              Walk-in &amp; Emergency
            </span>
          </div>
          <div className="mt-4 space-y-2.5">
            {[
              { tag: "Priority", label: "Emergency Walk-in • Token #E1", coral: true },
              { tag: "Scheduled", label: "WhatsApp Booking • Token #14", coral: false },
              { tag: "Walk-in", label: "Manual Desk Entry • Token #15", coral: false },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-xl border border-[#E4EAF3] bg-white px-4 py-2.5"
              >
                <span className="text-[12.5px] font-medium text-[#101B35]">{row.label}</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${
                    row.coral
                      ? "bg-[#FDF2F2] text-[#E66B70]"
                      : "bg-[#F4F7FC] text-[#174A9B]"
                  }`}
                >
                  {row.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case "live-updates":
      return (
        <div className="rounded-2xl border border-[#E4EAF3] bg-[#F7FAFF] p-5 sm:p-6 font-ui">
          <div className="flex items-center justify-between border-b border-[#E4EAF3] pb-3.5">
            <span className="text-[12px] font-semibold text-[#101B35]">
              Clinic Signage Board &amp; WhatsApp Sync
            </span>
            <span className="h-2 w-2 rounded-full bg-[#E66B70]" />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 text-center">
            <div className="rounded-xl bg-[#101B35] p-4 text-white">
              <p className="text-[10px] tracking-[0.06em] text-white/70">NOW SERVING</p>
              <p className="mt-1 font-display text-[24px] font-bold">#14</p>
            </div>
            <div className="rounded-xl bg-white border border-[#E4EAF3] p-4 text-[#101B35]">
              <p className="text-[10px] tracking-[0.06em] text-[#5B6579]">UP NEXT</p>
              <p className="mt-1 font-display text-[24px] font-bold text-[#174A9B]">#15</p>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="rounded-2xl border border-[#E4EAF3] bg-[#F7FAFF] p-5 sm:p-6 font-ui">
          <div className="flex items-center justify-between border-b border-[#E4EAF3] pb-3.5">
            <span className="text-[12px] font-semibold text-[#101B35]">
              Doctor&apos;s Portal
            </span>
            <span className="text-[11px] font-semibold text-[#174A9B]">
              e-Rx &amp; Paper Rx
            </span>
          </div>
          <div className="mt-4">
            <div className="flex items-center justify-between rounded-xl border border-[#E4EAF3] bg-white px-4 py-3.5">
              <div>
                <p className="text-[13px] font-semibold text-[#101B35]">
                  Token #14 • Ready in OPD
                </p>
                <p className="text-[11.5px] text-[#5B6579]">
                  Patient history &amp; Rx module loaded
                </p>
              </div>
              <span className="rounded-lg bg-[#174A9B] px-3 py-1 text-[11px] font-semibold text-white">
                Complete
              </span>
            </div>
          </div>
        </div>
      );
  }
}

export function HowItWorksClient() {
  const prefersReducedMotion = useReducedMotion();
  const diagramRef = useRef<HTMLDivElement>(null);
  const mobileWorkflowRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const isDiagramInView = useInView(diagramRef, { once: false, amount: 0.22 });
  const isMobileInView = useInView(mobileWorkflowRef, { once: false, amount: 0.12 });

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.72", "end 0.78"],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  const showDesktop = prefersReducedMotion || isDiagramInView;
  const showMobile = prefersReducedMotion || isMobileInView;

  return (
    <>
      {/* Hero-Matched Atmospheric Header + Radial Ecosystem */}
      <section className="relative overflow-x-clip bg-white pt-14 pb-20 sm:pt-20 sm:pb-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-coral-wash opacity-85" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-blue-wash opacity-85" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-matte-grain" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-white via-white/85 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-[780px] px-4 sm:px-6 text-center">
          <RevealBlock yOffset={12}>
            <SectionBadge>{HOW_IT_WORKS_PAGE.eyebrow}</SectionBadge>
          </RevealBlock>

          <RevealBlock delay={0.08} yOffset={18}>
            <h1 className="mt-5 type-hero text-[#101B35]">
              {HOW_IT_WORKS_PAGE.heading}
            </h1>
          </RevealBlock>

          <RevealBlock delay={0.16} yOffset={14}>
            <p className="mx-auto mt-4 max-w-[600px] type-body text-[#5B6579]">
              {HOW_IT_WORKS_PAGE.subtitle}
            </p>
          </RevealBlock>
        </div>

        {/* Circular / Radial Workflow Diagram (Desktop: clean static backdrop, choreographed sequential replay) */}
        <div ref={diagramRef} className="relative z-10 mx-auto mt-14 max-w-[1040px] px-4 hidden lg:block">
          <div className="relative mx-auto h-[520px] w-full rounded-[28px] border border-white/90 bg-white/85 backdrop-blur-xl shadow-xenity-frame overflow-hidden flex items-center justify-center">
            <svg
              viewBox="0 0 1000 520"
              className="absolute inset-0 h-full w-full pointer-events-none"
              aria-hidden="true"
            >
              {/* Static circular outline surrounding CLINQO CORE (no rotating orbit) */}
              <circle
                cx="500"
                cy="260"
                r="108"
                fill="none"
                stroke="#174A9B"
                strokeOpacity="0.14"
                strokeWidth="1.5"
              />

              {/* 6 Connector Lines drawing outward from center -> respective Step 01..06 */}
              {[
                "M 500 260 L 500 72",
                "M 500 260 L 800 130",
                "M 500 260 L 800 390",
                "M 500 260 L 500 448",
                "M 500 260 L 200 390",
                "M 500 260 L 200 130",
              ].map((d, idx) => (
                <motion.path
                  key={d}
                  d={d}
                  stroke={idx % 2 === 0 ? "#174A9B" : "#E66B70"}
                  strokeOpacity="0.34"
                  strokeWidth="1.5"
                  initial={false}
                  animate={{ pathLength: showDesktop ? 1 : 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.65,
                    delay: prefersReducedMotion || !showDesktop ? 0 : 0.35 + idx * 0.28,
                    ease: SMOOTH_EASE,
                  }}
                />
              ))}
            </svg>

            {/* 1. Central CLINQO CORE Hub (appears first: 0.7s) */}
            <motion.div
              initial={false}
              animate={
                showDesktop
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.9 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.7,
                delay: 0,
                ease: SMOOTH_EASE,
              }}
              className="relative z-10 flex flex-col items-center justify-center h-[132px] w-[132px] rounded-full border border-[#E4EAF3] bg-white shadow-xenity-frame text-center p-4"
            >
              <ClinQoLogo showWordmark={false} size="md" />
              <span className="mt-2 text-[10.5px] font-bold tracking-[0.06em] uppercase text-[#174A9B]">
                ClinQo Core
              </span>
              <span className="text-[10px] text-[#5B6579]">6-Step Flow</span>
            </motion.div>

            {/* 3..8 Sequential Step 01 -> Step 06 Cards */}
            {HOW_IT_WORKS_PAGE.steps.map((step, i) => {
              const Icon = STEP_ICONS[i];
              const positions = [
                "top-5 left-1/2 -translate-x-1/2",
                "top-[92px] right-7",
                "bottom-[92px] right-7",
                "bottom-5 left-1/2 -translate-x-1/2",
                "bottom-[92px] left-7",
                "top-[92px] left-7",
              ];
              return (
                <motion.a
                  key={step.stepNumber}
                  href={`#step-${step.stepNumber}`}
                  initial={false}
                  animate={
                    showDesktop
                      ? { opacity: 1, y: 0, scale: 1 }
                      : { opacity: 0, y: 20, scale: 0.96 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.6,
                    delay: prefersReducedMotion || !showDesktop ? 0 : 0.55 + i * 0.28,
                    ease: SMOOTH_EASE,
                  }}
                  className={`group absolute ${positions[i]} z-20 flex items-center gap-3 rounded-2xl border border-[#E4EAF3] bg-white px-4 py-3 shadow-xenity-pill transition-colors duration-300 hover:border-[#174A9B]/35 w-[272px] min-h-[70px]`}
                >
                  <IconTile icon={Icon} interactive={false} />
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold tracking-[0.06em] text-[#E66B70]">
                      STEP {step.stepNumber}
                    </span>
                    <span className="block text-[12px] font-semibold leading-snug text-[#101B35] line-clamp-2">
                      {step.title}
                    </span>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet Vertical Sequential Workflow */}
        <div ref={mobileWorkflowRef} className="relative z-10 mx-auto mt-10 max-w-[540px] px-4 lg:hidden">
          <div className="rounded-[24px] border border-white/90 bg-white/85 backdrop-blur-xl p-6 shadow-xenity-frame">
            {/* Central CLINQO CORE Node */}
            <motion.div
              initial={false}
              animate={
                showMobile
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.9 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.7,
                ease: SMOOTH_EASE,
              }}
              className="mx-auto flex items-center justify-center gap-3 rounded-full border border-[#E4EAF3] bg-white px-5 py-3 shadow-xenity-pill w-fit"
            >
              <ClinQoLogo showWordmark={false} size="sm" />
              <div className="text-left">
                <span className="block text-[10.5px] font-bold tracking-[0.06em] uppercase text-[#174A9B]">
                  ClinQo Core
                </span>
                <span className="block text-[10px] text-[#5B6579]">6-Step Flow</span>
              </div>
            </motion.div>

            {/* Vertical Connected Steps 01 -> 06 */}
            <div className="relative mt-4 pl-7 space-y-3">
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={{ scaleY: showMobile ? 1 : 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 1.5,
                  delay: prefersReducedMotion || !showMobile ? 0 : 0.3,
                  ease: SMOOTH_EASE,
                }}
                style={{ transformOrigin: "top" }}
                className="absolute left-[11px] top-0 bottom-4 w-[1.5px] bg-gradient-to-b from-[#174A9B] via-[#5B94E5] to-[#E66B70]"
              />

              {HOW_IT_WORKS_PAGE.steps.map((step, i) => {
                const Icon = STEP_ICONS[i];
                return (
                  <motion.a
                    key={step.stepNumber}
                    href={`#step-${step.stepNumber}`}
                    initial={false}
                    animate={
                      showMobile
                        ? { opacity: 1, y: 0, scale: 1 }
                        : { opacity: 0, y: 20, scale: 0.96 }
                    }
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.6,
                      delay: prefersReducedMotion || !showMobile ? 0 : 0.45 + i * 0.25,
                      ease: SMOOTH_EASE,
                    }}
                    className="relative flex items-center gap-3 rounded-2xl border border-[#E4EAF3] bg-white px-4 py-3 shadow-xenity-pill"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[21px] top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full border-2 border-white ${
                        i % 2 === 0 ? "bg-[#174A9B]" : "bg-[#E66B70]"
                      }`}
                    />
                    <IconTile icon={Icon} interactive={false} />
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold tracking-[0.06em] text-[#E66B70]">
                        STEP {step.stepNumber}
                      </span>
                      <span className="block text-[12.5px] font-semibold leading-snug text-[#101B35]">
                        {step.title}
                      </span>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Scroll-Driven Connected 6-Step Editorial Walkthrough */}
      <SectionAtmosphere
        variant="ice"
        coralPosition="left"
        bluePosition="right"
        className="py-20 sm:py-28"
      >
        <div ref={timelineRef} className="relative mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-8">
          {/* Scroll-Progress Connecting Spine (Desktop left rail) */}
          <div
            aria-hidden="true"
            className="hidden xl:block absolute left-8 top-10 bottom-44 w-[2px] bg-[#E4EAF3]"
          >
            <motion.div
              style={
                prefersReducedMotion
                  ? { scaleY: 1 }
                  : { scaleY: spineScaleY, transformOrigin: "top" }
              }
              className="w-full h-full bg-gradient-to-b from-[#174A9B] via-[#5B94E5] to-[#E66B70]"
            />
          </div>

          <div className="space-y-7 xl:pl-12">
            {HOW_IT_WORKS_PAGE.steps.map((step, idx) => {
              const Icon = STEP_ICONS[idx];
              const isReversed = idx % 2 === 1;
              return (
                <ProgressiveCard
                  id={`step-${step.stepNumber}`}
                  key={step.stepNumber}
                  index={idx}
                  direction={isReversed ? "right" : "left"}
                  className="clinqo-card group relative rounded-[24px] p-6 sm:p-9"
                >
                  {/* Numbered Timeline Node on Spine */}
                  <span
                    aria-hidden="true"
                    className="hidden xl:flex absolute -left-[62px] top-1/2 -translate-y-1/2 h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#174A9B] font-ui text-[10px] font-bold text-white shadow-sm"
                  >
                    {step.stepNumber}
                  </span>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                    <div
                      className={`lg:col-span-6 ${
                        isReversed ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <div className="inline-flex items-center gap-3">
                        <IconTile icon={Icon} />
                        <span className="text-[12px] font-bold tracking-[0.08em] text-[#E66B70]">
                          STEP {step.stepNumber}
                        </span>
                      </div>

                      <h2 className="mt-5 type-subsection text-[#101B35]">
                        {step.title}
                      </h2>

                      <p className="mt-3 type-body text-[#5B6579]">
                        {step.description}
                      </p>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        {step.primaryButton && (
                          <Link
                            href={step.primaryButton.href}
                            className="inline-flex items-center gap-2 rounded-full bg-[#101B35] px-5 py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-[#174A9B]"
                          >
                            <span>{step.primaryButton.label}</span>
                            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                          </Link>
                        )}
                        {step.secondaryButton && (
                          <Link
                            href={step.secondaryButton.href}
                            className="inline-flex items-center rounded-full border border-[#E4EAF3] bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#101B35] transition hover:border-[#174A9B]/30 hover:text-[#174A9B]"
                          >
                            {step.secondaryButton.label}
                          </Link>
                        )}
                        {step.link && (
                          <Link
                            href={step.link.href}
                            className="inline-flex items-center text-[14px] font-semibold text-[#174A9B] hover:text-[#101B35] transition-colors"
                          >
                            {step.link.label}
                          </Link>
                        )}
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-6 ${
                        isReversed ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <StepVisual visualType={step.visualType} />
                    </div>
                  </div>
                </ProgressiveCard>
              );
            })}

            {/* Bottom CTA Banner */}
            <RevealBlock yOffset={18}>
              <div className="rounded-[24px] border border-[#E4EAF3] bg-white p-8 sm:p-10 shadow-xenity-frame flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-3">
                  <h2 className="type-subsection text-[#101B35]">
                    {HOW_IT_WORKS_PAGE.bottomBanner.heading}
                  </h2>
                  <ArrowUpRight className="h-5 w-5 text-[#E66B70]" strokeWidth={2} />
                </div>

                <a
                  href={HOW_IT_WORKS_PAGE.bottomBanner.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#174A9B] px-6 py-3 text-[14px] font-semibold text-white transition hover:bg-[#101B35]"
                >
                  <Play className="h-4 w-4" strokeWidth={2} />
                  <span>{HOW_IT_WORKS_PAGE.bottomBanner.ctaLabel}</span>
                </a>
              </div>
            </RevealBlock>
          </div>
        </div>
      </SectionAtmosphere>
    </>
  );
}
