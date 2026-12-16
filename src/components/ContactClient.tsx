"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowRight, Info } from "lucide-react";
import { CONTACT_PAGE } from "@/data/clinqoContent";
import { IconTile, SectionBadge, SMOOTH_EASE } from "./MotionPrimitives";

export function ContactClient() {
  const prefersReducedMotion = useReducedMotion();
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [validationError, setValidationError] = useState<string | null>(null);
  const [endpointNotice, setEndpointNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (
      !formState.name.trim() ||
      !formState.email.trim() ||
      !formState.subject.trim()
    ) {
      setValidationError(
        "Please fill in your name, email address, and subject before submitting."
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      setValidationError("Please enter a valid email address.");
      return;
    }

    setEndpointNotice(true);
  };

  const mailtoHref = `mailto:${CONTACT_PAGE.details.email}?subject=${encodeURIComponent(
    formState.subject || "ClinQo Enquiry"
  )}&body=${encodeURIComponent(
    `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
  )}`;

  return (
    <section className="relative overflow-x-clip bg-white py-16 sm:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-coral-wash opacity-80" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-blue-wash opacity-80" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-matte-grain" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white via-white/85 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Contact Info */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: SMOOTH_EASE }}
            className="lg:col-span-5"
          >
            <SectionBadge>{CONTACT_PAGE.eyebrow}</SectionBadge>

            <h1 className="mt-5 type-hero text-[#101B35]">
              {CONTACT_PAGE.heading}
            </h1>

            <p className="mt-4 type-body text-[#5B6579]">
              {CONTACT_PAGE.description}
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${CONTACT_PAGE.details.email}`}
                className="clinqo-card group flex items-center gap-3.5 rounded-2xl p-4"
              >
                <IconTile icon={Mail} />
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.06em] text-[#5B6579]">
                    EMAIL
                  </p>
                  <p className="text-[14.5px] font-semibold text-[#101B35]">
                    {CONTACT_PAGE.details.email}
                  </p>
                </div>
              </a>

              <a
                href={CONTACT_PAGE.details.phoneHref}
                className="clinqo-card group flex items-center gap-3.5 rounded-2xl p-4"
              >
                <IconTile icon={Phone} />
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.06em] text-[#5B6579]">
                    PHONE
                  </p>
                  <p className="text-[14.5px] font-semibold text-[#101B35]">
                    {CONTACT_PAGE.details.phone}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3.5 rounded-2xl border border-[#E4EAF3] bg-white p-4 shadow-xenity-pill">
                <IconTile icon={MapPin} tone="coral" interactive={false} />
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.06em] text-[#5B6579]">
                    OFFICE
                  </p>
                  <p className="text-[14.5px] font-semibold text-[#101B35]">
                    {CONTACT_PAGE.details.office}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <p className="text-[11.5px] font-semibold tracking-[0.08em] text-[#5B6579]">
                FOLLOW US
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {CONTACT_PAGE.socials.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[#E4EAF3] bg-white px-4 py-1.5 text-[13px] font-medium text-[#101B35] shadow-xenity-pill transition hover:border-[#174A9B]/30 hover:text-[#174A9B]"
                  >
                    {soc.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: SMOOTH_EASE }}
            className="lg:col-span-7"
          >
            <div className="rounded-[24px] border border-[#E4EAF3] bg-white/95 backdrop-blur-xl p-7 sm:p-10 shadow-xenity-frame">
              <form onSubmit={handleSubmit} noValidate className="space-y-5 font-ui">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11.5px] font-semibold tracking-[0.06em] text-[#101B35] mb-2"
                  >
                    {CONTACT_PAGE.form.nameLabel} *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder={CONTACT_PAGE.form.namePlaceholder}
                    value={formState.name}
                    onChange={(e) => {
                      setFormState({ ...formState, name: e.target.value });
                      setEndpointNotice(false);
                    }}
                    className="w-full rounded-xl border border-[#E4EAF3] bg-[#F7FAFF] px-4 py-3 text-[14px] text-[#101B35] placeholder:text-[#848E9F] focus:border-[#174A9B] focus:bg-white focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11.5px] font-semibold tracking-[0.06em] text-[#101B35] mb-2"
                  >
                    {CONTACT_PAGE.form.emailLabel} *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder={CONTACT_PAGE.form.emailPlaceholder}
                    value={formState.email}
                    onChange={(e) => {
                      setFormState({ ...formState, email: e.target.value });
                      setEndpointNotice(false);
                    }}
                    className="w-full rounded-xl border border-[#E4EAF3] bg-[#F7FAFF] px-4 py-3 text-[14px] text-[#101B35] placeholder:text-[#848E9F] focus:border-[#174A9B] focus:bg-white focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[11.5px] font-semibold tracking-[0.06em] text-[#101B35] mb-2"
                  >
                    {CONTACT_PAGE.form.subjectLabel} *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    placeholder={CONTACT_PAGE.form.subjectPlaceholder}
                    value={formState.subject}
                    onChange={(e) => {
                      setFormState({ ...formState, subject: e.target.value });
                      setEndpointNotice(false);
                    }}
                    className="w-full rounded-xl border border-[#E4EAF3] bg-[#F7FAFF] px-4 py-3 text-[14px] text-[#101B35] placeholder:text-[#848E9F] focus:border-[#174A9B] focus:bg-white focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11.5px] font-semibold tracking-[0.06em] text-[#101B35] mb-2"
                  >
                    {CONTACT_PAGE.form.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder={CONTACT_PAGE.form.messagePlaceholder}
                    value={formState.message}
                    onChange={(e) => {
                      setFormState({ ...formState, message: e.target.value });
                      setEndpointNotice(false);
                    }}
                    className="w-full rounded-xl border border-[#E4EAF3] bg-[#F7FAFF] px-4 py-3 text-[14px] text-[#101B35] placeholder:text-[#848E9F] focus:border-[#174A9B] focus:bg-white focus:outline-none resize-y transition-colors"
                  />
                </div>

                {validationError && (
                  <p className="rounded-xl border border-[#E66B70]/30 bg-[#FDF2F2] px-4 py-2.5 text-[13px] font-medium text-[#E66B70]">
                    {validationError}
                  </p>
                )}

                {endpointNotice && (
                  <div className="rounded-xl border border-[#174A9B]/25 bg-[#F7FAFF] p-4 text-[13px] text-[#101B35] space-y-2">
                    <div className="flex items-start gap-2.5">
                      <Info className="h-4 w-4 text-[#174A9B] shrink-0 mt-0.5" strokeWidth={1.75} />
                      <p className="leading-[1.55] text-[#5B6579]">
                        <strong className="text-[#101B35]">Form endpoint not configured:</strong>{" "}
                        No live backend form handler is connected to this frontend build. You can send this validated message directly via your email client below.
                      </p>
                    </div>
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#174A9B] hover:underline pl-6"
                    >
                      <span>Open email to {CONTACT_PAGE.details.email}</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#101B35] px-6 py-3.5 text-[14px] font-semibold text-white shadow-[0_12px_26px_-8px_rgba(16,27,53,0.35)] transition hover:bg-[#174A9B] cursor-pointer"
                >
                  {CONTACT_PAGE.form.submitLabel}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
