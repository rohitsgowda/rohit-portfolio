"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = portfolioData.navigation
        .map((item) => document.getElementById(item.id))
        .filter((el): el is HTMLElement => el !== null);

      let current = "home";
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 160) {
          current = section.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const { brand, navigation, hero, contact } = portfolioData;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border px-4 py-3 transition-all duration-300 backdrop-blur-xl sm:px-5 ${
          scrolled
            ? "border-amber-400/25 bg-[#060913]/85 shadow-[0_16px_45px_-15px_rgba(0,0,0,0.85)]"
            : "border-white/10 bg-[#060913]/65 shadow-[0_12px_35px_-15px_rgba(0,0,0,0.7)]"
        }`}
      >
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2 font-display text-lg font-bold tracking-tight whitespace-nowrap sm:text-xl"
        >
          <span className="text-white">{brand.firstName}</span>
          <span className="bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">
            {brand.lastName}.
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors xl:px-3 xl:text-[13px] ${
                  isActive
                    ? "text-amber-300"
                    : "text-slate-300/85 hover:text-white"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-lg border border-amber-400/25 bg-amber-400/10"
                  />
                ) : null}
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-2">
          {hero.resumeUrl ? (
            <a
              href={hero.resumeUrl}
              download={hero.resumeFileName}
              className="hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-300 px-3.5 py-2 text-xs font-semibold text-slate-950 shadow-[0_0_24px_-6px_rgba(245,185,66,0.65)] transition hover:-translate-y-0.5 hover:brightness-105 sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume / CV</span>
            </a>
          ) : (
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-300 px-3.5 py-2 text-xs font-semibold text-slate-950 shadow-[0_0_24px_-6px_rgba(245,185,66,0.65)] transition hover:-translate-y-0.5 hover:brightness-105 sm:inline-flex"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 transition hover:border-amber-400/35 hover:text-amber-300 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-amber-400/20 bg-[#080d1a]/95 p-3 shadow-2xl backdrop-blur-2xl lg:hidden"
          >
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {navigation.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? "border border-amber-400/25 bg-amber-400/12 text-amber-300"
                        : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>

            <div className="mt-3 flex flex-wrap gap-2 border-t border-white/10 pt-3">
              {hero.resumeUrl ? (
                <a
                  href={hero.resumeUrl}
                  download={hero.resumeFileName}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-semibold text-slate-950"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Resume / CV</span>
                </a>
              ) : null}
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-2.5 text-sm font-semibold text-amber-300"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
