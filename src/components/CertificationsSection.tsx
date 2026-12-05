"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Award, Calendar, ExternalLink, Eye, Hash, X } from "lucide-react";
import {
  portfolioData,
  type CertificationCategory,
  type CertificationItem,
} from "@/data/portfolio";
import { RevealBlock, SectionHeading } from "./MotionPrimitives";

export function CertificationsSection() {
  const { certifications } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | CertificationCategory
  >("All");
  const [previewCert, setPreviewCert] = useState<CertificationItem | null>(null);

  const filteredCerts =
    selectedCategory === "All"
      ? certifications.items
      : certifications.items.filter((c) => c.category === selectedCategory);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewCert(null);
    };
    if (previewCert) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [previewCert]);

  return (
    <section id="certifications" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={certifications.eyebrow}
          title={certifications.title}
          accentWord={certifications.accentWord}
          description={certifications.description}
        />

        {/* Category Filters */}
        <RevealBlock className="mb-8 flex flex-wrap gap-2">
          {certifications.categories.map((category) => {
            const isSelected = selectedCategory === category;
            const count =
              category === "All"
                ? certifications.items.length
                : certifications.items.filter((c) => c.category === category).length;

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
                    layoutId="cert-filter-pill"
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

        {/* Certifications Grid */}
        <motion.div
          layout
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredCerts.map((cert) => (
              <motion.article
                key={cert.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="glass-card group flex flex-col justify-between overflow-hidden rounded-2xl p-4 transition duration-300 hover:-translate-y-1 hover:border-amber-400/35 sm:p-5"
              >
                <div>
                  {/* Certificate Thumbnail Preview */}
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    aria-label={`Preview ${cert.title} certificate`}
                    className="relative mb-4 block aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-slate-950 text-left focus-visible:outline-amber-400"
                  >
                    <Image
                      src={cert.previewImage}
                      alt={`${cert.title} certificate preview`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                      className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060913]/85 via-transparent to-transparent opacity-70 transition group-hover:opacity-90" />
                    <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full border border-white/20 bg-[#060913]/85 px-2.5 py-1 font-mono text-[10px] font-medium text-amber-300 backdrop-blur-md">
                      <Eye className="h-3 w-3" aria-hidden="true" />
                      <span>Preview</span>
                    </span>
                  </button>

                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] tracking-[0.12em] text-amber-400 uppercase">
                      {cert.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                      <Calendar className="h-3 w-3 text-sky-400" aria-hidden="true" />
                      {cert.issuedDate}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-base font-semibold leading-snug text-white sm:text-lg">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">{cert.issuer}</p>

                  {cert.highlight ? (
                    <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-sky-400/20 bg-sky-400/10 px-2.5 py-1 font-mono text-[11px] text-sky-200">
                      <Award className="h-3 w-3 text-sky-300" aria-hidden="true" />
                      <span>{cert.highlight}</span>
                    </div>
                  ) : null}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3.5">
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 text-xs font-semibold text-amber-200 transition hover:bg-amber-400/20"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View Certificate</span>
                  </button>

                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-sky-400/40"
                    >
                      <span>Verify</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : cert.credentialId ? (
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400">
                      <Hash className="h-3 w-3" aria-hidden="true" />
                      {cert.credentialId}
                    </span>
                  ) : null}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Certificate Preview Lightbox Modal */}
      <AnimatePresence>
        {previewCert ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card-gold relative w-full max-w-3xl overflow-hidden rounded-3xl p-5 sm:p-6"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-amber-400 uppercase">
                      {previewCert.tag}
                    </span>
                    <span className="text-slate-600">·</span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {previewCert.issuedDate}
                    </span>
                  </div>
                  <h3
                    id="certificate-modal-title"
                    className="mt-1 font-display text-lg font-semibold text-white sm:text-xl"
                  >
                    {previewCert.title}
                  </h3>
                  <p className="text-sm text-slate-400">{previewCert.issuer}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-slate-200 transition hover:border-amber-400/40 hover:text-amber-300"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative mt-4 aspect-[16/11] w-full overflow-hidden rounded-2xl border border-white/10 bg-white">
                <Image
                  src={previewCert.previewImage}
                  alt={`${previewCert.title} certificate from ${previewCert.issuer}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 760px"
                  className="object-contain"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  {previewCert.highlight ? (
                    <span className="rounded-lg border border-sky-400/25 bg-sky-400/10 px-2.5 py-1 font-mono text-sky-200">
                      {previewCert.highlight}
                    </span>
                  ) : null}
                  {previewCert.credentialId ? (
                    <span className="font-mono">
                      ID: {previewCert.credentialId}
                    </span>
                  ) : null}
                </div>

                {previewCert.credentialUrl ? (
                  <a
                    href={previewCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:brightness-105"
                  >
                    <span>Verify on Credly</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
