import { motion } from "framer-motion";
import { Building2, ExternalLink, Landmark, Mail, Phone, ShieldAlert, Waves } from "lucide-react";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import {
  ADMIN_HIERARCHY,
  MERI_PANCHAYAT_META,
  NEARBY_HIGHLIGHTS,
  PANCHAYAT_LGD_CODE,
  PANCHAYAT_VILLAGE_DETAILS,
} from "@/data/patnaData";

export function AdminAndVillages() {
  const { atAGlance, rivers, helplines } = ADMIN_HIERARCHY.district;

  return (
    <section id="admin" className="border-b border-stone-200 bg-stone-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-amber-700 uppercase">
              03 & 04 · Prashasan, Rivers & District Portal
            </p>
            <h2
              className="mt-2 text-3xl font-normal tracking-tight text-stone-900 sm:text-4xl"
              style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
            >
              Gorakhpur District & Patna Gram Panchayat
            </h2>
          </div>
          <a
            href={ADMIN_HIERARCHY.district.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 hover:underline"
          >
            Official District Portal: gorakhpur.nic.in
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* District At a Glance Strip from gorakhpur.nic.in */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-stone-200 bg-white p-4">
            <p className="text-[11px] font-medium tracking-wider text-stone-500 uppercase">
              District Area
            </p>
            <p className="mt-1 text-2xl font-semibold text-stone-900">
              <AnimatedCounter value={atAGlance.areaSqKm} decimals={1} suffix=" km²" />
            </p>
            <p className="mt-1 text-xs text-stone-500">HQ: {atAGlance.headquarters}</p>
          </div>
          <div className="rounded-xl border border-stone-200 bg-white p-4">
            <p className="text-[11px] font-medium tracking-wider text-stone-500 uppercase">
              District Population
            </p>
            <p className="mt-1 text-2xl font-semibold text-stone-900">
              <AnimatedCounter value={atAGlance.totalPopulation} indianFormat />
            </p>
            <p className="mt-1 text-xs text-stone-500">gorakhpur.nic.in</p>
          </div>
          <div className="rounded-xl border border-stone-200 bg-white p-4">
            <p className="text-[11px] font-medium tracking-wider text-stone-500 uppercase">
              Rural Population
            </p>
            <p className="mt-1 text-2xl font-semibold text-stone-900">
              <AnimatedCounter value={atAGlance.ruralPopulation} indianFormat />
            </p>
            <p className="mt-1 text-xs text-stone-500">
              Urban: {atAGlance.urbanPopulation.toLocaleString("en-IN")}
            </p>
          </div>
          <div className="rounded-xl border border-stone-200 bg-white p-4">
            <p className="text-[11px] font-medium tracking-wider text-stone-500 uppercase">
              Longest River
            </p>
            <p className="mt-1 text-2xl font-semibold text-amber-700">
              <AnimatedCounter value={134} suffix=" km" />
            </p>
            <p className="mt-1 text-xs text-stone-500">Rapti River (Patna Ghat)</p>
          </div>
        </div>

        {/* 3-Column Administrative Hierarchy */}
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs"
          >
            <div className="flex items-center gap-2 text-amber-700">
              <Landmark className="h-5 w-5" />
              <h3 className="text-base font-semibold text-stone-900">
                {ADMIN_HIERARCHY.district.name}
              </h3>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {ADMIN_HIERARCHY.district.stats.map((s) => (
                <div key={s.label} className="rounded-xl border border-stone-200 bg-stone-50 p-3">
                  <p className="text-xl font-semibold text-stone-900">{s.value}</p>
                  <p className="text-[11px] text-stone-500 uppercase">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs"
          >
            <div className="flex items-center gap-2 text-amber-700">
              <Building2 className="h-5 w-5" />
              <h3 className="text-base font-semibold text-stone-900">
                {ADMIN_HIERARCHY.tehsil.name}
              </h3>
            </div>
            <div className="mt-4 space-y-3 text-sm text-stone-600">
              <div>
                <p className="text-xs font-semibold tracking-wider text-stone-400 uppercase">
                  Blocks under Gola Tehsil
                </p>
                <p className="mt-1 font-medium text-stone-900">
                  {ADMIN_HIERARCHY.tehsil.blocks.join(" · ")}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wider text-stone-400 uppercase">
                  Town Areas (Nagar Panchayat)
                </p>
                <ul className="mt-1 space-y-1 text-xs text-stone-600">
                  {ADMIN_HIERARCHY.tehsil.townAreas.map((t) => (
                    <li key={t}>• {t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs"
          >
            <div className="flex items-center gap-2 text-amber-700">
              <Mail className="h-5 w-5" />
              <h3 className="text-base font-semibold text-stone-900">
                {ADMIN_HIERARCHY.block.name}
              </h3>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-stone-600">
              <li>
                <strong className="text-stone-900">{ADMIN_HIERARCHY.block.gramPanchayats}</strong>{" "}
                Gram Panchayats ·{" "}
                <strong className="text-stone-900">{ADMIN_HIERARCHY.block.villages}</strong>{" "}
                Villages
              </li>
              <li className="text-xs text-stone-500">
                Block Population (2001): {ADMIN_HIERARCHY.block.population2001}
              </li>
              <li className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" />
                <span>{ADMIN_HIERARCHY.block.postOffice}</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Animated Rivers Chart + Official Helplines */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs">
            <div className="flex items-center gap-2 text-sky-700">
              <Waves className="h-5 w-5" />
              <h3 className="text-base font-semibold text-stone-900">
                Major Rivers in Gorakhpur (Length in District)
              </h3>
            </div>
            <div className="mt-4 space-y-3">
              {rivers.map((r, idx) => (
                <div key={r.name}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className={idx === 0 ? "font-semibold text-amber-800" : "text-stone-700"}>
                      {r.name}
                    </span>
                    <span className="font-mono font-semibold text-stone-900">{r.km} km</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-stone-100">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(r.km / 134) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.75, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                      className={`h-full rounded-full ${
                        idx === 0 ? "bg-amber-500" : "bg-sky-600/75"
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs">
            <div className="flex items-center gap-2 text-amber-700">
              <ShieldAlert className="h-5 w-5" />
              <h3 className="text-base font-semibold text-stone-900">
                Official Helplines & Police Stations (gorakhpur.nic.in)
              </h3>
            </div>
            <div className="mt-4 space-y-2.5">
              {helplines.map((h) => (
                <div
                  key={h.office}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-xs"
                >
                  <span className="font-medium text-stone-800">{h.office}</span>
                  <span className="font-mono font-semibold text-amber-800">{h.contact}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Patna Gram Panchayat Villages & Nearby Highlights */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-stone-900">
                Patna Gram Panchayat ke Gaav
              </h3>
              <span className="rounded-full border border-[#74570c]/30 bg-amber-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#74570c]">
                GP: {PANCHAYAT_LGD_CODE} · BP: {MERI_PANCHAYAT_META.blockLgdCode} · ZP:{" "}
                {MERI_PANCHAYAT_META.districtLgdCode}
              </span>
            </div>
            <p className="mt-1 text-xs text-stone-500">
              Barhalganj Block ke antargat LGD-mapped {PANCHAYAT_VILLAGE_DETAILS.length} revenue
              villages · Total GP Population:{" "}
              <strong className="text-stone-800">
                {MERI_PANCHAYAT_META.totalPopulation.toLocaleString("en-IN")}
              </strong>{" "}
              (MeriPanchayat)
            </p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {PANCHAYAT_VILLAGE_DETAILS.map((v, i) => (
                <motion.div
                  key={v.lgdCode}
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-2 text-xs ${
                    v.name === "Patana"
                      ? "border-amber-400 bg-amber-50 text-amber-900"
                      : "border-stone-200 bg-stone-50 text-stone-700"
                  }`}
                >
                  <div>
                    <span className="font-semibold">{v.name}</span>
                    <span className="ml-1.5 font-mono text-[10px] text-stone-500">
                      LGD {v.lgdCode}
                    </span>
                  </div>
                  <span className="font-mono font-semibold text-stone-900">
                    {v.population.toLocaleString("en-IN")}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs">
            <h3 className="text-base font-semibold text-stone-900">
              Nazdeeki Kshetra aur Bazaar
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {NEARBY_HIGHLIGHTS.map((item) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-stone-200 bg-stone-50 p-3.5"
                >
                  <p className="text-xs font-semibold text-amber-800">{item.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-stone-600">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
