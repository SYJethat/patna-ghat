import { ExternalLink, Film, Landmark, MapPin, Menu, Search, Shield, X } from "lucide-react";
import { useState } from "react";
import { MERI_PANCHAYAT_META, OFFICIAL_PORTAL_INFO, STREET_VIEW_URL } from "@/data/patnaData";

export type PageView = "patna" | "stone" | "admin";

interface NavbarProps {
  activePage: PageView;
  onSelectPage: (page: PageView, sectionId?: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

const NAV_ITEMS = [
  { href: "#top", label: "होम" },
  { href: "#glance", label: "हमारे बारे में" },
  { href: "#panchayat-people", label: "पंचायत" },
  { href: "#development", label: "विकास कार्य" },
  { href: "#meetings-notices", label: "बैठक एवं नोटिस" },
  { href: "#gallery", label: "फोटो गैलरी" },
  { href: "#services", label: "वीडियो गैलरी" },
  { href: "#education", label: "शिक्षा" },
  { href: "#temples", label: "मंदिर" },
  { href: "#schemes", label: "सरकारी योजनाएं" },
  { href: "#external-links", label: "महत्वपूर्ण लिंक" },
  { href: "#contact-complaint", label: "संपर्क एवं शिकायत" },
];

export function Navbar({
  activePage,
  onSelectPage,
  searchQuery,
  onSearchChange,
}: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#top");

  const handleNav = (href: string) => {
    setOpen(false);
    setActiveHref(href);
    onSelectPage("patna", href);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 shadow-xs backdrop-blur-md">
      {/* Top Government-style Utility Strip */}
      <div className="border-b border-stone-200 bg-stone-900 text-[11px] text-stone-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="font-medium text-amber-300">
              उत्तर प्रदेश सरकार · Government of Uttar Pradesh
            </span>
            <span className="hidden text-stone-600 sm:inline">|</span>
            <a
              href="https://gorakhpur.nic.in/"
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1 text-stone-200 transition hover:text-amber-300 sm:inline-flex"
            >
              gorakhpur.nic.in
              <ExternalLink className="h-2.5 w-2.5" />
            </a>
            <span className="hidden text-stone-600 md:inline">|</span>
            <a
              href={MERI_PANCHAYAT_META.portalUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1 text-stone-200 transition hover:text-amber-300 md:inline-flex"
            >
              MeriPanchayat
              <ExternalLink className="h-2.5 w-2.5" />
            </a>
          </div>
          <div className="flex items-center gap-2.5">
            <a
              href={STREET_VIEW_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-amber-300 transition hover:text-amber-200"
            >
              <MapPin className="h-3 w-3" />
              <span className="hidden sm:inline">Street View 3D</span>
              <span className="sm:hidden">3D</span>
            </a>
            <span className="text-stone-600">|</span>
            <span className="font-mono text-[10px] text-stone-200">PIN 273402</span>
          </div>
        </div>
      </div>

      {/* Main Emblem + Search + Stone View Row */}
      <div className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => handleNav("#top")}
            className="flex items-center gap-3 text-left transition hover:opacity-90"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#74570c]/35 bg-gradient-to-br from-amber-50 to-amber-100/70 text-[#74570c] shadow-2xs">
              <Landmark className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-bold tracking-tight text-stone-900 sm:text-base">
                  {OFFICIAL_PORTAL_INFO.hindiTitle}
                </span>
                <span className="hidden rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#74570c] sm:inline-block">
                  GP {MERI_PANCHAYAT_META.gpLgdCode} · Official Website
                </span>
              </div>
              <span className="block text-[11px] font-medium text-stone-600 sm:text-xs">
                {OFFICIAL_PORTAL_INFO.hindiLocation} · {OFFICIAL_PORTAL_INFO.hindiPin}
              </span>
            </div>
          </button>

          {/* Search Input */}
          <div className="hidden max-w-sm flex-1 md:block">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  if (activePage !== "patna") onSelectPage("patna", "#map-3d");
                }}
                placeholder="Search places, census, NH-227A..."
                className="w-full rounded-lg border border-stone-300 bg-stone-50/70 py-2 pr-8 pl-8 text-xs text-stone-800 transition placeholder:text-stone-400 focus:border-[#74570c] focus:bg-white focus:ring-2 focus:ring-[#74570c]/15 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-stone-400 hover:bg-stone-200 hover:text-stone-700"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onSelectPage(activePage === "admin" ? "patna" : "admin");
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                activePage === "admin"
                  ? "border-stone-900 bg-stone-900 text-white"
                  : "border-stone-300 bg-white text-stone-800 hover:border-[#74570c] hover:text-[#74570c]"
              }`}
            >
              <Shield className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                {activePage === "admin" ? "पोर्टल देखें" : "Admin Panel"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onSelectPage(activePage === "stone" ? "patna" : "stone");
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold shadow-2xs transition ${
                activePage === "stone"
                  ? "bg-stone-900 text-white hover:bg-stone-800"
                  : "bg-[#74570c] text-white hover:bg-[#5c4509]"
              }`}
            >
              <Film className="h-3.5 w-3.5" />
              {activePage === "stone" ? "मुख्य पोर्टल" : "Stone View"}
            </button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex items-center justify-center rounded-lg border border-stone-200 p-2 text-stone-700 hover:bg-stone-100 lg:hidden"
              aria-label="Toggle navigation menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Navigation Strip */}
      <nav className="hidden border-b border-stone-200 bg-stone-50/80 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center overflow-x-auto">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === "patna" && activeHref === item.href;
              return (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => handleNav(item.href)}
                  className={`shrink-0 border-b-2 px-3 py-2.5 text-xs font-medium transition ${
                    isActive
                      ? "border-[#74570c] bg-[#74570c] text-white"
                      : "border-transparent text-stone-700 hover:bg-stone-100 hover:text-[#74570c]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <span className="shrink-0 pl-3 font-mono text-[10px] font-medium text-stone-500">
            BP {MERI_PANCHAYAT_META.blockLgdCode} · ZP {MERI_PANCHAYAT_META.districtLgdCode}
          </span>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-b border-stone-200 bg-white px-4 py-3 shadow-md lg:hidden">
          <div className="relative mb-3">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (activePage !== "patna") onSelectPage("patna", "#map-3d");
              }}
              placeholder="Search places, census, NH-227A..."
              className="w-full rounded-lg border border-stone-300 py-2 pr-8 pl-8 text-xs text-stone-800 focus:border-[#74570c] focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === "patna" && activeHref === item.href;
              return (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => handleNav(item.href)}
                  className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition ${
                    isActive
                      ? "border-[#74570c] bg-[#74570c] text-white"
                      : "border-stone-200 text-stone-700 hover:bg-stone-50"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
