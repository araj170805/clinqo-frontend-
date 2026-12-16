"use client";

import React from "react";
import Link from "next/link";
import { ClinQoLogo } from "./ClinQoLogo";
import { FOOTER_CONTENT } from "@/data/clinqoContent";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#101B35] text-white">
      {/* Subtle Top Royal-Blue & Coral Rim Lighting matching Hero palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-[260px] w-[420px] rounded-full bg-[#E66B70]/15 blur-[90px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 h-[260px] w-[420px] rounded-full bg-[#174A9B]/35 blur-[90px]"
      />

      <div className="relative z-10 mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 pt-16 pb-10 sm:pt-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          {/* Left Tagline & Copyright */}
          <div className="md:col-span-5">
            <ClinQoLogo variant="light" size="md" />
            <h3 className="mt-6 font-display text-[15px] font-semibold tracking-[0.04em] leading-[1.65] text-white/95">
              {FOOTER_CONTENT.taglineLine1}
              <br />
              {FOOTER_CONTENT.taglineLine2}
            </h3>
            <p className="mt-5 text-[12px] font-medium tracking-[0.06em] text-white/55">
              {FOOTER_CONTENT.copyright}
            </p>
          </div>

          {/* Resources */}
          <div className="md:col-span-2">
            <h4 className="text-[11.5px] font-semibold tracking-[0.08em] text-white/50">
              RESOURCES
            </h4>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {FOOTER_CONTENT.resources.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/80 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="md:col-span-2">
            <h4 className="text-[11.5px] font-semibold tracking-[0.08em] text-white/50">
              LEGAL
            </h4>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {FOOTER_CONTENT.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/80 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Mail & Socials */}
          <div className="md:col-span-3 space-y-6">
            <div>
              <h4 className="text-[11.5px] font-semibold tracking-[0.08em] text-white/50">
                MAIL
              </h4>
              <a
                href={`mailto:${FOOTER_CONTENT.email}`}
                className="mt-2 inline-block text-[14.5px] font-medium text-white hover:text-[#E66B70] transition-colors"
              >
                {FOOTER_CONTENT.email}
              </a>
            </div>

            <div>
              <h4 className="text-[11.5px] font-semibold tracking-[0.08em] text-white/50">
                SOCIALS
              </h4>
              <ul className="mt-2.5 flex flex-wrap gap-4 text-[14px]">
                {FOOTER_CONTENT.socials.map((soc) => (
                  <li key={soc.label}>
                    <a
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/80 transition hover:text-white"
                    >
                      {soc.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Display Wordmark */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-display text-[32px] sm:text-[42px] font-extrabold tracking-[0.08em] text-white/95 leading-none">
            {FOOTER_CONTENT.displayWordmark}
          </p>
          <p className="flex items-center gap-2 text-[12.5px] text-white/60">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E66B70]" />
            <span>Made to empower medicos.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
