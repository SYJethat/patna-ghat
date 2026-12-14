import { getTranslations } from "next-intl/server";
import { ComplaintForm } from "@/components/forms/ComplaintForm";
import { readPortalStore } from "@/services/portal.service";

export const dynamic = "force-dynamic";

export default async function CitizenServicesPage({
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
      <h1 className="text-3xl font-bold text-[#7F1D1D]">{tNav("services")}</h1>

      <section id="complaint" className="mt-6">
        <ComplaintForm />
      </section>

      <section id="emergency" className="mt-12">
        <h2 className="text-xl font-bold text-[#7F1D1D]">{tNav("serviceEmergency")}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {store.emergencyContacts.map((c) => (
            <div key={c.id} className="rounded-xl border border-stone-200 bg-white p-4 shadow-2xs">
              <p className="text-xs font-medium text-stone-600">
                {isHi ? c.labelHi : c.labelEn}
              </p>
              <p className="mt-1 font-mono text-base font-bold text-[#7F1D1D]">{c.value}</p>
            </div>
          ))}
        </div>

        <h2 id="contacts" className="mt-10 text-xl font-bold text-[#7F1D1D]">
          {isHi ? "आधिकारिक हेल्पलाइन एवं पुलिस स्टेशन (gorakhpur.nic.in)" : "Official Helplines & Police Stations (gorakhpur.nic.in)"}
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {store.officialHelplines.map((h) => (
            <div key={h.officeEn} className="flex items-center justify-between gap-2 rounded-xl border border-stone-200 bg-white p-4 text-xs shadow-2xs">
              <span className="font-semibold text-stone-800">{isHi ? h.officeHi : h.officeEn}</span>
              <span className="font-mono font-bold text-[#7F1D1D]">{h.contact}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
