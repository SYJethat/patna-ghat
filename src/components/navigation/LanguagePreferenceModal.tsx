"use client";

import { Globe } from "lucide-react";
import { useLocale } from "next-intl";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "@/i18n/routing";

const STORAGE_KEY = "gp_patna_lang_chosen";

export function LanguagePreferenceModal() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const chosen = localStorage.getItem(STORAGE_KEY);
      if (!chosen) {
        setOpen(true);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const chooseLanguage = (target: "hi" | "en") => {
    try {
      localStorage.setItem(STORAGE_KEY, target);
    } catch {
      // Ignore storage restrictions
    }
    setOpen(false);
    if (target !== locale) {
      router.replace(pathname, { locale: target });
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lang-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-md overflow-hidden rounded-2xl border-2 border-[#F59E0B] bg-white shadow-2xl">
        <div className="h-2 w-full bg-[#7F1D1D]" />

        <div className="p-6 text-center">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-orange-50 text-[#C2410C]">
            <Globe className="h-6 w-6" />
          </div>
          <h2 id="lang-modal-title" className="text-lg font-bold text-[#7F1D1D]">
            अपनी पसंदीदा भाषा चुनें
          </h2>
          <p className="mt-0.5 text-sm font-semibold text-stone-700">
            Choose Your Preferred Language
          </p>
          <p className="mt-2 text-xs text-stone-500">
            आप ऊपर नेविगेशन बार से कभी भी भाषा बदल सकते हैं।
            <br />
            You can switch languages anytime from the top bar.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => chooseLanguage("hi")}
              className="rounded-xl border-2 border-[#C2410C] bg-[#C2410C] px-4 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-[#7F1D1D] hover:border-[#7F1D1D]"
            >
              हिन्दी (Hindi)
              <span className="mt-0.5 block text-[11px] font-normal text-orange-100">
                डिफ़ॉल्ट · Default
              </span>
            </button>

            <button
              type="button"
              onClick={() => chooseLanguage("en")}
              className="rounded-xl border-2 border-[#7F1D1D] bg-[#FFFBF5] px-4 py-3 text-sm font-bold text-[#7F1D1D] shadow-xs transition hover:bg-[#7F1D1D] hover:text-white"
            >
              English
              <span className="mt-0.5 block text-[11px] font-normal opacity-80">
                Continue in English
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
