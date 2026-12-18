"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useInView,
  useReducedMotion,
  animate,
  type PanInfo,
} from "framer-motion";
import { ArrowLeft, ArrowRight, Building2, UserRound } from "lucide-react";
import { TESTIMONIALS_CONTENT } from "@/data/clinqoContent";
import {
  RevealBlock,
  SectionAtmosphere,
  SectionBadge,
  SMOOTH_EASE,
} from "./MotionPrimitives";

function getSignedDelta(index: number, active: number, total: number): number {
  let delta = index - active;
  if (delta > total / 2) delta -= total;
  if (delta < -total / 2) delta += total;
  return delta;
}

export function TestimonialsSection() {
  const items = TESTIMONIALS_CONTENT.items;
  const total = items.length;
  const [navState, setNavState] = useState<{ current: number; prev: number }>({
    current: 0,
    prev: 0,
  });
  const [viewportMetrics, setViewportMetrics] = useState<{
    cardWidth: number;
    cardStep: number;
    isMobile: boolean;
  }>({
    cardWidth: 460,
    cardStep: 484,
    isMobile: false,
  });

  const stageRef = useRef<HTMLDivElement>(null);
  const didDragRef = useRef(false);
  const dragX = useMotionValue(0);
  const prefersReducedMotion = useReducedMotion();
  const stageInView = useInView(stageRef, { once: false, amount: 0.18 });

  useEffect(() => {
    const updateMetrics = () => {
      const vw = window.innerWidth;
      if (vw >= 1280) {
        setViewportMetrics({ cardWidth: 472, cardStep: 498, isMobile: false });
      } else if (vw >= 1024) {
        setViewportMetrics({ cardWidth: 420, cardStep: 444, isMobile: false });
      } else if (vw >= 768) {
        setViewportMetrics({ cardWidth: 392, cardStep: 414, isMobile: false });
      } else {
        const w = Math.min(Math.round(vw * 0.78), 312);
        setViewportMetrics({ cardWidth: w, cardStep: w + 8, isMobile: true });
      }
    };

    updateMetrics();
    window.addEventListener("resize", updateMetrics);
    return () => window.removeEventListener("resize", updateMetrics);
  }, []);

  const activeIndex = navState.current;
  const prevIndex = navState.prev;
  const activeItem = items[activeIndex] ?? items[0];

  const goTo = (nextIdx: number) => {
    const normalized = (nextIdx + total) % total;
    setNavState((s) =>
      s.current === normalized ? s : { current: normalized, prev: s.current }
    );
  };

  const handlePrev = () => goTo(activeIndex - 1);
  const handleNext = () => goTo(activeIndex + 1);

  const handlePanStart = () => {
    didDragRef.current = false;
  };

  const handlePan = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 5) {
      didDragRef.current = true;
    }
    dragX.set(info.offset.x * 0.72);
  };

  const handlePanEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = viewportMetrics.isMobile ? 42 : 60;
    if (info.offset.x < -threshold || info.velocity.x < -280) {
      handleNext();
    } else if (info.offset.x > threshold || info.velocity.x > 280) {
      handlePrev();
    }

    animate(dragX, 0, {
      type: "spring",
      stiffness: 340,
      damping: 32,
    });

    window.setTimeout(() => {
      didDragRef.current = false;
    }, 60);
  };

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
      className="py-24 sm:py-28 border-t border-[#E4EAF3]/70"
    >
      {/* ==========================================================
          1. HEADER & SUPPORTING TEXT
          ========================================================== */}
      <div className="mx-auto max-w-[820px] px-4 sm:px-6 text-center">
        <RevealBlock delay={0.02} yOffset={12}>
          <SectionBadge>{TESTIMONIALS_CONTENT.eyebrow}</SectionBadge>
        </RevealBlock>

        <RevealBlock delay={0.09} yOffset={18}>
          <h2 className="mt-5 type-section text-[#101B35]">
            Trusted by the People{" "}
            <span className="text-[#174A9B]">Behind Better Healthcare</span>
          </h2>
        </RevealBlock>

        <RevealBlock delay={0.16} yOffset={14}>
          <p className="mx-auto mt-4 max-w-[54ch] type-body text-[#697386]">
            {TESTIMONIALS_CONTENT.description}
          </p>
        </RevealBlock>
      </div>

      {/* ==========================================================
          2. HORIZONTAL CENTER-FOCUSED LAYERED CAROUSEL
          ========================================================== */}
      <div
        ref={stageRef}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-roledescription="carousel"
        aria-label="Customer stories carousel"
        className="relative mt-12 sm:mt-14 w-full overflow-x-clip focus:outline-none focus-visible:ring-2 focus-visible:ring-[#174A9B]/35"
      >
        {/* Subtle left/right edge fade masks on tablet/desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-y-0 left-0 z-40 w-24 lg:w-40 bg-gradient-to-r from-white via-white/75 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-y-0 right-0 z-40 w-24 lg:w-40 bg-gradient-to-l from-white via-white/75 to-transparent"
        />

        {/* Interactive drag / swipe layer */}
        <motion.div
          style={{ x: dragX }}
          onPanStart={handlePanStart}
          onPan={handlePan}
          onPanEnd={handlePanEnd}
          className="relative mx-auto h-[410px] sm:h-[385px] w-full cursor-grab active:cursor-grabbing select-none touch-pan-y"
        >
          {items.map((item, idx) => {
            const delta = getSignedDelta(idx, activeIndex, total);
            const prevDelta = getSignedDelta(idx, prevIndex, total);
            const isWrapping = Math.abs(delta - prevDelta) > 2;
            const absDelta = Math.abs(delta);
            const isCenter = delta === 0;
            const isVisibleInView = prefersReducedMotion ? true : stageInView;

            // Compute resting visual hierarchy by distance from center
            const targetScale = isCenter
              ? 1
              : absDelta === 1
              ? 0.91
              : 0.83;

            const targetOpacity = !isVisibleInView
              ? 0
              : isCenter
              ? 1
              : absDelta === 1
              ? viewportMetrics.isMobile
                ? 0.7
                : 0.82
              : viewportMetrics.isMobile
              ? 0
              : 0.42;

            const targetY = isCenter ? 0 : absDelta === 1 ? 12 : 20;
            const entryXOffset = isVisibleInView ? 0 : 48;
            const targetX = delta * viewportMetrics.cardStep + entryXOffset;

            const zIndex = isCenter ? 30 : absDelta === 1 ? 20 : 10;

            // Suppress motion on hidden wrap jump; stagger gently on initial viewport entry
            const transitionConfig = prefersReducedMotion
              ? { duration: 0.01 }
              : isWrapping
              ? { duration: 0 }
              : {
                  x: {
                    type: "spring" as const,
                    stiffness: 250,
                    damping: 29,
                    mass: 0.92,
                    delay: !isVisibleInView ? 0 : prevIndex === activeIndex ? absDelta * 0.07 : 0,
                  },
                  scale: { duration: 0.42, ease: SMOOTH_EASE },
                  y: { duration: 0.42, ease: SMOOTH_EASE },
                  opacity: {
                    duration: 0.4,
                    ease: SMOOTH_EASE,
                    delay: !isVisibleInView ? 0 : prevIndex === activeIndex ? absDelta * 0.07 : 0,
                  },
                };

            return (
              <motion.article
                key={item.id}
                data-testimonial-card={item.id}
                data-active={isCenter ? "true" : "false"}
                aria-hidden={absDelta > 1}
                onClick={() => {
                  if (!didDragRef.current && !isCenter) {
                    goTo(idx);
                  }
                }}
                animate={{
                  x: targetX,
                  y: targetY,
                  scale: targetScale,
                  opacity: targetOpacity,
                }}
                transition={transitionConfig}
                style={{
                  width: viewportMetrics.cardWidth,
                  marginLeft: -viewportMetrics.cardWidth / 2,
                  zIndex,
                }}
                className={`absolute left-1/2 top-2 rounded-[26px] border p-6 sm:p-8 flex flex-col justify-between min-h-[330px] sm:min-h-[322px] overflow-hidden transition-colors duration-300 ${
                  isCenter
                    ? "border-[#D5E2F4] bg-white shadow-xenity-frame"
                    : "border-[#E4EAF3] bg-gradient-to-b from-[#FAFBFD] to-[#F7FAFF] shadow-xenity-pill cursor-pointer hover:border-[#174A9B]/30"
                }`}
              >
                {/* Internal subtle ambient lighting & top accent on center card */}
                {isCenter && (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-[#EAF5FF]/85 blur-2xl"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-20 -left-16 h-40 w-40 rounded-full bg-[#FDF2F2]/75 blur-2xl"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 inset-x-8 h-[2px] bg-gradient-to-r from-[#E66B70] via-[#174A9B] to-transparent"
                    />
                  </>
                )}

                {/* Top Row: Large Quotation Mark + Perspective / Placeholder Pill */}
                <div className="relative z-10 flex items-center justify-between gap-3">
                  <div
                    aria-hidden="true"
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors duration-300 ${
                      isCenter
                        ? "border-[#F6DADC] bg-[#FDF2F2]"
                        : "border-[#E4EAF3] bg-white"
                    }`}
                  >
                    <svg
                      viewBox="0 0 32 24"
                      className={`h-4 w-5 transition-colors duration-300 ${
                        isCenter ? "fill-[#E66B70]" : "fill-[#E66B70]/70"
                      }`}
                    >
                      <path d="M12.4 0C5.8 2.6 1.6 8.4 1.6 15.1c0 5 3.3 8.9 7.8 8.9 3.9 0 6.8-2.9 6.8-6.7 0-3.6-2.6-6.3-6.1-6.5.5-2.9 2.3-5.3 5.2-6.8L12.4 0Zm17.2 0C23 2.6 18.8 8.4 18.8 15.1c0 5 3.3 8.9 7.8 8.9 3.9 0 6.8-2.9 6.8-6.7 0-3.6-2.6-6.3-6.1-6.5.5-2.9 2.3-5.3 5.2-6.8L29.6 0Z" />
                    </svg>
                  </div>

                  {item.isPlaceholder ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4EAF3] bg-[#F7F8FA] px-2.5 py-1 font-ui text-[10.5px] font-semibold text-[#697386]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#E66B70]" />
                      Editable Placeholder
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE4F0] bg-[#F4F7FC] px-2.5 py-1 font-ui text-[10.5px] font-semibold text-[#174A9B]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#174A9B]" />
                      {item.perspective}
                    </span>
                  )}
                </div>

                {/* Quote Body */}
                <blockquote
                  className={`relative z-10 mt-5 font-display text-[15.5px] sm:text-[17px] font-medium leading-[1.52] tracking-[-0.014em] transition-colors duration-300 ${
                    isCenter ? "text-[#101B35]" : "text-[#475569]"
                  }`}
                >
                  “{item.quote}”
                </blockquote>

                {/* Profile Footer: Portrait + Identity + Optional Clinic Badge */}
                <div className="relative z-10 mt-6 pt-5 border-t border-[#E4EAF3] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    {/* Portrait Frame */}
                    <div className="relative h-12 w-12 sm:h-13 sm:w-13 shrink-0 overflow-hidden rounded-2xl border border-[#E4EAF3] bg-gradient-to-br from-[#EAF5FF] via-white to-[#FDF2F2] shadow-xenity-pill">
                      {item.portraitSrc ? (
                        <img
                          src={item.portraitSrc}
                          alt={item.portraitAlt || item.authorName}
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        <div
                          aria-label={item.portraitAlt || "Portrait slot"}
                          className="flex h-full w-full items-center justify-center text-[#174A9B]"
                        >
                          <UserRound className="h-5 w-5" strokeWidth={1.7} />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="font-display text-[14.5px] sm:text-[15.5px] font-bold tracking-[-0.015em] text-[#101B35] truncate">
                        {item.authorName}
                      </p>
                      <p className="font-ui text-[12px] sm:text-[12.5px] font-semibold text-[#174A9B] truncate">
                        {item.designation}
                      </p>
                      <p className="font-ui text-[11.5px] text-[#697386] truncate">
                        {item.organization}
                        {item.location ? ` · ${item.location}` : ""}
                      </p>
                    </div>
                  </div>

                  {/* Optional Verified Clinic Logo / Role Chip */}
                  {item.clinicLogoSrc ? (
                    <img
                      src={item.clinicLogoSrc}
                      alt={item.organization}
                      className="h-7 w-auto shrink-0 object-contain opacity-85"
                    />
                  ) : (
                    <span
                      title={item.perspective}
                      className="hidden sm:inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#E4EAF3] bg-[#F7FAFF] text-[#697386]"
                    >
                      <Building2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>

      {/* ==========================================================
          3. BOTTOM NAVIGATION & PROGRESS CONTROLS (REVEALS LAST)
          ========================================================== */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: "some" }}
        transition={{ duration: 0.55, delay: 0.34, ease: SMOOTH_EASE }}
        className="mx-auto mt-8 max-w-[1160px] px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#E4EAF3]/80 pt-6">
          {/* Left: Perspective Counter + Notice */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1.5 text-center sm:text-left">
            <div className="inline-flex items-baseline gap-1.5 whitespace-nowrap shrink-0">
              <span className="font-display text-[20px] font-bold tracking-[-0.02em] text-[#101B35]">
                {formatNumber(activeIndex)}
              </span>
              <span className="font-ui text-[12px] font-medium text-[#697386]">
                / {formatNumber(total - 1)}
              </span>
            </div>
            <span className="hidden sm:inline h-3.5 w-[1px] bg-[#E4EAF3] shrink-0" />
            <span className="font-ui text-[12.5px] font-semibold text-[#174A9B] whitespace-nowrap shrink-0">
              {activeItem.perspective}
            </span>
            {activeItem.isPlaceholder && (
              <span className="font-ui text-[11.5px] text-[#697386]">
                · Drag cards or replace placeholders in clinqoContent
              </span>
            )}
          </div>

          {/* Right: Progress Dots + Prev/Next Buttons */}
          <div className="flex items-center gap-5">
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Choose testimonial"
            >
              {items.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View ${item.perspective}`}
                    onClick={() => goTo(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "w-8 bg-[#174A9B] shadow-[0_2px_8px_rgba(23,74,155,0.35)]"
                        : "w-2 bg-[#DCE4F0] hover:bg-[#E66B70]/75"
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-2">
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
                <ArrowRight className="h-4 w-4" strokeWidth={1.85} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </SectionAtmosphere>
  );
}
