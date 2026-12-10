"use client";

import { useEffect, useRef } from "react";
import { EARTH_B64, EARTH_H, EARTH_PALETTE, EARTH_W } from "@/lib/earthTexture";
import { cn } from "@/lib/cn";

/*
 * The hero globe: dots on a Fibonacci sphere, each coloured from a 180x90 Earth
 * texture, orthographic and flat. Canvas 2D, no dependency, no glow. Dots are
 * pre-bucketed by colour so a frame is a few dozen fills, not thousands.
 * Back-facing dots are the same colour at low opacity.
 */

const DOTS = 11000;
const DOTS_NARROW = 4000; // phones: fewer, larger dots at a lower frame rate
const SECONDS_PER_TURN = 60;
const TILT = (22 * Math.PI) / 180;
const FPS = 30;
const START_LON = 62; // centre longitude of the static / first frame
const ALPHAS = [0.1, 0.65, 0.9, 1]; // back, rim, mid, facing

function buildDots(DOTS: number) {
  const bytes = Uint8Array.from(atob(EARTH_B64), (c) => c.charCodeAt(0));
  const golden = Math.PI * (3 - Math.sqrt(5));
  const sinLat = new Float32Array(DOTS);
  const cosLat = new Float32Array(DOTS);
  const sinLon = new Float32Array(DOTS);
  const cosLon = new Float32Array(DOTS);
  const colour = new Uint8Array(DOTS);
  for (let i = 0; i < DOTS; i++) {
    const s = 1 - (2 * (i + 0.5)) / DOTS; // sin(lat)
    const lon = (((i * golden) % (2 * Math.PI)) + 3 * Math.PI) % (2 * Math.PI) - Math.PI;
    const col = Math.min(EARTH_W - 1, Math.floor(((lon + Math.PI) / (2 * Math.PI)) * EARTH_W));
    const row = Math.min(EARTH_H - 1, Math.floor(((Math.PI / 2 - Math.asin(s)) / Math.PI) * EARTH_H));
    const t = row * EARTH_W + col;
    colour[i] = t % 2 ? bytes[t >> 1] & 15 : bytes[t >> 1] >> 4;
    sinLat[i] = s;
    cosLat[i] = Math.sqrt(1 - s * s);
    sinLon[i] = Math.sin(lon);
    cosLon[i] = Math.cos(lon);
  }
  return { n: DOTS, sinLat, cosLat, sinLon, cosLon, colour };
}

export function HeroGlobe({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const narrow = window.matchMedia("(max-width: 639px)").matches;
    const dots = buildDots(narrow ? DOTS_NARROW : DOTS);
    const dotScale = narrow ? 0.0074 : 0.0052;
    const cosT = Math.cos(TILT);
    const sinT = Math.sin(TILT);

    const fit = () => {
      const px = Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 2));
      canvas.width = px;
      canvas.height = px;
    };

    const draw = (t: number) => {
      const w = canvas.width;
      const R = w * 0.495;
      const mid = w / 2;
      const dot = Math.max(1, w * dotScale);
      // The Earth turns eastward, so the centre longitude decreases.
      const centre = ((START_LON - (360 * t) / SECONDS_PER_TURN) * Math.PI) / 180;
      const sc = Math.sin(centre);
      const cc = Math.cos(centre);
      const paths: Path2D[] = Array.from({ length: EARTH_PALETTE.length * ALPHAS.length }, () => new Path2D());

      for (let i = 0; i < dots.n; i++) {
        const sLon = dots.sinLon[i] * cc - dots.cosLon[i] * sc;
        const cLon = dots.cosLon[i] * cc + dots.sinLon[i] * sc;
        const c = dots.cosLat[i];
        const x = c * sLon;
        const y0 = dots.sinLat[i];
        const z0 = c * cLon;
        const y = y0 * cosT - z0 * sinT;
        const z = z0 * cosT + y0 * sinT;
        const depth = z <= 0 ? 0 : z < 0.3 ? 1 : z < 0.65 ? 2 : 3;
        const path = paths[dots.colour[i] * ALPHAS.length + depth];
        const px = mid + x * R;
        const py = mid - y * R;
        // Dots shrink toward the limb, which is what reads as a sphere.
        const r = dot * (depth === 0 ? 0.7 : 0.55 + 0.45 * z);
        path.moveTo(px + r, py);
        path.arc(px, py, r, 0, Math.PI * 2);
      }

      ctx.clearRect(0, 0, w, w);
      // Back faces first, then front.
      for (let d = 0; d < ALPHAS.length; d++) {
        ctx.globalAlpha = ALPHAS[d];
        for (let k = 0; k < EARTH_PALETTE.length; k++) {
          ctx.fillStyle = EARTH_PALETTE[k];
          ctx.fill(paths[k * ALPHAS.length + d]);
        }
      }
      ctx.globalAlpha = 1;
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let running = false;
    let visible = true;
    let t = 0;
    let last = 0;
    let ready = false; // spin only once the page has loaded and gone idle

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < 1000 / (narrow ? 20 : FPS) - 2) return;
      t += Math.min((now - last) / 1000, 0.1);
      last = now;
      draw(t);
    };
    const sync = () => {
      const want = ready && visible && !document.hidden && !reduce.matches;
      if (want && !running) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(loop);
      } else if (!want && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
      if (reduce.matches) draw(0);
    };

    fit();
    draw(0);
    const ro = new ResizeObserver(() => {
      fit();
      draw(t);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);
    let timer = 0;
    const start = () => {
      timer = window.setTimeout(() => {
        ready = true;
        sync();
      }, 1200);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      window.removeEventListener("load", start);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  // Fixed aspect: the box is sized by CSS before the canvas draws, so no shift.
  return <canvas ref={ref} aria-hidden className={cn("block aspect-square", className)} />;
}
