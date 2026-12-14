"use client";

import { motion } from "framer-motion";
import { Leaf } from "lucide-react";

interface AboutCircularShowcaseProps {
  isHi: boolean;
}

const ORBIT_IMAGES = [
  {
    src: "/images/composite-school-patna-gate-1.png",
    alt: "Composite School Patna",
    posClass: "top-[2%] left-[26%] sm:left-[28%]",
  },
  {
    src: "/images/IFFCO Cooperative Fertilizer Shop Meeting.png",
    alt: "IFFCO Cooperative Meeting",
    posClass: "top-[19%] left-[4%] sm:left-[6%]",
  },
  {
    src: "/images/ugrasen-setu-bridge-sh72.png",
    alt: "Ugrasen Setu Bridge",
    posClass: "top-[44%] -left-[2%] sm:left-[0%]",
  },
  {
    src: "/images/shri-deeh-baba-mandir-patna.png",
    alt: "Shri Deeh Baba Mandir",
    posClass: "bottom-[16%] left-[6%] sm:left-[8%]",
  },
  {
    src: "/images/patna-ghat-view-3.png",
    alt: "Patna Ghat Riverfront",
    posClass: "bottom-[0%] left-[26%] sm:left-[28%]",
  },
] as const;

export function AboutCircularShowcase({ isHi }: AboutCircularShowcaseProps) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-orange-100 bg-gradient-to-br from-orange-50/80 via-white to-slate-50 px-6 py-12 shadow-xs sm:px-10 sm:py-16">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        {/* Left: Large Circular Panchayat Bhawan + Orbital Arc & 5 Satellite Circles */}
        <div className="relative mx-auto flex h-[320px] w-[320px] items-center justify-center sm:h-[390px] sm:w-[390px] lg:col-span-5">
          {/* Decorative Orbital Arc */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 rounded-full border-2 border-dashed border-[#C2410C]/30"
          />

          {/* Main Center Circle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 h-[230px] w-[230px] overflow-hidden rounded-full border-[6px] border-white shadow-xl ring-1 ring-orange-200 sm:h-[280px] sm:w-[280px]"
          >
            <img
              src="/images/gram-sachivalaya-patna.jpg"
              alt="Panchayat Bhawan (Gram Sachivalaya), Patna"
              className="h-full w-full object-cover"
            />
          </motion.div>

          {/* 5 Satellite Circular Thumbnails */}
          {ORBIT_IMAGES.map((item, i) => (
            <motion.div
              key={item.src}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.1 + i * 0.08 }}
              whileHover={{ scale: 1.12 }}
              className={`absolute z-20 h-14 w-14 overflow-hidden rounded-full border-[3px] border-white bg-white shadow-md ring-1 ring-orange-200 sm:h-16 sm:w-16 ${item.posClass}`}
            >
              <img src={item.src} alt={item.alt} className="h-full w-full object-cover" />
            </motion.div>
          ))}
        </div>

        {/* Right: Clean Editorial About Text */}
        <motion.div
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-7"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#7F1D1D] text-[#F59E0B] shadow-2xs">
              <Leaf className="h-5 w-5" />
            </span>
            <h1 className="text-2xl font-bold tracking-tight text-[#7F1D1D] sm:text-3xl">
              {isHi ? "ग्राम पंचायत पटना के बारे में" : "About Gram Panchayat Patna"}
            </h1>
          </div>

          <p className="mt-2.5 text-sm font-semibold text-[#C2410C] sm:text-base">
            {isHi
              ? "पंचायती राज मंत्रालय एवं उत्तर प्रदेश शासन के अंतर्गत डिजिटल ग्राम सूचना केंद्र"
              : "The Digital Village & m-Governance Portal of Gram Panchayat Patna, Barhalganj"}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            {isHi
              ? "पंचायत भवन (ग्राम सचिवालय), ग्राम पटना, विकास खंड बड़हलगंज, जिला गोरखपुर (पिन कोड 273402) का यह डिजिटल पोर्टल ग्रामवासियों को पारदर्शिता, जवाबदेही और नागरिक सहभागिता के साथ सभी सरकारी योजनाओं, पंचायत बैठकों, विकास कार्यों, जनगणना 2011 आंकड़ों और स्थानीय सुविधाओं की प्रमाणित जानकारी एक स्थान पर उपलब्ध कराता है।"
              : "Designed for transparency, accountability, and citizen participation, this portal serves Gram Panchayat Patna (Block Barhalganj, District Gorakhpur, UP 273402). Powered by verified records from MeriPanchayat, e-GramSwaraj, Census 2011, and gorakhpur.nic.in, it connects residents to development works, meetings, welfare schemes, schools, temples, and online citizen services."}
          </p>

          <div className="mt-5 flex flex-wrap gap-2.5 text-xs font-semibold">
            <span className="rounded-full border border-orange-200 bg-white px-3.5 py-1.5 text-[#7F1D1D]">
              GP LGD: 66034
            </span>
            <span className="rounded-full border border-orange-200 bg-white px-3.5 py-1.5 text-[#7F1D1D]">
              BP: 1752 · ZP: 139
            </span>
            <span className="rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1.5 text-amber-900">
              PIN: 273402
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
