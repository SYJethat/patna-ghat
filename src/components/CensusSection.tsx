import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, BookOpen, Home, Maximize2, Users } from "lucide-react";
import { useState } from "react";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { CENSUS_DATA } from "@/data/patnaData";

type BreakdownTab = "total" | "children" | "sc";

const BREAKDOWN_TABS: {
  id: BreakdownTab;
  label: string;
  total: number;
  leftLabel: string;
  leftVal: number;
  rightLabel: string;
  rightVal: number;
  note: string;
}[] = [
  {
    id: "total",
    label: "Total Population",
    total: CENSUS_DATA.totalPopulation,
    leftLabel: "Purush (Male)",
    leftVal: CENSUS_DATA.male,
    rightLabel: "Mahila (Female)",
    rightVal: CENSUS_DATA.female,
    note: "Sex ratio ~971 females per 1,000 males across 314 households.",
  },
  {
    id: "children",
    label: "Children (0–6 yrs)",
    total: CENSUS_DATA.children0to6,
    leftLabel: "Ladke (Boys)",
    leftVal: CENSUS_DATA.boys0to6,
    rightLabel: "Ladkiyaan (Girls)",
    rightVal: CENSUS_DATA.girls0to6,
    note: "13.77% of the village population is in the 0–6 age group.",
  },
  {
    id: "sc",
    label: "SC Population",
    total: CENSUS_DATA.scPopulation,
    leftLabel: "SC Purush (Male)",
    leftVal: CENSUS_DATA.scMale,
    rightLabel: "SC Mahila (Female)",
    rightVal: CENSUS_DATA.scFemale,
    note: "20.9% of total population. ST population is not reported in Census 2011.",
  },
];

export function CensusSection() {
  const [tab, setTab] = useState<BreakdownTab>("total");
  const active = BREAKDOWN_TABS.find((t) => t.id === tab) ?? BREAKDOWN_TABS[0];
  const leftPct = ((active.leftVal / active.total) * 100).toFixed(1);
  const rightPct = ((active.rightVal / active.total) * 100).toFixed(1);

  return (
    <section id="census" className="border-b border-stone-200 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-amber-700 uppercase">
              02 · Census 2011 · Patana Gaav
            </p>
            <h2
              className="mt-2 text-3xl font-normal tracking-tight text-stone-900 sm:text-4xl"
              style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
            >
              Aabadi, Sakshrata aur Samajik Aankde
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-800">
            <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
            Patana = Patna Ghat confirmation baaki
          </span>
        </div>

        {/* Animated Top 4 Metric Cards */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              Icon: Users,
              label: "Kul Aabadi",
              val: <AnimatedCounter value={CENSUS_DATA.totalPopulation} />,
              sub: `Purush ${CENSUS_DATA.male.toLocaleString()} · Mahila ${CENSUS_DATA.female.toLocaleString()}`,
            },
            {
              Icon: Home,
              label: "Parivaar & Sex Ratio",
              val: (
                <>
                  <AnimatedCounter value={CENSUS_DATA.households} />{" "}
                  <span className="text-base font-normal text-stone-500">ghar</span>
                </>
              ),
              sub: `Sex ratio: ~${CENSUS_DATA.sexRatio} mahila / 1000 purush`,
            },
            {
              Icon: Maximize2,
              label: "Kshetrafal",
              val: (
                <>
                  <AnimatedCounter value={CENSUS_DATA.areaHectares} decimals={2} />{" "}
                  <span className="text-base font-normal text-stone-500">ha</span>
                </>
              ),
              sub: `Bachche (0–6): ${CENSUS_DATA.children0to6} (${CENSUS_DATA.boys0to6}M / ${CENSUS_DATA.girls0to6}F)`,
            },
            {
              Icon: BookOpen,
              label: "Anusuchit Jaati (SC)",
              val: (
                <>
                  <AnimatedCounter value={CENSUS_DATA.scPopulation} />{" "}
                  <span className="text-base font-normal text-amber-700">
                    ({CENSUS_DATA.scPercent}%)
                  </span>
                </>
              ),
              sub: `Purush ${CENSUS_DATA.scMale} · Mahila ${CENSUS_DATA.scFemale} · ST nahi`,
            },
          ].map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              whileHover={{ y: -3 }}
              className="rounded-2xl border border-stone-200 bg-stone-50 p-5 transition-shadow hover:shadow-sm"
            >
              <card.Icon className="h-5 w-5 text-amber-700" />
              <p className="mt-3 text-xs tracking-wider text-stone-500 uppercase">{card.label}</p>
              <p className="mt-1 text-3xl font-semibold text-stone-900">{card.val}</p>
              <p className="mt-2 text-xs text-stone-600">{card.sub}</p>
            </motion.div>
          ))}
        </div>

        {/* Interactive Population Breakdown + Literacy Bars */}
        <div className="mt-6 grid gap-6 lg:grid-cols-5">
          <div className="rounded-2xl border border-stone-200 bg-stone-50 p-6 lg:col-span-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-stone-900">Sakshrata (Literacy Rate)</h3>
              <span className="text-xs font-medium text-amber-700">
                57.14% vs 66.27% — Official PDF check pending
              </span>
            </div>

            <div className="mt-5 space-y-4">
              {[
                { label: "Kul Sakshrata (Overall)", val: CENSUS_DATA.literacyOverall },
                { label: "Purush Sakshrata (Male)", val: CENSUS_DATA.literacyMale },
                { label: "Mahila Sakshrata (Female)", val: CENSUS_DATA.literacyFemale },
              ].map((row, idx) => (
                <div key={row.label}>
                  <div className="mb-1.5 flex justify-between text-xs text-stone-700">
                    <span>{row.label}</span>
                    <span className="font-semibold text-stone-900">
                      <AnimatedCounter value={row.val} decimals={2} suffix="%" />
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-stone-200">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${row.val}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full bg-gradient-to-r from-amber-600 to-amber-400"
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-stone-500">{CENSUS_DATA.literacyAltNote}</p>
          </div>

          {/* Interactive Demographic Ratio Explorer */}
          <div className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-stone-50 p-6 lg:col-span-2">
            <div>
              <div className="flex flex-wrap gap-1.5">
                {BREAKDOWN_TABS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                      tab === t.id
                        ? "bg-stone-900 text-white"
                        : "bg-white text-stone-600 hover:bg-stone-200/70"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="mt-5"
                >
                  <p className="text-3xl font-semibold text-stone-900">
                    {active.total.toLocaleString()}
                  </p>
                  <div className="mt-3 flex h-3 overflow-hidden rounded-full bg-stone-200">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${leftPct}%` }}
                      transition={{ duration: 0.5 }}
                      className="bg-stone-800"
                    />
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${rightPct}%` }}
                      transition={{ duration: 0.5 }}
                      className="bg-amber-500"
                    />
                  </div>
                  <div className="mt-2.5 flex justify-between text-xs text-stone-600">
                    <span>
                      {active.leftLabel}: <strong className="text-stone-900">{active.leftVal}</strong>{" "}
                      ({leftPct}%)
                    </span>
                    <span>
                      {active.rightLabel}:{" "}
                      <strong className="text-amber-800">{active.rightVal}</strong> ({rightPct}%)
                    </span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-stone-600">{active.note}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="mt-4 border-t border-stone-200 pt-3 text-[11px] text-stone-500">
              Census mein sirf SC/ST gaav-wise public hota hai; baaki jaatiyon ka official breakdown
              public nahi hai.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
