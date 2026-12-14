"use client";

import { Play, Search, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import type { GalleryMediaRecord } from "@/services/portal.service";

interface GalleryClientProps {
  categories: { slug: string; nameHi: string; nameEn: string }[];
  media: GalleryMediaRecord[];
}

export function GalleryClient({ categories, media }: GalleryClientProps) {
  const locale = useLocale();
  const tCommon = useTranslations("common");
  const [selectedCat, setSelectedCat] = useState("ALL");
  const [query, setQuery] = useState("");
  const [lightboxItem, setLightboxItem] = useState<GalleryMediaRecord | null>(null);

  const filtered = media.filter((item) => {
    const matchCat = selectedCat === "ALL" || item.categorySlug === selectedCat;
    const caption = locale === "hi" ? item.captionHi : item.captionEn;
    const matchQuery = !query.trim() || caption.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <div>
      {/* Filters & Search */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCat("ALL")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              selectedCat === "ALL"
                ? "bg-[#7F1D1D] text-white"
                : "border border-stone-300 bg-white text-stone-700 hover:bg-stone-100"
            }`}
          >
            {tCommon("all")}
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setSelectedCat(cat.slug)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedCat === cat.slug
                  ? "bg-[#7F1D1D] text-white"
                  : "border border-stone-300 bg-white text-stone-700 hover:bg-stone-100"
              }`}
            >
              {locale === "hi" ? cat.nameHi : cat.nameEn}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tCommon("search")}
            className="w-full rounded-lg border border-stone-300 bg-white py-2 pr-3 pl-8 text-xs focus:border-[#C2410C] focus:outline-none"
          />
        </div>
      </div>

      {/* Grid */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((item) => {
          const caption = locale === "hi" ? item.captionHi : item.captionEn;
          const thumb =
            item.mediaType === "IMAGE"
              ? item.url
              : item.thumbnailUrl || "/images/ugrasen-setu-rapti-river-span.png";
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="group overflow-hidden rounded-xl border border-stone-200 bg-white text-left shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative h-48 w-full overflow-hidden bg-stone-100">
                <img
                  src={thumb}
                  alt={caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                {item.mediaType !== "IMAGE" && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/35">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F59E0B] text-stone-950 shadow-md">
                      <Play className="h-5 w-5 fill-current" />
                    </div>
                  </div>
                )}
              </div>
              <div className="p-3.5">
                <p className="line-clamp-2 text-xs font-semibold text-stone-900">{caption}</p>
                <p className="mt-1 text-[10px] text-stone-500">{item.uploadedAt}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4">
          <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-stone-950 text-white shadow-2xl">
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close"
              className="absolute top-3 right-3 z-10 rounded-full bg-black/70 p-2 text-white hover:bg-[#F59E0B] hover:text-stone-950"
            >
              <X className="h-5 w-5" />
            </button>

            {lightboxItem.mediaType === "IMAGE" ? (
              <img
                src={lightboxItem.url}
                alt={locale === "hi" ? lightboxItem.captionHi : lightboxItem.captionEn}
                className="max-h-[75vh] w-full object-contain"
              />
            ) : lightboxItem.mediaType === "YOUTUBE" ? (
              <div className="aspect-video w-full">
                <iframe
                  src={lightboxItem.url}
                  title={lightboxItem.captionEn}
                  className="h-full w-full"
                  allowFullScreen
                />
              </div>
            ) : (
              <video src={lightboxItem.url} controls autoPlay className="max-h-[75vh] w-full" />
            )}

            <div className="border-t border-stone-800 px-5 py-3 text-xs">
              <p className="font-semibold">
                {locale === "hi" ? lightboxItem.captionHi : lightboxItem.captionEn}
              </p>
              <p className="mt-0.5 text-stone-400">{lightboxItem.uploadedAt}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
