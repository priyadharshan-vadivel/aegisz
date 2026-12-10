"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Play, Volume2, VolumeX, X } from "lucide-react";
import { videoEmbedSrc, videoWatchUrl, visionVideo, type VisionVideo } from "@/content/video";
import { cn } from "@/lib/cn";
import { useMiniPlayer } from "./useMiniPlayer";

const frame = "relative aspect-video w-full overflow-hidden rounded-media bg-black";
const control = "grid size-11 place-items-center text-fg hover:text-accent";

/*
 * Vision and Mission video. Fixed 16:9 frame, so no layout shift. Renders nothing until
 * content/video.ts sets a source. An embed loads when half of the frame is on screen and plays
 * muted, with an unmute button; under reduced motion nothing loads until the visitor presses play.
 * An MP4 uses preload="none" and never autoplays.
 *
 * `dockable` (Home only, Vimeo only): scrolling past a playing video turns the same iframe into a
 * bottom-right mini-player. The slot keeps its 16:9 box, so nothing shifts.
 */
export function VideoSlot({ video = visionVideo, dockable = false }: { video?: VisionVideo | null; dockable?: boolean }) {
  const [playing, setPlaying] = useState(false);
  const canDock = dockable && !!video?.vimeo;
  const mini = useMiniPlayer(canDock);
  const { docked, slot, setMuted } = mini;
  const [auto, setAuto] = useState(false);

  useEffect(() => {
    const el = slot.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || document.hidden) return;
        io.disconnect();
        setMuted(true);
        setAuto(true);
        setPlaying(true);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [slot, setMuted]);
  if (!video) return null;

  if (video.src) {
    return (
      <div className={frame}>
        <video
          className="size-full object-cover"
          controls
          muted
          playsInline
          preload="none"
          poster={video.poster}
          aria-label={video.title}
        >
          <source src={video.src} type="video/mp4" />
          {video.captions && <track kind="captions" src={video.captions} srcLang="en" label="English" />}
        </video>
      </div>
    );
  }

  const embed = videoEmbedSrc(video, auto);
  if (!embed) return null;
  const watch = videoWatchUrl(video);

  return (
    <div ref={mini.slot} tabIndex={-1} className={frame}>
      {playing ? (
        // One element in both states: only its classes change, so the iframe never reloads.
        <div
          data-mini-player={docked ? "" : undefined}
          role={docked ? "group" : undefined}
          aria-label={docked ? `Mini player: ${video.title}` : undefined}
          className={
            docked
              ? cn(
                  "fixed right-3 bottom-3 z-40 w-[60vw] animate-[rise_var(--ae-dur-base)_ease-out] border border-border-strong bg-bg p-1 sm:right-4 sm:bottom-4 sm:w-[360px]",
                  mini.hidden && "invisible",
                )
              : "absolute inset-0"
          }
        >
          <iframe
            ref={mini.frame}
            onLoad={canDock ? mini.subscribe : undefined}
            src={embed}
            title={video.title}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className={cn("block w-full border-0", docked ? "aspect-video" : "h-full")}
          />
          {!docked && video.vimeo && mini.muted && (
            <button
              type="button"
              onClick={mini.toggleMute}
              className="absolute top-3 right-3 flex min-h-11 items-center gap-2 rounded-pill bg-bg/85 px-4 text-sm font-semibold text-fg"
            >
              <VolumeX className="size-5" aria-hidden />
              Unmute
            </button>
          )}
          {docked && (
            <div className="flex items-center justify-between">
              <button type="button" onClick={mini.toggleMute} className={cn(control, "text-accent")} aria-label={mini.muted ? "Unmute video" : "Mute video"}>
                {mini.muted ? <VolumeX className="size-5" aria-hidden /> : <Volume2 className="size-5" aria-hidden />}
              </button>
              <button type="button" onClick={mini.backToVideo} className={control} aria-label="Back to video">
                <ArrowUp className="size-5" aria-hidden />
              </button>
              <button type="button" onClick={mini.close} className={control} aria-label="Close mini player and pause video">
                <X className="size-5" aria-hidden />
              </button>
            </div>
          )}
        </div>
      ) : (
        <>
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 flex items-end justify-between gap-4 p-5 text-left sm:p-8"
          >
            {video.poster && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={video.poster} alt="" loading="lazy" className="absolute inset-0 size-full object-cover opacity-60" />
            )}
            <span className="relative text-sm text-fg-muted">{video.title}</span>
            <span className="relative grid size-16 shrink-0 place-items-center rounded-full bg-accent text-accent-fg transition-transform duration-[var(--ae-dur-fast)] group-hover:scale-105 sm:size-20">
              <Play className="size-7 translate-x-0.5 fill-current" aria-hidden />
              <span className="sr-only">Play video: {video.title}</span>
            </span>
          </button>
          {watch && (
            <noscript>
              <a href={watch} className="absolute left-5 top-5 text-fg underline" rel="noopener noreferrer">
                Watch: {video.title}
              </a>
            </noscript>
          )}
        </>
      )}
    </div>
  );
}
