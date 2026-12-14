"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, ExternalLink, HeartHandshake, Home, Sparkles } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { Link } from "@/i18n/routing";
import type { SchemeRecord } from "@/services/portal.service";

interface SchemesShowcaseSectionProps {
  schemes: SchemeRecord[];
}

const SCHEME_ICONS = [Home, Briefcase, HeartHandshake, Sparkles];

export function SchemesShowcaseSection({ schemes }: SchemesShowcaseSectionProps) {
  const locale = useLocale();
  const isHi = locale === "hi";
  const tHome = useTranslations("home");
  const tCommon = useTranslations("common");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section className="border-b border-orange-200 bg-[#FFFBF5] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-[#C2410C] uppercase">
              {isHi ? "सरकारी योजनाएं एवं जनसेवा" : "GOVERNMENT WELFARE SCHEMES"}
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#7F1D1D] sm:text-3xl">
              {tHome("schemesTitle")}
            </h2>
          </div>
          <Link href="/schemes" className="text-xs font-bold text-[#C2410C] hover:underline">
            {tHome("viewAll")} →
          </Link>
        </div>

        {/* 4-Column Connected Card Grid with Hover-Reveal Description */}
        <div className="relative mt-10">
          {/* Subtle Horizontal Connector Line (Desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-10 left-10 hidden h-0.5 -translate-y-1/2 bg-orange-200 lg:block"
          />

          <div className="relative z-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {schemes.map((s, idx) => {
              const Icon = SCHEME_ICONS[idx % SCHEME_ICONS.length];
              const isHovered = hoveredId === s.id;
              return (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  onMouseEnter={() => setHoveredId(s.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => setHoveredId(isHovered ? null : s.id)}
                  className={`flex cursor-pointer flex-col items-center rounded-2xl border bg-white px-5 py-7 text-center transition-all duration-300 ${
                    isHovered
                      ? "-translate-y-1.5 border-[#C2410C] shadow-lg shadow-orange-200/60 ring-1 ring-[#F59E0B]/50"
                      : "border-orange-100 shadow-sm hover:border-orange-300"
                  }`}
                >
                  {/* Circular Top Icon */}
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full text-white shadow-xs transition-colors duration-300 ${
                      isHovered ? "bg-[#C2410C]" : "bg-[#7F1D1D]"
                    }`}
                  >
                    <Icon className="h-5 w-5 text-[#F59E0B]" />
                  </div>

                  {/* Numbered Title */}
                  <h3 className="mt-4 text-sm font-bold leading-snug text-stone-900 sm:text-base">
                    {idx + 1}. {isHi ? s.titleHi : s.titleEn}
                  </h3>

                  {/* Hover-Revealed Description & Details */}
                  <AnimatePresence initial={false}>
                    {isHovered ? (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="mt-3 w-full overflow-hidden text-xs leading-relaxed text-stone-600"
                      >
                        <p>{isHi ? s.descriptionHi : s.descriptionEn}</p>
                        <p className="mt-2 text-[11px] text-stone-700">
                          <strong className="text-[#7F1D1D]">
                            {isHi ? "पात्रता:" : "Eligibility:"}
                          </strong>{" "}
                          {isHi ? s.eligibilityHi : s.eligibilityEn}
                        </p>
                        <a
                          href={s.officialUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="mt-3 inline-flex items-center gap-1 rounded-full bg-[#C2410C] px-3.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#7F1D1D]"
                        >
                          {tCommon("officialWebsite")}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </motion.div>
                    ) : (
                      <p className="mt-2 text-[11px] font-medium text-stone-400">
                        {isHi ? "विवरण देखने के लिए होवर करें" : "Hover to view details"}
                      </p>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
