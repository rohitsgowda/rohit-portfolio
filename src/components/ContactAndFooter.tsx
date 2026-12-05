"use client";

import { useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  MessageSquareText,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { portfolioData } from "@/data/portfolio";
import { RevealBlock, SectionHeading } from "./MotionPrimitives";

const TOPICS = [
  "Project Collaboration",
  "Backend & Streaming",
  "Learning & Community",
] as const;

export function ContactAndFooter() {
  const { brand, contact, hero, navigation } = portfolioData;
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>(TOPICS[0]);
  const [visitorName, setVisitorName] = useState("");
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);

  const formattedMessage = `Hi Rohit, I'm ${
    visitorName.trim() || "reaching out"
  } regarding ${topic}.${note.trim() ? ` ${note.trim()}` : ""}`;

  async function handleCopyNote() {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      <section id="contact" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow={contact.eyebrow}
            title={contact.title}
            accentWord={contact.accentWord}
            description={contact.description}
          />

          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            {/* Left: Interactive LinkedIn Note Composer (no fake form submission) */}
            <RevealBlock className="glass-card-gold rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.14em] text-amber-300 uppercase">
                <MessageSquareText className="h-4 w-4" aria-hidden="true" />
                <span>Quick Intro Composer</span>
              </div>
              <p className="mt-2 text-sm text-slate-400">
                Draft a short introduction to copy into a LinkedIn message — no account signup or form tracking required.
              </p>

              <div className="mt-5">
                <span className="block text-xs font-medium text-slate-300">
                  Topic
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {TOPICS.map((item) => {
                    const active = topic === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                          active
                            ? "border-amber-400/50 bg-amber-400 text-slate-950"
                            : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 grid gap-4">
                <div>
                  <label
                    htmlFor="visitor-name"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Your Name (optional)
                  </label>
                  <input
                    id="visitor-name"
                    type="text"
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    placeholder="e.g., Alex from Engineering"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060913]/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400/50"
                  />
                </div>

                <div>
                  <label
                    htmlFor="visitor-note"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Message Note (optional)
                  </label>
                  <textarea
                    id="visitor-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Share context about a project, opportunity, or question..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-white/10 bg-[#060913]/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400/50"
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-300 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_10px_30px_-10px_rgba(245,185,66,0.65)] transition hover:-translate-y-0.5 hover:brightness-105"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyNote}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-amber-400/40 hover:text-amber-200"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                      <span>Copied Intro</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Intro Note</span>
                    </>
                  )}
                </button>

                {contact.email ? (
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-sky-400/30 bg-sky-400/10 px-4 py-3 text-sm font-medium text-sky-200 transition hover:border-sky-400/50"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email Directly</span>
                  </a>
                ) : null}
              </div>
            </RevealBlock>

            {/* Right: Verified Info & Bengaluru Location Card */}
            <div className="flex flex-col gap-5">
              <RevealBlock delay={0.08} className="glass-card rounded-3xl p-6">
                <span className="font-mono text-[11px] tracking-[0.14em] text-amber-400 uppercase">
                  Verified Channels
                </span>
                <div className="mt-4 space-y-3.5">
                  <a
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 transition hover:border-amber-400/35"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/10 text-amber-300">
                        <LinkedInIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">LinkedIn</p>
                        <p className="text-xs text-slate-400">
                          linkedin.com/in/rohit-s-gowda-200457227
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  </a>

                  {contact.email ? (
                    <a
                      href={`mailto:${contact.email}`}
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 transition hover:border-amber-400/35"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-400/10 text-teal-300">
                          <Mail className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">Email</p>
                          <p className="text-xs text-slate-400">
                            {contact.email}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    </a>
                  ) : null}

                  {contact.githubUrl ? (
                    <a
                      href={contact.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 transition hover:border-amber-400/35"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-400/10 text-sky-300">
                          <GitHubIcon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">GitHub</p>
                          <p className="text-xs text-slate-400">Personal Profile</p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    </a>
                  ) : null}

                  <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-400/10 text-violet-300">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">Institution</p>
                      <p className="text-xs text-slate-400">{contact.affiliation}</p>
                    </div>
                  </div>
                </div>
              </RevealBlock>

              {/* Dark Grid Location Pin Widget */}
              <RevealBlock
                delay={0.14}
                className="glass-card relative flex min-h-[170px] flex-col justify-between overflow-hidden rounded-3xl p-6"
              >
                <div
                  aria-hidden="true"
                  className="bg-grid-pattern absolute inset-0 opacity-70"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(245,185,66,0.16),transparent_55%)]"
                />
                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-amber-300 uppercase">
                    Location
                  </span>
                  <span className="relative flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-amber-400" />
                  </span>
                </div>
                <div className="relative z-10 flex items-end justify-between gap-2">
                  <div>
                    <p className="font-display text-xl font-semibold text-white">
                      {contact.location}
                    </p>
                    <p className="text-xs text-slate-400">
                      IST (UTC+05:30)
                    </p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-amber-300">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#04070f]/80 py-12 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-[1.3fr_1fr_1fr]">
            <div>
              <a
                href="#home"
                className="inline-flex items-center gap-2 font-display text-xl font-bold tracking-tight"
              >
                <span className="text-white">{brand.firstName}</span>
                <span className="text-amber-400">{brand.lastName}.</span>
              </a>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
                Computer Science &amp; Engineering student at Amity University
                Bengaluru, exploring software engineering, backend &amp; streaming
                systems, cloud platforms, and AI.
              </p>
            </div>

            <div>
              <p className="font-mono text-xs tracking-[0.14em] text-amber-300 uppercase">
                Navigation
              </p>
              <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-slate-400">
                {navigation.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className="transition hover:text-amber-300"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-xs tracking-[0.14em] text-amber-300 uppercase">
                Links
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-400">
                <li>
                  <a
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition hover:text-amber-300"
                  >
                    <span>LinkedIn Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                {contact.email ? (
                  <li>
                    <a
                      href={`mailto:${contact.email}`}
                      className="inline-flex items-center gap-1.5 transition hover:text-amber-300"
                    >
                      <span>{contact.email}</span>
                    </a>
                  </li>
                ) : null}
                <li>
                  <a
                    href="https://github.com/yashwanthsr2/Final-SIH"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition hover:text-amber-300"
                  >
                    <span>CODEZILLA Team Repo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                {hero.resumeUrl ? (
                  <li>
                    <a
                      href={hero.resumeUrl}
                      download={hero.resumeFileName}
                      className="inline-flex items-center gap-1.5 transition hover:text-amber-300"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Download Resume</span>
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500">
            <p>
              © {new Date().getFullYear()} {brand.fullName}. All rights reserved.
            </p>
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-slate-300 transition hover:border-amber-400/40 hover:text-amber-300"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
