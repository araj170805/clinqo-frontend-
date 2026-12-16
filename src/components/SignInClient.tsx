"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, LogIn, Info } from "lucide-react";
import { ClinQoLogo } from "./ClinQoLogo";
import { SIGN_IN_PAGE } from "@/data/clinqoContent";
import { SMOOTH_EASE } from "./MotionPrimitives";

export function SignInClient() {
  const prefersReducedMotion = useReducedMotion();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [authNotice, setAuthNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password.trim()) {
      setError("Please enter both your clinic email and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setAuthNotice(true);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-white flex flex-col">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-coral-wash opacity-80" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-blue-wash opacity-80" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-matte-grain" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white via-white/85 to-transparent"
      />

      {/* Minimal Header */}
      <header className="relative z-10 w-full border-b border-[#E7ECF5] bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between px-4 sm:px-6 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#5B6579] hover:text-[#101B35] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            <span>{SIGN_IN_PAGE.backLabel}</span>
          </Link>

          <Link href="/" aria-label="ClinQo Home">
            <ClinQoLogo size="sm" />
          </Link>
        </div>
      </header>

      {/* Centered Sign In Card */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-14">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: SMOOTH_EASE }}
          className="w-full max-w-[440px] rounded-[24px] border border-[#E4EAF3] bg-white/95 backdrop-blur-xl p-7 sm:p-9 shadow-xenity-frame"
        >
          <h1 className="type-subsection text-[#101B35]">
            {SIGN_IN_PAGE.heading}
          </h1>
          <p className="mt-1.5 text-[14px] leading-[1.6] text-[#5B6579]">
            {SIGN_IN_PAGE.subtitle}
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4 font-ui">
            <div>
              <label
                htmlFor="signin-email"
                className="block text-[12.5px] font-semibold text-[#101B35] mb-1.5"
              >
                {SIGN_IN_PAGE.emailLabel}
              </label>
              <input
                id="signin-email"
                type="email"
                required
                placeholder={SIGN_IN_PAGE.emailPlaceholder}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setAuthNotice(false);
                }}
                className="w-full rounded-xl border border-[#E4EAF3] bg-[#F7FAFF] px-3.5 py-2.5 text-[14px] text-[#101B35] placeholder:text-[#848E9F] focus:border-[#174A9B] focus:bg-white focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="signin-password"
                className="block text-[12.5px] font-semibold text-[#101B35] mb-1.5"
              >
                {SIGN_IN_PAGE.passwordLabel}
              </label>
              <input
                id="signin-password"
                type="password"
                required
                placeholder={SIGN_IN_PAGE.passwordPlaceholder}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setAuthNotice(false);
                }}
                className="w-full rounded-xl border border-[#E4EAF3] bg-[#F7FAFF] px-3.5 py-2.5 text-[14px] text-[#101B35] placeholder:text-[#848E9F] focus:border-[#174A9B] focus:bg-white focus:outline-none transition-colors"
              />
            </div>

            {error && (
              <p className="rounded-xl border border-[#E66B70]/30 bg-[#FDF2F2] px-3.5 py-2 text-[13px] font-medium text-[#E66B70]">
                {error}
              </p>
            )}

            {authNotice && (
              <div className="rounded-xl border border-[#174A9B]/25 bg-[#F7FAFF] p-3.5 text-[12.5px] text-[#5B6579] flex items-start gap-2.5">
                <Info className="h-4 w-4 text-[#174A9B] shrink-0 mt-0.5" strokeWidth={1.75} />
                <p>
                  <strong className="text-[#101B35]">Authentication integration required:</strong>{" "}
                  Connect your clinic auth endpoint to sign in and redirect users by role.
                </p>
              </div>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#101B35] px-5 py-3 text-[14px] font-semibold text-white transition hover:bg-[#174A9B] cursor-pointer"
            >
              <span>{SIGN_IN_PAGE.submitLabel}</span>
              <LogIn className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </form>

          <div className="mt-6 rounded-xl border border-[#E4EAF3] bg-[#F7FAFF] p-3.5 text-[12.5px] leading-[1.55] text-[#5B6579]">
            {SIGN_IN_PAGE.infoBox}
          </div>
        </motion.div>
      </main>
    </div>
  );
}
