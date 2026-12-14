import { motion } from "framer-motion";
import { ArrowDownRight, Compass, ExternalLink, Navigation } from "lucide-react";
import { HERO_STATS, STREET_VIEW_URL } from "@/data/patnaData";

export function PatnaHero() {
  return (
    <section id="top" className="border-b border-stone-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1.5 text-xs font-medium tracking-wider text-amber-800 uppercase">
            <Compass className="h-3.5 w-3.5 text-amber-600" />
            26.3024°N, 83.6520°E · Gorakhpur–Deoria Border
          </div>

          <h1
            className="text-4xl font-normal tracking-tight text-stone-900 sm:text-6xl"
            style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
          >
            Patna Ghat, <span className="italic text-amber-700">Barhalganj</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg">
            Rapti nadi ke kinaare Ugrasen Setu aur NH-227A (Ram Janki Marg) par basa
            Gorakhpur jile ka mahatvapurna ghat aur gram panchayat kshetra. Verified
            Census 2011 aankde, prashasnik jaankari, aur interactive map points ek
            jagah — jahan jo verify nahi hai woh saaf likha hai.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#map-3d"
              className="inline-flex items-center gap-2 rounded-lg bg-stone-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-700"
            >
              <Navigation className="h-4 w-4" />
              Interactive Map & 3D Drive
            </a>
            <a
              href={STREET_VIEW_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-5 py-3 text-sm font-medium text-stone-800 transition hover:border-amber-600 hover:text-amber-800"
            >
              Open Google Street View
              <ExternalLink className="h-4 w-4" />
            </a>
            <a
              href="#disambiguation"
              className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-stone-600 transition hover:text-stone-900"
            >
              3 Patna ka confusion samjhein
              <ArrowDownRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-stone-200 bg-stone-50 p-4"
            >
              <p className="text-[11px] font-medium tracking-wider text-stone-500 uppercase">
                {stat.label}
              </p>
              <p className="mt-1.5 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-stone-500">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
