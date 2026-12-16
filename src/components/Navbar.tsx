"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ClinQoLogo } from "./ClinQoLogo";
import { NAV_LINKS } from "@/data/clinqoContent";

export function Navbar() {
  const pathname = usePathname();
  const [activeHash, setActiveHash] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);

      if (pathname !== "/") {
        setActiveHash("");
        return;
      }

      const problemsEl = document.getElementById("problems");
      const aboutEl = document.getElementById("about");

      if (problemsEl && problemsEl.getBoundingClientRect().top <= 180) {
        setActiveHash("/#problems");
      } else if (aboutEl && aboutEl.getBoundingClientRect().top <= 180) {
        setActiveHash("/#about");
      } else {
        setActiveHash("/");
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const isLinkActive = (href: string) => {
    if (pathname === "/") {
      if (activeHash) return activeHash === href;
      return href === "/";
    }
    return pathname === href;
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md border-b border-[#EAEEF4] py-3"
          : "bg-white/75 backdrop-blur-sm py-4 sm:py-5"
      }`}
    >
      <div className="mx-auto flex max-w-[1240px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#174A9B]/30"
          aria-label="ClinQo Home"
        >
          <ClinQoLogo size="md" />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1.5"
        >
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-colors duration-200 ${
                  active
                    ? "text-[#101B35] font-semibold"
                    : "text-[#697386] hover:text-[#101B35]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#EEF2FA]"
                    style={{ zIndex: 0 }}
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/sign-in"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#101B35] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_8px_20px_-6px_rgba(16,27,53,0.35)] transition-all duration-200 hover:bg-[#174A9B] hover:-translate-y-0.5"
          >
            <span>Be a Clinqer</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full bg-white border border-[#E4EAF3] text-[#101B35] shadow-sm transition hover:bg-[#F7F8FA]"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" strokeWidth={1.75} /> : <Menu className="h-4 w-4" strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mx-4 mt-2.5 rounded-2xl bg-white border border-[#EAEEF4] p-3.5 shadow-xenity-frame"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const active = isLinkActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3.5 py-2.5 text-[14px] font-medium transition-colors ${
                      active
                        ? "bg-[#EEF2FA] text-[#101B35] font-semibold"
                        : "text-[#697386] hover:bg-[#F7F8FA] hover:text-[#101B35]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/sign-in"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#101B35] px-4 py-2.5 text-[14px] font-semibold text-white transition hover:bg-[#174A9B]"
              >
                <span>Be a Clinqer</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
