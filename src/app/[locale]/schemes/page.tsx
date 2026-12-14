import { ExternalLink } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { readPortalStore } from "@/services/portal.service";

export const dynamic = "force-dynamic";

export default async function SchemesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ cat?: string }>;
}) {
  const { locale } = await params;
  const { cat } = await searchParams;
  const isHi = locale === "hi";
  const tNav = await getTranslations("nav");
  const tCommon = await getTranslations("common");
  const store = await readPortalStore();

  const filtered = cat ? store.schemes.filter((s) => s.category === cat) : store.schemes;

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-[#7F1D1D]">{tNav("schemes")}</h1>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {filtered.map((s) => (
          <div key={s.id} className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs">
            <h2 className="text-lg font-bold text-[#7F1D1D]">{isHi ? s.titleHi : s.titleEn}</h2>
            <p className="mt-2 text-xs leading-relaxed text-stone-700">
              {isHi ? s.descriptionHi : s.descriptionEn}
            </p>
            <div className="mt-4 space-y-2 rounded-xl bg-[#FFFBF5] p-4 text-xs text-stone-700">
              <p>
                <strong>{isHi ? "पात्रता:" : "Eligibility:"}</strong>{" "}
                {isHi ? s.eligibilityHi : s.eligibilityEn}
              </p>
              <p>
                <strong>{isHi ? "आवश्यक दस्तावेज:" : "Documents:"}</strong>{" "}
                {isHi ? s.documentsHi : s.documentsEn}
              </p>
              <p>
                <strong>{isHi ? "लाभ:" : "Benefits:"}</strong>{" "}
                {isHi ? s.benefitsHi : s.benefitsEn}
              </p>
              <p>
                <strong>{isHi ? "आवेदन प्रक्रिया:" : "Application:"}</strong>{" "}
                {isHi ? s.applicationHi : s.applicationEn}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs">
              <span className="text-stone-500">{s.lastUpdatedAt}</span>
              <a
                href={s.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#C2410C] hover:underline"
              >
                {tCommon("officialWebsite")} <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
