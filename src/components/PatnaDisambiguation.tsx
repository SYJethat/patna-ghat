import { motion } from "framer-motion";
import { AlertCircle, CheckCircle2, MapPin } from "lucide-react";
import { PATNA_CONFUSION } from "@/data/patnaData";

export function PatnaDisambiguation() {
  return (
    <section id="disambiguation" className="border-b border-stone-200 bg-stone-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-amber-700 uppercase">
            01 · Naam ka Confusion
          </p>
          <h2
            className="mt-2 text-3xl font-normal tracking-tight text-stone-900 sm:text-4xl"
            style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
          >
            Teen alag &ldquo;Patna&rdquo; — aur ek Bank Branch
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
            Barhalganj kshetra mein &ldquo;Patna&rdquo; naam alag-alag jagahon ke liye
            istemal hota hai. Ghat, Chauraha aur Census gaav ko alag rakhna zaroori hai.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {PATNA_CONFUSION.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-xs transition hover:border-amber-400"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-medium tracking-wider text-amber-800 uppercase">
                    {item.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-stone-500">
                    <MapPin className="h-3.5 w-3.5 text-amber-600" />
                    {item.coords}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-semibold text-stone-900">{item.title}</h3>
                <p className="mt-1 text-xs font-medium text-amber-700">{item.location}</p>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-stone-100 pt-4 text-xs">
                {item.verified ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" />
                )}
                <span className={item.verified ? "text-emerald-700" : "text-amber-700"}>
                  {item.statusText}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
