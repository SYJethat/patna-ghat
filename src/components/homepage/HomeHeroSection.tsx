"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import MorphGallery, { type MorphItem } from "@/components/ui/morph-gallery";
import { Link } from "@/i18n/routing";

interface HeroSlideMeta extends MorphItem {
  id: string;
  titleHi: string;
  titleEn: string;
}

const HERO_SLIDES: HeroSlideMeta[] = [
  {
    id: "sachivalaya",
    src: "/images/gram-sachivalaya-patna.jpg",
    alt: "Panchayat Bhawan (Gram Sachivalaya), Patna",
    titleHi: "पंचायत भवन (ग्राम सचिवालय), पटना",
    titleEn: "Panchayat Bhawan (Gram Sachivalaya), Patna",
  },
  {
    id: "ugrasen-setu",
    src: "/images/ugrasen-setu-bridge-sh72.png",
    alt: "Ugrasen Setu Bridge (Patna Ghat), SH-72 / NH-227A",
    titleHi: "उग्रसेन सेतु (पटना घाट पुल), SH-72 / NH-227A",
    titleEn: "Ugrasen Setu Bridge (Patna Ghat), SH-72 / NH-227A",
  },
  {
    id: "police-outpost",
    src: "/images/Adarsh Police Outpost, Patna.png",
    alt: "Adarsh Police Outpost, Patna Ghat",
    titleHi: "आदर्श पुलिस चौकी, पटना घाट",
    titleEn: "Adarsh Police Outpost, Patna Ghat",
  },
  {
    id: "composite-school",
    src: "/images/composite-school-patna-gate-1.png",
    alt: "Composite School, Gram Patna",
    titleHi: "कंपोजिट विद्यालय, ग्राम पटना",
    titleEn: "Composite School, Gram Patna",
  },
  {
    id: "iffco-meeting",
    src: "/images/IFFCO Cooperative Fertilizer Shop Meeting.png",
    alt: "IFFCO Cooperative Fertilizer Shop Meeting, Patna",
    titleHi: "इफको साधन सहकारी समिति, पटना",
    titleEn: "IFFCO Cooperative Fertilizer Shop Meeting, Patna",
  },
  {
    id: "patna-ghat-view",
    src: "/images/patna-ghat-view-3.png",
    alt: "Patna Ghat & Rapti Riverfront",
    titleHi: "पटना घाट एवं राप्ती नदी तट",
    titleEn: "Patna Ghat & Rapti Riverfront",
  },
  {
    id: "water-tank",
    src: "/images/riverfront-water-tank.png",
    alt: "Riverfront Water Tank, Patna",
    titleHi: "नदी तट जल टंकी, पटना",
    titleEn: "Riverfront Water Tank, Patna",
  },
  {
    id: "school-mandir",
    src: "/images/school-mandir.png",
    alt: "Patna Mandir & School Campus",
    titleHi: "पटना मंदिर एवं विद्यालय परिसर",
    titleEn: "Patna Mandir & School Campus",
  },
  {
    id: "welcome-patna",
    src: "/images/welcome-patna.png",
    alt: "Welcome to Gram Panchayat Patna",
    titleHi: "ग्राम पंचायत पटना में आपका स्वागत है",
    titleEn: "Welcome to Gram Panchayat Patna",
  },
  {
    id: "welcome-patna-east",
    src: "/images/welcome-patna-east.png",
    alt: "Patna Ghat East Approach",
    titleHi: "पटना घाट पूर्वी प्रवेश मार्ग",
    titleEn: "Patna Ghat East Approach",
  },
];

export function HomeHeroSection() {
  const tHome = useTranslations("home");
  const locale = useLocale();
  const [activeIdx, setActiveIdx] = useState(0);
  const current = HERO_SLIDES[activeIdx] ?? HERO_SLIDES[0];

  return (
    <div className="relative w-full overflow-hidden bg-stone-950">
      <MorphGallery
        items={HERO_SLIDES}
        height="90vh"
        duration={1400}
        noiseScale={3.5}
        edge={0.15}
        drift={0.45}
        autoplay={5000}
        arrows
        thumbnails
        index={activeIdx}
        onIndexChange={setActiveIdx}
        className="min-h-[500px]"
      />

      {/* Bilingual Cardless Overlay Text (positioned cleanly above thumbnail strip) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-24 z-20 mx-auto max-w-7xl px-4 sm:bottom-28 sm:px-6 lg:px-8">
        <div className="max-w-3xl text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.95),0_1px_4px_rgba(0,0,0,1)]">
          <span className="inline-block rounded-full bg-[#F59E0B] px-3 py-1 text-[11px] font-bold text-stone-950 [text-shadow:none]">
            {tHome("welcomeBadge")}
          </span>
          <h1 className="mt-2.5 text-2xl font-bold tracking-tight sm:text-4xl">
            {locale === "hi" ? current.titleHi : current.titleEn}
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-stone-100 sm:text-sm">
            {tHome("heroDesc")}
          </p>
          <div className="pointer-events-auto mt-4 flex flex-wrap gap-3">
            <Link
              href="/citizen-services"
              className="rounded-lg bg-[#C2410C] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#7F1D1D]"
            >
              {tHome("exploreServices")}
            </Link>
            <Link
              href="/meetings"
              className="rounded-lg border border-white/40 bg-black/45 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white hover:text-stone-900"
            >
              {tHome("viewMeetings")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
