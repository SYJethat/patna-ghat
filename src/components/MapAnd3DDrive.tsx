import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Car, ExternalLink, MapPin, Pause, Play } from "lucide-react";
import { MAP_POINTS, STREET_VIEW_URL, type MapPoint } from "@/data/patnaData";

const CATEGORY_LABELS: Record<MapPoint["category"], string> = {
  ghat: "Ghat / Pul",
  town: "Chauraha",
  temple: "Mandir / Teerth",
  health: "Hospital",
  school: "School",
  bank: "Bank",
  food: "Dhaba",
};

type FilterKey = "all" | MapPoint["category"];

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All (10)" },
  { key: "ghat", label: "Ghat" },
  { key: "temple", label: "Mandir" },
  { key: "health", label: "Hospital" },
  { key: "town", label: "Town" },
  { key: "bank", label: "Bank" },
  { key: "school", label: "School" },
];

export function MapAnd3DDrive() {
  const [selected, setSelected] = useState<MapPoint>(MAP_POINTS[0]);
  const [filter, setFilter] = useState<FilterKey>("all");
  const [mapType, setMapType] = useState<"m" | "k">("m"); // 'm' = Map, 'k' = Satellite
  const [driving, setDriving] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const visiblePoints =
    filter === "all" ? MAP_POINTS : MAP_POINTS.filter((p) => p.category === filter);

  const embedUrl = `https://maps.google.com/maps?q=${selected.lat},${selected.lng}&t=${mapType}&z=16&output=embed`;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let offset = 0;

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      const horizon = h * 0.44;

      const sky = ctx.createLinearGradient(0, 0, 0, horizon);
      sky.addColorStop(0, "#1c1917");
      sky.addColorStop(1, "#451a03");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, horizon);

      ctx.beginPath();
      ctx.arc(w * 0.72, horizon - 18, 28, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(251, 191, 36, 0.3)";
      ctx.fill();

      ctx.fillStyle = "#292524";
      ctx.fillRect(0, horizon, w, h - horizon);

      ctx.beginPath();
      ctx.moveTo(w * 0.47, horizon);
      ctx.lineTo(w * 0.53, horizon);
      ctx.lineTo(w * 0.92, h);
      ctx.lineTo(w * 0.08, h);
      ctx.closePath();
      ctx.fillStyle = "#1c1917";
      ctx.fill();

      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(w * 0.47, horizon);
      ctx.lineTo(w * 0.08, h);
      ctx.moveTo(w * 0.53, horizon);
      ctx.lineTo(w * 0.92, h);
      ctx.stroke();

      for (let i = 0; i < 14; i++) {
        const t1 = ((i + (offset % 1)) / 14) ** 2.2;
        const t2 = ((i + 0.45 + (offset % 1)) / 14) ** 2.2;
        const y1 = horizon + t1 * (h - horizon);
        const y2 = horizon + Math.min(1, t2) * (h - horizon);

        ctx.strokeStyle = "rgba(255, 255, 255, 0.7)";
        ctx.lineWidth = Math.max(1, t1 * 4);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, y1);
        ctx.lineTo(w * 0.5, y2);
        ctx.stroke();

        const spread1 = 0.03 + t1 * 0.42;
        const postH = 8 + t1 * 36;
        ctx.fillStyle = "rgba(251, 191, 36, 0.4)";
        ctx.fillRect(w * (0.5 - spread1) - 2, y1 - postH, 3, postH);
        ctx.fillRect(w * (0.5 + spread1) - 1, y1 - postH, 3, postH);
      }

      ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
      ctx.font = "11px sans-serif";
      ctx.fillText("Patna Chauraha  →  Ram Janki Marg (NH-227A)  →  Ugrasen Setu", 16, 24);

      if (driving) {
        offset += 0.035;
      }
      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [driving]);

  return (
    <section id="map-3d" className="border-b border-stone-200 bg-stone-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-amber-700 uppercase">
              07 & 08 · Map Points & 3D Road View
            </p>
            <h2
              className="mt-2 text-3xl font-normal tracking-tight text-stone-900 sm:text-4xl"
              style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
            >
              Real Interactive Google Map &amp; Street View
            </h2>
          </div>
          <a
            href={STREET_VIEW_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-stone-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-amber-700"
          >
            Open Google Maps Street View (3D)
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => {
                setFilter(f.key);
                if (f.key !== "all") {
                  const first = MAP_POINTS.find((p) => p.category === f.key);
                  if (first) setSelected(first);
                }
              }}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                filter === f.key
                  ? "border-stone-900 bg-stone-900 text-white"
                  : "border-stone-200 bg-white text-stone-600 hover:border-amber-400 hover:text-stone-900"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs lg:col-span-2">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
              <span className="text-xs font-medium text-stone-600">
                Real Google Maps · Click any place on the right to focus the map
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setMapType("m")}
                  className={`rounded px-2.5 py-1 text-[11px] font-semibold transition ${
                    mapType === "m"
                      ? "bg-[#74570c] text-white"
                      : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                  }`}
                >
                  Map
                </button>
                <button
                  type="button"
                  onClick={() => setMapType("k")}
                  className={`rounded px-2.5 py-1 text-[11px] font-semibold transition ${
                    mapType === "k"
                      ? "bg-[#74570c] text-white"
                      : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                  }`}
                >
                  Satellite
                </button>
              </div>
            </div>

            <div className="h-[420px] w-full overflow-hidden rounded-xl border border-stone-200 bg-stone-100">
              <iframe
                key={`${selected.id}-${mapType}`}
                title={selected.name}
                src={embedUrl}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-xs">
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <span className="inline-block rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-amber-800 uppercase">
                {CATEGORY_LABELS[selected.category]}
              </span>
              <h3 className="mt-3 text-xl font-semibold text-stone-900">{selected.name}</h3>
              <p className="mt-1 text-xs font-medium text-amber-700">{selected.area}</p>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">{selected.note}</p>
              <p className="mt-3 font-mono text-xs text-stone-500">
                {selected.lat.toFixed(4)}°N, {selected.lng.toFixed(4)}°E
              </p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${selected.lat},${selected.lng}`}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 hover:underline"
              >
                <MapPin className="h-3.5 w-3.5" />
                Open in Google Maps
                <ExternalLink className="h-3 w-3" />
              </a>
            </motion.div>

            <div className="mt-6 border-t border-stone-200 pt-4">
              <p className="mb-2 text-[11px] font-semibold tracking-wider text-stone-400 uppercase">
                Showing {visiblePoints.length} Places
              </p>
              <div className="max-h-44 space-y-1 overflow-y-auto pr-1">
                {visiblePoints.map((pt) => (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => setSelected(pt)}
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition ${
                      selected.id === pt.id
                        ? "bg-amber-50 font-medium text-amber-900"
                        : "text-stone-600 hover:bg-stone-100"
                    }`}
                  >
                    <span className="truncate">{pt.name}</span>
                    <span className="ml-2 shrink-0 text-[10px] text-stone-400">
                      {CATEGORY_LABELS[pt.category]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Car className="h-5 w-5 text-amber-700" />
              <div>
                <h3 className="text-base font-semibold text-stone-900">
                  Animated Pseudo-3D Road Drive
                </h3>
                <p className="text-xs text-stone-500">
                  Visual simulation only (asli photo nahi hai) · Asli 360° view ke liye Google
                  Street View button use karein
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDriving((d) => !d)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
            >
              {driving ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {driving ? "Pause Drive" : "Resume Drive"}
            </button>
          </div>
          <canvas
            ref={canvasRef}
            width={960}
            height={280}
            className="h-52 w-full rounded-xl border border-stone-200 object-cover sm:h-64"
          />
        </div>
      </div>
    </section>
  );
}
