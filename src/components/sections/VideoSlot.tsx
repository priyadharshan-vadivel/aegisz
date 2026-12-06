"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { videoEmbedSrc, videoWatchUrl, visionVideo, type VisionVideo } from "@/content/video";

const frame = "relative aspect-video w-full overflow-hidden border border-border-strong bg-black";

/*
 * Vision and Mission video. Fixed 16:9 frame, so no layout shift. Renders nothing until
 * content/video.ts sets a source. Embeds are click-to-load: no third-party request is made until
 * the visitor presses play. An MP4 uses preload="none" and never autoplays.
 */
export function VideoSlot({ video = visionVideo }: { video?: VisionVideo | null }) {
  const [playing, setPlaying] = useState(false);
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

  const embed = videoEmbedSrc(video);
  if (!embed) return null;
  const watch = videoWatchUrl(video);

  return (
    <div className={frame}>
      {playing ? (
        <iframe
          src={embed}
          title={video.title}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 size-full border-0"
        />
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
            <span className="relative font-mono text-label uppercase text-fg-muted">Watch · {video.title}</span>
            <span className="relative grid size-16 shrink-0 place-items-center rounded-full bg-accent text-black transition-transform duration-[var(--ae-dur-fast)] group-hover:scale-105 sm:size-20">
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
