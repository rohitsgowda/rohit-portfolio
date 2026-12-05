"use client";

import { motion, useReducedMotion } from "motion/react";

export function AmbientBackground() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#060913]"
    >
      {/* Subtle architectural grid */}
      <div
        className="bg-grid-pattern absolute inset-0 opacity-60"
        style={{
          maskImage:
            "radial-gradient(ellipse 85% 65% at 50% 15%, black 25%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 65% at 50% 15%, black 25%, transparent 100%)",
        }}
      />

      {/* Top-right warm gold radial glow */}
      <motion.div
        className="absolute -top-40 right-[-10%] h-[540px] w-[540px] rounded-full opacity-25 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(245,185,66,0.45) 0%, rgba(245,185,66,0.08) 55%, transparent 75%)",
        }}
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, -28, 12, 0],
                y: [0, 22, -14, 0],
                scale: [1, 1.06, 0.97, 1],
              }
        }
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Mid-left cyan / teal backend pulse glow */}
      <motion.div
        className="absolute top-[28%] -left-32 h-[480px] w-[480px] rounded-full opacity-20 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.45) 0%, rgba(45,212,191,0.12) 55%, transparent 75%)",
        }}
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, 32, -10, 0],
                y: [0, -24, 18, 0],
                scale: [1, 0.95, 1.05, 1],
              }
        }
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Lower-right violet ambient glow */}
      <motion.div
        className="absolute right-[8%] bottom-[-140px] h-[520px] w-[520px] rounded-full opacity-20 blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.45) 0%, rgba(56,189,248,0.08) 60%, transparent 75%)",
        }}
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, -20, 20, 0],
                y: [0, -18, 10, 0],
              }
        }
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
