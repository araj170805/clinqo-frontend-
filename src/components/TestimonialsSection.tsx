"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, UserRound } from "lucide-react";
import { TESTIMONIALS_CONTENT } from "@/data/clinqoContent";
import {
  RevealBlock,
  SectionAtmosphere,
  SectionBadge,
  SMOOTH_EASE,
} from "./MotionPrimitives";

export function TestimonialsSection() {
  const items = TESTIMONIALS_CONTENT.items;
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const prefersReducedMotion = useReducedMotion();

  const total = items.length;
  const activeItem = items[activeIndex] ?? items[0];

  const goTo = (nextIdx: number, dir?: 1 | -1) => {
    const normalized = (nextIdx + total) % total;
    if (normalized === activeIndex) return;
    setDirection(dir ?? (normalized > activeIndex ? 1 : -1));
    setActiveIndex(normalized);
  };

  const handlePrev = () => goTo(activeIndex - 1, -1);
  const handleNext = () => goTo(activeIndex + 1, 1);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  const formatNumber = (n: number) => String(n + 1).padStart(2, "0");

  return (
    <SectionAtmosphere
      id="testimonials"
      variant="white"
      coralPosition="left"
      bluePosition="right"
      className="py-24 sm:py-32 border-t border-[#E4EAF3]/70"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* ==========================================================
              LEFT COLUMN: Editorial Introduction
              ========================================================== */}
          <div className="lg:col-span-5 text-left">
            <RevealBlock yOffset={12}>
              <SectionBadge>{TESTIMONIALS_CONTENT.eyebrow}</SectionBadge>
            </RevealBlock>

            <RevealBlock delay={0.07} yOffset={18}>
              <h2 className="mt-5 type-section text-[#101B35]">
                Voices Behind{" "}
                <span className="text-[#174A9B]">Better Healthcare</span>
              </h2>
            </RevealBlock>

            <RevealBlock delay={0.14} yOffset={16}>
              <p className="mt-4 max-w-[40ch] type-body text-[#697386]">
                {TESTIMONIALS_CONTENT.description}
              </p>
            </RevealBlock>

            {/* Subtle Coral & Royal-Blue Editorial Accent + Perspective Meta */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: "some" }}
              transition={{ duration: 0.6, delay: 0.22, ease: SMOOTH_EASE }}
              className="mt-8 pt-7 border-t border-[#E4EAF3]"
            >
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-[3px] w-10 rounded-full bg-gradient-to-r from-[#E66B70] to-[#174A9B]"
                />
                <span className="font-ui text-[12px] font-semibold uppercase tracking-[0.08em] text-[#174A9B]">
                  {activeItem.perspective}
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-display text-[28px] font-bold tracking-[-0.03em] text-[#101B35]">
                  {formatNumber(activeIndex)}
                </span>
                <span className="font-ui text-[13px] font-medium text-[#697386]">
                  / {formatNumber(total - 1)} perspectives
                </span>
              </div>

              {activeItem.isPlaceholder && (
                <p className="mt-3 text-[12px] leading-[1.5] text-[#697386] max-w-[38ch]">
                  {TESTIMONIALS_CONTENT.placeholderNotice}
                </p>
              )}
            </motion.div>
          </div>

          {/* ==========================================================
              RIGHT COLUMN: Featured Editorial Testimonial + Bottom Nav
              ========================================================== */}
          <div className="lg:col-span-7">
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 22, scale: 0.985 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: "some" }}
              transition={{ duration: 0.65, delay: 0.18, ease: SMOOTH_EASE }}
              tabIndex={0}
              onKeyDown={handleKeyDown}
              aria-roledescription="carousel"
              aria-label="Healthcare voices"
              className="relative rounded-[28px] border border-[#E4EAF3] bg-white/95 backdrop-blur-sm p-7 sm:p-10 xl:p-12 shadow-xenity-frame overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#174A9B]/40"
            >
              {/* Soft internal ambient accents */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-60 w-60 rounded-full bg-[#EAF5FF]/75 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-24 h-52 w-52 rounded-full bg-[#FDF2F2]/80 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 inset-x-10 h-[2px] bg-gradient-to-r from-[#E66B70]/70 via-[#174A9B]/60 to-transparent"
              />

              {/* Top Editorial Bar: Decorative Quotation Mark + Verification Tag */}
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div
                  aria-hidden="true"
                  className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#F6DADC] bg-[#FDF2F2]"
                >
                  <svg
                    viewBox="0 0 32 24"
                    className="h-5 w-6 fill-[#E66B70]"
                    aria-hidden="true"
                  >
                    <path d="M12.4 0C5.8 2.6 1.6 8.4 1.6 15.1c0 5 3.3 8.9 7.8 8.9 3.9 0 6.8-2.9 6.8-6.7 0-3.6-2.6-6.3-6.1-6.5.5-2.9 2.3-5.3 5.2-6.8L12.4 0Zm17.2 0C23 2.6 18.8 8.4 18.8 15.1c0 5 3.3 8.9 7.8 8.9 3.9 0 6.8-2.9 6.8-6.7 0-3.6-2.6-6.3-6.1-6.5.5-2.9 2.3-5.3 5.2-6.8L29.6 0Z" />
                  </svg>
                </div>

                {activeItem.isPlaceholder ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4EAF3] bg-[#F7F8FA] px-3 py-1 font-ui text-[11px] font-semibold text-[#697386]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E66B70]" />
                    Editable Placeholder
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE4F0] bg-[#F4F7FC] px-3 py-1 font-ui text-[11px] font-semibold text-[#174A9B]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#174A9B]" />
                    {activeItem.perspective}
                  </span>
                )}
              </div>

              {/* Animated Quote + Author/Portrait Stage */}
              <div className="relative z-10 mt-7 min-h-[250px] sm:min-h-[235px] flex flex-col justify-between">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={activeItem.id}
                    custom={direction}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, x: direction * 16, y: 6 }
                    }
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, x: direction * -16, y: -4 }
                    }
                    transition={{ duration: 0.32, ease: SMOOTH_EASE }}
                  >
                    <blockquote className="font-display text-[clamp(1.16rem,1.72vw,1.44rem)] font-medium leading-[1.54] tracking-[-0.015em] text-[#101B35] max-w-[54ch]">
                      “{activeItem.quote}”
                    </blockquote>

                    {/* Portrait + Author Hierarchy */}
                    <div className="mt-8 pt-6 border-t border-[#E4EAF3] flex items-center gap-4 sm:gap-5">
                      <motion.div
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, scale: 0.94 }
                        }
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: false, amount: "some" }}
                        transition={{
                          duration: 0.45,
                          delay: 0.08,
                          ease: SMOOTH_EASE,
                        }}
                        className="relative h-16 w-16 sm:h-[72px] sm:w-[72px] shrink-0 overflow-hidden rounded-[18px] border border-[#E4EAF3] bg-gradient-to-br from-[#EAF5FF] via-white to-[#FDF2F2] shadow-xenity-pill"
                      >
                        {activeItem.portraitSrc ? (
                          <img
                            src={activeItem.portraitSrc}
                            alt={activeItem.portraitAlt || activeItem.authorName}
                            className="h-full w-full object-cover object-top"
                          />
                        ) : (
                          <div
                            aria-label={activeItem.portraitAlt || "Portrait slot"}
                            className="flex h-full w-full flex-col items-center justify-center text-[#174A9B]"
                          >
                            <UserRound
                              className="h-6 w-6 text-[#174A9B]"
                              strokeWidth={1.65}
                            />
                            <span className="mt-1 font-ui text-[9px] font-semibold uppercase tracking-[0.06em] text-[#697386]">
                              Portrait
                            </span>
                          </div>
                        )}
                      </motion.div>

                      <div className="min-w-0">
                        <p className="font-display text-[16.5px] sm:text-[18px] font-bold tracking-[-0.015em] text-[#101B35] truncate">
                          {activeItem.authorName}
                        </p>
                        <p className="mt-0.5 font-ui text-[13.5px] font-semibold text-[#174A9B] truncate">
                          {activeItem.designation}
                        </p>
                        <p className="mt-0.5 font-ui text-[13px] text-[#697386] truncate">
                          {activeItem.organization}
                          {activeItem.location ? ` · ${activeItem.location}` : ""}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Bottom Navigation Controls */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: "some" }}
              transition={{ duration: 0.55, delay: 0.3, ease: SMOOTH_EASE }}
              className="mt-6 flex items-center justify-between gap-4 px-1"
            >
              {/* Slide Indicators */}
              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Select testimonial perspective"
              >
                {items.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View ${item.perspective} testimonial`}
                      onClick={() => goTo(idx)}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "w-8 bg-[#174A9B] shadow-[0_2px_8px_rgba(23,74,155,0.35)]"
                          : "w-2.5 bg-[#DCE4F0] hover:bg-[#E66B70]/70"
                      }`}
                    />
                  );
                })}
              </div>

              {/* Previous / Next Buttons */}
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E4EAF3] bg-white text-[#101B35] shadow-xenity-pill transition-all duration-250 hover:border-[#174A9B]/40 hover:text-[#174A9B] hover:-translate-x-0.5 cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.85} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#174A9B] text-white shadow-[0_10px_24px_-8px_rgba(23,74,155,0.45)] transition-all duration-250 hover:bg-[#101B35] hover:translate-x-0.5 cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4 text-[#FFFFFF]" strokeWidth={1.85} />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </SectionAtmosphere>
  );
}
