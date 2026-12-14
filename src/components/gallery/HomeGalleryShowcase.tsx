"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { Link } from "@/i18n/routing";
import type { GalleryMediaRecord } from "@/services/portal.service";

interface HomeGalleryShowcaseProps {
  categories: { slug: string; nameHi: string; nameEn: string }[];
  media: GalleryMediaRecord[];
}

export function HomeGalleryShowcase({ categories, media }: HomeGalleryShowcaseProps) {
  const locale = useLocale();
  const isHi = locale === "hi";
  const tHome = useTranslations("home");
  const tCommon = useTranslations("common");
  const [selectedCat, setSelectedCat] = useState("ALL");
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<GalleryMediaRecord | null>(null);

  const filtered =
    selectedCat === "ALL" ? media : media.filter((m) => m.categorySlug === selectedCat);
  const items = filtered.length > 0 ? filtered : media;
  const n = items.length;
  const safeIdx = ((activeIdx % n) + n) % n;

  const prev = () => setActiveIdx((i) => (i - 1 + n) % n);
  const next = () => setActiveIdx((i) => (i + 1) % n);

  const getOffset = (i: number) => {
    let diff = i - safeIdx;
    if (diff > n / 2) diff -= n;
    if (diff < -n / 2) diff += n;
    return diff;
  };

  return (
    <section className="relative overflow-hidden border-b border-orange-200 bg-gradient-to-b from-[#FFFBF5] via-orange-50/50 to-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#C2410C] uppercase">
              {isHi ? "ग्राम पंचायत पटना" : "GRAM PANCHAYAT PATNA"}
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#7F1D1D] sm:text-3xl">
              {tHome("galleryTitle")}
            </h2>
          </div>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#C2410C] px-5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#7F1D1D]"
          >
            {tHome("viewAll")} →
          </Link>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-6 flex flex-wrap justify-center gap-2 sm:justify-start">
          <button
            type="button"
            onClick={() => {
              setSelectedCat("ALL");
              setActiveIdx(0);
            }}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              selectedCat === "ALL"
                ? "bg-[#7F1D1D] text-white shadow-2xs"
                : "border border-orange-200 bg-white text-stone-700 hover:bg-orange-50 hover:text-[#7F1D1D]"
            }`}
          >
            {tCommon("all")}
          </button>
          {categories.slice(0, 6).map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => {
                setSelectedCat(cat.slug);
                setActiveIdx(0);
              }}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                selectedCat === cat.slug
                  ? "bg-[#7F1D1D] text-white shadow-2xs"
                  : "border border-orange-200 bg-white text-stone-700 hover:bg-orange-50 hover:text-[#7F1D1D]"
              }`}
            >
              {isHi ? cat.nameHi : cat.nameEn}
            </button>
          ))}
        </div>

        {/* 3D Coverflow Stage */}
        <div className="relative mt-10 flex h-[300px] items-center justify-center sm:h-[400px]">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="absolute left-1 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-orange-200 bg-white/95 text-[#7F1D1D] shadow-md transition hover:border-[#C2410C] hover:bg-[#C2410C] hover:text-white sm:left-4"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="relative flex h-full w-full items-center justify-center [perspective:1200px]">
            {items.map((item, i) => {
              const offset = getOffset(i);
              const abs = Math.abs(offset);
              if (abs > 2) return null;

              const isCenter = offset === 0;
              const thumb =
                item.mediaType === "IMAGE"
                  ? item.url
                  : item.thumbnailUrl || "/images/ugrasen-setu-rapti-river-span.png";
              const caption = isHi ? item.captionHi : item.captionEn;

              const translateX = offset * 340;
              const scale = isCenter ? 1 : abs === 1 ? 0.82 : 0.66;
              const rotateY = offset * -14;
              const opacity = isCenter ? 1 : abs === 1 ? 0.6 : 0.25;
              const zIndex = 20 - abs * 5;

              return (
                <motion.div
                  key={item.id}
                  animate={{
                    x: translateX,
                    scale,
                    rotateY,
                    opacity,
                    zIndex,
                  }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => (isCenter ? setLightboxItem(item) : setActiveIdx(i))}
                  className={`absolute h-[240px] w-[320px] cursor-pointer overflow-hidden rounded-2xl border bg-stone-950 shadow-xl sm:h-[360px] sm:w-[560px] ${
                    isCenter
                      ? "border-2 border-[#F59E0B] ring-2 ring-[#F59E0B]/30"
                      : "border-orange-200"
                  }`}
                >
                  <img src={thumb} alt={caption} className="h-full w-full object-contain" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />

                  {item.mediaType !== "IMAGE" && (
                    <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#F59E0B] text-red-950 shadow-lg">
                      <Play className="h-5 w-5 fill-current" />
                    </div>
                  )}

                  {isCenter && (
                    <div className="absolute inset-x-0 bottom-0 p-5 text-center">
                      <span className="inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#F59E0B] uppercase backdrop-blur-xs">
                        #{item.categorySlug}
                      </span>
                      <h3 className="mt-2 line-clamp-2 text-base font-bold text-white sm:text-lg">
                        {caption}
                      </h3>
                      <p className="mt-1 text-[11px] text-stone-300">{item.uploadedAt}</p>
                      <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-[#F59E0B] px-4 py-1.5 text-[11px] font-bold text-red-950">
                        {isHi ? "बड़ा देखें →" : "VIEW FULL →"}
                      </span>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="absolute right-1 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-orange-200 bg-white/95 text-[#7F1D1D] shadow-md transition hover:border-[#C2410C] hover:bg-[#C2410C] hover:text-white sm:right-4"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Dots */}
        <div className="mt-4 flex items-center justify-center gap-1.5">
          {items.slice(0, 10).map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIdx(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                safeIdx === i ? "w-7 bg-[#C2410C]" : "w-2 bg-orange-200 hover:bg-orange-400"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4">
          <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-stone-950 text-white shadow-2xl">
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close"
              className="absolute top-3 right-3 z-10 rounded-full bg-black/70 p-2 text-white hover:bg-[#F59E0B] hover:text-red-950"
            >
              <X className="h-5 w-5" />
            </button>
            {lightboxItem.mediaType === "IMAGE" ? (
              <img
                src={lightboxItem.url}
                alt={isHi ? lightboxItem.captionHi : lightboxItem.captionEn}
                className="max-h-[75vh] w-full object-contain"
              />
            ) : (
              <div className="aspect-video w-full">
                <iframe
                  src={lightboxItem.url}
                  title={lightboxItem.captionEn}
                  className="h-full w-full"
                  allowFullScreen
                />
              </div>
            )}
            <div className="border-t border-stone-800 px-5 py-3 text-xs">
              <p className="font-semibold">
                {isHi ? lightboxItem.captionHi : lightboxItem.captionEn}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
