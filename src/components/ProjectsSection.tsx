"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Activity,
  ArrowUpRight,
  BellRing,
  Cpu,
  ExternalLink,
  FolderGit2,
  Network,
  Radio,
  ShieldAlert,
} from "lucide-react";
import {
  portfolioData,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { RevealBlock, SectionHeading } from "./MotionPrimitives";

function CodezillaPipelineVisual({ project }: { project: ProjectItem }) {
  const prefersReducedMotion = useReducedMotion();

  const icons = [
    <Network key="net" className="h-4 w-4 text-sky-300" aria-hidden="true" />,
    <Radio key="stream" className="h-4 w-4 text-amber-300" aria-hidden="true" />,
    <Cpu key="ai" className="h-4 w-4 text-violet-300" aria-hidden="true" />,
    <BellRing key="alert" className="h-4 w-4 text-emerald-300" aria-hidden="true" />,
  ];

  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-sky-400/20 bg-gradient-to-br from-[#0c1a2e] via-[#091223] to-[#060913] p-5 sm:p-6">
      {/* Subtle scanline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent 0 22px, rgba(56,189,248,0.08) 23px 24px)",
        }}
      />

      {/* Top status bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-sky-300 uppercase">
          <ShieldAlert className="h-4 w-4 text-amber-400" aria-hidden="true" />
          <span>UNIFIED IP TRAFFIC PIPELINE</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
          <Activity className="h-3 w-3" aria-hidden="true" />
          STREAMING
        </span>
      </div>

      {/* Animated SVG topology */}
      <div className="relative z-10 my-6 flex items-center justify-center">
        <svg
          viewBox="0 0 360 110"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full max-w-[340px]"
          aria-hidden="true"
        >
          <path
            d="M42 55H318"
            stroke="url(#pipeGradient)"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          {!prefersReducedMotion ? (
            <motion.circle
              r="4"
              cy="55"
              fill="#F5B942"
              initial={{ cx: 42 }}
              animate={{ cx: [42, 318] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
            />
          ) : null}
          <circle cx="42" cy="55" r="20" fill="#0B192E" stroke="#38BDF8" strokeWidth="1.5" />
          <circle cx="134" cy="55" r="22" fill="#171D32" stroke="#F5B942" strokeWidth="1.8" />
          <circle cx="226" cy="55" r="20" fill="#161433" stroke="#8B5CF6" strokeWidth="1.5" />
          <circle cx="318" cy="55" r="20" fill="#0A2322" stroke="#34D399" strokeWidth="1.5" />
          <text x="42" y="59" textAnchor="middle" fill="#BAE6FD" fontSize="10" fontFamily="monospace">IP</text>
          <text x="134" y="59" textAnchor="middle" fill="#FDE68A" fontSize="9.5" fontFamily="monospace">API</text>
          <text x="226" y="59" textAnchor="middle" fill="#DDD6FE" fontSize="10" fontFamily="monospace">AI</text>
          <text x="318" y="59" textAnchor="middle" fill="#A7F3D0" fontSize="9" fontFamily="monospace">ALRT</text>
          <defs>
            <linearGradient id="pipeGradient" x1="42" y1="55" x2="318" y2="55" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38BDF8" />
              <stop offset="0.35" stopColor="#F5B942" />
              <stop offset="0.7" stopColor="#8B5CF6" />
              <stop offset="1" stopColor="#34D399" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 4 Pipeline Stage Nodes */}
      <div className="relative z-10 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {project.architectureNodes.map((node, index) => (
          <div
            key={node.stage}
            className="rounded-xl border border-white/10 bg-[#060913]/80 p-3 backdrop-blur-md"
          >
            <div className="flex items-center gap-2">
              {icons[index % icons.length]}
              <span className="font-mono text-[11px] font-semibold text-white">
                {node.stage}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-400">{node.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const { projects } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects.items
      : projects.items.filter((project) =>
          project.categories.includes(selectedCategory)
        );

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={projects.eyebrow}
          title={projects.title}
          accentWord={projects.accentWord}
          description={projects.description}
        />

        {/* Project Filters */}
        <RevealBlock className="mb-8 flex flex-wrap gap-2">
          {projects.categories.map((category) => {
            const isSelected = selectedCategory === category;
            const count =
              category === "All"
                ? projects.items.length
                : projects.items.filter((p) => p.categories.includes(category)).length;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition sm:text-sm ${
                  isSelected
                    ? "border-amber-400/50 text-slate-950"
                    : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                }`}
              >
                {isSelected ? (
                  <motion.span
                    layoutId="project-filter-pill"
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

        {/* Filtered Projects List */}
        <div className="space-y-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="glass-card-gold relative overflow-hidden rounded-3xl p-5 sm:p-7"
              >
                <div className="grid gap-7 lg:grid-cols-[1.05fr_1.15fr] lg:items-stretch">
                  {/* Left: Original Architecture Visual */}
                  <CodezillaPipelineVisual project={project} />

                  {/* Right: Details & Backend/Streaming Responsibilities */}
                  <div className="flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 font-mono text-[11px] font-medium text-amber-300">
                          {project.badge}
                        </span>
                        {project.featured ? (
                          <span className="rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 font-mono text-[11px] text-sky-300">
                            Featured Build
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-base leading-relaxed text-slate-300">
                        {project.summary}
                      </p>

                      {/* Highlighted Responsibilities */}
                      <div className="mt-5 rounded-2xl border border-amber-400/20 bg-white/[0.03] p-4 sm:p-5">
                        <h4 className="font-mono text-xs font-semibold tracking-[0.12em] text-amber-300 uppercase">
                          {project.roleTitle}
                        </h4>
                        <ul className="mt-3 space-y-2.5">
                          {project.responsibilities.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tech Stack Chips */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Links */}
                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-300 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:brightness-105"
                        >
                          <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                          <span>{project.repoLabel}</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      ) : null}

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-white transition hover:border-amber-400/40"
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
