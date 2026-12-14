import { Download, Film, Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { STREET_VIEW_GALLERY } from "@/data/patnaData";

const SLIDE_SECONDS = 3.2;

export function Patna360VideoTour() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [recording, setRecording] = useState(false);
  const timeRef = useRef(0);

  // Preload all 16 Street View images
  useEffect(() => {
    let count = 0;
    const imgs = STREET_VIEW_GALLERY.map((spot) => {
      const img = new Image();
      img.src = spot.image;
      img.onload = () => {
        count += 1;
        setLoaded(count);
      };
      return img;
    });
    imagesRef.current = imgs;
  }, []);

  // Main 60fps 3D Ken Burns / 360 Pan Canvas Renderer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let last = performance.now();
    const totalDuration = STREET_VIEW_GALLERY.length * SLIDE_SECONDS;

    const drawSlide = (
      img: HTMLImageElement | undefined,
      localT: number,
      alpha: number,
      idx: number,
    ) => {
      if (!img || !img.complete || !img.naturalWidth) return;
      const w = canvas.width;
      const h = canvas.height;
      const progress = Math.min(1, Math.max(0, localT / SLIDE_SECONDS));

      // Alternating 3D pan & zoom directions for cinematic 360 feel
      const dir = idx % 2 === 0 ? 1 : -1;
      const zoom = 1.08 + progress * 0.14;
      const drawW = w * zoom;
      const drawH = h * zoom;
      const maxShiftX = (drawW - w) * 0.5;
      const shiftX = dir * (-maxShiftX + progress * maxShiftX * 2);
      const shiftY = Math.sin(progress * Math.PI) * 10 - (drawH - h) * 0.5;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, (w - drawW) / 2 + shiftX, shiftY, drawW, drawH);
      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (playing) {
        timeRef.current = (timeRef.current + dt) % totalDuration;
      }

      const t = timeRef.current;
      const idx = Math.floor(t / SLIDE_SECONDS) % STREET_VIEW_GALLERY.length;
      const nextIdx = (idx + 1) % STREET_VIEW_GALLERY.length;
      const localT = t % SLIDE_SECONDS;

      setCurrentIdx((prev) => (prev === idx ? prev : idx));

      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = "#11100d";
      ctx.fillRect(0, 0, w, h);

      const crossfadeStart = SLIDE_SECONDS - 0.65;
      if (localT < crossfadeStart) {
        drawSlide(imagesRef.current[idx], localT, 1, idx);
      } else {
        const fade = (localT - crossfadeStart) / 0.65;
        drawSlide(imagesRef.current[idx], localT, 1 - fade, idx);
        drawSlide(imagesRef.current[nextIdx], 0, fade, nextIdx);
      }

      // Cinematic vignette + HUD overlay
      const grad = ctx.createLinearGradient(0, h - 110, 0, h);
      grad.addColorStop(0, "rgba(0,0,0,0)");
      grad.addColorStop(1, "rgba(0,0,0,0.82)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, h - 110, w, 110);

      const spot = STREET_VIEW_GALLERY[idx];
      ctx.fillStyle = "#fbbf24";
      ctx.font = "600 12px sans-serif";
      ctx.fillText(
        `PATNA GHAT 360° TOUR · VIEW ${idx + 1} / ${STREET_VIEW_GALLERY.length}`,
        24,
        h - 50,
      );
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 20px sans-serif";
      ctx.fillText(spot.title, 24, h - 24);

      ctx.fillStyle = "rgba(255,255,255,0.75)";
      ctx.font = "12px monospace";
      const coordW = ctx.measureText(spot.coords).width;
      ctx.fillText(spot.coords, w - coordW - 24, h - 26);

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const jumpTo = (idx: number) => {
    const safe = ((idx % STREET_VIEW_GALLERY.length) + STREET_VIEW_GALLERY.length) % STREET_VIEW_GALLERY.length;
    timeRef.current = safe * SLIDE_SECONDS;
    setCurrentIdx(safe);
  };

  const handleExportVideo = () => {
    const canvas = canvasRef.current;
    if (!canvas || typeof canvas.captureStream !== "function" || typeof MediaRecorder === "undefined") {
      return;
    }
    setRecording(true);
    timeRef.current = 0;
    setPlaying(true);

    const stream = canvas.captureStream(30);
    const recorder = new MediaRecorder(stream, { mimeType: "video/webm" });
    const chunks: BlobPart[] = [];
    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.push(e.data);
    };
    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: "video/webm" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "patna-ghat-360-village-tour.webm";
      a.click();
      URL.revokeObjectURL(url);
      setRecording(false);
    };

    recorder.start();
    // Record a 16-second highlight reel (1s per view or full loop)
    setTimeout(() => {
      if (recorder.state === "recording") recorder.stop();
    }, 16000);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-stone-200 bg-stone-950 shadow-md">
      <div className="relative">
        <canvas ref={canvasRef} width={960} height={540} className="aspect-video w-full object-cover" />
        {loaded < STREET_VIEW_GALLERY.length && (
          <span className="absolute top-3 right-3 rounded bg-black/70 px-2.5 py-1 text-[10px] font-medium text-amber-300">
            Loading 360° frames ({loaded}/{STREET_VIEW_GALLERY.length})
          </span>
        )}
      </div>

      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-stone-900 px-4 py-3 text-white">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => jumpTo(currentIdx - 1)}
            className="rounded bg-white/10 p-1.5 hover:bg-[#74570c]"
            aria-label="Previous spot"
          >
            <SkipBack className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded bg-[#74570c] px-3 py-1.5 text-xs font-semibold hover:bg-[#8c6a10]"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? "Pause" : "Play"}
          </button>
          <button
            type="button"
            onClick={() => jumpTo(currentIdx + 1)}
            className="rounded bg-white/10 p-1.5 hover:bg-[#74570c]"
            aria-label="Next spot"
          >
            <SkipForward className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => jumpTo(0)}
            className="rounded bg-white/10 p-1.5 hover:bg-[#74570c]"
            aria-label="Restart tour"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-1 text-[11px] text-stone-300 sm:inline-flex">
            <Film className="h-3.5 w-3.5 text-amber-400" />
            All 16 Street View Panoramas
          </span>
          <button
            type="button"
            disabled={recording}
            onClick={handleExportVideo}
            className="inline-flex items-center gap-1.5 rounded border border-amber-400/40 bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-200 transition hover:bg-amber-500/25 disabled:opacity-50"
          >
            <Download className="h-3.5 w-3.5" />
            {recording ? "Recording 16s WebM..." : "Download 360° Video"}
          </button>
        </div>
      </div>

      {/* Interactive Spot Strip */}
      <div className="flex gap-1.5 overflow-x-auto bg-stone-950 px-3 py-2">
        {STREET_VIEW_GALLERY.map((spot, i) => (
          <button
            key={spot.id}
            type="button"
            onClick={() => jumpTo(i)}
            className={`shrink-0 rounded px-2 py-1 text-[10px] font-medium transition ${
              currentIdx === i
                ? "bg-[#74570c] text-white"
                : "bg-stone-900 text-stone-400 hover:bg-stone-800 hover:text-white"
            }`}
          >
            #{i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
