import {
  Building2,
  ExternalLink,
  GraduationCap,
  Hammer,
  Hospital,
  Landmark,
  Mail,
  MapPin,
  Phone,
  Route,
  Store,
  Users,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { AboutCircularShowcase } from "@/components/about/AboutCircularShowcase";
import { ComplaintForm } from "@/components/forms/ComplaintForm";
import { HomeGalleryShowcase } from "@/components/gallery/HomeGalleryShowcase";
import { HomeHeroSection } from "@/components/homepage/HomeHeroSection";
import { NoticesAndMeetingsSpotlight } from "@/components/homepage/NoticesAndMeetingsSpotlight";
import { PortalLinksMarquee } from "@/components/homepage/PortalLinksMarquee";
import { SchemesShowcaseSection } from "@/components/homepage/SchemesShowcaseSection";
import { TemplesAndSchoolsSection } from "@/components/homepage/TemplesAndSchoolsSection";
import { Link } from "@/i18n/routing";
import { readPortalStore } from "@/services/portal.service";

export const dynamic = "force-dynamic";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isHi = locale === "hi";
  const tHome = await getTranslations("home");
  const tCommon = await getTranslations("common");
  const store = await readPortalStore();

  return (
    <main>
      {/* Hero Section */}
      <HomeHeroSection />

      {/* Key Village Statistics (Cardless Clean Metric Strip) */}
      <section className="border-b border-orange-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-2 border-b border-orange-100 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-bold tracking-[0.2em] text-[#C2410C] uppercase">
                {isHi ? "प्रमुख जनसांख्यिकीय विवरण" : "KEY DEMOGRAPHIC OVERVIEW"}
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[#7F1D1D] sm:text-3xl">
                {tHome("statsTitle")}
              </h2>
              <p className="mt-1 text-xs text-stone-600">{tHome("statsSub")}</p>
            </div>
            <Link href="/about" className="text-xs font-bold text-[#C2410C] hover:underline">
              {tHome("viewAll")} →
            </Link>
          </div>

          <dl className="mt-8 grid grid-cols-2 divide-y divide-orange-200/80 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            <div className="py-4 pr-4 sm:py-2 sm:pr-6">
              <dt className="text-xs font-semibold text-stone-600">{tHome("statVillagePop")}</dt>
              <dd className="mt-2 text-3xl font-extrabold tracking-tight text-[#7F1D1D] sm:text-4xl">
                {store.villageStats.patanaPopulation2011.toLocaleString("en-IN")}
              </dd>
            </div>

            <div className="py-4 pl-4 sm:px-6 sm:py-2">
              <dt className="text-xs font-semibold text-stone-600">{tHome("statGpPop")}</dt>
              <dd className="mt-2 text-3xl font-extrabold tracking-tight text-[#7F1D1D] sm:text-4xl">
                {store.villageStats.gpTotalPopulation.toLocaleString("en-IN")}
              </dd>
            </div>

            <div className="py-4 pr-4 sm:px-6 sm:py-2">
              <dt className="text-xs font-semibold text-stone-600">{tHome("statArea")}</dt>
              <dd className="mt-2 text-3xl font-extrabold tracking-tight text-[#C2410C] sm:text-4xl">
                {store.villageStats.areaHectares} <span className="text-lg font-bold">ha</span>
              </dd>
            </div>

            <div className="py-4 pl-4 sm:py-2 sm:pl-6">
              <dt className="text-xs font-semibold text-stone-600">{tHome("statPin")}</dt>
              <dd className="mt-2 font-mono text-3xl font-extrabold tracking-tight text-[#F59E0B] sm:text-4xl">
                {store.villageStats.pinCode}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Short About Gram Panchayat Patna Showcase */}
      <section className="border-b border-orange-200 bg-[#FFFBF5] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AboutCircularShowcase isHi={isHi} />
        </div>
      </section>

      {/* Representatives & Officials */}
      <section className="border-b border-stone-200 bg-[#FFFBF5] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold text-[#7F1D1D]">
              <Users className="h-6 w-6 text-[#F59E0B]" />
              {tHome("representativesTitle")}
            </h2>
            <Link href="/panchayat" className="text-xs font-semibold text-[#C2410C] hover:underline">
              {tHome("viewAll")} →
            </Link>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {store.representatives.map((rep) => (
              <div
                key={rep.id}
                className="group overflow-hidden rounded-2xl border border-orange-200 bg-white shadow-xs transition duration-300 hover:-translate-y-1 hover:border-[#C2410C] hover:shadow-md"
              >
                {/* Top Panchayat Campus Banner + Overlapping Avatar */}
                <div className="relative h-24 w-full overflow-hidden bg-[#7F1D1D]">
                  <img
                    src="/images/gram-sachivalaya-patna.jpg"
                    alt={isHi ? rep.nameHi : rep.nameEn}
                    className="h-full w-full object-cover opacity-35 transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#7F1D1D]/90 via-[#7F1D1D]/40 to-transparent" />
                  <span className="absolute top-3 right-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-[#7F1D1D] shadow-2xs">
                    ✓ {rep.sourceLabel}
                  </span>
                </div>

                <div className="relative px-5 pt-9 pb-5">
                  <div className="absolute -top-8 left-5 flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-[#FFFBF5] text-lg font-extrabold text-[#7F1D1D] shadow-md ring-1 ring-orange-200">
                    {rep.photoUrl ? (
                      <img
                        src={rep.photoUrl}
                        alt={isHi ? rep.nameHi : rep.nameEn}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span>{(isHi ? rep.nameHi : rep.nameEn).slice(0, 1)}</span>
                    )}
                  </div>

                  <p className="text-[11px] font-bold tracking-wider text-[#C2410C] uppercase">
                    {isHi ? rep.roleHi : rep.roleEn}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-stone-900">
                    {isHi ? rep.nameHi : rep.nameEn}
                  </h3>
                  <div className="mt-3 space-y-1 border-t border-orange-100 pt-2.5 text-xs text-stone-600">
                    {rep.contactPublic && (
                      <p className="font-mono font-semibold text-[#7F1D1D]">
                        {rep.contactPublic}
                      </p>
                    )}
                    {rep.emailPublic && (
                      <p className="truncate text-[11px] text-stone-500">{rep.emailPublic}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notices & Upcoming Meetings Spotlight */}
      <NoticesAndMeetingsSpotlight notices={store.notices} meetings={store.meetings} />

      {/* Development Projects & Government Schemes */}
      <section className="border-b border-stone-200 bg-[#FFFBF5] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-2xl font-bold text-[#7F1D1D]">
              <Hammer className="h-6 w-6 text-[#F59E0B]" />
              {tHome("worksTitle")}
            </h2>
            <Link href="/development" className="text-xs font-semibold text-[#C2410C] hover:underline">
              {tHome("viewAll")} →
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {store.projects.slice(0, 4).map((p) => (
              <div key={p.id} className="rounded-xl border border-stone-200 bg-white p-5 shadow-2xs">
                <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[10px] font-semibold text-[#C2410C]">
                  {p.status}
                </span>
                <h3 className="mt-2.5 text-sm font-bold text-stone-900">
                  {isHi ? p.titleHi : p.titleEn}
                </h3>
                <p className="mt-1 text-xs text-stone-600">
                  {isHi ? p.descriptionHi : p.descriptionEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Government Schemes Interactive Showcase */}
      <SchemesShowcaseSection schemes={store.schemes} />

      {/* Unified Animated Temples & Schools Section */}
      <TemplesAndSchoolsSection
        temples={store.temples.slice(0, 3)}
        schools={store.schools.slice(0, 3)}
      />

      {/* Gallery 3D Coverflow Showcase */}
      <HomeGalleryShowcase categories={store.galleryCategories} media={store.galleryMedia} />

      {/* Public Utility (Verified Points) + External Government Links & Map */}
      <section className="border-b border-stone-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 grid gap-10 lg:grid-cols-12">
            {/* Left: Public Utility (Verified Points) with Icons */}
            <div className="lg:col-span-7">
              <h2 className="text-xs font-bold tracking-[0.2em] text-[#7F1D1D] uppercase sm:text-sm">
                {isHi ? "सार्वजनिक उपयोगिता (प्रमाणित बिंदु)" : "PUBLIC UTILITY (VERIFIED POINTS)"}
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                {store.publicUtilities.map((item, idx) => {
                  const UTILITY_ICONS = [
                    Landmark,
                    Hospital,
                    GraduationCap,
                    Mail,
                    Building2,
                    MapPin,
                    Route,
                    Store,
                  ];
                  const Icon = UTILITY_ICONS[idx % UTILITY_ICONS.length];
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-orange-200 bg-white px-4 py-3.5 shadow-2xs transition hover:border-[#C2410C]"
                    >
                      <Icon className="h-5 w-5 shrink-0 text-[#C2410C]" />
                      <div className="text-right">
                        <p className="text-[11px] font-medium text-stone-600">
                          {isHi ? item.labelHi : item.labelEn}
                        </p>
                        <p className="mt-0.5 text-lg font-bold text-[#7F1D1D]">{item.count}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Quick Links (Clean Dashed-Divider List) */}
            <div className="lg:col-span-5">
              <h2 className="text-xs font-bold tracking-[0.2em] text-[#7F1D1D] uppercase sm:text-sm">
                {isHi ? "त्वरित लिंक (QUICK LINKS)" : "QUICK LINKS"}
              </h2>
              <div className="mt-4 divide-y divide-dashed divide-orange-200 border-b border-dashed border-orange-200">
                {[
                  {
                    hi: "गोरखपुर जिला पोर्टल (gorakhpur.nic.in)",
                    en: "Gorakhpur District Portal (gorakhpur.nic.in)",
                    url: "https://gorakhpur.nic.in/",
                  },
                  {
                    hi: "Google Maps Street View 3D (पटना घाट)",
                    en: "Google Maps Street View 3D (Patna Ghat)",
                    url: "https://www.google.com/maps/@26.3037451,83.6510682,92a,75y,242.22h,90t/data=!3m7!1e1!3m5!1s1LULy9ymDnydmpKYoUYSvQ!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D0%26panoid%3D1LULy9ymDnydmpKYoUYSvQ%26yaw%3D242.2205367885307!7i13312!8i6656?entry=ttu",
                  },
                  {
                    hi: "जनगणना 2011 भारत (पटना डेटा)",
                    en: "Census 2011 India (Patana Data)",
                    url: "https://www.census2011.co.in/",
                  },
                  {
                    hi: "यूपी भूलेख भूमि अभिलेख (UP Bhulekh)",
                    en: "UP Bhulekh Land Records",
                    url: "https://upbhulekh.gov.in/",
                  },
                  {
                    hi: "ई-डिस्ट्रिक्ट उत्तर प्रदेश (e-District UP)",
                    en: "e-District Uttar Pradesh",
                    url: "https://edistrict.up.gov.in/",
                  },
                  {
                    hi: "पटना घाट पिन — Google Maps",
                    en: "Patna Ghat Pin on Google Maps",
                    url: "https://www.google.com/maps/search/?api=1&query=26.3024481,83.6520065",
                  },
                ].map((q) => (
                  <a
                    key={q.url}
                    href={q.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-3 py-3 text-xs font-semibold text-stone-800 transition hover:text-[#C2410C]"
                  >
                    <span>{isHi ? q.hi : q.en}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-stone-400" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <PortalLinksMarquee links={store.importantLinks} />

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <div>
              <h2 className="flex items-center gap-2 text-xl font-bold text-[#7F1D1D]">
                <MapPin className="h-5 w-5 text-[#F59E0B]" />
                {tHome("mapTitle")}
              </h2>
              <div className="mt-4 overflow-hidden rounded-2xl border border-stone-200">
                <iframe
                  title="Gram Panchayat Patna Map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=83.635%2C26.292%2C83.668%2C26.314&layer=mapnik&marker=26.3024%2C83.6520"
                  className="h-72 w-full"
                />
              </div>
            </div>

            <div>
              <h2 className="flex items-center gap-2 text-xl font-bold text-[#7F1D1D]">
                <Phone className="h-5 w-5 text-[#F59E0B]" />
                {tHome("emergencyTitle")}
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {store.emergencyContacts.map((c) => (
                  <div key={c.id} className="rounded-xl border border-stone-200 bg-[#FFFBF5] p-4">
                    <p className="text-xs font-medium text-stone-600">
                      {isHi ? c.labelHi : c.labelEn}
                    </p>
                    <p className="mt-1 font-mono text-base font-bold text-[#7F1D1D]">{c.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Citizen Complaints & Suggestions */}
      <section className="bg-[#FFFBF5] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 flex items-center gap-2 text-2xl font-bold text-[#7F1D1D]">
            <Building2 className="h-6 w-6 text-[#F59E0B]" />
            {tHome("complaintTitle")}
          </h2>
          <ComplaintForm />
        </div>
      </section>
    </main>
  );
}
