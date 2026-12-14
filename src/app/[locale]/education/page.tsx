import { getTranslations } from "next-intl/server";
import { readPortalStore } from "@/services/portal.service";

export const dynamic = "force-dynamic";

export default async function EducationPage({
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
      <h1 className="text-3xl font-bold text-[#7F1D1D]">{tNav("education")}</h1>
      <div id="schools" className="mt-6 grid gap-6 md:grid-cols-3">
        {store.schools.map((sch) => (
          <div key={sch.id} className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs">
            {sch.photoUrl && (
              <img
                src={sch.photoUrl}
                alt={isHi ? sch.nameHi : sch.nameEn}
                className="h-48 w-full object-cover"
              />
            )}
            <div className="p-5">
              <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[10px] font-semibold text-[#C2410C]">
                {sch.sourceLabel}
              </span>
              <h2 className="mt-2 text-base font-bold text-stone-900">
                {isHi ? sch.nameHi : sch.nameEn}
              </h2>
              <p className="mt-1 text-xs text-stone-600">
                {isHi ? sch.descriptionHi : sch.descriptionEn}
              </p>
              <p className="mt-2 text-xs font-medium text-[#C2410C]">
                {isHi ? sch.facilitiesHi : sch.facilitiesEn}
              </p>
              <p className="mt-1 text-[11px] text-stone-500">
                {isHi ? sch.addressHi : sch.addressEn}
              </p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
