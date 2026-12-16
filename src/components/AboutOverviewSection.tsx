"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Play,
  CalendarCheck,
  Zap,
  Clock,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";
import { ABOUT_OVERVIEW_CONTENT } from "@/data/clinqoContent";
import {
  CountUp,
  IconTile,
  ProgressiveCard,
  SectionAtmosphere,
  SMOOTH_EASE,
} from "./MotionPrimitives";

function MetricVisual({ id }: { id: string }) {
  if (id === "no-shows") {
    return (
      <div className="mt-6 flex items-center justify-between rounded-xl border border-[#E4EAF3] bg-[#F7FAFF] px-4 py-3 font-ui">
        <div>
          <p className="text-[12px] font-semibold text-[#101B35]">Pre-Visit Recall</p>
          <p className="text-[11px] text-[#5B6579]">Automated WhatsApp confirmation</p>
        </div>
        <svg viewBox="0 0 40 40" className="h-9 w-9 -rotate-90 shrink-0" aria-hidden="true">
          <circle cx="20" cy="20" r="15" fill="none" stroke="#E4EAF3" strokeWidth="3.5" />
          <motion.circle
            cx="20"
            cy="20"
            r="15"
            fill="none"
            stroke="#174A9B"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="94.25"
            initial={{ strokeDashoffset: 94.25 }}
            whileInView={{ strokeDashoffset: 94.25 * 0.7 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          />
        </svg>
      </div>
    );
  }

  if (id === "onboarding") {
    return (
      <div className="mt-6 rounded-xl border border-[#E4EAF3] bg-[#F7FAFF] px-4 py-3 font-ui space-y-2">
        <div className="flex justify-between text-[11.5px] font-medium text-[#5B6579]">
          <span>Clinic Setup</span>
          <span className="font-semibold text-[#174A9B]">1 Shift Ready</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-white overflow-hidden border border-[#E4EAF3]">
          <motion.div
            initial={{ width: "0%" }}
            whileInView={{ width: "86%" }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.85, ease: SMOOTH_EASE }}
            className="h-full rounded-full bg-[#174A9B]"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="mt-6 flex items-center justify-between rounded-xl border border-[#E4EAF3] bg-[#F7FAFF] px-4 py-3 font-ui">
      <div>
        <p className="text-[12px] font-semibold text-[#101B35]">Front-Desk Hours</p>
        <p className="text-[11px] text-[#5B6579]">Reclaimed weekly via software</p>
      </div>
      <span className="rounded-full bg-[#FDF2F2] border border-[#F6DADC] px-2.5 py-0.5 text-[11px] font-semibold text-[#E66B70]">
        -10h Manual
      </span>
    </div>
  );
}

const METRIC_ICONS = [CalendarCheck, Zap, Clock];

export function AboutOverviewSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <SectionAtmosphere
      id="about"
      variant="white"
      coralPosition="left"
      bluePosition="right"
      className="py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        {/* Top Asymmetric Split: Editorial Copy + Clean Workflow Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <motion.h2
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, ease: SMOOTH_EASE }}
              className="type-section text-[#101B35]"
            >
              {ABOUT_OVERVIEW_CONTENT.heading}
            </motion.h2>

            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.6, delay: 0.1, ease: SMOOTH_EASE }}
              className="mt-4 max-w-[540px] type-body text-[#5B6579]"
            >
              {ABOUT_OVERVIEW_CONTENT.paragraph}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.6, delay: 0.18, ease: SMOOTH_EASE }}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            >
              <Link
                href={ABOUT_OVERVIEW_CONTENT.primaryCta.href}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-[#E4EAF3] bg-white px-6 py-3 text-[14px] font-semibold text-[#101B35] shadow-xenity-pill transition-all duration-300 hover:border-[#174A9B]/30 hover:text-[#174A9B] hover:-translate-y-0.5"
              >
                <Play className="h-3.5 w-3.5 text-[#E66B70] transition-transform duration-300 group-hover:scale-110" strokeWidth={2} />
                <span>{ABOUT_OVERVIEW_CONTENT.primaryCta.label}</span>
              </Link>

              <Link
                href={ABOUT_OVERVIEW_CONTENT.secondaryCta.href}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#174A9B] px-6 py-3 text-[14px] font-semibold text-white shadow-[0_12px_28px_-10px_rgba(23,74,155,0.42)] transition-all duration-300 hover:bg-[#101B35] hover:-translate-y-0.5"
              >
                <span>{ABOUT_OVERVIEW_CONTENT.secondaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} />
              </Link>
            </motion.div>
          </div>

          {/* Right Frosted Unified Workflow Card */}
          <div className="lg:col-span-5">
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 24, scale: 0.97 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, delay: 0.12, ease: SMOOTH_EASE }}
              className="rounded-[24px] border border-[#E4EAF3] bg-white/95 p-6 shadow-xenity-frame font-ui"
            >
              <div className="flex items-center justify-between border-b border-[#E4EAF3] pb-3.5">
                <span className="text-[12.5px] font-semibold text-[#101B35]">
                  Intelligent Front-Office Flow
                </span>
                <span className="rounded-full bg-[#F4F7FC] border border-[#E4EAF3] px-2.5 py-0.5 text-[11px] font-semibold text-[#174A9B]">
                  Single System
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {[
                  {
                    icon: MessageSquare,
                    title: "24/7 WhatsApp Intake",
                    sub: "Enquiries captured & booked automatically",
                    badge: "Active",
                  },
                  {
                    icon: Clock,
                    title: "Live Token Queue",
                    sub: "Doorstep check-in & priority routing",
                    badge: "Synced",
                  },
                  {
                    icon: CheckCircle2,
                    title: "Doctor's Portal + Recall",
                    sub: "e-Rx / Paper Rx + automated follow-ups",
                    badge: "Ready",
                  },
                ].map((row, idx) => (
                  <motion.div
                    key={row.title}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.45,
                      delay: prefersReducedMotion ? 0 : 0.2 + idx * 0.08,
                      ease: SMOOTH_EASE,
                    }}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#E4EAF3] bg-[#F7FAFF] px-3.5 py-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <IconTile icon={row.icon} interactive={false} />
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold text-[#101B35] truncate">
                          {row.title}
                        </p>
                        <p className="text-[11.5px] text-[#5B6579] truncate">
                          {row.sub}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-white border border-[#E4EAF3] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#174A9B] shrink-0">
                      {row.badge}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom 3 Impact Metric Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {ABOUT_OVERVIEW_CONTENT.metrics.map((metric, idx) => {
            const Icon = METRIC_ICONS[idx];
            const dir = idx === 0 ? "left" : idx === 2 ? "right" : "up";
            return (
              <ProgressiveCard
                key={metric.id}
                index={idx}
                direction={dir}
                className="clinqo-card group rounded-[22px] p-7 flex flex-col justify-between"
              >
                <div>
                  <IconTile icon={Icon} />
                  <p className="mt-6 font-display text-[44px] sm:text-[50px] font-bold tracking-[-0.04em] leading-none text-[#174A9B]">
                    <CountUp value={metric.numericValue} suffix={metric.suffix} />
                  </p>
                  <p className="mt-2.5 type-card text-[#101B35]">{metric.label}</p>
                </div>

                <MetricVisual id={metric.id} />
              </ProgressiveCard>
            );
          })}
        </div>
      </div>
    </SectionAtmosphere>
  );
}
