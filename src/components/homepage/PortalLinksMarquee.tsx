"use client";

import { ExternalLink } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

interface PortalLinkItem {
  id: string;
  titleHi: string;
  titleEn: string;
  descriptionHi: string;
  descriptionEn: string;
  url: string;
  logoUrl?: string;
}

interface PortalLinksMarqueeProps {
  links: PortalLinkItem[];
}

export function PortalLinksMarquee({ links }: PortalLinksMarqueeProps) {
  const locale = useLocale();
  const isHi = locale === "hi";
  const tHome = useTranslations("home");
  const tCommon = useTranslations("common");

  const doubled = [...links, ...links];

  return (
    <div className="mt-10">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-bold text-[#7F1D1D]">{tHome("linksTitle")}</h2>
          <p className="mt-1 text-xs text-stone-500">{tCommon("externalNotice")}</p>
        </div>
        <Link href="/important-links" className="text-xs font-bold text-[#C2410C] hover:underline">
          {tHome("viewAll")} →
        </Link>
      </div>

      {/* Cardless Infinite Smooth Marquee */}
      <div className="relative mt-6 overflow-hidden border-y border-orange-200/80 bg-[#FFFBF5]/70 py-5">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent" />

        <div className="animate-gp-marquee flex w-max items-center gap-10">
          {doubled.map((lnk, idx) => (
            <a
              key={`${lnk.id}-${idx}`}
              href={lnk.url}
              target="_blank"
              rel="noreferrer"
              className="group flex shrink-0 items-center gap-3 px-2 py-1 transition hover:opacity-90"
            >
              <img
                src={lnk.logoUrl || "/logos/upgov.svg"}
                alt={isHi ? lnk.titleHi : lnk.titleEn}
                className="h-10 w-10 shrink-0 rounded-xl object-contain shadow-2xs transition-transform duration-300 group-hover:scale-110"
              />
              <div className="whitespace-nowrap">
                <p className="flex items-center gap-1 text-sm font-bold text-[#7F1D1D] group-hover:text-[#C2410C]">
                  <span>{isHi ? lnk.titleHi : lnk.titleEn}</span>
                  <ExternalLink className="h-3 w-3 opacity-70" />
                </p>
                <p className="text-[11px] text-stone-500">
                  {isHi ? lnk.descriptionHi : lnk.descriptionEn}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
