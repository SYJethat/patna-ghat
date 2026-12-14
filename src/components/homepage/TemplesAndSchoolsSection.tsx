"use client";

import { motion } from "framer-motion";
import { GraduationCap, Landmark, MapPin, Sparkles } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { Link } from "@/i18n/routing";
import type { SchoolRecord, TempleRecord } from "@/services/portal.service";

interface TemplesAndSchoolsSectionProps {
  temples: TempleRecord[];
  schools: SchoolRecord[];
}

export function TemplesAndSchoolsSection({
  temples,
  schools,
}: TemplesAndSchoolsSectionProps) {
  const locale = useLocale();
  const isHi = locale === "hi";
  const tHome = useTranslations("home");
  const [filter, setFilter] = useState<"ALL" | "TEMPLES" | "SCHOOLS">("ALL");

  const showTemples = filter === "ALL" || filter === "TEMPLES";
  const showSchools = filter === "ALL" || filter === "SCHOOLS";

  return (
    <section className="border-b border-orange-200 bg-white py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Unified Section Header + Interactive Filter */}
        <div className="flex flex-col justify-between gap-4 border-b border-orange-100 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-[#C2410C] uppercase">
              {isHi ? "आस्था, संस्कृति एवं शिक्षा" : "FAITH, HERITAGE & EDUCATION"}
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#7F1D1D] sm:text-3xl">
              {isHi
                ? "मंदिर, धार्मिक स्थल एवं विद्यालय"
                : "Temples, Religious Places & Schools"}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: "ALL", hi: "सभी देखें", en: "All" },
              { id: "TEMPLES", hi: "मंदिर", en: "Temples" },
              { id: "SCHOOLS", hi: "विद्यालय", en: "Schools" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as typeof filter)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  filter === tab.id
                    ? "bg-[#7F1D1D] text-white"
                    : "border border-orange-200 bg-[#FFFBF5] text-stone-700 hover:bg-orange-50 hover:text-[#7F1D1D]"
                }`}
              >
                {isHi ? tab.hi : tab.en}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`mt-8 ${
            showTemples && showSchools ? "grid gap-10 lg:grid-cols-2" : ""
          }`}
        >
          {/* Temples Block (Cardless Editorial Rows) */}
          {showTemples && (
            <div>
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-lg font-bold text-[#7F1D1D]">
                  <Landmark className="h-5 w-5 text-[#F59E0B]" />
                  {tHome("templesTitle")}
                </h3>
                <Link
                  href="/temples"
                  className="text-xs font-bold text-[#C2410C] hover:underline"
                >
                  {tHome("viewAll")} →
                </Link>
              </div>

              <div className="mt-4 divide-y divide-orange-200/70">
                {temples.map((t, idx) => (
                  <motion.div
                    key={t.id}
                    initial={{ opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="group flex flex-col gap-4 py-5 sm:flex-row sm:items-center"
                  >
                    {t.photoUrl && (
                      <div className="h-40 w-full shrink-0 overflow-hidden rounded-xl bg-stone-100 sm:h-28 sm:w-44">
                        <img
                          src={t.photoUrl}
                          alt={isHi ? t.nameHi : t.nameEn}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <div className="flex-1">
                      <p className="flex items-center gap-1 text-xs font-bold text-[#C2410C]">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        {isHi ? t.locationHi : t.locationEn}
                      </p>
                      <h4 className="mt-1 text-base font-bold text-stone-900">
                        {isHi ? t.nameHi : t.nameEn}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-stone-600">
                        {isHi ? t.descriptionHi : t.descriptionEn}
                      </p>
                      <p className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#7F1D1D]">
                        <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" />
                        <span>{isHi ? t.festivalsHi : t.festivalsEn}</span>
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Schools Block (Cardless Editorial Rows) */}
          {showSchools && (
            <div className={showTemples ? "lg:border-l lg:border-orange-200/70 lg:pl-10" : ""}>
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-lg font-bold text-[#7F1D1D]">
                  <GraduationCap className="h-5 w-5 text-[#F59E0B]" />
                  {tHome("schoolsTitle")}
                </h3>
                <Link
                  href="/education"
                  className="text-xs font-bold text-[#C2410C] hover:underline"
                >
                  {tHome("viewAll")} →
                </Link>
              </div>

              <div className="mt-4 divide-y divide-orange-200/70">
                {schools.map((sch, idx) => (
                  <motion.div
                    key={sch.id}
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="group flex flex-col gap-4 py-5 sm:flex-row sm:items-center"
                  >
                    {sch.photoUrl && (
                      <div className="h-40 w-full shrink-0 overflow-hidden rounded-xl bg-stone-100 sm:h-28 sm:w-44">
                        <img
                          src={sch.photoUrl}
                          alt={isHi ? sch.nameHi : sch.nameEn}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-bold tracking-wider text-[#C2410C] uppercase">
                          {sch.level}
                        </span>
                        <span className="text-stone-300">·</span>
                        <span className="text-[11px] font-semibold text-stone-500">
                          {sch.sourceLabel}
                        </span>
                      </div>
                      <h4 className="mt-1 text-base font-bold text-stone-900">
                        {isHi ? sch.nameHi : sch.nameEn}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-stone-600">
                        {isHi ? sch.descriptionHi : sch.descriptionEn}
                      </p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">
                        <span className="font-semibold text-[#7F1D1D]">
                          {isHi ? "सुविधाएं:" : "Facilities:"}{" "}
                          <span className="font-normal text-stone-700">
                            {isHi ? sch.facilitiesHi : sch.facilitiesEn}
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1 text-stone-500">
                          <MapPin className="h-3 w-3 shrink-0 text-[#C2410C]" />
                          {isHi ? sch.addressHi : sch.addressEn}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
