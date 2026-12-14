import { motion } from "framer-motion";
import {
  BookOpen,
  Building2,
  Compass,
  ExternalLink,
  Home,
  Languages,
  Map as MapIcon,
  MapPin,
  Navigation,
  Users,
} from "lucide-react";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { CENSUS_DATA, STREET_VIEW_URL } from "@/data/patnaData";

export function VillageAtAGlance() {
  const glanceStats = [
    {
      label: "Area (Patana)",
      value: <AnimatedCounter value={CENSUS_DATA.areaHectares} decimals={2} suffix=" ha" />,
      Icon: MapIcon,
    },
    {
      label: "Population (2011)",
      value: <AnimatedCounter value={CENSUS_DATA.totalPopulation} />,
      Icon: Users,
    },
    {
      label: "Language",
      value: "Hindi, Bhojpuri",
      Icon: Languages,
    },
    {
      label: "Literacy Rate",
      value: <AnimatedCounter value={CENSUS_DATA.literacyOverall} decimals={2} suffix="%" />,
      Icon: BookOpen,
    },
    {
      label: "Households",
      value: <AnimatedCounter value={CENSUS_DATA.households} />,
      Icon: Home,
    },
    {
      label: "Block / Tehsil",
      value: "Barhalganj / Gola",
      Icon: Building2,
    },
  ];

  const keyCards = [
    {
      title: "Gorakhpur District",
      subtitle: "Pop: 44,40,895 · 7 Tehsils · 19 Blocks",
      badge: "gorakhpur.nic.in",
    },
    {
      title: "Barhalganj Block",
      subtitle: "69 Gram Panchayats · 206 Villages",
      badge: "Gola Tehsil",
    },
    {
      title: "Barhalganj Sub PO",
      subtitle: "PIN 273402 · +91-5525-280026",
      badge: "Postal",
    },
  ];

  return (
    <section id="glance" className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-sm font-bold tracking-wider text-stone-800 uppercase">
          Village at a Glance
        </h2>

        {/* Row 1: Mini Map + 2x3 Stat Grid + 3 Stacked Info Cards */}
        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          {/* Real Google Maps Embed Card */}
          <div className="overflow-hidden rounded border border-stone-200 bg-stone-50 lg:col-span-3">
            <div className="relative h-56 w-full bg-stone-100">
              <iframe
                title="Patna Ghat Real Map"
                src="https://maps.google.com/maps?q=26.3024481,83.6520065&z=14&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href="https://www.google.com/maps/search/?api=1&query=26.3024481,83.6520065"
                target="_blank"
                rel="noreferrer"
                className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded bg-white/95 px-2.5 py-1 text-[11px] font-medium text-stone-800 shadow-sm hover:text-[#74570c]"
              >
                Open in Maps
                <ExternalLink className="h-2.5 w-2.5" />
              </a>
            </div>
          </div>

          {/* 2x3 Crisp Stat Cards */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {glanceStats.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  whileHover={{ y: -2 }}
                  className="flex flex-col items-center justify-center rounded border border-stone-200 bg-white p-3.5 text-center shadow-2xs"
                >
                  <item.Icon className="h-5 w-5 text-[#74570c]" strokeWidth={1.6} />
                  <p className="mt-2 text-[11px] font-medium text-stone-500">{item.label}</p>
                  <p className="mt-0.5 text-xs font-bold text-stone-900">{item.value}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-3 text-center">
              <a
                href="#census"
                className="inline-flex items-center gap-1 rounded-full bg-[#74570c] px-4 py-1 text-[11px] font-semibold text-white transition hover:bg-[#5c4509]"
              >
                More &gt;
              </a>
            </div>
          </div>

          {/* 3 Stacked Administrative Cards */}
          <div className="flex flex-col justify-between gap-2.5 lg:col-span-4">
            {keyCards.map((c) => (
              <div
                key={c.title}
                className="flex items-center gap-3 rounded border border-stone-200 bg-white p-3 shadow-2xs"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-amber-50 text-[#74570c]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold text-stone-900">{c.title}</p>
                  <p className="truncate text-[11px] text-stone-600">{c.subtitle}</p>
                  <span className="mt-1 inline-block text-[10px] font-semibold text-[#74570c]">
                    {c.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: About Patna Ghat + Explore Your Village Card */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <h3 className="text-base font-bold text-stone-900">About Patna Ghat, Barhalganj</h3>
            <p className="mt-2.5 text-xs leading-relaxed text-stone-600 sm:text-sm">
              Patna Ghat sits on the Gorakhpur–Deoria border along the Rapti River and{" "}
              <strong>NH-227A (Ram Janki Marg)</strong>, anchored by the{" "}
              <strong>Ugrasen Setu</strong> bridge. In local usage, &ldquo;Patna&rdquo; refers to
              three distinct places: Patna Ghat (bridge &amp; riverfront), Patna Chauraha inside
              Barhalganj town, and Patana revenue village in Census 2011 (2,142 residents).
            </p>
            <a
              href="#disambiguation"
              className="mt-4 inline-flex items-center gap-1 rounded-full border border-[#74570c]/40 px-4 py-1 text-[11px] font-semibold text-[#74570c] transition hover:bg-[#74570c] hover:text-white"
            >
              Read More &gt;
            </a>
          </div>

          <div className="rounded-lg border-2 border-[#74570c] bg-white p-4 shadow-xs lg:col-span-6">
            <div className="grid items-center gap-4 sm:grid-cols-2">
              <div className="relative h-36 overflow-hidden rounded bg-stone-900">
                <img
                  src="https://cdn.21st.dev/assets/mirror/4b/4b2b5e40828b5e0ac6f0fb1a22ea64c0f6bea75842fe9e236c134cb365171df7.webp"
                  alt="Explore Patna Ghat"
                  className="h-full w-full object-cover opacity-85"
                />
              </div>
              <div>
                <p className="text-xs font-bold tracking-wider text-stone-900 uppercase">
                  Explore Your Village
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-stone-500">
                  Discover coordinates, NH-227A route, and 10 mapped places around Barhalganj.
                </p>
                <ul className="mt-3 space-y-1.5 text-xs font-medium text-[#74570c]">
                  <li>
                    <a href="#map-3d" className="inline-flex items-center gap-1.5 hover:underline">
                      <Compass className="h-3.5 w-3.5" />
                      10 Mapped Places
                    </a>
                  </li>
                  <li>
                    <a href="#highways" className="inline-flex items-center gap-1.5 hover:underline">
                      <Navigation className="h-3.5 w-3.5" />
                      Ram Janki Marg &amp; Setu
                    </a>
                  </li>
                  <li>
                    <a
                      href={STREET_VIEW_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 hover:underline"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Google Street View 3D
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
