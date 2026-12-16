"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EMPOWERMENT_CONTENT } from "@/data/clinqoContent";
import { SectionAtmosphere, SMOOTH_EASE } from "./MotionPrimitives";

export function BrandStorySection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <SectionAtmosphere
      variant="ice"
      coralPosition="left"
      bluePosition="right"
      className="py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[880px] px-4 sm:px-6 text-center">
        <motion.h2
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, ease: SMOOTH_EASE }}
          className="type-section text-[#101B35]"
        >
          {EMPOWERMENT_CONTENT.headingLine1}
          <br />
          <span className="text-[#174A9B]">{EMPOWERMENT_CONTENT.headingLine2}</span>
        </motion.h2>

        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, delay: 0.14, ease: SMOOTH_EASE }}
          className="mt-7 space-y-1.5 type-subsection"
        >
          <p className="text-[#101B35]">{EMPOWERMENT_CONTENT.line1}</p>
          <p className="text-[#E66B70]">{EMPOWERMENT_CONTENT.line2}</p>
        </motion.div>
      </div>
    </SectionAtmosphere>
  );
}
