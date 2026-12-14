import { getTranslations } from "next-intl/server";
import { readPortalStore } from "@/services/portal.service";

export const dynamic = "force-dynamic";

export default async function TemplesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isHi = locale === "hi";
  const tNav = await getTranslations("nav");
  const store = await readPortalStore();

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-[#7F1D1D]">{tNav("temples")}</h1>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {store.temples.map((t) => (
          <div key={t.id} className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs">
            {t.photoUrl && (
              <img
                src={t.photoUrl}
                alt={isHi ? t.nameHi : t.nameEn}
                className="h-52 w-full object-cover"
              />
            )}
            <div className="p-5">
              <p className="text-xs font-semibold text-[#F59E0B]">
                {isHi ? t.locationHi : t.locationEn}
              </p>
              <h2 className="mt-1 text-base font-bold text-stone-900">
                {isHi ? t.nameHi : t.nameEn}
              </h2>
              <p className="mt-1.5 text-xs text-stone-600">
                {isHi ? t.descriptionHi : t.descriptionEn}
              </p>
              <p className="mt-2 text-[11px] font-medium text-[#C2410C]">
                {isHi ? t.festivalsHi : t.festivalsEn}
              </p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
