"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Cpu, Layers, Smartphone, Terminal } from "lucide-react";
import { portfolioData, type SkillCategory } from "@/data/portfolio";
import { RevealBlock, SectionHeading } from "./MotionPrimitives";

function categoryIcon(category: SkillCategory) {
  switch (category) {
    case "Languages":
      return <Terminal className="h-4 w-4 text-amber-300" aria-hidden="true" />;
    case "Web & Backend":
      return <Layers className="h-4 w-4 text-sky-300" aria-hidden="true" />;
    case "Mobile & Systems":
      return <Smartphone className="h-4 w-4 text-emerald-300" aria-hidden="true" />;
    case "Cloud, AI & Tools":
      return <Cpu className="h-4 w-4 text-violet-300" aria-hidden="true" />;
  }
}

export function SkillsSection() {
  const { skills } = portfolioData;
  const [activeCategory, setActiveCategory] = useState<"All" | SkillCategory>("All");

  const filteredSkills =
    activeCategory === "All"
      ? skills.items
      : skills.items.filter((item) => item.category === activeCategory);

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={skills.eyebrow}
          title={skills.title}
          accentWord={skills.accentWord}
          description={skills.description}
        />

        {/* Filter Pills */}
        <RevealBlock className="mb-8 flex flex-wrap gap-2">
          {skills.categories.map((category) => {
            const isSelected = activeCategory === category;
            const count =
              category === "All"
                ? skills.items.length
                : skills.items.filter((s) => s.category === category).length;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition sm:text-sm ${
                  isSelected
                    ? "border-amber-400/50 text-slate-950"
                    : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                }`}
              >
                {isSelected ? (
                  <motion.span
                    layoutId="skills-filter-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-amber-400 to-amber-300"
                  />
                ) : null}
                <span>{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                    isSelected
                      ? "bg-slate-950/15 text-slate-950"
                      : "bg-white/10 text-slate-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </RevealBlock>

        {/* Skills Grid (no invented percentages) */}
        <motion.div
          layout
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.article
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="glass-card group relative overflow-hidden rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-amber-400/35"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent transition group-hover:via-amber-400/60"
                />
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                      {categoryIcon(skill.category)}
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {skill.name}
                    </h3>
                  </div>
                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] tracking-wider text-slate-300 uppercase">
                    {skill.category}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {skill.context}
                </p>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
