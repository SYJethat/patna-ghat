import { motion } from "framer-motion";
import {
  Building2,
  ExternalLink,
  GraduationCap,
  Hospital,
  Landmark,
  Mail,
  MapPin,
  Route,
  Store,
} from "lucide-react";
import { STREET_VIEW_URL } from "@/data/patnaData";

const UTILITIES = [
  { label: "Banks (Union Bank)", count: "1", Icon: Landmark },
  { label: "Hospitals (Barhalganj)", count: "2", Icon: Hospital },
  { label: "Schools (Path Finder)", count: "1+", Icon: GraduationCap },
  { label: "Postal (PIN 273402)", count: "1", Icon: Mail },
  { label: "Panchayat Villages (LGD 66034)", count: "8", Icon: Building2 },
  { label: "Temples & Teerth", count: "3", Icon: MapPin },
  { label: "Highways (NH-227A/29)", count: "2", Icon: Route },
  { label: "Local Bazaars", count: "2", Icon: Store },
];

const QUICK_LINKS = [
  { label: "Gorakhpur District Portal (gorakhpur.nic.in)", href: "https://gorakhpur.nic.in/" },
  { label: "Google Maps Street View 3D (Patna Ghat)", href: STREET_VIEW_URL },
  { label: "Census 2011 India (Patana Data)", href: "https://www.census2011.co.in/" },
  { label: "UP Bhulekh Land Records", href: "https://upbhulekh.gov.in/" },
  { label: "e-District Uttar Pradesh", href: "https://edistrict.up.gov.in/" },
  { label: "Patna Ghat Pin on Google Maps", href: "https://www.google.com/maps/search/?api=1&query=26.3024481,83.6520065" },
];

export function PublicUtilityAndFooter() {
  return (
    <section id="utility" className="border-t border-stone-200 bg-stone-50 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* PUBLIC UTILITY 3x3 Grid */}
          <div className="lg:col-span-7">
            <h2 className="text-sm font-bold tracking-wider text-stone-800 uppercase">
              Public Utility (Verified Points)
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {UTILITIES.map((u, idx) => (
                <motion.div
                  key={u.label}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  whileHover={{ y: -2 }}
                  className="flex items-center justify-between rounded border border-stone-200 bg-white px-4 py-3.5 shadow-2xs"
                >
                  <u.Icon className="h-5 w-5 shrink-0 text-[#74570c]" strokeWidth={1.5} />
                  <div className="text-right">
                    <p className="text-xs font-medium text-stone-600">{u.label}</p>
                    <p className="mt-0.5 text-sm font-bold text-stone-900">{u.count}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* QUICK LINKS Dashed List */}
          <div className="lg:col-span-5">
            <h2 className="text-sm font-bold tracking-wider text-stone-800 uppercase">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li
                  key={link.label}
                  className="border-b border-dashed border-stone-300 pb-2"
                >
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between text-xs font-semibold text-stone-800 transition hover:text-[#74570c]"
                  >
                    <span>{link.label}</span>
                    <ExternalLink className="h-3 w-3 shrink-0 text-stone-400" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
