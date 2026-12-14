"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Search, ShieldCheck } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const formSchema = z.object({
  citizenName: z.string().min(2),
  citizenPhone: z.string().regex(/^[6-9]\d{9}$/),
  villageName: z.string().min(2),
  type: z.enum(["COMPLAINT", "SUGGESTION"]),
  category: z.string().min(2),
  subject: z.string().min(3),
  description: z.string().min(10),
});

type FormValues = z.infer<typeof formSchema>;

interface TrackResult {
  trackingCode: string;
  status: string;
  type: string;
  category: string;
  remarksHi: string;
  remarksEn: string;
}

export function ComplaintForm() {
  const t = useTranslations("forms");
  const locale = useLocale();
  const [trackingCode, setTrackingCode] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [trackInput, setTrackInput] = useState("");
  const [trackResult, setTrackResult] = useState<TrackResult | null>(null);
  const [trackError, setTrackError] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      villageName: "Patana",
      type: "COMPLAINT",
      category: "Roads & Drainage",
    },
  });

  const onSubmit = async (data: FormValues) => {
    setSubmitError(null);
    setTrackingCode(null);
    try {
      const res = await fetch("/api/complaints", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { trackingCode?: string; error?: string };
      if (!res.ok || !json.trackingCode) {
        setSubmitError(t("errorMsg"));
        return;
      }
      setTrackingCode(json.trackingCode);
      reset();
    } catch {
      setSubmitError(t("errorMsg"));
    }
  };

  const handleTrack = async () => {
    setTrackError(false);
    setTrackResult(null);
    if (!trackInput.trim()) return;
    const res = await fetch(`/api/complaints?trackingCode=${encodeURIComponent(trackInput.trim())}`);
    if (!res.ok) {
      setTrackError(true);
      return;
    }
    const json = (await res.json()) as TrackResult;
    setTrackResult(json);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs lg:col-span-3">
        {trackingCode && (
          <div className="mb-4 flex items-center gap-2 rounded-lg border border-orange-200 bg-orange-50 p-3 text-xs font-semibold text-red-900">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-orange-700" />
            <span>
              {t("successMsg")} <strong className="font-mono">{trackingCode}</strong>
            </span>
          </div>
        )}
        {submitError && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
            {submitError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-xs">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block font-semibold text-stone-700">{t("name")} *</label>
              <input
                {...register("citizenName")}
                className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 focus:border-[#C2410C] focus:outline-none"
              />
              {errors.citizenName && <p className="mt-1 text-[11px] text-red-600">{t("errorMsg")}</p>}
            </div>
            <div>
              <label className="block font-semibold text-stone-700">{t("phone")} *</label>
              <input
                {...register("citizenPhone")}
                placeholder="98XXXXXXXX"
                className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 focus:border-[#C2410C] focus:outline-none"
              />
              {errors.citizenPhone && <p className="mt-1 text-[11px] text-red-600">{t("errorMsg")}</p>}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="block font-semibold text-stone-700">{t("village")}</label>
              <select
                {...register("villageName")}
                className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2"
              >
                <option value="Patana">Patana</option>
                <option value="Kol Khas Mustakil">Kol Khas Mustakil</option>
                <option value="Gyankol">Gyankol</option>
                <option value="Tal Sonavah">Tal Sonavah</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-stone-700">{t("type")}</label>
              <select
                {...register("type")}
                className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2"
              >
                <option value="COMPLAINT">{t("complaint")}</option>
                <option value="SUGGESTION">{t("suggestion")}</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-stone-700">{t("category")}</label>
              <select
                {...register("category")}
                className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2"
              >
                <option value="Roads & Drainage">Roads / सड़क एवं नाली</option>
                <option value="Drinking Water">Water / पेयजल</option>
                <option value="Street Lights">Lights / स्ट्रीट लाइट</option>
                <option value="Schemes">Schemes / सरकारी योजना</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-stone-700">{t("subject")} *</label>
            <input
              {...register("subject")}
              className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 focus:border-[#C2410C] focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-stone-700">{t("description")} *</label>
            <textarea
              rows={3}
              {...register("description")}
              className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 focus:border-[#C2410C] focus:outline-none"
            />
          </div>

          <div className="flex items-start gap-2 rounded-lg border border-orange-200 bg-orange-50/60 p-3 text-[11px] text-red-900">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C2410C]" />
            <span>{t("privacyNote")}</span>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-lg bg-[#C2410C] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#7F1D1D] disabled:opacity-60"
          >
            {isSubmitting ? t("submitting") : t("submit")}
          </button>
        </form>
      </div>

      {/* Track Complaint Card */}
      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs lg:col-span-2">
        <h3 className="text-base font-bold text-[#7F1D1D]">{t("trackTitle")}</h3>
        <div className="mt-3 flex gap-2">
          <input
            type="text"
            value={trackInput}
            onChange={(e) => setTrackInput(e.target.value)}
            placeholder={t("trackPlaceholder")}
            className="w-full rounded-lg border border-stone-300 px-3 py-2 text-xs focus:border-[#C2410C] focus:outline-none"
          />
          <button
            type="button"
            onClick={handleTrack}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#F59E0B] px-3.5 py-2 text-xs font-bold text-stone-950 hover:bg-amber-500"
          >
            <Search className="h-3.5 w-3.5" />
            {t("trackBtn")}
          </button>
        </div>

        {trackError && (
          <p className="mt-3 text-xs font-medium text-red-600">
            {locale === "hi" ? "ट्रैकिंग कोड नहीं मिला।" : "Tracking ID not found."}
          </p>
        )}

        {trackResult && (
          <div className="mt-4 rounded-xl border border-stone-200 bg-[#FFFBF5] p-4 text-xs">
            <p className="font-mono font-bold text-[#7F1D1D]">{trackResult.trackingCode}</p>
            <p className="mt-1 font-semibold text-stone-900">Status: {trackResult.status}</p>
            <p className="mt-1 text-stone-600">
              {locale === "hi" ? trackResult.remarksHi : trackResult.remarksEn}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
