"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ListOrdered,
  MessageSquare,
  Stethoscope,
  FileText,
  Tv,
  BellRing,
  BarChart3,
  ArrowUpRight,
  Check,
  Clock,
} from "lucide-react";
import { PRODUCTS_PAGE } from "@/data/clinqoContent";
import {
  IconTile,
  ProgressiveCard,
  RevealBlock,
  SectionAtmosphere,
  SectionBadge,
  SMOOTH_EASE,
} from "./MotionPrimitives";

const PRODUCT_ICONS = [
  ListOrdered,
  MessageSquare,
  Stethoscope,
  FileText,
  Tv,
  BellRing,
  BarChart3,
];

function ProductShowcasePreview({ id }: { id: string }) {
  switch (id) {
    case "smart-queue-manager":
      return (
        <div className="rounded-2xl border border-[#E4EAF3] bg-[#F7FAFF] p-5 font-ui space-y-3.5">
          <div className="flex items-center justify-between text-[11.5px] font-semibold text-[#174A9B]">
            <span>Smart Queue Display</span>
            <span className="rounded-full bg-[#FDF2F2] border border-[#F6DADC] px-2.5 py-0.5 text-[10.5px] text-[#E66B70]">
              Priority &amp; Walk-in Controls
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2.5 text-center">
            {["#13 Done", "#14 In OPD", "#15 Next"].map((t, i) => (
              <div
                key={t}
                className={`rounded-xl py-3 text-[12px] font-semibold ${
                  i === 1
                    ? "bg-[#174A9B] text-white shadow-sm"
                    : "bg-white border border-[#E4EAF3] text-[#101B35]"
                }`}
              >
                {t}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between rounded-xl bg-white border border-[#E4EAF3] px-3.5 py-2.5 text-[11.5px]">
            <span className="text-[#5B6579]">Walk-in Manual Onboarding</span>
            <span className="font-semibold text-[#174A9B]">Token #16 Ready</span>
          </div>
        </div>
      );

    case "whatsapp-booking":
      return (
        <div className="rounded-2xl border border-[#E4EAF3] bg-[#F7FAFF] p-5 font-ui space-y-2.5">
          <div className="flex items-center justify-between text-[11.5px] font-semibold text-[#174A9B]">
            <span>WhatsApp Booking Thread</span>
            <span>No App Download</span>
          </div>
          <div className="rounded-xl bg-white border border-[#E4EAF3] px-3.5 py-2.5 text-[12px] text-[#101B35]">
            Patient: &ldquo;Book Dr. Sharma • Tomorrow 5:00 PM&rdquo;
          </div>
          <div className="rounded-xl bg-[#174A9B]/[0.08] border border-[#174A9B]/15 px-3.5 py-2.5 text-[12px] font-medium text-[#174A9B]">
            ClinQo: Auto-confirmed • Synced to single clinic dashboard
          </div>
        </div>
      );

    case "doctors-portal":
      return (
        <div className="rounded-2xl border border-[#E4EAF3] bg-[#F7FAFF] p-5 font-ui space-y-3">
          <div className="flex items-center justify-between text-[11.5px] font-semibold text-[#174A9B]">
            <span>Doctor&apos;s Portal</span>
            <span>e-Rx &amp; Paper Rx Support</span>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-white border border-[#E4EAF3] p-3.5">
            <div>
              <p className="text-[12.5px] font-semibold text-[#101B35]">
                Token #14 • Ananya Verma
              </p>
              <p className="text-[11px] text-[#5B6579]">Patient history at a glance</p>
            </div>
            <span className="rounded-lg bg-[#174A9B] px-3 py-1 text-[11px] font-semibold text-white">
              Complete
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11px] font-semibold text-center">
            <div className="rounded-lg bg-white border border-[#E4EAF3] py-2 text-[#174A9B]">
              e-Rx Module
            </div>
            <div className="rounded-lg bg-white border border-[#E4EAF3] py-2 text-[#101B35]">
              Paper Rx Flow
            </div>
          </div>
        </div>
      );

    case "e-prescription-module":
      return (
        <div className="rounded-2xl border border-[#E4EAF3] bg-[#F7FAFF] p-5 font-ui space-y-3">
          <div className="flex items-center justify-between text-[11.5px] font-semibold text-[#174A9B]">
            <span>e-Prescription Module</span>
            <span>Offline-Ready</span>
          </div>
          <div className="rounded-xl bg-white border border-[#E4EAF3] p-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold text-[#101B35]">
                Rx #402 • Drug Database
              </span>
              <span className="rounded-full bg-[#FDF2F2] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#E66B70]">
                Share via WhatsApp
              </span>
            </div>
            <p className="text-[11px] text-[#5B6579]">
              Save &amp; share prescriptions digitally without complexity.
            </p>
          </div>
        </div>
      );

    case "clinic-signage-board":
      return (
        <div className="rounded-2xl border border-[#E4EAF3] bg-[#101B35] p-5 font-ui text-white space-y-3">
          <div className="flex items-center justify-between text-[10.5px] tracking-[0.06em] text-white/65">
            <span>WAITING ROOM TV DISPLAY</span>
            <span>PLUG-AND-PLAY</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] text-white/70">NOW SERVING</p>
              <p className="font-display text-[24px] font-bold">Token #14</p>
            </div>
            <div className="rounded-xl bg-white/10 px-4 py-2 text-right">
              <p className="text-[10px] text-white/70">UP NEXT</p>
              <p className="font-display text-[18px] font-bold text-[#EAF5FF]">#15</p>
            </div>
          </div>
        </div>
      );

    case "auto-reminders":
      return (
        <div className="rounded-2xl border border-[#E4EAF3] bg-[#F7FAFF] p-5 font-ui space-y-2.5">
          <div className="flex items-center justify-between text-[11.5px] font-semibold text-[#174A9B]">
            <span>Auto Reminders Timeline</span>
            <span>WhatsApp Nudges</span>
          </div>
          {[
            { label: "Appointment Reminder", time: "Custom timing" },
            { label: "Follow-up Nudge", time: "Scheduled recall" },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between rounded-xl bg-white border border-[#E4EAF3] px-3.5 py-2.5"
            >
              <span className="flex items-center gap-2 text-[12px] font-medium text-[#101B35]">
                <Clock className="h-3.5 w-3.5 text-[#E66B70]" strokeWidth={1.75} />
                {row.label}
              </span>
              <span className="text-[11px] font-semibold text-[#174A9B]">
                {row.time}
              </span>
            </div>
          ))}
        </div>
      );

    default:
      return (
        <div className="rounded-2xl border border-[#E4EAF3] bg-[#F7FAFF] p-5 font-ui space-y-3">
          <div className="flex items-center justify-between text-[11.5px] font-semibold text-[#174A9B]">
            <span>Clinic Analytics</span>
            <span>Daily &amp; Weekly Reports</span>
          </div>
          <div className="grid grid-cols-3 gap-2.5 text-center">
            {["Footfall", "OPD Peak Hours", "No-Show Tracking"].map((metric) => (
              <div
                key={metric}
                className="rounded-xl bg-white border border-[#E4EAF3] px-2 py-3"
              >
                <span className="block h-1.5 w-6 mx-auto rounded-full bg-[#174A9B] mb-2" />
                <p className="text-[10.5px] font-semibold text-[#101B35]">{metric}</p>
              </div>
            ))}
          </div>
        </div>
      );
  }
}

export function ProductsClient() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-product-index"));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        }
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: 0.01 }
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const activeProduct = PRODUCTS_PAGE.items[activeIndex] ?? PRODUCTS_PAGE.items[0];

  return (
    <>
      {/* Hero-Matched Atmospheric Header */}
      <section className="relative overflow-x-clip bg-white pt-14 pb-16 sm:pt-20 sm:pb-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-coral-wash opacity-85" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-blue-wash opacity-85" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-matte-grain" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-white via-white/85 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-[780px] px-4 sm:px-6 text-center">
          <RevealBlock yOffset={12}>
            <SectionBadge>{PRODUCTS_PAGE.eyebrow}</SectionBadge>
          </RevealBlock>

          <RevealBlock delay={0.08} yOffset={18}>
            <h1 className="mt-5 type-hero text-[#101B35]">
              {PRODUCTS_PAGE.heading}
            </h1>
          </RevealBlock>

          <RevealBlock delay={0.16} yOffset={14}>
            <p className="mx-auto mt-4 max-w-[620px] type-body text-[#5B6579]">
              {PRODUCTS_PAGE.subtitle}
            </p>
          </RevealBlock>
        </div>
      </section>

      {/* Sticky Storytelling Product Showcase */}
      <SectionAtmosphere
        variant="ice"
        coralPosition="right"
        bluePosition="left"
        className="py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Sticky Left Visual Stage */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="rounded-[24px] border border-[#E4EAF3] bg-white p-6 sm:p-7 shadow-xenity-frame">
                <div className="flex items-center justify-between pb-4 border-b border-[#E4EAF3]">
                  <span className="text-[11px] font-bold tracking-[0.06em] text-[#E66B70]">
                    {activeProduct.category}
                  </span>
                  <span className="font-ui text-[11.5px] font-semibold text-[#5B6579]">
                    0{activeIndex + 1} / 0{PRODUCTS_PAGE.items.length}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProduct.id}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: SMOOTH_EASE }}
                    className="mt-5 space-y-5"
                  >
                    <h2 className="type-subsection text-[#101B35]">
                      {activeProduct.title}
                    </h2>
                    <ProductShowcasePreview id={activeProduct.id} />
                  </motion.div>
                </AnimatePresence>

                <div className="mt-6 pt-5 border-t border-[#E4EAF3] hidden lg:flex flex-col gap-1">
                  {PRODUCTS_PAGE.items.map((product, i) => {
                    const isActive = i === activeIndex;
                    return (
                      <a
                        key={product.id}
                        href={`#${product.id}`}
                        onClick={() => setActiveIndex(i)}
                        className={`flex items-center justify-between rounded-xl px-3 py-2 text-[13px] font-medium transition-colors ${
                          isActive
                            ? "bg-[#F4F7FC] text-[#174A9B] font-semibold"
                            : "text-[#5B6579] hover:text-[#101B35] hover:bg-[#F7FAFF]"
                        }`}
                      >
                        <span>{product.title}</span>
                        <span className="text-[11px] font-semibold text-[#848E9F]">
                          0{i + 1}
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Scrolling Product Cards */}
            <div className="lg:col-span-7 space-y-6">
              {PRODUCTS_PAGE.items.map((product, idx) => {
                const Icon = PRODUCT_ICONS[idx];
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={product.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    data-product-index={idx}
                  >
                    <ProgressiveCard
                      id={product.id}
                      index={idx}
                      direction="up"
                      className={`clinqo-card group rounded-[22px] p-7 ${
                        isActive ? "border-[#174A9B]/35" : ""
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3.5">
                          <IconTile icon={Icon} />
                          <div>
                            <span className="block text-[10.5px] font-bold tracking-[0.06em] text-[#E66B70]">
                              {product.category}
                            </span>
                            <h3 className="type-card text-[#101B35]">
                              {product.title}
                            </h3>
                          </div>
                        </div>

                        <span className="font-ui text-[12px] font-semibold text-[#848E9F]">
                          0{idx + 1}
                        </span>
                      </div>

                      <p className="mt-5 text-[11.5px] font-bold tracking-[0.06em] text-[#174A9B]">
                        {product.subheading}
                      </p>

                      <p className="mt-2 type-body text-[#5B6579]">
                        {product.description}
                      </p>

                      <div className="mt-6 pt-5 border-t border-[#E4EAF3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <ul className="flex flex-wrap gap-x-5 gap-y-2">
                          {product.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-center gap-2 text-[13.5px] font-medium text-[#101B35]"
                            >
                              <Check
                                className="h-3.5 w-3.5 text-[#174A9B] shrink-0"
                                strokeWidth={2.2}
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>

                        <Link
                          href={product.ctaHref}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#E4EAF3] bg-[#F7FAFF] px-4 py-2 text-[13px] font-semibold text-[#174A9B] transition hover:bg-[#174A9B] hover:text-white shrink-0"
                        >
                          <span>{product.ctaLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                        </Link>
                      </div>
                    </ProgressiveCard>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom CTA Banner */}
          <RevealBlock yOffset={18}>
            <div className="mt-14 rounded-[24px] border border-[#E4EAF3] bg-white p-8 sm:p-10 shadow-xenity-frame flex flex-col sm:flex-row items-center justify-between gap-6">
              <h2 className="type-subsection text-[#101B35] text-center sm:text-left">
                {PRODUCTS_PAGE.bottomBanner.heading}
              </h2>
              <Link
                href={PRODUCTS_PAGE.bottomBanner.ctaHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#101B35] px-6 py-3 text-[14px] font-semibold text-white transition hover:bg-[#174A9B] shrink-0"
              >
                <span>{PRODUCTS_PAGE.bottomBanner.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </div>
          </RevealBlock>
        </div>
      </SectionAtmosphere>
    </>
  );
}
