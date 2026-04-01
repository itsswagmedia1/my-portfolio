"use client";

import { useEffect, useRef, useCallback } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

const TOTAL_FRAMES = 120;
// NEXT_PUBLIC_BASE_PATH is injected at build time by GitHub Actions
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const FRAME_PATH = (i: number) =>
  `${BASE}/sequence/ezgif-frame-${String(i).padStart(3, "0")}.png`;

/**
 * drawCover — object-fit:cover for any aspect ratio.
 * ALL dimensions are in logical (CSS) pixels — DPR is handled
 * by the canvas transform, never passed here.
 */
function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  logicalW: number,
  logicalH: number
) {
  const imgRatio    = img.naturalWidth / img.naturalHeight;
  const screenRatio = logicalW / logicalH;

  let drawW: number, drawH: number, drawX: number, drawY: number;

  if (screenRatio > imgRatio) {
    // Screen wider than frame → fit width, crop top/bottom
    drawW = logicalW;
    drawH = logicalW / imgRatio;
    drawX = 0;
    drawY = (logicalH - drawH) / 2;
  } else {
    // Screen taller than frame → fit height, crop left/right
    drawH = logicalH;
    drawW = logicalH * imgRatio;
    drawX = (logicalW - drawW) / 2;
    drawY = 0;
  }

  ctx.clearRect(0, 0, logicalW, logicalH);
  ctx.drawImage(img, drawX, drawY, drawW, drawH);
}

interface ScrollyCanvasProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
}

export default function ScrollyCanvas({ containerRef }: ScrollyCanvasProps) {
  const canvasRef     = useRef<HTMLCanvasElement>(null);
  const framesRef     = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(1);
  const rafRef        = useRef<number | null>(null);
  const ctxRef        = useRef<CanvasRenderingContext2D | null>(null);
  // Store logical (CSS) dimensions — the ONLY values passed to drawCover
  const logicalRef    = useRef({ w: 0, h: 0 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, TOTAL_FRAMES]);

  // Always draw using logical dimensions
  const renderFrame = useCallback((index: number) => {
    const ctx   = ctxRef.current;
    const frame = framesRef.current[index];
    const { w, h } = logicalRef.current;
    if (!ctx || !frame?.complete || w === 0) return;
    drawCover(ctx, frame, w, h);
  }, []);

  // DPR-aware canvas setup + resize (handles mobile orientation too)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctxRef.current = ctx;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2); // cap DPR at 2 for perf
      const w   = window.innerWidth;
      const h   = window.innerHeight;

      // Save logical size BEFORE touching canvas
      logicalRef.current = { w, h };

      // Set canvas backing store to device pixels
      canvas.width  = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      // CSS size = viewport size (no scaling artefacts)
      canvas.style.width  = `${w}px`;
      canvas.style.height = `${h}px`;

      // Scale context once — all draw calls use CSS px from here on
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      renderFrame(currentFrameRef.current);
    };

    resize();

    window.addEventListener("resize", resize);
    // Also handle mobile orientation change
    window.addEventListener("orientationchange", () => setTimeout(resize, 150));

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("orientationchange", resize);
    };
  }, [renderFrame]);

  // Preload all frames — render frame 1 as soon as it lands
  useEffect(() => {
    const images: HTMLImageElement[] = [];
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.decoding = "async";
      img.src = FRAME_PATH(i);
      img.onload = () => {
        if (i === 1) renderFrame(1);
      };
      images[i] = img;
    }
    framesRef.current = images;
  }, [renderFrame]);

  // Scroll → rAF frame scrubbing
  useMotionValueEvent(frameIndex, "change", (latest) => {
    const idx = Math.round(Math.min(Math.max(latest, 1), TOTAL_FRAMES));
    if (idx === currentFrameRef.current) return;
    currentFrameRef.current = idx;

    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      renderFrame(idx);
      rafRef.current = null;
    });
  });

  return (
    <div
      className="sticky top-0 w-full overflow-hidden pointer-events-none"
      style={{ height: "100dvh" }} /* dvh = dynamic viewport height (mobile bar aware) */
    >
      <canvas
        ref={canvasRef}
        style={{ display: "block", width: "100%", height: "100%" }}
      />
      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 80% at 50% 50%, transparent 35%, rgba(0,0,0,0.7) 100%)",
        }}
      />
    </div>
  );
}
