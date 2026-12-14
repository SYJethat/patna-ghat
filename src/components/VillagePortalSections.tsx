import { motion } from "framer-motion";
import {
  Bell,
  Building2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  FileText,
  GraduationCap,
  Hammer,
  Landmark,
  Mail,
  MessageSquarePlus,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import {
  EMERGENCY_HELPLINES_HI,
  EXTERNAL_GOV_LINKS,
  GOV_SCHEMES,
  MERI_PANCHAYAT_META,
  OFFICIAL_PORTAL_INFO,
  TEMPLE_HIGHLIGHTS,
  VERIFIED_SCHOOLS,
} from "@/data/patnaData";
import type { ComplaintItem, PortalDynamicState } from "@/data/portalStore";

interface VillagePortalSectionsProps {
  portalState: PortalDynamicState;
  onAddComplaint: (item: ComplaintItem) => void;
}

export function VillagePortalSections({
  portalState,
  onAddComplaint,
}: VillagePortalSectionsProps) {
  const [name, setName] = useState("");
  const [village, setVillage] = useState("पटना (Patana)");
  const [category, setCategory] = useState("सड़क / नाली / स्वच्छता");
  const [message, setMessage] = useState("");
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    const newItem: ComplaintItem = {
      id: `CMP-${Date.now().toString().slice(-5)}`,
      name: name.trim(),
      village,
      category,
      message: message.trim(),
      date: new Date().toLocaleDateString("hi-IN"),
      status: "लंबित",
    };
    onAddComplaint(newItem);
    setSubmittedId(newItem.id);
    setName("");
    setMessage("");
  };

  return (
    <>
      {/* 1. Development Works (#development) */}
      <section id="development" className="border-b border-stone-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#74570c] uppercase">
                विकास कार्य एवं परिसंपत्तियां · Development Works
              </p>
              <h2
                className="mt-2 text-3xl font-normal tracking-tight text-stone-900 sm:text-4xl"
                style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
              >
                गांव के विकास कार्य (सड़क, नाली, पेयजल)
              </h2>
              <p className="mt-2 text-sm text-stone-600">
                MeriPanchayat परिसंपत्ति रजिस्टर एवं ग्राम पंचायत द्वारा दर्ज विकास कार्य।
              </p>
            </div>
            <a
              href="https://egramswaraj.gov.in/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#74570c]/30 bg-amber-50/70 px-3.5 py-2 text-xs font-semibold text-[#74570c] transition hover:bg-[#74570c] hover:text-white"
            >
              eGramSwaraj कार्य रिपोर्ट
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {portalState.works.map((work, i) => (
              <motion.div
                key={work.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className="flex flex-col justify-between rounded-xl border border-stone-200 bg-stone-50 p-5 shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Hammer className="h-4 w-4 text-[#74570c]" />
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        work.status === "पूर्ण"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : work.status === "प्रगति पर"
                            ? "bg-amber-50 text-amber-800 border border-amber-200"
                            : "bg-stone-200 text-stone-700"
                      }`}
                    >
                      {work.status}
                    </span>
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-stone-900">{work.title}</h3>
                  <p className="mt-1 text-xs font-medium text-[#74570c]">{work.category}</p>
                  <p className="mt-2 text-xs leading-relaxed text-stone-600">{work.note}</p>
                </div>
                <p className="mt-3 border-t border-stone-200 pt-2.5 text-[11px] text-stone-500">
                  {work.period}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Panchayat Meetings & Notices (#meetings-notices) */}
      <section id="meetings-notices" className="border-b border-stone-200 bg-stone-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#74570c] uppercase">
              बैठक एवं सूचनाएं · Meetings &amp; Notices
            </p>
            <h2
              className="mt-2 text-3xl font-normal tracking-tight text-stone-900 sm:text-4xl"
              style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
            >
              ग्राम पंचायत की बैठकें एवं महत्वपूर्ण सूचनाएं
            </h2>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {/* Meetings */}
            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2 text-[#74570c]">
                <Calendar className="h-5 w-5" />
                <h3 className="text-base font-bold text-stone-900">
                  ग्राम पंचायत बैठकें (Meetings &amp; Agenda)
                </h3>
              </div>
              <div className="mt-4 space-y-3">
                {portalState.meetings.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-xl border border-stone-200 bg-stone-50 p-4 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-stone-900">{m.title}</span>
                      <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#74570c] border border-amber-200">
                        {m.date}
                      </span>
                    </div>
                    <p className="mt-2 text-stone-700">
                      <strong>एजेंडा:</strong> {m.agenda}
                    </p>
                    <p className="mt-1 text-stone-600">
                      <strong>कार्यवाही / निर्णय:</strong> {m.decision}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Notices */}
            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2 text-[#74570c]">
                <Bell className="h-5 w-5" />
                <h3 className="text-base font-bold text-stone-900">
                  नोटिस एवं घोषणाएं (Official Notices)
                </h3>
              </div>
              <div className="mt-4 space-y-3">
                {portalState.notices.map((n) => (
                  <div
                    key={n.id}
                    className="rounded-xl border border-stone-200 bg-stone-50 p-4 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-stone-900">{n.title}</span>
                      <span className="rounded-full bg-stone-200/80 px-2 py-0.5 text-[10px] font-semibold text-stone-700">
                        {n.category} · {n.date}
                      </span>
                    </div>
                    <p className="mt-1.5 leading-relaxed text-stone-600">{n.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Education (#education) & Temples (#temples) */}
      <section id="education" className="border-b border-stone-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#74570c] uppercase">
              शिक्षा · Education in Gram Patna
            </p>
            <h2
              className="mt-2 text-3xl font-normal tracking-tight text-stone-900 sm:text-4xl"
              style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
            >
              गांव के विद्यालय एवं शिक्षा केंद्र
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {VERIFIED_SCHOOLS.map((school) => (
              <div
                key={school.name}
                className="rounded-xl border border-stone-200 bg-stone-50 p-5 shadow-2xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <GraduationCap className="h-5 w-5 text-[#74570c]" />
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold text-stone-600 border border-stone-200">
                    {school.source}
                  </span>
                </div>
                <h3 className="mt-3 text-sm font-bold text-stone-900">{school.name}</h3>
                <p className="mt-1 text-xs text-stone-600">{school.type}</p>
                <p className="mt-2 text-[11px] font-medium text-[#74570c]">{school.location}</p>
              </div>
            ))}
          </div>

          {/* Temples (#temples) */}
          <div id="temples" className="mt-16 border-t border-stone-200 pt-14">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#74570c] uppercase">
                धार्मिक एवं सांस्कृतिक स्थल · Temples &amp; Heritage
              </p>
              <h2
                className="mt-2 text-3xl font-normal tracking-tight text-stone-900 sm:text-4xl"
                style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
              >
                गांव के मंदिर एवं धार्मिक स्थल
              </h2>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {TEMPLE_HIGHLIGHTS.map((t) => (
                <div
                  key={t.name}
                  className="overflow-hidden rounded-xl border border-stone-200 bg-stone-50 shadow-2xs"
                >
                  <div className="h-48 w-full overflow-hidden bg-stone-200">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-[11px] font-semibold text-[#74570c]">{t.location}</p>
                    <h3 className="mt-1 text-sm font-bold text-stone-900">{t.name}</h3>
                    <p className="mt-1 text-xs text-stone-600">{t.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Government Schemes (#schemes) */}
      <section id="schemes" className="border-b border-stone-200 bg-stone-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#74570c] uppercase">
              सरकारी योजनाएं · Government Welfare Schemes
            </p>
            <h2
              className="mt-2 text-3xl font-normal tracking-tight text-stone-900 sm:text-4xl"
              style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
            >
              ग्रामीण विकास एवं जनकल्याणकारी योजनाएं
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GOV_SCHEMES.map((scheme) => (
              <div
                key={scheme.id}
                className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Sparkles className="h-4 w-4 text-[#74570c]" />
                    <span className="font-mono text-[10px] font-semibold text-stone-500 uppercase">
                      {scheme.englishName}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-sm font-bold text-stone-900">{scheme.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-600">{scheme.summary}</p>
                </div>
                <a
                  href={scheme.portalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#74570c] hover:underline"
                >
                  आधिकारिक पोर्टल देखें
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. External Important Government Links (#external-links) */}
      <section id="external-links" className="border-b border-stone-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#74570c] uppercase">
              महत्वपूर्ण सरकारी वेबसाइट · External Important Links
            </p>
            <h2
              className="mt-2 text-3xl font-normal tracking-tight text-stone-900 sm:text-4xl"
              style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
            >
              आधिकारिक सरकारी पोर्टल एवं नागरिक सेवाएं
            </h2>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {EXTERNAL_GOV_LINKS.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start justify-between gap-3 rounded-xl border border-stone-200 bg-stone-50 p-4 transition hover:border-[#74570c]/50 hover:bg-amber-50/40"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 shrink-0 text-[#74570c]" />
                    <span className="text-sm font-bold text-stone-900 group-hover:text-[#74570c]">
                      {link.name}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-stone-600">{link.purpose}</p>
                </div>
                <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-stone-400 group-hover:text-[#74570c]" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Contact, Helplines & Online Complaint/Suggestion Form (#contact-complaint) */}
      <section id="contact-complaint" className="border-b border-stone-200 bg-stone-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Official Address & Emergency Numbers */}
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#74570c] uppercase">
                संपर्क एवं आपातकालीन सहायता · Contact &amp; Help
              </p>
              <h2
                className="mt-2 text-3xl font-normal tracking-tight text-stone-900 sm:text-4xl"
                style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
              >
                {OFFICIAL_PORTAL_INFO.hindiTitle}
              </h2>
              <p className="mt-2 text-sm font-medium text-stone-700">
                {OFFICIAL_PORTAL_INFO.hindiLocation} · {OFFICIAL_PORTAL_INFO.hindiPin}
              </p>
              <p className="mt-1 font-mono text-xs text-stone-500">
                LGD Code: GP {MERI_PANCHAYAT_META.gpLgdCode} · BP{" "}
                {MERI_PANCHAYAT_META.blockLgdCode} · ZP {MERI_PANCHAYAT_META.districtLgdCode}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {EMERGENCY_HELPLINES_HI.map((h) => (
                  <div
                    key={h.label}
                    className="rounded-xl border border-stone-200 bg-white p-3.5 shadow-2xs"
                  >
                    <p className="text-[11px] font-medium text-stone-500">{h.label}</p>
                    <p className="mt-1 flex items-center gap-1.5 font-mono text-sm font-bold text-[#74570c]">
                      <Phone className="h-3.5 w-3.5" />
                      {h.number}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs text-emerald-900">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                <div>
                  <strong>नागरिक गोपनीयता सूचना:</strong> इस पोर्टल पर केवल प्रमाणित सरकारी
                  आंकड़े प्रकाशित किए जाते हैं। नागरिकों की निजी जानकारी सार्वजनिक नहीं की जाती।
                </div>
              </div>
            </div>

            {/* Online Complaint & Suggestion Form */}
            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2 text-[#74570c]">
                <MessageSquarePlus className="h-5 w-5" />
                <h3 className="text-base font-bold text-stone-900">
                  ऑनलाइन शिकायत एवं सुझाव फॉर्म
                </h3>
              </div>
              <p className="mt-1 text-xs text-stone-500">
                सड़क, नाली, पेयजल, स्ट्रीट लाइट या पंचायत सेवाओं से जुड़ा सुझाव/शिकायत दर्ज करें।
              </p>

              {submittedId && (
                <div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    आपका संदेश सफलतापूर्वक दर्ज हो गया है (संदर्भ संख्या:{" "}
                    <strong className="font-mono">{submittedId}</strong>)। Admin Panel में इसकी
                    स्थिति देखी जा सकती है।
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">
                      आपका नाम *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="अपना नाम लिखें"
                      className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-xs text-stone-800 focus:border-[#74570c] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">
                      राजस्व ग्राम चुनें
                    </label>
                    <select
                      value={village}
                      onChange={(e) => setVillage(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs text-stone-800 focus:border-[#74570c] focus:outline-none"
                    >
                      <option>पटना (Patana)</option>
                      <option>कोल खास मुस्तकिल (Kol Khas Mustakil)</option>
                      <option>ज्ञानकोल (Gyankol)</option>
                      <option>ताल सोनवाह (Tal Sonavah)</option>
                      <option>जयराम कोल / परसिया / सौरहा</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700">विषय / श्रेणी</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs text-stone-800 focus:border-[#74570c] focus:outline-none"
                  >
                    <option>सड़क / नाली / स्वच्छता</option>
                    <option>पेयजल / हैंडपंप / टंकी</option>
                    <option>विद्युत / स्ट्रीट लाइट</option>
                    <option>पेंशन / आवास / मनरेगा</option>
                    <option>अन्य सुझाव</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700">
                    शिकायत या सुझाव का विवरण *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="अपनी बात स्पष्ट रूप से लिखें..."
                    className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-xs text-stone-800 focus:border-[#74570c] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#74570c] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#5c4509]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  शिकायत / सुझाव दर्ज करें
                </button>
              </form>

              <div className="mt-4 flex items-center justify-between border-t border-stone-200 pt-3 text-[11px] text-stone-500">
                <span className="inline-flex items-center gap-1">
                  <Building2 className="h-3.5 w-3.5 text-[#74570c]" />
                  ग्राम सचिवालय, पटना
                </span>
                <span className="inline-flex items-center gap-1">
                  <Landmark className="h-3.5 w-3.5 text-[#74570c]" />
                  बड़हलगंज · गोरखपुर
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
