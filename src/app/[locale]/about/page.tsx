import { getTranslations } from "next-intl/server";
import { AboutCircularShowcase } from "@/components/about/AboutCircularShowcase";
import { readPortalStore } from "@/services/portal.service";

export const dynamic = "force-dynamic";

export default async function AboutVillagePage({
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
      <AboutCircularShowcase isHi={isHi} />

      <div id="intro" className="mt-8 rounded-2xl border border-orange-200 bg-white p-6 shadow-2xs">
        <h2 className="text-lg font-bold text-[#7F1D1D]">{tNav("aboutIntro")}</h2>
        <p className="mt-2 text-sm leading-relaxed text-stone-700">
          {isHi
            ? "ग्राम पंचायत पटना, विकास खंड बड़हलगंज, तहसील गोला, जिला गोरखपुर (उत्तर प्रदेश) के अंतर्गत स्थित है। यह क्षेत्र राप्ती नदी के पावन तट, उग्रसेन सेतु तथा NH-227A (राम जानकी मार्ग) के निकट बसा है।"
            : "Gram Panchayat Patna lies under Barhalganj Block, Gola Tehsil, District Gorakhpur (Uttar Pradesh), situated along the Rapti River, Ugrasen Setu bridge, and NH-227A (Ram Janki Marg)."}
        </p>

        {/* All Gram Pradhans from Start to Till Now */}
        <div className="mt-6 border-t border-orange-100 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-bold text-[#7F1D1D]">
              {isHi
                ? "ग्राम प्रधान सूची (प्रारंभ से वर्तमान तक)"
                : "Gram Pradhan Roll (From Start to Present)"}
            </h3>
            <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[11px] font-bold text-[#C2410C]">
              {isHi
                ? "आधिकारिक अभिलेखानुसार एडमिन द्वारा अद्यतन"
                : "Updated by Admin from Official Register"}
            </span>
          </div>
          <div className="mt-4 overflow-x-auto rounded-xl border border-orange-200 bg-[#FFFBF5]">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-orange-200 bg-orange-50/80 text-[11px] font-bold tracking-wider text-[#7F1D1D] uppercase">
                  <th className="px-4 py-3">#</th>
                  <th className="px-4 py-3">{isHi ? "कार्यकाल" : "Term"}</th>
                  <th className="px-4 py-3">{isHi ? "ग्राम प्रधान का नाम" : "Gram Pradhan Name"}</th>
                  <th className="px-4 py-3">{isHi ? "स्थिति" : "Status"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-orange-100">
                {store.pradhanHistory.map((item, idx) => (
                  <tr
                    key={item.id}
                    className={item.isCurrent ? "bg-amber-50/70" : "bg-white hover:bg-orange-50/40"}
                  >
                    <td className="px-4 py-3 font-mono font-bold text-[#7F1D1D]">{idx + 1}</td>
                    <td className="px-4 py-3 font-medium text-stone-700">
                      {isHi ? item.termHi : item.termEn}
                    </td>
                    <td className="px-4 py-3 font-bold text-stone-900">
                      {isHi ? item.nameHi : item.nameEn}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          item.isCurrent
                            ? "bg-[#C2410C] text-white"
                            : "border border-orange-200 bg-[#FFFBF5] text-stone-700"
                        }`}
                      >
                        {isHi ? item.statusHi : item.statusEn}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div id="demographics" className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs">
        <h2 className="text-lg font-bold text-[#7F1D1D]">{tNav("aboutGeography")}</h2>
        <p className="mt-1 text-xs text-stone-500">
          GP LGD: {store.villageStats.gpLgdCode} · BP: {store.villageStats.blockLgdCode} · ZP:{" "}
          {store.villageStats.districtLgdCode} ·{" "}
          {isHi ? `कुल पंचायत आबादी: ${store.villageStats.gpTotalPopulation.toLocaleString("en-IN")}` : `Total GP Population: ${store.villageStats.gpTotalPopulation.toLocaleString("en-IN")}`}
        </p>

        {/* Census 2011 Detailed Stats */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-stone-200 bg-[#FFFBF5] p-4 text-xs">
            <p className="text-stone-500">{isHi ? "कुल आबादी (Census 2011)" : "Total Population (Census 2011)"}</p>
            <p className="mt-1 text-2xl font-bold text-[#7F1D1D]">{store.census2011.totalPopulation.toLocaleString("en-IN")}</p>
            <p className="mt-1 text-stone-600">
              {isHi ? `पुरुष ${store.census2011.male} · महिला ${store.census2011.female}` : `Male ${store.census2011.male} · Female ${store.census2011.female}`}
            </p>
          </div>
          <div className="rounded-xl border border-stone-200 bg-[#FFFBF5] p-4 text-xs">
            <p className="text-stone-500">{isHi ? "परिवार एवं लिंगानुपात" : "Households & Sex Ratio"}</p>
            <p className="mt-1 text-2xl font-bold text-[#7F1D1D]">{store.census2011.households} {isHi ? "घर" : "Homes"}</p>
            <p className="mt-1 text-stone-600">
              {isHi ? `लिंगानुपात: ~${store.census2011.sexRatio} / 1000` : `Sex Ratio: ~${store.census2011.sexRatio} / 1000`}
            </p>
          </div>
          <div className="rounded-xl border border-stone-200 bg-[#FFFBF5] p-4 text-xs">
            <p className="text-stone-500">{isHi ? "अनुसूचित जाति (SC)" : "Scheduled Caste (SC)"}</p>
            <p className="mt-1 text-2xl font-bold text-[#7F1D1D]">
              {store.census2011.scPopulation} ({store.census2011.scPercent}%)
            </p>
            <p className="mt-1 text-stone-600">
              {isHi ? `पुरुष ${store.census2011.scMale} · महिला ${store.census2011.scFemale} · ST: 0` : `Male ${store.census2011.scMale} · Female ${store.census2011.scFemale} · ST: 0`}
            </p>
          </div>
          <div className="rounded-xl border border-stone-200 bg-[#FFFBF5] p-4 text-xs">
            <p className="text-stone-500">{isHi ? "साक्षरता दर (Literacy)" : "Literacy Rate"}</p>
            <p className="mt-1 text-2xl font-bold text-[#7F1D1D]">{store.census2011.literacyOverall}%</p>
            <p className="mt-1 text-stone-600">
              {isHi ? `पुरुष ${store.census2011.literacyMale}% · महिला ${store.census2011.literacyFemale}%` : `Male ${store.census2011.literacyMale}% · Female ${store.census2011.literacyFemale}%`}
            </p>
          </div>
        </div>
        <p className="mt-2 text-[11px] text-amber-800">
          * {isHi ? store.census2011.literacyNoteHi : store.census2011.literacyNoteEn}
        </p>

        {/* 8 LGD Revenue Villages */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {store.villageStats.villages.map((v) => (
            <div key={v.lgdCode} className="rounded-xl border border-stone-200 bg-[#FFFBF5] p-4">
              <p className="text-sm font-bold text-stone-900">{isHi ? v.nameHi : v.nameEn}</p>
              <p className="mt-1 font-mono text-xs text-stone-500">LGD: {v.lgdCode}</p>
              <p className="mt-1 text-xs font-semibold text-[#C2410C]">
                {isHi ? "जनसंख्या:" : "Population:"} {v.population.toLocaleString("en-IN")}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Gorakhpur District, Gola Tehsil, Barhalganj Block & Rivers */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs">
          <h2 className="text-lg font-bold text-[#7F1D1D]">
            {isHi ? "गोरखपुर जिला, गोला तहसील एवं बड़हलगंज ब्लॉक" : "Gorakhpur District, Gola Tehsil & Barhalganj Block"}
          </h2>
          <div className="mt-4 space-y-2 text-xs text-stone-700">
            <p>
              <strong>{isHi ? "जिला क्षेत्रफल:" : "District Area:"}</strong>{" "}
              {store.adminHierarchy.districtAreaSqKm} km² ·{" "}
              <strong>{isHi ? "कुल आबादी:" : "District Pop:"}</strong>{" "}
              {store.adminHierarchy.districtPopulation.toLocaleString("en-IN")}
            </p>
            <p>
              <strong>{isHi ? "जिला इकाई:" : "District Units:"}</strong>{" "}
              {store.adminHierarchy.tehsils} {isHi ? "तहसील" : "Tehsils"} ·{" "}
              {store.adminHierarchy.blocks} {isHi ? "ब्लॉक" : "Blocks"} ·{" "}
              {store.adminHierarchy.gramSabhas.toLocaleString("en-IN")} {isHi ? "ग्राम सभा" : "Gram Sabhas"} ·{" "}
              {store.adminHierarchy.villages.toLocaleString("en-IN")} {isHi ? "ग्राम" : "Villages"}
            </p>
            <p>
              <strong>{isHi ? "गोला तहसील ब्लॉक:" : "Gola Tehsil Blocks:"}</strong>{" "}
              {isHi ? store.adminHierarchy.tehsilBlocksHi : store.adminHierarchy.tehsilBlocksEn}
            </p>
            <p>
              <strong>{isHi ? "बड़हलगंज ब्लॉक:" : "Barhalganj Block:"}</strong>{" "}
              {store.adminHierarchy.blockGps} {isHi ? "ग्राम पंचायत" : "GPs"} ·{" "}
              {store.adminHierarchy.blockVillages} {isHi ? "ग्राम" : "Villages"} ·{" "}
              {isHi ? store.adminHierarchy.blockPop2001Hi : store.adminHierarchy.blockPop2001En}
            </p>
          </div>

          <h3 className="mt-5 text-sm font-bold text-[#7F1D1D]">
            {isHi ? "गोरखपुर की प्रमुख नदियां (जिले में लंबाई)" : "Major Rivers in Gorakhpur"}
          </h3>
          <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
            {store.adminHierarchy.rivers.map((r) => (
              <div key={r.nameEn} className="flex justify-between rounded-lg bg-[#FFFBF5] px-3 py-1.5">
                <span>{isHi ? r.nameHi : r.nameEn}</span>
                <strong className="font-mono text-[#7F1D1D]">{r.km} km</strong>
              </div>
            ))}
          </div>
        </div>

        {/* Nearby Areas & NH-227A / Ugrasen Setu */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs">
            <h2 className="text-lg font-bold text-[#7F1D1D]">
              {isHi ? "नजदीकी क्षेत्र और बाजार" : "Nearby Areas & Bazaars"}
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {store.adminHierarchy.nearbyAreas.map((a) => (
                <div key={a.nameEn} className="rounded-xl border border-stone-200 bg-[#FFFBF5] p-3 text-xs">
                  <p className="font-bold text-[#7F1D1D]">{isHi ? a.nameHi : a.nameEn}</p>
                  <p className="mt-1 text-stone-600">{isHi ? a.detailHi : a.detailEn}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6 shadow-2xs text-xs">
            <h2 className="text-base font-bold text-[#7F1D1D]">
              {isHi ? "NH-227A (राम जानकी मार्ग) एवं उग्रसेन सेतु" : "NH-227A (Ram Janki Marg) & Ugrasen Setu"}
            </h2>
            <p className="mt-2 font-medium text-stone-800">
              {isHi ? store.highwayAndBridge.routeHi : store.highwayAndBridge.routeEn}
            </p>
            <p className="mt-2 text-stone-700">
              {isHi ? store.highwayAndBridge.culturalHi : store.highwayAndBridge.culturalEn}
            </p>
            <div className="mt-3 rounded-lg border border-amber-300 bg-white p-3">
              <p className="font-bold text-amber-900">
                {isHi ? store.highwayAndBridge.bridgeAlertTitleHi : store.highwayAndBridge.bridgeAlertTitleEn}
              </p>
              <p className="mt-0.5 text-[11px] text-stone-500">
                {isHi ? store.highwayAndBridge.bridgeAlertSourceHi : store.highwayAndBridge.bridgeAlertSourceEn}
              </p>
              <p className="mt-1 text-stone-700">
                {isHi ? store.highwayAndBridge.bridgeAlertDetailHi : store.highwayAndBridge.bridgeAlertDetailEn}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div id="map" className="mt-8 overflow-hidden rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs">
        <h2 className="mb-4 text-lg font-bold text-[#7F1D1D]">{tNav("aboutMap")}</h2>
        <iframe
          title="Patna Village Map"
          src="https://www.openstreetmap.org/export/embed.html?bbox=83.635%2C26.292%2C83.668%2C26.314&layer=mapnik&marker=26.3024%2C83.6520"
          className="h-80 w-full rounded-xl"
        />
      </div>
    </main>
  );
}
