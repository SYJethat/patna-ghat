import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Bell, FileText, Megaphone, Phone, Shield } from "lucide-react";
import { useState } from "react";
import { ADMIN_HIERARCHY, PENDING_CHECKLIST } from "@/data/patnaData";

type UpdateTab = "whats-new" | "pending" | "highways" | "census";

const UPDATE_TABS: {
  id: UpdateTab;
  label: string;
  Icon: typeof Bell;
  items: string[];
}[] = [
  {
    id: "whats-new",
    label: "What's New",
    Icon: Bell,
    items: [
      "Amar Ujala (28 Oct 2026): Ugrasen Setu par sadak dhansne se bhaari vaahanon ka aana-jaana band; naye 2-lane pul ki maang.",
      "gorakhpur.nic.in: Patana Barhalganj Block (Gola Tehsil) ke antargat revenue village & Gram Panchayat ke roop mein darj.",
      "Patna Chauraha (Barhalganj): Google reviews mein Shri Ram Parshuram Chauraha naam ka zikr (official notification pending).",
    ],
  },
  {
    id: "pending",
    label: "Verification",
    Icon: AlertCircle,
    items: [...PENDING_CHECKLIST],
  },
  {
    id: "highways",
    label: "Highways",
    Icon: Megaphone,
    items: [
      "NH-227A (Ram Janki Marg): UP mein 218 km (Ayodhya – Barhalganj – Barhaj – Bihar border), Bihar mein 111.3 km.",
      "Barhalganj NH-29 (Varanasi–Nautanwa) par bhi sthit hai.",
      "Prastavit Gorakhpur–Siliguri 6-lane Expressway connectivity plan mein shamil.",
    ],
  },
  {
    id: "census",
    label: "Census 2011",
    Icon: FileText,
    items: [
      "Patana Gaav: 2,142 aabadi (1,087 purush, 1,055 mahila), 314 parivaar, 140.89 hectare.",
      "Sakshrata: 57.14% (63.11% purush, 51.00% mahila) — doosri site par 66.27% likha hai (PDF match baaki).",
      "SC aabadi: 448 (~20.9%); ST report nahi hua. Baaki jaatiyon ka gaav-wise data public nahi hai.",
    ],
  },
];

export function UpdatesAndHelplines() {
  const [tab, setTab] = useState<UpdateTab>("whats-new");
  const active = UPDATE_TABS.find((t) => t.id === tab) ?? UPDATE_TABS[0];

  return (
    <section id="updates" className="border-y border-stone-200 bg-stone-100/80 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Latest Updates & Information (Bronze Tab Sidebar + White List) */}
          <div className="lg:col-span-6">
            <h2 className="text-sm font-bold tracking-wider text-stone-800 uppercase">
              Latest Updates &amp; Information
            </h2>
            <div className="mt-4 grid overflow-hidden rounded-lg border border-stone-200 bg-white shadow-xs sm:grid-cols-12">
              <div className="flex flex-col gap-1 bg-[#74570c] p-3 sm:col-span-4">
                {UPDATE_TABS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={`flex items-center gap-2 rounded px-3 py-2 text-left text-xs font-semibold transition ${
                      tab === t.id
                        ? "bg-white text-[#74570c]"
                        : "text-white/90 hover:bg-white/10"
                    }`}
                  >
                    <t.Icon className="h-3.5 w-3.5 shrink-0" />
                    <span>{t.label}</span>
                  </button>
                ))}
              </div>

              <div className="p-4 sm:col-span-8">
                <AnimatePresence mode="wait">
                  <motion.ul
                    key={active.id}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-2.5 text-xs leading-relaxed text-stone-700"
                  >
                    {active.items.map((item) => (
                      <li key={item} className="border-b border-stone-100 pb-2 last:border-0">
                        • {item}
                      </li>
                    ))}
                  </motion.ul>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right: Helpline Contacts 3x2 Grid (gorakhpur.nic.in) */}
          <div className="lg:col-span-6">
            <h2 className="text-sm font-bold tracking-wider text-stone-800 uppercase">
              Helpline Contacts (gorakhpur.nic.in)
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {ADMIN_HIERARCHY.district.helplines.map((h, i) => (
                <motion.div
                  key={h.office}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  whileHover={{ y: -2 }}
                  className="flex flex-col items-center justify-center rounded border border-stone-200 bg-white p-3.5 text-center shadow-2xs"
                >
                  {i < 2 ? (
                    <Shield className="h-4 w-4 text-[#74570c]" />
                  ) : (
                    <Phone className="h-4 w-4 text-[#74570c]" />
                  )}
                  <p className="mt-2 text-[11px] font-medium text-stone-600">{h.office}</p>
                  <p className="mt-1 font-mono text-[11px] font-bold text-stone-900">
                    {h.contact}
                  </p>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.25 }}
                whileHover={{ y: -2 }}
                className="flex flex-col items-center justify-center rounded border border-stone-200 bg-white p-3.5 text-center shadow-2xs"
              >
                <Phone className="h-4 w-4 text-[#74570c]" />
                <p className="mt-2 text-[11px] font-medium text-stone-600">
                  Barhalganj Sub Post Office
                </p>
                <p className="mt-1 font-mono text-[11px] font-bold text-stone-900">
                  +91-5525-280026
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
