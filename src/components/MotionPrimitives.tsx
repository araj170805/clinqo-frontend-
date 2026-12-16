"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  animate,
  type HTMLMotionProps,
} from "framer-motion";

export const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface SectionAtmosphereProps {
  variant?: "white" | "ice";
  coralPosition?: "left" | "right" | "none";
  bluePosition?: "left" | "right" | "none";
  children: React.ReactNode;
  id?: string;
  className?: string;
}

/**
 * Shared atmospheric wrapper matching the Hero's white canvas,
 * soft coral-red & royal-blue diffused light, and clean section dissolves.
 */
export function SectionAtmosphere({
  variant = "white",
  coralPosition = "left",
  bluePosition = "right",
  children,
  id,
  className = "",
}: SectionAtmosphereProps) {
  return (
    <section
      id={id}
      className={`relative overflow-x-clip ${
        variant === "ice" ? "section-surface-ice" : "section-surface-white"
      } ${className}`}
    >
      {coralPosition !== "none" && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-1/2 -translate-y-1/2 h-[480px] w-[52%] rounded-full aura-coral-soft blur-[85px] opacity-80 ${
            coralPosition === "left" ? "-left-24" : "-right-24"
          }`}
        />
      )}

      {bluePosition !== "none" && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-1/2 -translate-y-1/2 h-[480px] w-[52%] rounded-full aura-blue-soft blur-[85px] opacity-85 ${
            bluePosition === "right" ? "-right-24" : "-left-24"
          }`}
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-matte-grain opacity-60"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/80 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/80 to-transparent"
      />

      <div className="relative z-10">{children}</div>
    </section>
  );
}

export function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[#E4EAF3] bg-white/95 px-4 py-1.5 type-label text-[#174A9B] shadow-xenity-pill">
      <span className="h-1.5 w-1.5 rounded-full bg-[#E66B70]" />
      <span>{children}</span>
    </span>
  );
}

interface IconTileProps {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  tone?: "royal" | "coral";
  interactive?: boolean;
}

/**
 * Unified Lucide icon container across all pages and cards:
 * consistent 40x40 rounded-xl geometry, 1.75px stroke weight, and subtle hover polish.
 */
export function IconTile({
  icon: Icon,
  tone = "royal",
  interactive = true,
}: IconTileProps) {
  const toneClasses =
    tone === "coral"
      ? "bg-[#FDF2F2] border-[#F6DADC] text-[#E66B70]"
      : "bg-[#F4F7FC] border-[#E4EAF3] text-[#174A9B]";

  const hoverClasses = interactive
    ? tone === "coral"
      ? "group-hover:bg-[#E66B70] group-hover:text-white group-hover:border-[#E66B70]"
      : "group-hover:bg-[#174A9B] group-hover:text-white group-hover:border-[#174A9B]"
    : "";

  return (
    <div
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 ${toneClasses} ${hoverClasses}`}
    >
      <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
    </div>
  );
}

interface ProgressiveCardProps extends HTMLMotionProps<"article"> {
  children: React.ReactNode;
  index?: number;
  direction?: "up" | "left" | "right";
  className?: string;
}

/**
 * Viewport-triggered progressive card entrance (0.65s, 0.1s stagger).
 */
export function ProgressiveCard({
  children,
  index = 0,
  direction = "up",
  className = "",
  ...rest
}: ProgressiveCardProps) {
  const prefersReducedMotion = useReducedMotion();

  const initialOffset =
    direction === "left"
      ? { x: -18, y: 18 }
      : direction === "right"
      ? { x: 18, y: 18 }
      : { x: 0, y: 24 };

  return (
    <motion.article
      initial={
        prefersReducedMotion
          ? { opacity: 1 }
          : { opacity: 0, scale: 0.96, ...initialOffset }
      }
      whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: "some", margin: "0px 0px -40px 0px" }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.65,
        delay: prefersReducedMotion ? 0 : (index % 3) * 0.1,
        ease: SMOOTH_EASE,
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.article>
  );
}

interface CountUpProps {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

export function CountUp({
  value,
  suffix = "",
  prefix = "",
  duration = 0.85,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(prefersReducedMotion ? value : 0);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      setDisplay(value);
      return;
    }

    const controls = animate(0, value, {
      duration,
      ease: "easeOut",
      onUpdate(latest) {
        setDisplay(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [isInView, prefersReducedMotion, value, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
