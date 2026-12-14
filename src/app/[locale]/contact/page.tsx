import { getTranslations } from "next-intl/server";
import { ComplaintForm } from "@/components/forms/ComplaintForm";
import { readPortalStore } from "@/services/portal.service";

export const dynamic = "force-dynamic";

export default async function ContactPage({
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
      <h1 className="text-3xl font-bold text-[#7F1D1D]">{tNav("contact")}</h1>
      <div className="mt-4 rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs">
        <p className="text-sm font-bold text-stone-900">
          {isHi ? store.settings.officeAddressHi : store.settings.officeAddressEn}
        </p>
        <p className="mt-1 font-mono text-xs text-[#C2410C]">
          Email: {store.settings.contactEmail}
        </p>
      </div>
      <div className="mt-8">
        <ComplaintForm />
      </div>
    </main>
  );
}
