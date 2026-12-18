"use client";

import React from "react";
import { EMPOWERMENT_CONTENT } from "@/data/clinqoContent";
import { RevealBlock, SectionAtmosphere } from "./MotionPrimitives";

export function BrandStorySection() {
  return (
    <SectionAtmosphere
      variant="ice"
      coralPosition="left"
      bluePosition="right"
      className="py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[880px] px-4 sm:px-6 text-center">
        <RevealBlock yOffset={22}>
          <h2 className="type-section text-[#101B35]">
            {EMPOWERMENT_CONTENT.headingLine1}
            <br />
            <span className="text-[#174A9B]">{EMPOWERMENT_CONTENT.headingLine2}</span>
          </h2>
        </RevealBlock>

        <RevealBlock delay={0.14} yOffset={16}>
          <div className="mt-7 space-y-1.5 type-subsection">
            <p className="text-[#101B35]">{EMPOWERMENT_CONTENT.line1}</p>
            <p className="text-[#E66B70]">{EMPOWERMENT_CONTENT.line2}</p>
          </div>
        </RevealBlock>
      </div>
    </SectionAtmosphere>
  );
}
