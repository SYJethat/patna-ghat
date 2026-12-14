"use client";

import { Calendar, ChevronLeft, ChevronRight, Newspaper } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { Link } from "@/i18n/routing";
import type { MeetingRecord, NoticeRecord } from "@/services/portal.service";

interface NoticesAndMeetingsSpotlightProps {
  notices: NoticeRecord[];
  meetings: MeetingRecord[];
}

type CategoryFilter = "ALL" | "UPCOMING" | "COMPLETED" | "NOTICE" | "ANNOUNCEMENT";

interface SpotlightItem {
  id: string;
  filterKey: Exclude<CategoryFilter, "ALL">;
  tagHi: string;
  tagEn: string;
  titleHi: string;
  titleEn: string;
  descHi: string;
  descEn: string;
  date: string;
  image: string;
  isNew: boolean;
}

const FALLBACK_IMAGES = [
  "/images/gram-sachivalaya-patna.jpg",
  "/images/IFFCO Cooperative Fertilizer Shop Meeting.png",
  "/images/ugrasen-setu-bridge-sh72.png",
  "/images/composite-school-patna-gate-1.png",
];

export function NoticesAndMeetingsSpotlight({
  notices,
  meetings,
}: NoticesAndMeetingsSpotlightProps) {
  const locale = useLocale();
  const isHi = locale === "hi";
  const tHome = useTranslations("home");
  const [filter, setFilter] = useState<CategoryFilter>("ALL");
  const [activeIdx, setActiveIdx] = useState(0);

  const allItems: SpotlightItem[] = [
    ...notices.map((n, i) => ({
      id: n.id,
      filterKey: (n.category === "ANNOUNCEMENT" ? "ANNOUNCEMENT" : "NOTICE") as Exclude<
        CategoryFilter,
        "ALL"
      >,
      tagHi: n.category === "ANNOUNCEMENT" ? "घोषणा" : "ताज़ा नोटिस",
      tagEn: n.category === "ANNOUNCEMENT" ? "ANNOUNCEMENT" : "NOTICE",
      titleHi: n.titleHi,
      titleEn: n.titleEn,
      descHi: n.descriptionHi,
      descEn: n.descriptionEn,
      date: n.publishedAt,
      image: FALLBACK_IMAGES[i % FALLBACK_IMAGES.length],
      isNew: i === 0,
    })),
    ...meetings.map((m, i) => ({
      id: m.id,
      filterKey: (m.status === "COMPLETED" ? "COMPLETED" : "UPCOMING") as Exclude<
        CategoryFilter,
        "ALL"
      >,
      tagHi: m.status === "COMPLETED" ? "पिछली बैठक" : "आगामी बैठक",
      tagEn: m.status === "COMPLETED" ? "PAST MEETING" : "UPCOMING MEETING",
      titleHi: m.titleHi,
      titleEn: m.titleEn,
      descHi: `${m.agendaHi} · स्थान: ${m.venueHi}`,
      descEn: `${m.agendaEn} · Venue: ${m.venueEn}`,
      date: m.meetingDate.slice(0, 10),
      image: FALLBACK_IMAGES[(i + 1) % FALLBACK_IMAGES.length],
      isNew: m.status === "UPCOMING",
    })),
  ];

  const items =
    filter === "ALL" ? allItems : allItems.filter((item) => item.filterKey === filter);
  const safeIdx = items.length > 0 ? activeIdx % items.length : 0;
  const active = items[safeIdx];

  const prev = () => {
    if (items.length <= 1) return;
    setActiveIdx((i) => (i - 1 + items.length) % items.length);
  };
  const next = () => {
    if (items.length <= 1) return;
    setActiveIdx((i) => (i + 1) % items.length);
  };

  return (
    <section className="border-b border-orange-200 bg-white py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Left-Aligned Header + View All + Category Filter Tabs */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 text-2xl font-bold text-[#7F1D1D] sm:text-3xl">
              <Newspaper className="h-6 w-6 text-[#C2410C]" />
              <h2>
                {isHi
                  ? "ताज़ा नोटिस, घोषणाएं एवं पंचायत बैठकें"
                  : "Latest Notices, Announcements & Meetings"}
              </h2>
            </div>
            <p className="mt-1.5 text-xs text-stone-600 sm:text-sm">
              {isHi
                ? "ग्राम पंचायत पटना की ताज़ा सूचनाएं, आगामी एवं पिछली ग्राम सभा बैठकें।"
                : "Official notices, announcements, and upcoming/past Gram Sabha meetings."}
            </p>
          </div>

          <Link
            href="/meetings"
            className="shrink-0 text-xs font-bold text-[#C2410C] hover:underline"
          >
            {tHome("viewAll")} →
          </Link>
        </div>

        {/* Category-wise Filter Tabs (Left-Aligned) */}
        <div className="mt-5 flex flex-wrap justify-start gap-2">
          {[
            { id: "ALL", hi: "सभी", en: "All" },
            { id: "NOTICE", hi: "ताज़ा नोटिस", en: "Notices" },
            { id: "ANNOUNCEMENT", hi: "घोषणाएं", en: "Announcements" },
            { id: "UPCOMING", hi: "आगामी बैठकें", en: "Upcoming Meetings" },
            { id: "COMPLETED", hi: "पिछली बैठकें", en: "Past Meetings" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilter(tab.id as CategoryFilter);
                setActiveIdx(0);
              }}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                filter === tab.id
                  ? "bg-[#7F1D1D] text-white shadow-2xs"
                  : "border border-orange-200 bg-[#FFFBF5] text-stone-700 hover:bg-orange-50 hover:text-[#7F1D1D]"
              }`}
            >
              {isHi ? tab.hi : tab.en}
            </button>
          ))}
        </div>

        {!active ? (
          <div className="mt-8 rounded-2xl border border-orange-200 bg-[#FFFBF5] p-8 text-center text-xs font-medium text-stone-600">
            {isHi
              ? "इस श्रेणी में अभी कोई प्रविष्टि उपलब्ध नहीं है।"
              : "No entries available in this category yet."}
          </div>
        ) : (
          <div className="mt-8 grid items-start gap-6 lg:grid-cols-12">
            {/* Left: Sticky Featured Photo Spotlight */}
            <div className="relative min-h-[340px] overflow-hidden rounded-2xl border border-orange-200 bg-stone-900 shadow-md lg:sticky lg:top-28 lg:col-span-7">
              <img
                src={active.image}
                alt={isHi ? active.titleHi : active.titleEn}
                className="h-full w-full object-cover transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous item"
                    className="absolute top-1/2 left-3 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#7F1D1D] shadow-md transition hover:bg-[#F59E0B] hover:text-red-950"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next item"
                    className="absolute top-1/2 right-3 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#7F1D1D] shadow-md transition hover:bg-[#F59E0B] hover:text-red-950"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}

              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <span className="inline-block rounded-full bg-[#F59E0B] px-2.5 py-0.5 text-[10px] font-bold text-red-950 uppercase">
                  {isHi ? active.tagHi : active.tagEn}
                </span>
                <h3 className="mt-2 text-xl font-bold leading-snug sm:text-2xl">
                  {isHi ? active.titleHi : active.titleEn}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-stone-100 sm:text-sm">
                  {isHi ? active.descHi : active.descEn}
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-orange-200">
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    <Calendar className="h-3.5 w-3.5 text-[#F59E0B]" />
                    {active.date}
                  </span>
                  <Link
                    href="/meetings"
                    className="font-bold text-[#F59E0B] hover:underline"
                  >
                    {tHome("viewAll")} →
                  </Link>
                </div>
              </div>
            </div>

            {/* Right: Interactive List */}
            <div className="flex flex-col justify-between gap-3 lg:col-span-5">
              <div className="space-y-3">
                {items.slice(0, 4).map((item, i) => {
                  const isSelected = i === safeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIdx(i)}
                      className={`flex w-full items-center gap-3.5 rounded-xl border p-3 text-left transition ${
                        isSelected
                          ? "border-[#7F1D1D] bg-[#7F1D1D] text-white shadow-md"
                          : "border-orange-200 bg-[#FFFBF5] text-stone-900 hover:border-[#C2410C] hover:bg-orange-50"
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={isHi ? item.titleHi : item.titleEn}
                        className="h-14 w-20 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-[10px] font-bold tracking-wider uppercase ${
                              isSelected ? "text-[#F59E0B]" : "text-[#C2410C]"
                            }`}
                          >
                            {isHi ? item.tagHi : item.tagEn}
                          </span>
                          {item.isNew && (
                            <span
                              className={`rounded px-1.5 py-0.5 text-[9px] font-bold uppercase ${
                                isSelected
                                  ? "bg-white text-[#7F1D1D]"
                                  : "bg-orange-100 text-[#7F1D1D]"
                              }`}
                            >
                              NEW
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 line-clamp-1 text-xs font-bold sm:text-sm">
                          {isHi ? item.titleHi : item.titleEn}
                        </p>
                        <p
                          className={`mt-0.5 line-clamp-1 text-[11px] ${
                            isSelected ? "text-orange-100" : "text-stone-600"
                          }`}
                        >
                          {isHi ? item.descHi : item.descEn}
                        </p>
                        <p
                          className={`mt-1 flex items-center gap-1 font-mono text-[10px] ${
                            isSelected ? "text-orange-200" : "text-stone-500"
                          }`}
                        >
                          <Calendar className="h-3 w-3" />
                          {item.date}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="text-right">
                <Link
                  href="/meetings"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#C2410C] hover:underline"
                >
                  {tHome("viewAll")} →
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
