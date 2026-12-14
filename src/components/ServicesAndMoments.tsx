import { motion } from "framer-motion";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Compass,
  ExternalLink,
  FileCheck2,
  Landmark,
  MapPin,
  Route,
  Users,
} from "lucide-react";
import { useState } from "react";
import {
  BRIDGE_VIDEOS,
  LOCAL_MEDIA,
  STREET_VIEW_GALLERY,
  STREET_VIEW_URL,
} from "@/data/patnaData";
import { Patna360VideoTour } from "@/components/Patna360VideoTour";

const SERVICES = [
  { label: "Ugrasen Setu", href: "#highways", Icon: Route },
  { label: "3 Patna Guide", href: "#disambiguation", Icon: Compass },
  { label: "Census 2011", href: "#census", Icon: Users },
  { label: "Gram Panchayat", href: "#admin", Icon: Landmark },
  { label: "10 Map Pins", href: "#map-3d", Icon: MapPin },
  { label: "Street View 3D", href: STREET_VIEW_URL, external: true, Icon: Camera },
  { label: "Verification", href: "#gallery", Icon: FileCheck2 },
];

const GALLERY_PHOTOS = STREET_VIEW_GALLERY.map((spot) => ({
  title: spot.title,
  caption: `${spot.coords} · Real Google Street View`,
  image: spot.image,
}));

export function ServicesAndMoments() {
  const [mediaTab, setMediaTab] = useState<"photos" | "videos">("photos");
  const [activeSlide, setActiveSlide] = useState(0);

  const prevSlide = () =>
    setActiveSlide((s) => (s - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length);
  const nextSlide = () => setActiveSlide((s) => (s + 1) % GALLERY_PHOTOS.length);

  const leftIdx = (activeSlide - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
  const rightIdx = (activeSlide + 1) % GALLERY_PHOTOS.length;

  return (
    <section id="services" className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* CITIZEN / VILLAGE SERVICES (Overlapping White Cards on Bronze Band) */}
        <h2 className="text-center text-sm font-bold tracking-wider text-stone-800 uppercase">
          Village Services &amp; Sections
        </h2>

        <div className="relative mt-8">
          <div className="rounded-md bg-[#74570c] px-4 pt-14 pb-6 sm:px-8">
            <div className="-mt-20 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {SERVICES.map((svc, idx) => (
                <motion.a
                  key={svc.label}
                  href={svc.href}
                  target={svc.external ? "_blank" : undefined}
                  rel={svc.external ? "noreferrer" : undefined}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  whileHover={{ y: -4 }}
                  className="flex flex-col items-center justify-center rounded border border-stone-200 bg-white px-2 py-5 text-center shadow-sm transition hover:border-[#74570c]"
                >
                  <svc.Icon className="h-6 w-6 text-[#74570c]" strokeWidth={1.5} />
                  <span className="mt-2.5 text-[11px] font-bold tracking-wide text-stone-800 uppercase">
                    {svc.label}
                  </span>
                </motion.a>
              ))}
            </div>

            <div className="mt-5 text-center">
              <a
                href="#utility"
                className="inline-flex items-center gap-1 rounded-full border border-white/40 px-4 py-1 text-[11px] font-medium text-white transition hover:bg-white hover:text-[#74570c]"
              >
                More &gt;
              </a>
            </div>
          </div>
        </div>

        {/* CAPTURE THE MOMENTS (3D Coverflow Carousel) */}
        <div className="mt-16">
          <h2 className="text-center text-sm font-bold tracking-wider text-stone-800 uppercase">
            Capture the Moments
          </h2>

          <div className="mt-3 flex justify-center gap-4 text-xs font-semibold tracking-wider uppercase">
            <button
              type="button"
              onClick={() => setMediaTab("photos")}
              className={`border-b-2 pb-1 transition ${
                mediaTab === "photos"
                  ? "border-[#74570c] text-[#74570c]"
                  : "border-transparent text-stone-400 hover:text-stone-700"
              }`}
            >
              Photos
            </button>
            <button
              type="button"
              onClick={() => setMediaTab("videos")}
              className={`border-b-2 pb-1 transition ${
                mediaTab === "videos"
                  ? "border-[#74570c] text-[#74570c]"
                  : "border-transparent text-stone-400 hover:text-stone-700"
              }`}
            >
              Videos
            </button>
          </div>

          {mediaTab === "photos" ? (
            <div className="relative mt-8 flex items-center justify-center overflow-hidden py-4">
              {/* Left Background Card */}
              <div className="hidden h-48 w-64 -translate-x-8 scale-90 overflow-hidden rounded-lg opacity-60 shadow-md sm:block">
                <img
                  src={GALLERY_PHOTOS[leftIdx].image}
                  alt={GALLERY_PHOTOS[leftIdx].title}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Center Featured Card */}
              <motion.div
                key={activeSlide}
                initial={{ opacity: 0.7, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="relative z-10 h-60 w-full max-w-md overflow-hidden rounded-lg bg-stone-900 shadow-xl sm:h-72"
              >
                <img
                  src={GALLERY_PHOTOS[activeSlide].image}
                  alt={GALLERY_PHOTOS[activeSlide].title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-center text-white">
                  <p className="text-xs font-semibold">{GALLERY_PHOTOS[activeSlide].title}</p>
                  <p className="mt-0.5 text-[11px] text-stone-300">
                    {GALLERY_PHOTOS[activeSlide].caption}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={prevSlide}
                  className="absolute top-1/2 left-2.5 -translate-y-1/2 rounded-full bg-white/90 p-1.5 text-stone-800 shadow hover:bg-white"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full bg-white/90 p-1.5 text-stone-800 shadow hover:bg-white"
                  aria-label="Next photo"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </motion.div>

              {/* Right Background Card */}
              <div className="hidden h-48 w-64 translate-x-8 scale-90 overflow-hidden rounded-lg opacity-60 shadow-md sm:block">
                <img
                  src={GALLERY_PHOTOS[rightIdx].image}
                  alt={GALLERY_PHOTOS[rightIdx].title}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          ) : (
            <div className="mx-auto mt-8 max-w-5xl space-y-6">
              <Patna360VideoTour />

              <div className="grid gap-6 md:grid-cols-3">
                <div className="overflow-hidden rounded-xl border border-stone-200 bg-stone-900 shadow-md">
                  <video
                    src={LOCAL_MEDIA.tourVideoUrl}
                    controls
                    playsInline
                    muted
                    loop
                    poster={STREET_VIEW_GALLERY[0].image}
                    className="aspect-video w-full object-cover"
                  />
                  <p className="bg-stone-900 px-3 py-2 text-xs font-medium text-amber-300">
                    Patna Ghat 360° MP4 Tour (All 16 Views)
                  </p>
                </div>

                <div className="overflow-hidden rounded-xl border border-stone-200 bg-stone-900 shadow-md">
                  <video
                    src={LOCAL_MEDIA.videoUrl}
                    controls
                    playsInline
                    muted
                    loop
                    poster={LOCAL_MEDIA.images[0].src}
                    className="aspect-video w-full object-cover"
                  />
                  <p className="bg-stone-900 px-3 py-2 text-xs font-medium text-stone-200">
                    Patna Ghat Promo Video (/videos/patna-ghat-promo.mp4)
                  </p>
                </div>

                <div className="overflow-hidden rounded-xl border border-stone-200 bg-stone-900 shadow-md">
                  <iframe
                    title="Patna Ghat & Ugrasen Setu Video"
                    src={BRIDGE_VIDEOS.youtubeEmbedUrl}
                    className="aspect-video w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                  <p className="bg-stone-900 px-3 py-2 text-xs font-medium text-stone-200">
                    YouTube: Patna Ghat &amp; Ugrasen Setu Bridge
                  </p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={BRIDGE_VIDEOS.facebookRepairUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#74570c]/40 bg-amber-50 px-4 py-1.5 text-xs font-semibold text-[#74570c] hover:bg-[#74570c] hover:text-white"
                >
                  Facebook: Shri Ugrasen Setu Repair (Kaparwar–Barhalganj)
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={BRIDGE_VIDEOS.instagramMuktipathUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-4 py-1.5 text-xs font-medium text-stone-700 hover:border-[#74570c]"
                >
                  Instagram: Muktipath Barhalganj
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          )}

          <div className="mt-5 text-center">
            <a
              href="#gallery"
              className="inline-flex items-center rounded-full border border-[#74570c]/50 px-5 py-1.5 text-xs font-medium text-[#74570c] transition hover:bg-[#74570c] hover:text-white"
            >
              Explore Gallery
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
