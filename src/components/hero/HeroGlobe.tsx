"use client";

import { useEffect, useRef } from "react";
import { LAND_B64, LAND_H, LAND_W } from "@/lib/landMask";
import { cn } from "@/lib/cn";

/*
 * The hero globe: land-only dots on a Fibonacci sphere, orthographic, flat.
 * Canvas 2D, no dependency. Nothing but dots and one pulse ring over Tamil Nadu.
 *
 * Dots are drawn in four opacity buckets so a frame is five fills, not two
 * thousand. Back-facing dots are the same dot at a lower opacity: no blur, glow,
 * shadow or gradient anywhere. Colours are read from the theme tokens.
 */

const CANDIDATES = 7000; // ~29% land -> ~2,000 dots
const SECONDS_PER_TURN = 60;
const TILT = (20 * Math.PI) / 180;
const FPS = 30;
const INDIA = { lat: 11, lon: 78 };
const START_LON = 72; // centre longitude of the static / first frame

const rad = (d: number) => (d * Math.PI) / 180;

function buildDots() {
  const bytes = Uint8Array.from(atob(LAND_B64), (c) => c.charCodeAt(0));
  const isLand = (lat: number, lon: number) => {
    const col = Math.min(LAND_W - 1, Math.floor(((lon + 180) / 360) * LAND_W));
    const row = Math.min(LAND_H - 1, Math.floor(((90 - lat) / 180) * LAND_H));
    const i = row * LAND_W + col;
    return (bytes[i >> 3] >> (7 - (i & 7))) & 1;
  };
  const sinLat: number[] = [];
  const cosLat: number[] = [];
  const sinLon: number[] = [];
  const cosLon: number[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < CANDIDATES; i++) {
    const s = 1 - (2 * (i + 0.5)) / CANDIDATES; // sin(lat)
    const lat = (Math.asin(s) * 180) / Math.PI;
    let lon = ((i * golden * 180) / Math.PI) % 360;
    lon = ((lon + 540) % 360) - 180;
    if (!isLand(lat, lon)) continue;
    sinLat.push(s);
    cosLat.push(Math.sqrt(1 - s * s));
    sinLon.push(Math.sin(rad(lon)));
    cosLon.push(Math.cos(rad(lon)));
  }
  return { n: sinLat.length, sinLat, cosLat, sinLon, cosLon };
}

export function HeroGlobe({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const css = getComputedStyle(document.documentElement);
    const orange = css.getPropertyValue("--ae-accent").trim() || "orange";
    const white = css.getPropertyValue("--ae-white").trim() || "white";

    const dots = buildDots();
    const cosT = Math.cos(TILT);
    const sinT = Math.sin(TILT);
    const indiaLat = { s: Math.sin(rad(INDIA.lat)), c: Math.cos(rad(INDIA.lat)) };

    let size = 0;
    let dpr = 1;
    const fit = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth;
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
    };

    // Opacity buckets for front dots; index 0 is the back hemisphere.
    const ALPHAS = [0.14, 0.42, 0.68, 0.92];

    const draw = (t: number) => {
      const w = canvas.width;
      const R = w * 0.48;
      const cx = w / 2;
      const cy = w / 2;
      const dotR = Math.max(1, w * 0.0042);
      // Spin: the Earth turns eastward, so the centre longitude decreases.
      const centre = rad(START_LON - (360 * t) / SECONDS_PER_TURN);
      const sc = Math.sin(centre);
      const cc = Math.cos(centre);

      ctx.clearRect(0, 0, w, w);
      const paths = ALPHAS.map(() => new Path2D());
      const whites = new Path2D();

      for (let i = 0; i < dots.n; i++) {
        const sl = dots.sinLon[i];
        const cl = dots.cosLon[i];
        const sLon = sl * cc - cl * sc;
        const cLon = cl * cc + sl * sc;
        const c = dots.cosLat[i];
        const x = c * sLon;
        const y0 = dots.sinLat[i];
        const z0 = c * cLon;
        const y = y0 * cosT - z0 * sinT;
        const z = z0 * cosT + y0 * sinT;
        const px = cx + x * R;
        const py = cy - y * R;
        const target =
          z <= 0 ? paths[0] : z < 0.12 && i % 4 === 0 ? whites : paths[z < 0.35 ? 1 : z < 0.7 ? 2 : 3];
        target.moveTo(px + dotR, py);
        target.arc(px, py, dotR, 0, Math.PI * 2);
      }

      ctx.fillStyle = orange;
      paths.forEach((p, k) => {
        ctx.globalAlpha = ALPHAS[k];
        ctx.fill(p);
      });
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = white;
      ctx.fill(whites);

      // One pulse ring on Tamil Nadu, only while it faces the viewer.
      const sLon = Math.sin(rad(INDIA.lon)) * cc - Math.cos(rad(INDIA.lon)) * sc;
      const cLon = Math.cos(rad(INDIA.lon)) * cc + Math.sin(rad(INDIA.lon)) * sc;
      const x = indiaLat.c * sLon;
      const y0 = indiaLat.s;
      const z0 = indiaLat.c * cLon;
      const y = y0 * cosT - z0 * sinT;
      const z = z0 * cosT + y0 * sinT;
      if (z > 0.3) {
        const face = Math.min(1, (z - 0.3) / 0.4);
        const phase = (t % 2.6) / 2.6;
        ctx.globalAlpha = (1 - phase) * 0.9 * face;
        ctx.strokeStyle = orange;
        ctx.lineWidth = Math.max(1, w * 0.003);
        ctx.beginPath();
        ctx.arc(cx + x * R, cy - y * R, dotR * (2 + phase * 9), 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let running = false;
    let visible = true;
    let t = 0;
    let last = 0;

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < 1000 / FPS) return;
      t += Math.min((now - last) / 1000, 0.1);
      last = now;
      draw(t);
    };
    const sync = () => {
      const want = visible && !document.hidden && !reduce.matches;
      if (want && !running) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(loop);
      } else if (!want && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
      if (!want && reduce.matches) draw(0);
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
    sync();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  // Fixed aspect: the box is sized by CSS before the canvas draws, so no shift.
  return <canvas ref={ref} aria-hidden className={cn("block aspect-square", className)} />;
}
