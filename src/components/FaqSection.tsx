"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Plus, Minus, ArrowRight } from "lucide-react";
import { FAQ_CONTENT } from "@/data/clinqoContent";
import { SectionAtmosphere, SectionBadge, SMOOTH_EASE } from "./MotionPrimitives";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_CONTENT.items[0].id);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <SectionAtmosphere
      id="faq"
      variant="white"
      coralPosition="none"
      bluePosition="right"
      className="py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, ease: SMOOTH_EASE }}
          >
            <SectionBadge>{FAQ_CONTENT.eyebrow}</SectionBadge>
          </motion.div>

          <motion.h2
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, delay: 0.1, ease: SMOOTH_EASE }}
            className="mt-5 type-section text-[#101B35]"
          >
            {FAQ_CONTENT.heading}
          </motion.h2>
        </div>

        {/* Clean Divided Accordion */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, delay: 0.16, ease: SMOOTH_EASE }}
          className="mt-12 rounded-[22px] border border-[#E4EAF3] bg-white px-6 sm:px-8 divide-y divide-[#E4EAF3] shadow-xenity-pill"
        >
          {FAQ_CONTENT.items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-5 sm:py-6">
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="type-card text-[#101B35] group-hover:text-[#174A9B] transition-colors">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "border-[#174A9B] bg-[#174A9B] text-white"
                        : "border-[#E4EAF3] bg-[#F7FAFF] text-[#101B35] group-hover:border-[#174A9B]/30 group-hover:text-[#174A9B]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5" strokeWidth={2} />
                    ) : (
                      <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: SMOOTH_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3.5 pr-10 type-body text-[#5B6579]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>

        {/* Bottom Prompt & CTA */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, delay: 0.12, ease: SMOOTH_EASE }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-[22px] border border-[#E4EAF3] bg-[#F7FAFF] px-6 py-6 sm:px-8"
        >
          <h3 className="type-card text-[#101B35] text-center sm:text-left">
            {FAQ_CONTENT.bottomHeading}
          </h3>
          <Link
            href={FAQ_CONTENT.bottomCta.href}
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#174A9B] px-6 py-3 text-[13.5px] font-semibold text-white shadow-[0_12px_26px_-8px_rgba(23,74,155,0.4)] transition-all duration-300 hover:bg-[#101B35] hover:-translate-y-0.5 shrink-0"
          >
            <span>{FAQ_CONTENT.bottomCta.label}</span>
            <ArrowRight className="h-4 w-4 text-[#E66B70] transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={1.75} />
          </Link>
        </motion.div>
      </div>
    </SectionAtmosphere>
  );
}
