import { getTranslations } from "next-intl/server";
import { readPortalStore } from "@/services/portal.service";

export const dynamic = "force-dynamic";

export default async function PanchayatPage({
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
      <h1 className="text-3xl font-bold text-[#7F1D1D]">{tNav("panchayat")}</h1>

      <div id="sachivalaya" className="mt-6 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xs md:grid md:grid-cols-2">
        <img
          src="/images/gram-sachivalaya-patna.jpg"
          alt="Gram Sachivalaya Patna"
          className="h-64 w-full object-cover md:h-full"
        />
        <div className="p-6">
          <h2 className="text-xl font-bold text-[#7F1D1D]">{tNav("panchayatSachivalaya")}</h2>
          <p className="mt-2 text-sm text-stone-700">
            {isHi ? store.settings.officeAddressHi : store.settings.officeAddressEn}
          </p>
          <div className="mt-4 space-y-2">
            {store.infrastructure.map((inf) => (
              <div
                key={inf.labelEn}
                className="flex items-center justify-between rounded-lg border border-stone-200 bg-[#FFFBF5] px-3 py-2 text-xs"
              >
                <span className="font-medium text-stone-800">
                  {isHi ? inf.labelHi : inf.labelEn}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    inf.available
                      ? "bg-orange-100 text-[#7F1D1D]"
                      : "bg-stone-200 text-stone-600"
                  }`}
                >
                  {inf.available ? (isHi ? "हाँ (Yes)" : "Yes") : isHi ? "नहीं (No)" : "No"}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
            <strong>{isHi ? "निर्वाचित प्रतिनिधि:" : "Elected Representatives:"}</strong>{" "}
            {isHi
              ? "MeriPanchayat पोर्टल पर अभी उपलब्ध नहीं (No Representatives Available)"
              : "No Representatives Available (MeriPanchayat)"}
          </p>
        </div>
      </div>

      <div id="representatives" className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {store.representatives.map((rep) => (
          <div key={rep.id} className="rounded-xl border border-stone-200 bg-white p-5 shadow-2xs">
            <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[10px] font-semibold text-[#C2410C]">
              {rep.sourceLabel}
            </span>
            <p className="mt-3 text-xs font-bold text-[#F59E0B]">
              {isHi ? rep.roleHi : rep.roleEn}
            </p>
            <h3 className="mt-1 text-base font-bold text-stone-900">
              {isHi ? rep.nameHi : rep.nameEn}
            </h3>
            {rep.contactPublic && (
              <p className="mt-2 font-mono text-xs text-stone-600">{rep.contactPublic}</p>
            )}
          </div>
        ))}
      </div>

      {/* 8 Panchayat Committees */}
      <div id="structure" className="mt-10 rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs">
        <h2 className="text-xl font-bold text-[#7F1D1D]">
          {isHi
            ? `पंचायत समितियां (${store.committees.length}) — स्थायी एवं ग्राम पंचायत`
            : `Panchayat Committees (${store.committees.length}) — Standing & Gram Panchayat`}
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {store.committees.map((c) => (
            <div key={c.sNo} className="rounded-xl border border-stone-200 bg-[#FFFBF5] p-4 text-xs">
              <p className="font-bold text-stone-900">
                {c.sNo}. {isHi ? c.nameHi : c.nameEn}
              </p>
              <p className="mt-1 text-stone-600">
                {isHi ? "अध्यक्ष:" : "Chair:"} {isHi ? c.chairHi : c.chairEn} ·{" "}
                {isHi ? "सदस्य:" : "Members:"} {c.members}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
