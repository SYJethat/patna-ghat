import { motion } from "framer-motion";
import { AlertOctagon, Route, Sparkles } from "lucide-react";

const ROUTE_STOPS = [
  "Ayodhya",
  "Chhawni",
  "Kalwari",
  "Barhalganj",
  "Patna Ghat (Ugrasen Setu)",
  "Barhaj",
  "Bihar Border (218 km UP)",
  "Siwan & Mehsi (111.3 km Bihar)",
];

export function RoadsAndBridge() {
  return (
    <section id="highways" className="border-b border-stone-200 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-amber-700 uppercase">
            05 & 06 · Ram Janki Marg & Ugrasen Setu
          </p>
          <h2
            className="mt-2 text-3xl font-normal tracking-tight text-stone-900 sm:text-4xl"
            style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
          >
            NH-227A Corridor aur Rapti Nadi ka Pul
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mt-10 rounded-2xl border border-stone-200 bg-stone-50 p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-amber-700">
              <Route className="h-5 w-5" />
              <h3 className="text-base font-semibold text-stone-900">
                NH-227A (Ram Janki Marg) Route
              </h3>
            </div>
            <span className="text-xs text-stone-500">
              Barhalganj NH-29 (Varanasi–Nautanwa) par bhi sthit hai
            </span>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {ROUTE_STOPS.map((stop, idx) => (
              <motion.div
                key={stop}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="flex items-center gap-2"
              >
                <span
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                    stop.includes("Patna Ghat") || stop.includes("Barhalganj")
                      ? "border-amber-300 bg-amber-50 text-amber-900"
                      : "border-stone-200 bg-white text-stone-700"
                  }`}
                >
                  {stop}
                </span>
                {idx < ROUTE_STOPS.length - 1 && (
                  <span className="text-xs text-amber-600">→</span>
                )}
              </motion.div>
            ))}
          </div>

          <div className="mt-6 grid gap-4 border-t border-stone-200 pt-5 sm:grid-cols-3">
            {[
              {
                title: "Sanskritik Mahatva",
                icon: true,
                body: "Ram-Sita baraat ka antim padaav Derwa tha, jo ab Barhalganj ke Ramnagar Dumri gaav mein hai. Vivah Panchami par is marg ki parikrama hoti hai.",
              },
              {
                title: "2021 Highway Update",
                icon: false,
                body: "Ayodhya–Barhalganj (152 km) aur Barhalganj–Mehraula Ghat, Deoria (61 km) ki sadak shuru honi thi. Abhi ki sthiti verify nahi hui hai.",
              },
              {
                title: "Future Expressway",
                icon: false,
                body: "Prastavit Gorakhpur–Siliguri 6-lane Expressway is kshetra ki connectivity aur badha sakta hai.",
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -2 }}
                className="rounded-xl border border-stone-200 bg-white p-4"
              >
                <p className="flex items-center gap-1.5 text-xs font-semibold text-amber-800">
                  {card.icon && <Sparkles className="h-3.5 w-3.5" />}
                  {card.title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-stone-600">{card.body}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="mt-6 rounded-2xl border border-rose-200 bg-rose-50/70 p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <AlertOctagon className="mt-0.5 h-6 w-6 shrink-0 text-rose-600" />
              <div>
                <h3 className="text-lg font-semibold text-stone-900">
                  Ugrasen Setu (Patna Ghat Pul) — Sadak Sthiti Report
                </h3>
                <p className="mt-1 text-xs font-medium text-rose-700">
                  Source: Amar Ujala (28 Oct 2026) · 2 mahine purani khabar — current status check
                  karni hogi
                </p>
              </div>
            </div>
            <span className="rounded-full border border-rose-300 bg-white px-3 py-1 text-[11px] font-semibold tracking-wider text-rose-700 uppercase">
              Heavy Vehicles Restricted (Reported)
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-stone-700">
            Rapti nadi par Ram Janki Marg ke Ugrasen Setu ki sadak ek baar phir dhansi, jahan
            pehle bhi pul kshatigrast hua tha. Bhaari vaahanon ka aana-jaana band kiya gaya. Ye pul
            Gorakhpur aur Deoria ki seema par hai aur roz hazaron gaadiyaan guzarti hain. Purv
            pradhan <strong>Hriday Shankar Singh</strong> ne purane pul ke samaanantar{" "}
            <strong>do-lane ka naya pul</strong> banane ki maang ki hai.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
