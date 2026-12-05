"use client";

import { Code2, Server, Sparkles } from "lucide-react";
import { portfolioData, type AboutPillar } from "@/data/portfolio";
import { RevealBlock, SectionHeading } from "./MotionPrimitives";

function PillarIcon({ icon }: { icon: AboutPillar["icon"] }) {
  switch (icon) {
    case "code":
      return <Code2 className="h-5 w-5 text-amber-300" aria-hidden="true" />;
    case "server":
      return <Server className="h-5 w-5 text-sky-300" aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className="h-5 w-5 text-violet-300" aria-hidden="true" />;
  }
}

export function AboutSection() {
  const { about } = portfolioData;

  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={about.eyebrow}
          title={about.title}
          accentWord={about.accentWord}
        />

        <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:items-start">
          {/* Narrative glass card */}
          <RevealBlock className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/50 to-transparent"
            />
            <div className="space-y-4 text-base leading-relaxed text-slate-300 sm:text-[17px]">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5 border-t border-white/10 pt-5">
              <span className="rounded-lg border border-amber-400/20 bg-amber-400/10 px-3 py-1.5 font-mono text-xs text-amber-200">
                Amity University Bengaluru
              </span>
              <span className="rounded-lg border border-sky-400/20 bg-sky-400/10 px-3 py-1.5 font-mono text-xs text-sky-200">
                Backend &amp; Streaming
              </span>
              <span className="rounded-lg border border-violet-400/20 bg-violet-400/10 px-3 py-1.5 font-mono text-xs text-violet-200">
                AI &amp; Cloud Systems
              </span>
            </div>
          </RevealBlock>

          {/* 3 Focus Pillars */}
          <div className="grid gap-4">
            {about.pillars.map((pillar, idx) => (
              <RevealBlock
                key={pillar.title}
                delay={0.08 * idx}
                className="glass-card group rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-amber-400/35 sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] transition group-hover:border-amber-400/35 group-hover:bg-amber-400/10">
                    <PillarIcon icon={pillar.icon} />
                  </div>
                  <div>
                    <span className="font-mono text-[11px] tracking-[0.14em] text-amber-400 uppercase">
                      {pillar.index}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
