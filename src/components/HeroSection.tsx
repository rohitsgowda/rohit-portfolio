"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Download,
  Mail,
  MapPin,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { portfolioData } from "@/data/portfolio";
import { RoleTypewriter } from "./MotionPrimitives";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const { brand, hero, highlightsStrip, contact } = portfolioData;

  return (
    <section id="home" className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.95fr] lg:gap-12">
          {/* Left column: Intro & CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-amber-400/25 bg-amber-400/[0.07] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.16em] text-amber-300 uppercase">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
              </span>
              <span>{hero.eyebrow}</span>
            </div>

            <h1 className="mt-6 font-display text-5xl leading-[1.02] font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              {brand.firstName}{" "}
              <span className="block bg-gradient-to-r from-amber-300 via-amber-400 to-sky-400 bg-clip-text text-transparent">
                {brand.lastName}.
              </span>
            </h1>

            <div className="mt-5">
              <RoleTypewriter roles={hero.roles} />
            </div>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
              {hero.lead}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-300 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_10px_30px_-10px_rgba(245,185,66,0.7)] transition hover:-translate-y-0.5 hover:brightness-105"
              >
                <span>View My Work</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:border-amber-400/40 hover:bg-white/[0.08]"
              >
                <span>Contact Me</span>
              </a>

              {hero.resumeUrl ? (
                <a
                  href={hero.resumeUrl}
                  download={hero.resumeFileName}
                  className="inline-flex items-center gap-2 rounded-xl border border-sky-400/30 bg-sky-400/10 px-5 py-3 text-sm font-semibold text-sky-200 transition hover:-translate-y-0.5 hover:border-sky-400/50 hover:bg-sky-400/15"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              ) : null}
            </div>

            {/* Verified social & location chips */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rohit S Gowda on LinkedIn"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-amber-400/40 hover:text-amber-300"
              >
                <LinkedInIcon className="h-3.5 w-3.5 text-amber-400" />
                <span>LinkedIn</span>
              </a>

              {contact.githubUrl ? (
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Rohit S Gowda on GitHub"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-amber-400/40 hover:text-amber-300"
                >
                  <GitHubIcon className="h-3.5 w-3.5 text-sky-400" />
                  <span>GitHub</span>
                </a>
              ) : null}

              {contact.email ? (
                <a
                  href={`mailto:${contact.email}`}
                  aria-label="Email Rohit S Gowda"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-amber-400/40 hover:text-amber-300"
                >
                  <Mail className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
                  <span>Email</span>
                </a>
              ) : null}

              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-2 text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                <span>{hero.location}</span>
              </span>
            </div>
          </motion.div>

          {/* Right column: Animated Portrait / Identity Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            {/* Ambient halo behind portrait card */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 -z-10 rounded-[32px] bg-gradient-to-tr from-amber-400/20 via-sky-400/15 to-violet-500/20 opacity-80 blur-2xl"
            />

            <div className="glass-card-gold relative overflow-hidden rounded-[28px] p-5 sm:p-6">
              {/* Top telemetry bar */}
              <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.14em] text-slate-400 uppercase">
                <span className="inline-flex items-center gap-1.5 text-amber-300">
                  <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                  01 / DEVELOPER PROFILE
                </span>
                <span>{hero.timelineLabel}</span>
              </div>

              {/* Portrait Frame */}
              <div className="relative mt-5 aspect-square w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-slate-900/90 via-[#0a1224] to-[#060913]">
                {/* Tech corner brackets */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 left-3 z-20 h-4 w-4 border-t-2 border-l-2 border-amber-400/60"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-3 z-20 h-4 w-4 border-t-2 border-r-2 border-sky-400/60"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-3 z-20 h-4 w-4 border-b-2 border-l-2 border-sky-400/60"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 bottom-3 z-20 h-4 w-4 border-r-2 border-b-2 border-amber-400/60"
                />

                {hero.photoSrc ? (
                  <Image
                    src={hero.photoSrc}
                    alt={hero.photoAlt}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 440px"
                    className="object-cover object-[center_18%] transition duration-700 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    {/* Subtle animated orbital rings */}
                    <motion.div
                      aria-hidden="true"
                      animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                      transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
                      className="absolute h-64 w-64 rounded-full border border-dashed border-amber-400/20"
                    />
                    <motion.div
                      aria-hidden="true"
                      animate={prefersReducedMotion ? undefined : { rotate: -360 }}
                      transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
                      className="absolute h-80 w-80 rounded-full border border-sky-400/15"
                    />

                    {/* Subtle grid & spotlight */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(56,189,248,0.16),transparent_60%)]"
                    />

                    <div className="relative z-10 flex flex-col items-center">
                      <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-sky-300 uppercase">
                        <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                        <span>Backend · Streaming · AI</span>
                      </div>

                      <div className="bg-gradient-to-br from-white via-amber-200 to-sky-300 bg-clip-text font-display text-7xl font-black tracking-tighter text-transparent drop-shadow-[0_12px_36px_rgba(245,185,66,0.22)] sm:text-8xl">
                        {brand.monogram}
                      </div>

                      <p className="mt-4 max-w-[230px] text-xs leading-relaxed text-slate-400">
                        Amity University Bengaluru · B.Tech Computer Science &amp; Engineering
                      </p>
                    </div>
                  </div>
                )}

                {/* Subtle bottom gradient scrim over portrait */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#060913]/80 via-[#060913]/30 to-transparent"
                />
              </div>

              {/* Card Footer Info */}
              <div className="mt-4 flex items-end justify-between gap-4">
                <div>
                  <p className="font-display text-base font-semibold text-white">
                    {brand.fullName}
                  </p>
                  <p className="text-xs text-slate-400">{hero.location}</p>
                </div>
                <span className="rounded-lg border border-amber-400/25 bg-amber-400/10 px-2.5 py-1 font-mono text-[11px] font-medium text-amber-300">
                  B.Tech CSE
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Highlights Strip inspired by reference overlapping stats strip */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:mt-16 lg:grid-cols-5"
        >
          {highlightsStrip.map((stat) => (
            <div
              key={stat.label}
              className={`glass-card group rounded-2xl p-4 transition duration-300 hover:-translate-y-1 hover:border-amber-400/35 ${
                stat.isStatus ? "col-span-2 sm:col-span-1 border-emerald-400/25" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                  {stat.label}
                </span>
                {stat.isStatus ? (
                  <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
                ) : null}
              </div>
              <p className="mt-1.5 font-display text-lg font-semibold text-white group-hover:text-amber-300 transition-colors">
                {stat.value}
              </p>
              <p className="mt-0.5 text-xs text-slate-400">{stat.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
