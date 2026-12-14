import { getTranslations } from "next-intl/server";
import { readPortalStore } from "@/services/portal.service";

export const dynamic = "force-dynamic";

export default async function DevelopmentPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ cat?: string; status?: string }>;
}) {
  const { locale } = await params;
  const { cat, status } = await searchParams;
  const isHi = locale === "hi";
  const tNav = await getTranslations("nav");
  const store = await readPortalStore();

  const filtered = store.projects.filter((p) => {
    if (cat && p.category !== cat) return false;
    if (status && p.status !== status) return false;
    return true;
  });

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-[#7F1D1D]">{tNav("development")}</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <div key={p.id} className="rounded-xl border border-stone-200 bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-mono font-semibold text-[#F59E0B]">{p.category}</span>
              <span className="rounded-full bg-orange-50 px-2.5 py-0.5 font-semibold text-[#C2410C]">
                {p.status}
              </span>
            </div>
            <h2 className="mt-2 text-base font-bold text-stone-900">
              {isHi ? p.titleHi : p.titleEn}
            </h2>
            <p className="mt-1.5 text-xs text-stone-600">
              {isHi ? p.descriptionHi : p.descriptionEn}
            </p>
            <p className="mt-3 text-[11px] text-stone-500">
              {p.sourceLabel} · {p.createdAt}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}
