"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function RevealBlock({
  children,
  className = "",
  delay = 0,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  accentWord: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  accentWord,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <RevealBlock
      className={
        align === "center" ? "mx-auto mb-12 max-w-2xl text-center" : "mb-12 max-w-2xl"
      }
    >
      <div
        className={`mb-3 inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-amber-400 uppercase ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_10px_#f5b942]" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}{" "}
        <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-sky-400 bg-clip-text text-transparent">
          {accentWord}.
        </span>
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
          {description}
        </p>
      ) : null}
    </RevealBlock>
  );
}

interface RoleTypewriterProps {
  roles: string[];
}

export function RoleTypewriter({ roles }: RoleTypewriterProps) {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(roles[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || roles.length <= 1) return;

    const currentRole = roles[roleIndex] ?? "";
    let timeoutId: ReturnType<typeof setTimeout>;

    if (!deleting && charCount < currentRole.length) {
      timeoutId = setTimeout(() => setCharCount((c) => c + 1), 46);
    } else if (!deleting && charCount === currentRole.length) {
      timeoutId = setTimeout(() => setDeleting(true), 2100);
    } else if (deleting && charCount > 0) {
      timeoutId = setTimeout(() => setCharCount((c) => c - 1), 24);
    } else {
      timeoutId = setTimeout(() => {
        setDeleting(false);
        setRoleIndex((idx) => (idx + 1) % roles.length);
      }, 240);
    }

    return () => clearTimeout(timeoutId);
  }, [charCount, deleting, prefersReducedMotion, roleIndex, roles]);

  const activeText = prefersReducedMotion
    ? roles[0]
    : (roles[roleIndex] ?? "").slice(0, charCount);

  return (
    <div
      className="flex min-h-[2rem] items-center gap-1.5 font-mono text-sm font-medium text-sky-300 sm:text-base"
      aria-live="polite"
    >
      <span className="text-amber-400">&gt;</span>
      <span>{activeText}</span>
      {!prefersReducedMotion ? (
        <span
          aria-hidden="true"
          className="inline-block h-4 w-0.5 animate-pulse bg-amber-400"
        />
      ) : null}
    </div>
  );
}
