import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

interface HeroSlide {
  id: string;
  badge: string;
  titleHi: string;
  title: string;
  subtitleHi: string;
  subtitle: string;
  image: string;
}

const SLIDES: readonly HeroSlide[] = [
  {
    id: "adarsh-police-outpost",
    badge: "बड़हलगंज ब्लॉक · गोला तहसील | Barhalganj Block · PIN 273402",
    titleHi: "आदर्श पुलिस चौकी, पटना",
    title: "Adarsh Police Outpost, Patna",
    subtitleHi: "थाना बड़हलगंज के अंतर्गत पटना घाट क्षेत्र की सुरक्षा चौकी।",
    subtitle: "Police outpost serving Patna Ghat under Barhalganj Police Station.",
    image: "/images/Adarsh Police Outpost, Patna.png",
  },
  {
    id: "composite-school-gate",
    badge: "शिक्षा · ग्राम पंचायत पटना | Education · Patana GP",
    titleHi: "कंपोजिट विद्यालय, पटना",
    title: "Composite School, Patna Gate",
    subtitleHi: "ग्राम पटना का राजकीय कंपोजिट विद्यालय परिसर।",
    subtitle: "Government Composite School campus in Gram Patna.",
    image: "/images/composite-school-patna-gate-1.png",
  },
  {
    id: "gram-sachivalaya",
    badge: "पंचायत भवन · LGD 66034 | Panchayat Bhawan",
    titleHi: "पंचायत भवन (ग्राम सचिवालय), पटना",
    title: "Panchayat Bhawan (Gram Sachivalaya), Patna",
    subtitleHi: "विकास खंड बड़हलगंज, जिला गोरखपुर, उत्तर प्रदेश · पिन 273402।",
    subtitle: "Barhalganj Block, Gorakhpur District, Uttar Pradesh · PIN 273402.",
    image: "/images/gram-sachivalaya-patna.jpg",
  },
  {
    id: "iffco-meeting",
    badge: "कृषि एवं सहकारिता · पटना | Agriculture & Cooperative",
    titleHi: "इफको साधन सहकारी समिति, पटना",
    title: "IFFCO Cooperative Fertilizer Shop Meeting",
    subtitleHi: "किसान सहकारी समिति एवं उर्वरक वितरण बैठक।",
    subtitle: "Farmers cooperative society and fertilizer distribution center.",
    image: "/images/IFFCO Cooperative Fertilizer Shop Meeting.png",
  },
  {
    id: "patna-ghat-view-3",
    badge: "राप्ती नदी तट · गोरखपुर–देवरिया सीमा | Rapti Riverfront",
    titleHi: "पटना घाट एवं राप्ती नदी तट",
    title: "Patna Ghat & Rapti Riverfront",
    subtitleHi: "राप्ती नदी के किनारे स्थित पावन पटना घाट का दृश्य।",
    subtitle: "Scenic view of Patna Ghat along the Rapti River.",
    image: "/images/patna-ghat-view-3.png",
  },
  // {
  //   id: "patna-ghat-water-tank",
  //   badge: "Jal Jeevan · Gram Patna",
  //   title: "Patna Ghat Water Tank & Pond",
  //   subtitle: "Peyjal tanki aur sthaniya talab parisar, Patna Ghat.",
  //   image: "/images/patna-ghat-water-tank-pond.jpg",
  // },
  {
    id: "riverfront-water-tank",
    badge: "पेयजल अवसंरचना · राप्ती तट | Water Infrastructure",
    titleHi: "नदी तट जल टंकी, पटना",
    title: "Riverfront Water Tank, Patna",
    subtitleHi: "नदी तट के समीप ग्राम पेयजल आपूर्ति टंकी।",
    subtitle: "Village drinking water supply tank near the Rapti bank.",
    image: "/images/riverfront-water-tank.png",
  },
  // {
  //   id: "school-mandir-jpg",
  //   badge: "Shiksha & Aastha · Gram Patna",
  //   title: "School & Mandir Campus, Patna",
  //   subtitle: "Vidyalaya aur sthaniya mandir parisar ka drishya.",
  //   image: "/images/school-mandir.jpg",
  // },
  {
    id: "school-mandir-png",
    badge: "शिक्षा एवं आस्था · बड़हलगंज | Heritage & Education",
    titleHi: "पटना मंदिर एवं विद्यालय परिसर",
    title: "Patna School & Mandir View",
    subtitleHi: "ग्राम पटना में स्थित मंदिर एवं शिक्षा केंद्र।",
    subtitle: "Local temple and school campus in Gram Patna.",
    image: "/images/school-mandir.png",
  },
  {
    id: "ugrasen-setu-bridge",
    badge: "NH-227A · राम जानकी मार्ग · SH-72 | Ram Janki Marg",
    titleHi: "उग्रसेन सेतु (पटना घाट पुल), SH-72",
    title: "Ugrasen Setu Bridge, SH-72",
    subtitleHi: "राप्ती नदी पर गोरखपुर और देवरिया को जोड़ने वाला मुख्य सेतु।",
    subtitle: "Main bridge over the Rapti River connecting Gorakhpur & Deoria.",
    image: "/images/ugrasen-setu-bridge-sh72.png",
  },
  {
    id: "welcome-patna",
    badge: "प्रवेश द्वार · ग्राम पटना | Welcome Gate",
    titleHi: "पटना, बड़हलगंज में आपका स्वागत है",
    title: "Welcome to Patna, Barhalganj",
    subtitleHi: "ग्राम पंचायत पटना (LGD 66034) में हार्दिक स्वागत।",
    subtitle: "Welcome to Gram Panchayat Patana (LGD Code 66034).",
    image: "/images/welcome-patna.png",
  },
  {
    id: "welcome-patna-east",
    badge: "पूर्वी मार्ग · पटना घाट | East Approach",
    titleHi: "पटना घाट पूर्वी प्रवेश मार्ग",
    title: "Welcome Patna East Approach",
    subtitleHi: "पटना घाट पूर्वी मार्ग एवं ग्रामीण संपर्क सड़क।",
    subtitle: "Eastern approach road and rural connectivity to Patna Ghat.",
    image: "/images/welcome-patna-east.png",
  },
];

const NEWS_ITEMS = [
  "Amar Ujala (28 Oct 2026): Ugrasen Setu par sadak dhansne se bhaari vaahan band — current status check pending.",
  "Census 2011 (Patana Gaav · LGD 66034): Kul Aabadi 2,142 · 314 Parivaar · 140.89 Hectare · Sakshrata 57.14%.",
  "NH-227A (Ram Janki Marg): Ayodhya – Barhalganj – Patna Ghat – Bihar Border corridor par Vivah Panchami parikrama.",
  "Barhalganj Sub Post Office PIN 273402 · Barhalganj Thana CUG 9454403501 (gorakhpur.nic.in).",
];

const SLIDE_MOTIONS = [
  // Slow zoom-in
  { initialScale: 1.0, animateScale: 1.08, initialX: "0%", animateX: "0%", initialY: "0%", animateY: "0%" },
  // Gentle pan left
  { initialScale: 1.07, animateScale: 1.07, initialX: "2%", animateX: "-2%", initialY: "0%", animateY: "0%" },
  // Gentle zoom-out settle
  { initialScale: 1.09, animateScale: 1.0, initialX: "0%", animateX: "0%", initialY: "0%", animateY: "0%" },
  // Gentle pan right
  { initialScale: 1.07, animateScale: 1.07, initialX: "-2%", animateX: "2%", initialY: "0%", animateY: "0%" },
  // Subtle rise & zoom
  { initialScale: 1.04, animateScale: 1.09, initialX: "0%", animateX: "0%", initialY: "1.5%", animateY: "-1.5%" },
  // Subtle descend & settle
  { initialScale: 1.08, animateScale: 1.03, initialX: "1%", animateX: "-1%", initialY: "-1%", animateY: "1%" },
] as const;

export function PortalHeroAndTicker() {
  const [idx, setIdx] = useState(0);
  const [newsIdx, setNewsIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setIdx((i) => (i + 1) % SLIDES.length);
      setNewsIdx((n) => (n + 1) % NEWS_ITEMS.length);
    }, 5500);
    return () => clearInterval(t);
  }, [playing]);

  const slide = SLIDES[idx];
  const motionPreset = SLIDE_MOTIONS[idx % SLIDE_MOTIONS.length];

  return (
    <section id="top" className="bg-white">
      {/* Full Image Gram Panchayat Slideshow (No Card Overlay) */}
      <div className="relative h-[calc(100svh-150px)] min-h-[480px] max-h-[820px] w-full overflow-hidden bg-stone-950">
        <AnimatePresence mode="sync">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <motion.img
              src={slide.image}
              alt={slide.title}
              initial={{
                scale: motionPreset.initialScale,
                x: motionPreset.initialX,
                y: motionPreset.initialY,
              }}
              animate={{
                scale: motionPreset.animateScale,
                x: motionPreset.animateX,
                y: motionPreset.animateY,
              }}
              transition={{ duration: 6, ease: "easeOut" }}
              className="h-full w-full object-cover object-center will-change-transform"
            />
          </motion.div>
        </AnimatePresence>

        {/* Persistent Bottom Gradient Scrim (No Card) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-72 bg-gradient-to-t from-black/90 via-black/55 to-transparent" />

        {/* Visible Text Directly Over Bottom Gradient (No Card) + Controls */}
        <div className="relative z-20 mx-auto flex h-full max-w-7xl items-end justify-between gap-4 px-4 pb-8 sm:px-6 lg:px-8">
          <motion.div
            key={slide.id + "-text"}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.95),0_1px_4px_rgba(0,0,0,1)]"
          >
            <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wider text-amber-300 uppercase">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span>{slide.badge}</span>
            </div>
            <h1
              className="text-2xl font-semibold tracking-tight text-white sm:text-4xl"
              style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
            >
              {slide.titleHi}
              <span className="mt-0.5 block text-lg font-medium text-amber-200 sm:text-2xl">
                {slide.title}
              </span>
            </h1>
            <p className="mt-2 text-xs font-medium leading-relaxed text-white sm:text-sm">
              {slide.subtitleHi}{" "}
              <span className="text-stone-200">· {slide.subtitle}</span>
            </p>

            <div className="mt-3 flex items-center gap-1.5">
              {SLIDES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIdx(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all ${i === idx ? "w-7 bg-amber-400" : "w-2 bg-white/50 hover:bg-white/80"
                    }`}
                />
              ))}
            </div>
          </motion.div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIdx((i) => (i - 1 + SLIDES.length) % SLIDES.length)}
              className="rounded bg-black/55 p-2 text-white backdrop-blur-xs transition hover:bg-[#74570c]"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="rounded bg-black/55 p-2 text-white backdrop-blur-xs transition hover:bg-[#74570c]"
              aria-label="Toggle autoplay"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => setIdx((i) => (i + 1) % SLIDES.length)}
              className="rounded bg-black/55 p-2 text-white backdrop-blur-xs transition hover:bg-[#74570c]"
              aria-label="Next slide"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Latest News Ticker Bar */}
      <div className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <span className="shrink-0 text-xs font-bold tracking-wide text-[#74570c] uppercase">
              Latest News
            </span>
            <span className="text-stone-300">|</span>
            <AnimatePresence mode="wait">
              <motion.p
                key={newsIdx}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="truncate text-xs font-medium text-stone-700"
              >
                {NEWS_ITEMS[newsIdx]}
              </motion.p>
            </AnimatePresence>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => setNewsIdx((n) => (n - 1 + NEWS_ITEMS.length) % NEWS_ITEMS.length)}
              className="rounded border border-stone-200 p-1 text-stone-600 hover:bg-stone-100"
              aria-label="Previous news"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setNewsIdx((n) => (n + 1) % NEWS_ITEMS.length)}
              className="rounded border border-stone-200 p-1 text-stone-600 hover:bg-stone-100"
              aria-label="Next news"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Signature Bronze-Gold Divider Line */}
      <div className="h-1.5 w-full bg-[#74570c]" />
    </section>
  );
}
