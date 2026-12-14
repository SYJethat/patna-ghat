import { motion } from "framer-motion";
import {
  Camera,
  CheckSquare,
  ExternalLink,
  Film,
  Globe,
  GraduationCap,
  Landmark,
} from "lucide-react";
import {
  BRIDGE_VIDEOS,
  LOCAL_MEDIA,
  MELAS_AND_FESTIVALS,
  PATNA_STREET_VIEW_IMAGE,
  PENDING_CHECKLIST,
  SCREENSHOT_GALLERY,
  SOURCES,
  STREET_VIEW_GALLERY,
  STREET_VIEW_URL,
  VERIFIED_MANDIRS,
  VERIFIED_SCHOOLS,
} from "@/data/patnaData";
import { Patna360VideoTour } from "@/components/Patna360VideoTour";

export function GalleryAndChecklist() {
  return (
    <section id="gallery" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 3D 360 Whole-Village Video Tour (All 16 Street View Images) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45 }}
          className="mb-14"
        >
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#74570c] uppercase">
                3D 360° Whole-Village Video Tour
              </p>
              <h2
                className="mt-1.5 text-3xl font-normal text-stone-900 sm:text-4xl"
                style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
              >
                Patna Ghat Complete 360° Street View Film
              </h2>
            </div>
            <a
              href={LOCAL_MEDIA.tourVideoUrl}
              download="patna-ghat-360-tour.mp4"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#74570c] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#5c4509]"
            >
              <Film className="h-3.5 w-3.5" />
              Download MP4 (22 MB)
            </a>
          </div>
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Patna360VideoTour />
            </div>
            <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-stone-200 bg-stone-950 shadow-md lg:col-span-5">
              <video
                src={LOCAL_MEDIA.tourVideoUrl}
                controls
                playsInline
                muted
                loop
                poster={STREET_VIEW_GALLERY[0].image}
                className="aspect-video w-full object-cover"
              />
              <div className="bg-white p-4">
                <p className="text-sm font-semibold text-stone-900">
                  Rendered 360° Village Tour MP4 (40s · 720p)
                </p>
                <p className="mt-1 text-xs text-stone-600">
                  Generated from all 23 Street View &amp; village images (/videos/patna-ghat-360-tour.mp4).
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* All 16 Real Google Street View Photos Grid */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45 }}
          className="mb-14"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#74570c] uppercase">
                Real Google Maps Street View Gallery ({STREET_VIEW_GALLERY.length} Panoramas)
              </p>
              <h2
                className="mt-1.5 text-3xl font-normal text-stone-900 sm:text-4xl"
                style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
              >
                Patna Ghat, Ugrasen Setu &amp; Gaav ki Asli Tasveerein
              </h2>
            </div>
            <span className="text-xs text-stone-500">
              Click any photo to open 360° Street View in Google Maps
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {STREET_VIEW_GALLERY.map((spot, idx) => (
              <motion.a
                key={spot.id}
                href={spot.mapsUrl}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.35, delay: (idx % 3) * 0.06 }}
                whileHover={{ y: -3 }}
                className="group overflow-hidden rounded-xl border border-stone-200 bg-stone-50 shadow-2xs transition hover:border-[#74570c]"
              >
                <div className="relative h-44 overflow-hidden bg-stone-900">
                  <img
                    src={spot.image}
                    alt={spot.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded bg-black/75 px-2 py-0.5 text-[10px] font-medium text-white">
                    <Camera className="h-3 w-3" />
                    360° View
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 p-3.5">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-stone-900">{spot.title}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-stone-500">{spot.coords}</p>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#74570c]" />
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* User-Added Local Images & Video Showcase (from public/) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45 }}
          className="mb-14"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#74570c] uppercase">
                Local Visuals &amp; Video ({LOCAL_MEDIA.images.length} Images + 1 Video)
              </p>
              <h2
                className="mt-1.5 text-2xl font-normal text-stone-900 sm:text-3xl"
                style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
              >
                Patna Ghat Visuals &amp; Video Gallery
              </h2>
            </div>
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-12">
            <div className="overflow-hidden rounded-xl border border-stone-200 bg-stone-900 shadow-sm lg:col-span-5">
              <video
                src={LOCAL_MEDIA.videoUrl}
                controls
                playsInline
                muted
                loop
                poster={LOCAL_MEDIA.images[0].src}
                className="h-64 w-full object-cover sm:h-72"
              />
              <div className="bg-white p-3.5">
                <p className="text-xs font-semibold text-stone-900">
                  Patna Ghat Video Showcase
                </p>
                <p className="mt-0.5 text-[11px] text-stone-500">
                  Loaded from /videos/patna-ghat-promo.mp4
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-7">
              {LOCAL_MEDIA.images.map((img, idx) => (
                <motion.a
                  key={img.src}
                  href={img.src}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  whileHover={{ y: -3 }}
                  className="group overflow-hidden rounded-xl border border-stone-200 bg-stone-50 shadow-2xs"
                >
                  <img
                    src={img.src}
                    alt={img.title}
                    loading="lazy"
                    className="h-32 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <p className="truncate p-2 text-[10px] font-medium text-stone-700">
                    {img.title}
                  </p>
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* All 26 Patna Ghat Screenshots Grid */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45 }}
          className="mb-14"
        >
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#74570c] uppercase">
                Patna Ghat Screenshot Archive ({SCREENSHOT_GALLERY.length} Captures)
              </p>
              <h2
                className="mt-1.5 text-2xl font-normal text-stone-900 sm:text-3xl"
                style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
              >
                All Captured Village &amp; Ghat Screenshots
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
            {SCREENSHOT_GALLERY.map((shot, idx) => (
              <motion.a
                key={shot.id}
                href={shot.src}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.25, delay: (idx % 6) * 0.03 }}
                whileHover={{ y: -3 }}
                className="group overflow-hidden rounded-lg border border-stone-200 bg-stone-50 shadow-2xs"
              >
                <img
                  src={shot.src}
                  alt={shot.title}
                  loading="lazy"
                  className="h-28 w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <p className="truncate px-2 py-1.5 text-[10px] font-medium text-stone-700">
                  {shot.title}
                </p>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Verified Schools & Mandirs Grid */}
        <div className="mb-12 grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl border border-stone-200 bg-stone-50 p-6 sm:p-8"
          >
            <div className="flex items-center gap-2 text-[#74570c]">
              <GraduationCap className="h-5 w-5" />
              <p className="text-xs font-semibold tracking-[0.2em] uppercase">
                Schools in Patna / Patnaghat &amp; Barhalganj
              </p>
            </div>
            <div className="mt-5 space-y-3">
              {VERIFIED_SCHOOLS.map((s, idx) => (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="rounded-xl border border-stone-200 bg-white p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-stone-900">{s.name}</p>
                    <span className="text-[10px] font-medium text-[#74570c]">{s.source}</span>
                  </div>
                  <p className="mt-1 text-xs text-stone-600">
                    {s.type} · {s.location}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="rounded-2xl border border-stone-200 bg-stone-50 p-6 sm:p-8"
          >
            <div className="flex items-center gap-2 text-[#74570c]">
              <Landmark className="h-5 w-5" />
              <p className="text-xs font-semibold tracking-[0.2em] uppercase">
                Mandirs &amp; Sacred Sites
              </p>
            </div>
            <div className="mt-5 space-y-3">
              {VERIFIED_MANDIRS.map((m, idx) => (
                <motion.div
                  key={m.name}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="rounded-xl border border-stone-200 bg-white p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-stone-900">{m.name}</p>
                    <span className="font-mono text-[10px] text-stone-500">{m.coords}</span>
                  </div>
                  <p className="mt-1 text-xs text-stone-600">{m.detail}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 border-t border-stone-200 pt-5">
              <p className="text-xs font-semibold tracking-[0.15em] text-[#74570c] uppercase">
                Melas &amp; Cultural Festivals
              </p>
              <div className="mt-3 space-y-2.5">
                {MELAS_AND_FESTIVALS.map((f) => (
                  <div
                    key={f.name}
                    className="rounded-lg border border-stone-200 bg-white px-3.5 py-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-stone-900">{f.name}</p>
                      <span className="text-[10px] text-[#74570c]">{f.source}</span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-stone-600">{f.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Real Street View Photo + Video Slots + Pending Verification */}
        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl border border-stone-200 bg-stone-50 p-6 sm:p-8"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-amber-700 uppercase">
              09 · Photos, Street View &amp; Video
            </p>
            <h2
              className="mt-2 text-2xl font-normal text-stone-900 sm:text-3xl"
              style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
            >
              Patna Ghat Real Street View &amp; Media Slots
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-stone-600">
              Facebook (B.S. Public School Patnaghat Barhalganj) aur Instagram location pages
              automated access block karte hain. Neeche real Google Street View panorama aur
              drone/gaav media slots diye gaye hain.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <a
                href={STREET_VIEW_URL}
                target="_blank"
                rel="noreferrer"
                className="group overflow-hidden rounded-xl border border-stone-200 bg-white shadow-2xs transition hover:border-[#74570c]"
              >
                <div className="relative h-32 overflow-hidden bg-stone-900">
                  <img
                    src={PATNA_STREET_VIEW_IMAGE}
                    alt="Patna Ghat Google Street View 26.3037N 83.6511E"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded bg-black/75 px-2 py-0.5 text-[10px] font-medium text-white">
                    <Camera className="h-3 w-3" />
                    360° Street View
                  </span>
                </div>
                <div className="p-3">
                  <p className="text-xs font-semibold text-stone-900">
                    Patna Ghat Panorama (26.3037°N)
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#74570c]">Open interactive 360° view →</p>
                </div>
              </a>

              <a
                href={BRIDGE_VIDEOS.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="group overflow-hidden rounded-xl border border-stone-200 bg-white shadow-2xs transition hover:border-[#74570c]"
              >
                <div className="relative h-32 overflow-hidden bg-stone-900">
                  <img
                    src={BRIDGE_VIDEOS.youtubeThumb}
                    alt="Patna Ghat & Ugrasen Setu Bridge Video"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded bg-red-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                    <Film className="h-3 w-3" />
                    YouTube Video
                  </span>
                </div>
                <div className="p-3">
                  <p className="text-xs font-semibold text-stone-900">
                    Ugrasen Setu Bridge Video
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#74570c]">Watch on YouTube →</p>
                </div>
              </a>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={BRIDGE_VIDEOS.facebookRepairUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded border border-stone-200 bg-white px-2.5 py-1 text-[11px] font-medium text-stone-700 hover:border-[#74570c] hover:text-[#74570c]"
              >
                Facebook: Ugrasen Setu Repair (Kaparwar–Barhalganj)
                <ExternalLink className="h-2.5 w-2.5" />
              </a>
              <a
                href={BRIDGE_VIDEOS.googleShareUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded border border-stone-200 bg-white px-2.5 py-1 text-[11px] font-medium text-stone-700 hover:border-[#74570c] hover:text-[#74570c]"
              >
                Google Share Photo
                <ExternalLink className="h-2.5 w-2.5" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="rounded-2xl border border-stone-200 bg-stone-50 p-6 sm:p-8"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-amber-700 uppercase">
              10 · Abhi Bhi Baaki (Pending Verification)
            </p>
            <h2
              className="mt-2 text-2xl font-normal text-stone-900 sm:text-3xl"
              style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
            >
              Ground Survey &amp; Verification Checklist
            </h2>
            <ul className="mt-5 space-y-3">
              {PENDING_CHECKLIST.map((item, idx) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-stone-700"
                >
                  <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        <footer className="mt-16 border-t border-stone-200 pt-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 text-xs text-stone-500">
              <Globe className="h-4 w-4 text-amber-700" />
              <span>
                Patna Ghat, Barhalganj (Gorakhpur) Research Portal · PIN 273402
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {SOURCES.map((src) => (
                <a
                  key={src.name}
                  href={src.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-md border border-stone-200 bg-stone-50 px-2.5 py-1 text-[11px] text-stone-600 transition hover:border-amber-400 hover:text-amber-800"
                >
                  {src.name}
                  <ExternalLink className="h-2.5 w-2.5" />
                </a>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
