import { ExternalLink, ShieldCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { readPortalStore } from "@/services/portal.service";

export const dynamic = "force-dynamic";

export default async function ImportantLinksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isHi = locale === "hi";
  const tNav = await getTranslations("nav");
  const tCommon = await getTranslations("common");
  const store = await readPortalStore();

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-orange-200 pb-6">
        <p className="text-xs font-bold tracking-[0.18em] text-[#C2410C] uppercase">
          {isHi ? "सरकारी पोर्टल एवं डिजिटल सेवाएं" : "GOVERNMENT PORTALS & DIGITAL SERVICES"}
        </p>
        <h1 className="mt-1 text-3xl font-bold text-[#7F1D1D]">{tNav("links")}</h1>
        <p className="mt-1.5 text-xs text-stone-600">{tCommon("externalNotice")}</p>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {store.importantLinks.map((lnk) => {
          let host = "";
          try {
            host = new URL(lnk.url).hostname.replace(/^www\./, "");
          } catch {
            host = "";
          }
          return (
            <a
              key={lnk.id}
              href={lnk.url}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-orange-200 bg-white p-5 shadow-2xs transition duration-300 hover:-translate-y-1 hover:border-[#C2410C] hover:shadow-md"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={lnk.logoUrl || "/logos/upgov.svg"}
                      alt={isHi ? lnk.titleHi : lnk.titleEn}
                      className="h-11 w-11 shrink-0 rounded-xl border border-orange-100 bg-[#FFFBF5] object-contain p-1"
                    />
                    <div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-bold text-[#C2410C]">
                        <ShieldCheck className="h-3 w-3" />
                        {isHi ? "आधिकारिक पोर्टल" : "Official Portal"}
                      </span>
                      {host && (
                        <p className="mt-0.5 font-mono text-[10px] text-stone-400">{host}</p>
                      )}
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-stone-400 transition group-hover:text-[#C2410C]" />
                </div>

                <h2 className="mt-4 text-base font-bold text-[#7F1D1D] group-hover:text-[#C2410C]">
                  {isHi ? lnk.titleHi : lnk.titleEn}
                </h2>
                <div className="mt-2.5">
                  <p className="text-[11px] font-bold text-[#7F1D1D]">
                    {isHi ? "क्या और क्यों उपयोग करें:" : "What & Why to Use:"}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-stone-600">
                    {isHi ? lnk.descriptionHi : lnk.descriptionEn}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-orange-100 pt-3 text-[11px] font-bold text-[#C2410C]">
                <span>{tCommon("officialWebsite")}</span>
                <span>→</span>
              </div>
            </a>
          );
        })}
      </div>
    </main>
  );
}
