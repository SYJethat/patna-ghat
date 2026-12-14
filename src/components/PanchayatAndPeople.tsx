import { motion } from "framer-motion";
import {
  Award,
  Building2,
  Camera,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  Landmark,
  Phone,
  UserCheck,
  Users,
  XCircle,
} from "lucide-react";
import { useState, type ChangeEvent } from "react";
import {
  MERI_PANCHAYAT_META,
  PANCHAYAT_ASSETS,
  PANCHAYAT_COMMITTEES,
  PANCHAYAT_INFRASTRUCTURE,
  PANCHAYAT_LEADERSHIP,
  VILLAGE_PEOPLE_SLOTS,
} from "@/data/patnaData";

export function PanchayatAndPeople() {
  const [photos, setPhotos] = useState<Record<string, string>>({});

  const handlePhotoUpload = (id: string, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPhotos((prev) => ({ ...prev, [id]: url }));
  };

  return (
    <section id="panchayat-people" className="border-b border-stone-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#74570c] uppercase">
              Gram Panchayat Leadership &amp; Gaav ke Log
            </p>
            <h2
              className="mt-2 text-3xl font-normal tracking-tight text-stone-900 sm:text-4xl"
              style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
            >
              Pradhan, Sachiv aur Sammanit Nagrik
            </h2>
            <p className="mt-2 text-sm text-stone-600">
              Patna Gram Panchayat (Barhalganj Block) ke adhikarik pratinidhi aur gaav ke pramukh
              logon ki gallery.
            </p>
          </div>
          <a
            href="https://egramswaraj.gov.in/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded border border-[#74570c]/30 bg-amber-50/70 px-3.5 py-2 text-xs font-semibold text-[#74570c] transition hover:bg-[#74570c] hover:text-white"
          >
            eGramSwaraj Portal
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </motion.div>

        {/* Verified Pradhan Pratinidhi, Sachiv & Purv Pradhan Cards */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PANCHAYAT_LEADERSHIP.map((person, idx) => (
            <motion.div
              key={person.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.09 }}
              whileHover={{ y: -4 }}
              className="relative overflow-hidden rounded-xl border border-stone-200 bg-stone-50 p-6 shadow-xs transition-shadow hover:border-[#74570c]/50 hover:shadow-md"
            >
              <div className="absolute top-0 right-0 left-0 h-1 bg-[#74570c]" />

              <div className="flex items-start justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#74570c]/30 bg-white text-[#74570c] shadow-2xs">
                  {person.id === "purv-pradhan" ? (
                    <Award className="h-5 w-5" />
                  ) : (
                    <UserCheck className="h-5 w-5" />
                  )}
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700 border border-emerald-200">
                  <CheckCircle2 className="h-3 w-3" />
                  {person.source}
                </span>
              </div>

              <p className="mt-4 text-[11px] font-bold tracking-wider text-[#74570c] uppercase">
                {person.role}
              </p>
              <h3 className="mt-1 text-lg font-bold text-stone-900">{person.name}</h3>
              <p className="mt-2 text-xs leading-relaxed text-stone-600">{person.detail}</p>

              <div className="mt-4 flex items-center gap-2 border-t border-stone-200 pt-3 text-xs font-medium text-stone-800">
                <Phone className="h-3.5 w-3.5 text-[#74570c]" />
                <span className="font-mono">{person.contact}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* MeriPanchayat Official Profile: Infrastructure, Committees & Asset Register */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="mt-12 rounded-2xl border border-stone-200 bg-stone-50 p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 pb-4">
            <div className="flex items-center gap-2.5">
              <Landmark className="h-5 w-5 text-[#74570c]" />
              <div>
                <h3 className="text-base font-bold text-stone-900">
                  MeriPanchayat Official Record — {MERI_PANCHAYAT_META.gpName} [
                  {MERI_PANCHAYAT_META.gpLgdCode}] GP
                </h3>
                <p className="text-xs text-stone-500">
                  BP: {MERI_PANCHAYAT_META.blockName} [{MERI_PANCHAYAT_META.blockLgdCode}] · ZP:{" "}
                  {MERI_PANCHAYAT_META.districtName} [{MERI_PANCHAYAT_META.districtLgdCode}] ·{" "}
                  {MERI_PANCHAYAT_META.state}
                </p>
              </div>
            </div>
            <a
              href={MERI_PANCHAYAT_META.portalUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded border border-[#74570c]/30 bg-white px-3 py-1.5 text-[11px] font-semibold text-[#74570c] transition hover:bg-[#74570c] hover:text-white"
            >
              MeriPanchayat Portal
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          {/* Infrastructure + Committees */}
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {/* Infrastructure */}
            <div className="rounded-xl border border-stone-200 bg-white p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-[#74570c]" />
                  <h4 className="text-sm font-bold text-stone-900">Panchayat Infrastructure</h4>
                </div>
                <span className="text-[11px] font-medium text-stone-500">GP Profile Overview</span>
              </div>
              <div className="mt-3.5 overflow-hidden rounded-lg border border-stone-200 bg-stone-100">
                <img
                  src="/images/gram-sachivalaya-patna.jpg"
                  alt="Panchayat Bhawan (Gram Sachivalaya), Gram Patna, Barhalganj, Gorakhpur"
                  className="h-48 w-full object-cover"
                />
                <div className="border-t border-stone-200 bg-stone-50 px-3 py-1.5 text-[11px] font-medium text-stone-700">
                  पंचायत भवन (ग्राम सचिवालय) · ग्राम पटना, विकास खंड बड़हलगंज, गोरखपुर (273402)
                </div>
              </div>
              <div className="mt-3.5 space-y-2">
                {PANCHAYAT_INFRASTRUCTURE.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-3 rounded-lg border border-stone-100 bg-stone-50 px-3 py-2 text-xs"
                  >
                    <span className="text-stone-700">{item.label}</span>
                    {item.available ? (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                        <CheckCircle2 className="h-3 w-3" />
                        Yes
                      </span>
                    ) : (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-stone-200/70 px-2 py-0.5 text-[11px] font-semibold text-stone-600">
                        <XCircle className="h-3 w-3" />
                        No
                      </span>
                    )}
                  </div>
                ))}
              </div>
              <p className="mt-3 rounded-lg border border-amber-200/70 bg-amber-50/70 px-3 py-2 text-[11px] text-amber-900">
                <strong>Elected Representatives:</strong>{" "}
                {MERI_PANCHAYAT_META.electedRepresentativesStatus}
              </p>
            </div>

            {/* Committees */}
            <div className="rounded-xl border border-stone-200 bg-white p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#74570c]" />
                  <h4 className="text-sm font-bold text-stone-900">
                    Panchayat Committees ({PANCHAYAT_COMMITTEES.length})
                  </h4>
                </div>
                <span className="text-[11px] font-medium text-stone-500">
                  Standing &amp; Gram Panchayat
                </span>
              </div>
              <div className="mt-3.5 grid gap-2 sm:grid-cols-2">
                {PANCHAYAT_COMMITTEES.map((c) => (
                  <div
                    key={c.sNo}
                    className="rounded-lg border border-stone-100 bg-stone-50 px-3 py-2 text-xs"
                  >
                    <p className="font-semibold text-stone-800">
                      {c.sNo}. {c.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-stone-500">
                      Chair: {c.chairperson} · Members: {c.members}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Asset Register */}
          <div className="mt-6 rounded-xl border border-stone-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ClipboardList className="h-4 w-4 text-[#74570c]" />
                <h4 className="text-sm font-bold text-stone-900">
                  Panchayat Asset Register (Total: {PANCHAYAT_ASSETS.length})
                </h4>
              </div>
              <span className="text-[11px] text-stone-500">
                Registered assets, categories &amp; ownership on MeriPanchayat
              </span>
            </div>
            <div className="mt-3.5 overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-stone-200 text-[11px] font-semibold tracking-wider text-stone-500 uppercase">
                    <th className="py-2 pr-3">#</th>
                    <th className="py-2 pr-3">Asset Name</th>
                    <th className="py-2 pr-3">Category</th>
                    <th className="py-2 pr-3">Creation Mode</th>
                    <th className="py-2 pr-3">Created On</th>
                    <th className="py-2">Ownership</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {PANCHAYAT_ASSETS.map((asset) => (
                    <tr key={asset.sNo} className="text-stone-700">
                      <td className="py-2 pr-3 font-mono text-stone-500">{asset.sNo}</td>
                      <td className="py-2 pr-3 font-medium text-stone-900">{asset.name}</td>
                      <td className="py-2 pr-3">{asset.category}</td>
                      <td className="py-2 pr-3 text-stone-500">{asset.creationMode}</td>
                      <td className="py-2 pr-3 text-stone-500">{asset.createdOn}</td>
                      <td className="py-2">
                        <span className="rounded-full bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-700">
                          {asset.ownership}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* Popular Persons & Gaav ke Log Photo Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="mt-12 rounded-2xl border border-stone-200 bg-stone-50 p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Users className="h-5 w-5 text-[#74570c]" />
              <div>
                <h3 className="text-base font-bold text-stone-900">
                  Gaav ke Log &amp; Popular Personalities (Photo Gallery)
                </h3>
                <p className="text-xs text-stone-500">
                  Click &ldquo;Add Photo&rdquo; on any card to preview real village portraits
                  directly in your browser
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VILLAGE_PEOPLE_SLOTS.map((slot, idx) => {
              const imgUrl = photos[slot.id];
              return (
                <motion.div
                  key={slot.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                  whileHover={{ y: -3 }}
                  className="flex flex-col justify-between overflow-hidden rounded-xl border border-stone-200 bg-white shadow-2xs"
                >
                  <div className="relative flex h-40 items-center justify-center bg-stone-100">
                    {imgUrl ? (
                      <img
                        src={imgUrl}
                        alt={slot.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center text-center text-stone-400">
                        <Camera className="h-7 w-7 text-[#74570c]/60" />
                        <span className="mt-1.5 text-[11px] font-medium">Photo Slot</span>
                      </div>
                    )}
                    <label className="absolute right-2.5 bottom-2.5 cursor-pointer rounded bg-white/95 px-2.5 py-1 text-[10px] font-semibold text-stone-800 shadow-xs transition hover:bg-[#74570c] hover:text-white">
                      {imgUrl ? "Change Photo" : "+ Add Photo"}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handlePhotoUpload(slot.id, e)}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div className="p-4">
                    <span className="text-[10px] font-bold tracking-wider text-[#74570c] uppercase">
                      {slot.category}
                    </span>
                    <h4 className="mt-1 text-sm font-semibold text-stone-900">{slot.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-stone-500">{slot.subtitle}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
