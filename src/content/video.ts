/*
 * The Vision and Mission video. Set exactly one source; leave `visionVideo` null and nothing renders.
 *   src      self-hosted MP4 in public/media/ (e.g. "/media/vision.mp4"), with optional poster and captions (.vtt)
 *   vimeo    a Vimeo video id (loads player.vimeo.com only after a click, do-not-track on)
 *   youtube  a YouTube video id (loads youtube-nocookie.com only after a click)
 * Import-free so `node --test` can load it.
 */
export type VisionVideo = {
  title: string;
  src?: string;
  poster?: string;
  captions?: string;
  vimeo?: string;
  youtube?: string;
};

export const visionVideo: VisionVideo | null = {
  title: "AegisZ vision and mission",
  vimeo: "1252908156",
};

export const videoEmbedSrc = (v: VisionVideo): string | null =>
  v.vimeo
    ? `https://player.vimeo.com/video/${encodeURIComponent(v.vimeo)}?dnt=1&autoplay=1`
    : v.youtube
      ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.youtube)}?autoplay=1&rel=0`
      : null;

export const videoWatchUrl = (v: VisionVideo): string | null =>
  v.vimeo ? `https://vimeo.com/${encodeURIComponent(v.vimeo)}` : v.youtube ? `https://www.youtube.com/watch?v=${encodeURIComponent(v.youtube)}` : null;
