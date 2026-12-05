"use client";

import { BriefcaseBusiness, GraduationCap, MapPin, Users } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { RevealBlock, SectionHeading } from "./MotionPrimitives";

export function ExperienceAndEducationSection() {
  const { experience, education } = portfolioData;

  return (
    <>
      {/* Experience & Community Involvement */}
      <section id="experience" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow={experience.eyebrow}
            title={experience.title}
            accentWord={experience.accentWord}
            description={experience.description}
          />

          <div className="relative mx-auto max-w-4xl pl-7 sm:pl-10">
            {/* Gold-to-violet gradient vertical rail */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-2.5 w-px bg-gradient-to-b from-amber-400 via-sky-400 to-violet-500 sm:left-3.5"
            />

            <div className="space-y-6">
              {experience.items.map((item, idx) => (
                <RevealBlock key={item.id} delay={0.08 * idx} className="relative">
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute top-7 -left-[25px] flex h-5 w-5 items-center justify-center rounded-full border border-amber-400/60 bg-[#060913] shadow-[0_0_16px_rgba(245,185,66,0.45)] sm:-left-[34px] sm:h-6 sm:w-6"
                  >
                    <span className="h-2 w-2 rounded-full bg-amber-400" />
                  </span>

                  <article className="glass-card rounded-2xl p-5 transition duration-300 hover:border-amber-400/35 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 font-mono text-[11px] font-medium text-sky-300">
                        {item.type === "Community" ? (
                          <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <BriefcaseBusiness className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{item.type}</span>
                      </div>
                      <span className="font-mono text-xs text-amber-300">
                        {item.period}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-semibold text-white sm:text-2xl">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-amber-300/90">
                      {item.organization}
                      {item.location ? ` · ${item.location}` : ""}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {item.description}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                      {item.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm text-slate-400"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow={education.eyebrow}
            title={education.title}
            accentWord={education.accentWord}
          />

          <div className="mx-auto max-w-4xl space-y-6">
            {education.items.map((edu, idx) => (
              <RevealBlock key={edu.id} delay={0.08 * idx}>
                <article className="glass-card-gold relative overflow-hidden rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-400/10 text-amber-300">
                        <GraduationCap className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <div>
                        <span className="font-mono text-xs tracking-[0.12em] text-amber-300 uppercase">
                          {edu.period}
                        </span>
                        <h3 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                          {edu.institution}
                        </h3>
                        <p className="mt-1 text-base font-medium text-slate-200">
                          {edu.degree} — {edu.field}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs text-slate-300">
                      <MapPin className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                      <span>{edu.location}</span>
                    </span>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <p className="mb-3 font-mono text-[11px] tracking-[0.14em] text-slate-400 uppercase">
                      Areas of Study &amp; Exploration
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {edu.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-slate-200"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
