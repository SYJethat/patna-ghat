"use client";

import { ExternalLink, Globe, MessageSquarePlus, PhoneCall, X } from "lucide-react";
import { useLocale } from "next-intl";
import { useState } from "react";
import { Link, usePathname, useRouter } from "@/i18n/routing";

export function LeftQuickDock() {
  const locale = useLocale();
  const isHi = locale === "hi";
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const switchLang = (target: "hi" | "en") => {
    router.replace(pathname, { locale: target });
  };

  return (
    <>
      {/* Sticky Left-Side Quick Services Trigger */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={isHi ? "त्वरित सेवाएं" : "Quick Services"}
        title={isHi ? "त्वरित सेवाएं एवं सहायता" : "Quick Services & Help"}
        className="fixed top-1/2 left-0 z-[70] flex -translate-y-1/2 flex-col items-center gap-1 rounded-r-xl border border-l-0 border-[#F59E0B] bg-[#C2410C] px-2.5 py-3 text-white shadow-lg transition hover:bg-[#7F1D1D]"
      >
        <PhoneCall className="h-4 w-4 text-[#F59E0B]" />
        <span className="text-[9px] font-bold tracking-wider uppercase [writing-mode:vertical-rl]">
          {isHi ? "सहायता" : "HELP"}
        </span>
      </button>

      {/* Left-Side Sticky Quick Drawer */}
      {open && (
        <div className="fixed inset-y-0 left-0 z-[80] flex w-72 max-w-[88vw] flex-col border-r border-orange-200 bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-orange-200 bg-[#7F1D1D] px-4 py-3 text-white">
            <span className="text-xs font-bold">
              {isHi ? "त्वरित ग्राम सेवाएं" : "Quick Village Services"}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="rounded p-1 hover:bg-white/15"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto p-4 text-xs">
            {/* Quick Language Switch */}
            <div className="rounded-xl border border-orange-200 bg-[#FFFBF5] p-3">
              <p className="mb-2 flex items-center gap-1.5 font-bold text-[#7F1D1D]">
                <Globe className="h-3.5 w-3.5 text-[#C2410C]" />
                {isHi ? "भाषा बदलें" : "Switch Language"}
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => switchLang("hi")}
                  className={`rounded-lg py-1.5 font-bold ${
                    isHi ? "bg-[#7F1D1D] text-white" : "border border-orange-200 bg-white text-stone-700"
                  }`}
                >
                  हिन्दी
                </button>
                <button
                  type="button"
                  onClick={() => switchLang("en")}
                  className={`rounded-lg py-1.5 font-bold ${
                    !isHi ? "bg-[#7F1D1D] text-white" : "border border-orange-200 bg-white text-stone-700"
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            {/* Emergency Numbers */}
            <div className="rounded-xl border border-orange-200 bg-[#FFFBF5] p-3">
              <p className="mb-2 font-bold text-[#7F1D1D]">
                {isHi ? "आपातकालीन नंबर" : "Emergency Numbers"}
              </p>
              <ul className="space-y-1.5 font-mono text-stone-800">
                <li className="flex justify-between">
                  <span>{isHi ? "पुलिस / सहायता" : "Police / Help"}</span>
                  <strong className="text-[#C2410C]">112</strong>
                </li>
                <li className="flex justify-between">
                  <span>{isHi ? "एम्बुलेंस" : "Ambulance"}</span>
                  <strong className="text-[#C2410C]">108</strong>
                </li>
                <li className="flex justify-between">
                  <span>{isHi ? "बड़हलगंज थाना" : "Barhalganj Thana"}</span>
                  <strong className="text-[#C2410C]">9454403501</strong>
                </li>
              </ul>
            </div>

            {/* Quick Links */}
            <div className="space-y-2">
              <Link
                href="/citizen-services"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl bg-[#C2410C] px-3.5 py-2.5 font-bold text-white hover:bg-[#7F1D1D]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <MessageSquarePlus className="h-4 w-4" />
                  {isHi ? "ऑनलाइन शिकायत / सुझाव" : "Online Complaint"}
                </span>
                →
              </Link>
              <a
                href="https://meripanchayat.gov.in/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-orange-200 bg-[#FFFBF5] px-3.5 py-2.5 font-bold text-[#7F1D1D] hover:bg-orange-50"
              >
                <span>MeriPanchayat (GoI)</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
