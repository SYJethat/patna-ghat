"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ChevronDown, Film, Globe, Landmark, Menu, Shield, X } from "lucide-react";
import NextLink from "next/link";
import { Link, usePathname, useRouter } from "@/i18n/routing";

interface SubLink {
  labelKey: string;
  href: string;
}

interface NavGroup {
  labelKey: string;
  href: string;
  children?: SubLink[];
}

const NAV_GROUPS: NavGroup[] = [
  { labelKey: "home", href: "/" },
  {
    labelKey: "about",
    href: "/about",
    children: [
      { labelKey: "aboutIntro", href: "/about#intro" },
      { labelKey: "aboutHistory", href: "/about#history" },
      { labelKey: "aboutGeography", href: "/about#demographics" },
      { labelKey: "aboutMap", href: "/about#map" },
    ],
  },
  {
    labelKey: "panchayat",
    href: "/panchayat",
    children: [
      { labelKey: "panchayatPradhan", href: "/panchayat#representatives" },
      { labelKey: "panchayatMembers", href: "/panchayat#members" },
      { labelKey: "panchayatSecretary", href: "/panchayat#representatives" },
      { labelKey: "panchayatSachivalaya", href: "/panchayat#sachivalaya" },
      { labelKey: "panchayatStructure", href: "/panchayat#structure" },
    ],
  },
  {
    labelKey: "development",
    href: "/development",
    children: [
      { labelKey: "devRoads", href: "/development?cat=ROADS" },
      { labelKey: "devWater", href: "/development?cat=WATER" },
      { labelKey: "devLights", href: "/development?cat=LIGHTS" },
      { labelKey: "devSanitation", href: "/development?cat=SANITATION" },
      { labelKey: "devOngoing", href: "/development?status=ONGOING" },
      { labelKey: "devCompleted", href: "/development?status=COMPLETED" },
    ],
  },
  {
    labelKey: "schemes",
    href: "/schemes",
    children: [
      { labelKey: "schemeAwas", href: "/schemes?cat=AWAS" },
      { labelKey: "schemeMgnrega", href: "/schemes?cat=MGNREGA" },
      { labelKey: "schemePension", href: "/schemes?cat=PENSION" },
      { labelKey: "schemeOther", href: "/schemes?cat=OTHER" },
    ],
  },
  {
    labelKey: "meetings",
    href: "/meetings",
    children: [
      { labelKey: "meetingsUpcoming", href: "/meetings#upcoming" },
      { labelKey: "meetingsAgenda", href: "/meetings#agenda" },
      { labelKey: "meetingsProceedings", href: "/meetings#proceedings" },
      { labelKey: "noticesOfficial", href: "/meetings#notices" },
    ],
  },
  {
    labelKey: "gallery",
    href: "/gallery",
    children: [
      { labelKey: "galleryPhotos", href: "/gallery?type=IMAGE" },
      { labelKey: "galleryVideos", href: "/gallery?type=YOUTUBE" },
      { labelKey: "galleryFestivals", href: "/gallery?cat=festivals" },
      { labelKey: "galleryWorks", href: "/gallery?cat=development-works" },
    ],
  },
  {
    labelKey: "education",
    href: "/education",
    children: [
      { labelKey: "eduPrimary", href: "/education#schools" },
      { labelKey: "eduSecondary", href: "/education#schools" },
      { labelKey: "eduFacilities", href: "/education#facilities" },
    ],
  },
  { labelKey: "temples", href: "/temples" },
  {
    labelKey: "services",
    href: "/citizen-services",
    children: [
      { labelKey: "serviceComplaint", href: "/citizen-services#complaint" },
      { labelKey: "serviceSuggestion", href: "/citizen-services#complaint" },
      { labelKey: "serviceContacts", href: "/citizen-services#contacts" },
      { labelKey: "serviceEmergency", href: "/citizen-services#emergency" },
    ],
  },
  { labelKey: "links", href: "/important-links" },
  { labelKey: "contact", href: "/contact" },
];

export function MainNavbar() {
  const tNav = useTranslations("nav");
  const tSite = useTranslations("site");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isStoneView = pathname === "/stone-view";

  const switchLocale = (targetLocale: "hi" | "en") => {
    router.replace(pathname, { locale: targetLocale });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-red-900/15 bg-white shadow-xs">
      {/* 1. Top Government Info Bar */}
      <div className="bg-[#7F1D1D] text-[11px] text-orange-50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="font-medium text-[#F59E0B]">{tSite("govBar")}</span>
            <span className="hidden text-orange-700 sm:inline">|</span>
            <span className="hidden font-mono text-[10px] text-orange-100 sm:inline">
              {tSite("lgdBadge")}
            </span>
          </div>
          <div className="flex items-center gap-3">
            {/* Language Switcher: हिन्दी | English */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center gap-1 rounded-full bg-red-950/60 px-2 py-0.5 text-[11px]"
            >
              <Globe className="h-3 w-3 text-[#F59E0B]" />
              <button
                type="button"
                onClick={() => switchLocale("hi")}
                className={`rounded-full px-2 py-0.5 font-semibold transition ${
                  locale === "hi"
                    ? "bg-[#F59E0B] text-stone-950"
                    : "text-orange-100 hover:text-white"
                }`}
              >
                हिन्दी
              </button>
              <span className="text-orange-500">|</span>
              <button
                type="button"
                onClick={() => switchLocale("en")}
                className={`rounded-full px-2 py-0.5 font-semibold transition ${
                  locale === "en"
                    ? "bg-[#F59E0B] text-stone-950"
                    : "text-orange-100 hover:text-white"
                }`}
              >
                English
              </button>
            </div>

            <NextLink
              href="/admin"
              className="inline-flex items-center gap-1 rounded bg-white/10 px-2.5 py-0.5 font-medium text-white transition hover:bg-[#F59E0B] hover:text-stone-950"
            >
              <Shield className="h-3 w-3" />
              {tSite("adminPanel")}
            </NextLink>
          </div>
        </div>
      </div>

      {/* 2. Header Identity Bar */}
      <div className="border-b border-stone-200 bg-[#FFFBF5]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#C2410C]/30 bg-white text-[#7F1D1D] shadow-2xs">
              <Landmark className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-base font-bold tracking-tight text-[#7F1D1D] sm:text-xl">
                  {tSite("title")}
                </span>
                <span className="hidden rounded-full border border-[#F59E0B]/40 bg-amber-50 px-2.5 py-0.5 text-[10px] font-semibold text-amber-900 sm:inline-block">
                  {tSite("officialPortal")}
                </span>
              </div>
              <p className="text-xs font-medium text-stone-600">{tSite("subtitle")}</p>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href={isStoneView ? "/" : "/stone-view"}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold shadow-2xs transition ${
                isStoneView
                  ? "bg-[#7F1D1D] text-white hover:bg-red-950"
                  : "bg-[#C2410C] text-white hover:bg-[#7F1D1D]"
              }`}
            >
              <Film className="h-3.5 w-3.5 text-[#F59E0B]" />
              <span>
                {isStoneView
                  ? locale === "hi"
                    ? "मुख्य पोर्टल"
                    : "Back to Portal"
                  : locale === "hi"
                    ? "स्टोरी व्यू"
                    : "Stone View"}
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex items-center justify-center rounded-lg border border-stone-300 bg-white p-2 text-stone-800 hover:bg-stone-100 lg:hidden"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* 3. Desktop Dropdown Navigation */}
      <nav aria-label="Main Navigation" className="hidden bg-[#C2410C] text-white lg:block">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center px-4 sm:px-6 lg:px-8">
          {NAV_GROUPS.map((group) => (
            <div key={group.labelKey} className="group relative">
              <Link
                href={group.href}
                className="inline-flex items-center gap-1 px-2.5 py-2.5 text-xs font-bold text-orange-50 transition hover:bg-[#7F1D1D] hover:text-[#F59E0B]"
              >
                <span>{tNav(group.labelKey)}</span>
                {group.children && <ChevronDown className="h-3 w-3 opacity-85" />}
              </Link>

              {group.children && (
                <div className="invisible absolute top-full left-0 z-50 min-w-52 rounded-b-lg border border-stone-200 bg-white py-1.5 text-stone-800 opacity-0 shadow-lg transition-all duration-150 group-hover:visible group-hover:opacity-100">
                  {group.children.map((sub) => (
                    <Link
                      key={sub.labelKey}
                      href={sub.href}
                      className="block px-4 py-2 text-xs font-bold text-stone-700 transition hover:bg-orange-50 hover:text-[#7F1D1D]"
                    >
                      {tNav(sub.labelKey)}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[75vh] overflow-y-auto border-b border-stone-200 bg-white px-4 py-4 shadow-md lg:hidden">
          <div className="space-y-2">
            {NAV_GROUPS.map((group) => (
              <div key={group.labelKey} className="rounded-lg border border-stone-200 bg-[#FFFBF5] p-2.5">
                <Link
                  href={group.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-sm font-bold text-[#7F1D1D]"
                >
                  {tNav(group.labelKey)}
                </Link>
                {group.children && (
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {group.children.map((sub) => (
                      <Link
                        key={sub.labelKey}
                        href={sub.href}
                        onClick={() => setMobileOpen(false)}
                        className="rounded border border-stone-200 bg-white px-2.5 py-1 text-[11px] font-bold text-stone-700"
                      >
                        {tNav(sub.labelKey)}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
