"use client";

import { ArrowUpRight, Compass, Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { RevealBlock, SectionHeading } from "./MotionPrimitives";

export function AchievementsSection() {
  const { achievements } = portfolioData;

  return (
    <section id="achievements" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={achievements.eyebrow}
          title={achievements.title}
          accentWord={achievements.accentWord}
          description={achievements.description}
        />

        <div className="grid gap-5 md:grid-cols-2">
          {achievements.items.map((item, idx) => (
            <RevealBlock key={item.id} delay={0.07 * idx}>
              <article className="glass-card group flex h-full flex-col justify-between rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-amber-400/35 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1 font-mono text-[11px] font-medium text-amber-300">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      <span>{item.category}</span>
                    </span>
                    <Compass
                      className="h-4 w-4 text-slate-500 transition group-hover:text-sky-300"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300/90 sm:text-base">
                    {item.description}
                  </p>
                </div>

                {item.link ? (
                  <div className="mt-5 border-t border-white/10 pt-4">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 transition hover:text-amber-200"
                    >
                      <span>{item.linkLabel ?? "Learn more"}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                ) : null}
              </article>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
