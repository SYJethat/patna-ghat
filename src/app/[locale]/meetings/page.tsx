import { ExternalLink } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { readPortalStore } from "@/services/portal.service";

export const dynamic = "force-dynamic";

export default async function MeetingsPage({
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
      <h1 className="text-3xl font-bold text-[#7F1D1D]">{tNav("meetings")}</h1>

      <section id="upcoming" className="mt-8 space-y-4">
        <h2 className="text-xl font-bold text-stone-900">{tNav("meetingsUpcoming")}</h2>
        {store.meetings.map((m) => (
          <div key={m.id} className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-[#7F1D1D]">{isHi ? m.titleHi : m.titleEn}</h3>
              <span className="rounded-full bg-amber-100 px-3 py-0.5 text-xs font-bold text-amber-900">
                {m.status}
              </span>
            </div>
            <p className="mt-2 text-xs text-stone-700">
              <strong>{tNav("meetingsAgenda")}:</strong> {isHi ? m.agendaHi : m.agendaEn}
            </p>
            {(m.proceedingsHi || m.proceedingsEn) && (
              <p className="mt-1 text-xs text-stone-600">
                <strong>{tNav("meetingsProceedings")}:</strong>{" "}
                {isHi ? m.proceedingsHi : m.proceedingsEn}
              </p>
            )}
            <p className="mt-2 text-xs font-medium text-[#C2410C]">
              {isHi ? m.venueHi : m.venueEn} · {m.meetingDate.slice(0, 10)}
            </p>
            {m.externalUrl && (
              <a
                href={m.externalUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1 rounded-lg bg-[#C2410C] px-3.5 py-1.5 text-xs font-semibold text-white"
              >
                {isHi ? "ऑनलाइन बैठक लिंक" : "Join Online Meeting"} <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        ))}
      </section>

      <section id="notices" className="mt-12 space-y-4">
        <h2 className="text-xl font-bold text-stone-900">{tNav("noticesOfficial")}</h2>
        {store.notices.map((n) => (
          <div key={n.id} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-stone-900">{isHi ? n.titleHi : n.titleEn}</h3>
              <span className="font-mono text-xs text-stone-500">{n.publishedAt}</span>
            </div>
            <p className="mt-1.5 text-xs text-stone-600">
              {isHi ? n.descriptionHi : n.descriptionEn}
            </p>
          </div>
        ))}
      </section>
    </main>
  );
}
