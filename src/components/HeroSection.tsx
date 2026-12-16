"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { HERO_CONTENT } from "@/data/clinqoContent";
import { HeroDashboard } from "./HeroDashboard";
import { SMOOTH_EASE } from "./MotionPrimitives";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      {/* Coral-Left & Sky-Blue-Right Atmospheric Washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-coral-wash"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-blue-wash"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-matte-grain"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-white via-white/85 to-transparent"
      />

      {/* Centered Hero Copy */}
      <div className="relative z-20 mx-auto max-w-[820px] px-4 sm:px-6 text-center">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: SMOOTH_EASE }}
          className="inline-flex items-center rounded-full bg-[#EEF2FA]/95 border border-[#E2E8F4] px-4 py-1.5"
        >
          <span className="text-[12.5px] font-medium text-[#101B35]">
            {HERO_CONTENT.eyebrow}
          </span>
        </motion.div>

        <motion.h1
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: SMOOTH_EASE }}
          className="mt-5 font-display text-[36px] sm:text-[50px] lg:text-[58px] font-extrabold tracking-[-0.035em] leading-[1.09] text-[#101B35]"
        >
          {HERO_CONTENT.headlineLine1}
          <br />
          {HERO_CONTENT.headlineLine2}
        </motion.h1>

        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: SMOOTH_EASE }}
          className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5"
        >
          <Link
            href={HERO_CONTENT.primaryCta.href}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#101B35] px-7 py-3 text-[14px] font-semibold text-white shadow-[0_12px_28px_-8px_rgba(16,27,53,0.38)] transition-all duration-200 hover:bg-[#174A9B] hover:-translate-y-0.5"
          >
            <span>{HERO_CONTENT.primaryCta.label}</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <Link
            href={HERO_CONTENT.secondaryCta.href}
            className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-[#E2E8F4] bg-white/95 px-7 py-3 text-[14px] font-semibold text-[#101B35] shadow-[0_8px_22px_-8px_rgba(16,27,53,0.08)] transition-all duration-200 hover:border-[#174A9B]/30 hover:bg-white hover:-translate-y-0.5"
          >
            {HERO_CONTENT.secondaryCta.label}
          </Link>
        </motion.div>
      </div>

      {/* Floating Frosted SaaS Dashboard */}
      <div className="relative z-20 mx-auto mt-11 sm:mt-14 max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <HeroDashboard />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white via-white/80 to-transparent z-10"
      />
    </section>
  );
}
