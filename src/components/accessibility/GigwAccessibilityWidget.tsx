"use client";

import {
  Accessibility,
  Contrast,
  Eye,
  EyeOff,
  Highlighter,
  Link2,
  MousePointer,
  PauseCircle,
  RotateCcw,
  Ruler,
  Type,
  X,
  ZoomIn,
} from "lucide-react";
import { useLocale } from "next-intl";
import { useEffect, useState } from "react";

interface AccessibilityState {
  monochrome: boolean;
  highSaturate: boolean;
  lowSaturate: boolean;
  darkMode: boolean;
  invertColors: boolean;
  textScale: number; // 0 = default, 1 = bigger, 2 = largest
  lineHeight: boolean;
  textSpacing: boolean;
  highlightLinks: boolean;
  dyslexiaFriendly: boolean;
  hideImages: boolean;
  readingGuide: boolean;
  bigCursor: boolean;
  pauseAnimation: boolean;
}

const DEFAULT_STATE: AccessibilityState = {
  monochrome: false,
  highSaturate: false,
  lowSaturate: false,
  darkMode: false,
  invertColors: false,
  textScale: 0,
  lineHeight: false,
  textSpacing: false,
  highlightLinks: false,
  dyslexiaFriendly: false,
  hideImages: false,
  readingGuide: false,
  bigCursor: false,
  pauseAnimation: false,
};

export function GigwAccessibilityWidget() {
  const locale = useLocale();
  const isHi = locale === "hi";
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<AccessibilityState>(DEFAULT_STATE);
  const [guideY, setGuideY] = useState(240);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("gigw-monochrome", state.monochrome);
    root.classList.toggle("gigw-high-saturate", state.highSaturate);
    root.classList.toggle("gigw-low-saturate", state.lowSaturate);
    root.classList.toggle("gigw-dark", state.darkMode);
    root.classList.toggle("gigw-invert", state.invertColors);
    root.classList.toggle("gigw-line-height", state.lineHeight);
    root.classList.toggle("gigw-text-spacing", state.textSpacing);
    root.classList.toggle("gigw-highlight-links", state.highlightLinks);
    root.classList.toggle("gigw-dyslexia", state.dyslexiaFriendly);
    root.classList.toggle("gigw-hide-images", state.hideImages);
    root.classList.toggle("gigw-big-cursor", state.bigCursor);
    root.classList.toggle("gigw-pause-anim", state.pauseAnimation);

    root.style.fontSize =
      state.textScale === 2 ? "20px" : state.textScale === 1 ? "18.5px" : "";
  }, [state]);

  useEffect(() => {
    if (!state.readingGuide) return;
    const onMove = (e: MouseEvent) => setGuideY(e.clientY);
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [state.readingGuide]);

  const toggle = (key: keyof Omit<AccessibilityState, "textScale">) => {
    setState((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetAll = () => setState(DEFAULT_STATE);

  return (
    <>
      {/* Reading Guide Ruler */}
      {state.readingGuide && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 z-[90] h-8 border-y-2 border-[#F59E0B] bg-amber-300/15"
          style={{ top: Math.max(0, guideY - 16) }}
        />
      )}

      {/* Floating Right-Side GIGW / WCAG Accessibility Trigger */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={isHi ? "सुगम्यता विकल्प (GIGW / WCAG)" : "Accessibility Options (GIGW / WCAG)"}
        title={isHi ? "सुगम्यता (GIGW / WCAG)" : "Accessibility (GIGW / WCAG)"}
        className="fixed top-1/2 right-0 z-[70] flex -translate-y-1/2 flex-col items-center gap-1 rounded-l-xl border border-r-0 border-[#F59E0B] bg-[#7F1D1D] px-2.5 py-3 text-white shadow-lg transition hover:bg-[#C2410C]"
      >
        <Accessibility className="h-5 w-5 text-[#F59E0B]" />
        <span className="text-[9px] font-bold tracking-wider uppercase [writing-mode:vertical-rl]">
          GIGW
        </span>
      </button>

      {/* Accessibility Drawer */}
      {open && (
        <div className="fixed inset-y-0 right-0 z-[80] flex w-80 max-w-[92vw] flex-col border-l border-orange-200 bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-orange-200 bg-[#7F1D1D] px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Accessibility className="h-5 w-5 text-[#F59E0B]" />
              <div>
                <p className="text-xs font-bold">
                  {isHi ? "सुगम्यता प्रोफ़ाइल (GIGW / WCAG)" : "Accessibility Profile (GIGW)"}
                </p>
                <p className="text-[10px] text-orange-100">
                  {isHi ? "रंग, टेक्स्ट एवं पठन नियंत्रण" : "Color, Text & Reading Controls"}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close accessibility panel"
              className="rounded p-1 hover:bg-white/15"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-5 overflow-y-auto p-4 text-xs">
            {/* Color Adjustment */}
            <div>
              <p className="mb-2 font-bold text-[#7F1D1D] uppercase">
                {isHi ? "रंग समायोजन (Color)" : "Color Adjustment"}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { key: "monochrome", hi: "मोनोक्रोम", en: "Monochrome", icon: Contrast },
                  { key: "highSaturate", hi: "उच्च संतृप्ति", en: "High Saturate", icon: Eye },
                  { key: "lowSaturate", hi: "कम संतृप्ति", en: "Low Saturate", icon: EyeOff },
                  { key: "darkMode", hi: "डार्क मोड", en: "Dark Mode", icon: Contrast },
                  { key: "invertColors", hi: "रंग उलटें", en: "Invert Colors", icon: Highlighter },
                ].map((item) => {
                  const Icon = item.icon;
                  const active = state[item.key as keyof Omit<AccessibilityState, "textScale">];
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => toggle(item.key as keyof Omit<AccessibilityState, "textScale">)}
                      className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-left font-medium transition ${
                        active
                          ? "border-[#C2410C] bg-[#C2410C] text-white"
                          : "border-stone-200 bg-[#FFFBF5] text-stone-800 hover:border-orange-300"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span>{isHi ? item.hi : item.en}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Content Adjustment */}
            <div>
              <p className="mb-2 font-bold text-[#7F1D1D] uppercase">
                {isHi ? "टेक्स्ट एवं सामग्री (Content)" : "Content Adjustment"}
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setState((prev) => ({
                      ...prev,
                      textScale: (prev.textScale + 1) % 3,
                    }))
                  }
                  className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-left font-medium transition ${
                    state.textScale > 0
                      ? "border-[#C2410C] bg-[#C2410C] text-white"
                      : "border-stone-200 bg-[#FFFBF5] text-stone-800 hover:border-orange-300"
                  }`}
                >
                  <ZoomIn className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    {isHi ? "बड़ा टेक्स्ट" : "Bigger Text"}{" "}
                    {state.textScale > 0 ? `(+${state.textScale})` : ""}
                  </span>
                </button>

                {[
                  { key: "lineHeight", hi: "पंक्ति ऊंचाई", en: "Line Height", icon: Type },
                  { key: "textSpacing", hi: "अक्षर अंतराल", en: "Text Spacing", icon: Type },
                  { key: "highlightLinks", hi: "लिंक हाइलाइट", en: "Highlight Links", icon: Link2 },
                  { key: "dyslexiaFriendly", hi: "पठन अनुकूल", en: "Dyslexia Friendly", icon: Type },
                ].map((item) => {
                  const Icon = item.icon;
                  const active = state[item.key as keyof Omit<AccessibilityState, "textScale">];
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => toggle(item.key as keyof Omit<AccessibilityState, "textScale">)}
                      className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-left font-medium transition ${
                        active
                          ? "border-[#C2410C] bg-[#C2410C] text-white"
                          : "border-stone-200 bg-[#FFFBF5] text-stone-800 hover:border-orange-300"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span>{isHi ? item.hi : item.en}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Orientation Adjustment */}
            <div>
              <p className="mb-2 font-bold text-[#7F1D1D] uppercase">
                {isHi ? "पठन एवं नेविगेशन (Orientation)" : "Orientation Adjustment"}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { key: "hideImages", hi: "चित्र छिपाएं", en: "Hide Images", icon: EyeOff },
                  { key: "readingGuide", hi: "रीडिंग गाइड", en: "Reading Guide", icon: Ruler },
                  { key: "bigCursor", hi: "बड़ा कर्सर", en: "Big Cursor", icon: MousePointer },
                  { key: "pauseAnimation", hi: "एनीमेशन रोकें", en: "Pause Animation", icon: PauseCircle },
                ].map((item) => {
                  const Icon = item.icon;
                  const active = state[item.key as keyof Omit<AccessibilityState, "textScale">];
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => toggle(item.key as keyof Omit<AccessibilityState, "textScale">)}
                      className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-left font-medium transition ${
                        active
                          ? "border-[#C2410C] bg-[#C2410C] text-white"
                          : "border-stone-200 bg-[#FFFBF5] text-stone-800 hover:border-orange-300"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span>{isHi ? item.hi : item.en}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="border-t border-orange-200 bg-[#FFFBF5] p-3">
            <button
              type="button"
              onClick={resetAll}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#7F1D1D] py-2 text-xs font-semibold text-white transition hover:bg-[#C2410C]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {isHi ? "सभी रीसेट करें" : "Reset All"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
