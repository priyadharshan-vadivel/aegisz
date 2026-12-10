"use client";

import { useEffect, useRef, useState } from "react";

const VIMEO = "https://player.vimeo.com";

// Closing the mini-player turns docking off until the page is reloaded. Deliberately held in
// memory: the Cookie Notice says this site stores nothing in the browser.
let dismissed = false;

/*
 * Drives the docked Vimeo mini-player over the player's postMessage protocol (no SDK, nothing
 * extra to load). The iframe is never moved in the DOM, which would restart it: the caller only
 * changes the class of the element around it.
 *
 * Docked = playing, and the video's own slot has scrolled off the top of the screen.
 * Hidden = docked, but the footer, the contact form or an open dialog is on screen. It keeps playing.
 */
export function useMiniPlayer(enabled: boolean) {
  const slot = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const resume = useRef(false);
  const [past, setPast] = useState(false);
  const [covered, setCovered] = useState(false);
  const [closed, setClosed] = useState(dismissed);

  const send = (method: string, value?: unknown) =>
    frame.current?.contentWindow?.postMessage(value === undefined ? { method } : { method, value }, VIMEO);

  const subscribe = () => {
    for (const event of ["play", "pause", "ended", "volumechange"]) send("addEventListener", event);
    // autoplay=1 can start playback before the subscription lands.
    send("getPaused");
    send("getMuted");
  };

  useEffect(() => {
    if (!enabled) return;
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== VIMEO || !frame.current || e.source !== frame.current.contentWindow) return;
      let msg: { event?: string; method?: string; value?: unknown; data?: { volume?: number; muted?: boolean } };
      try {
        msg = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
      } catch {
        return;
      }
      if (msg.event === "ready") subscribe();
      else if (msg.event === "play") setPlaying(true);
      else if (msg.event === "pause" || msg.event === "ended") setPlaying(false);
      else if (msg.event === "volumechange" && msg.data) setMuted(msg.data.muted ?? msg.data.volume === 0);
      else if (msg.method === "getPaused") setPlaying(msg.value === false);
      else if (msg.method === "getMuted") setMuted(msg.value === true);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
    // subscribe only touches the ref, so a stale copy is harmless.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);

  // Pause with the tab, and carry on when it comes back.
  useEffect(() => {
    if (!enabled) return;
    const onVisibility = () => {
      if (document.hidden && playing) {
        resume.current = true;
        send("pause");
      } else if (!document.hidden && resume.current) {
        resume.current = false;
        send("play");
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [enabled, playing]);

  useEffect(() => {
    if (!enabled || !playing) return;
    let queued = 0;
    const onScreen = (el: Element) => {
      const r = el.getBoundingClientRect();
      return r.height > 0 && r.top < window.innerHeight && r.bottom > 0;
    };
    const check = () => {
      queued = 0;
      // 72px: the sticky header covers anything above it.
      setPast(!!slot.current && slot.current.getBoundingClientRect().bottom < 72);
      setCovered(!!document.querySelector("dialog[open]") || Array.from(document.querySelectorAll("footer, [data-dock-hide]")).some(onScreen));
    };
    const queue = () => {
      queued ||= requestAnimationFrame(check);
    };
    const dialogs = new MutationObserver(queue);
    dialogs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    check();
    return () => {
      cancelAnimationFrame(queued);
      dialogs.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [enabled, playing]);

  return {
    slot,
    frame,
    subscribe,
    muted,
    setMuted,
    docked: enabled && playing && past && !closed,
    hidden: covered,
    toggleMute: () => {
      send("setMuted", !muted);
      setMuted(!muted);
    },
    close: () => {
      dismissed = true;
      setClosed(true);
      send("pause");
    },
    backToVideo: () => {
      const el = slot.current;
      if (!el) return;
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.focus({ preventScroll: true });
      el.scrollIntoView({ block: "center", behavior: still ? "instant" : "smooth" });
    },
  };
}
