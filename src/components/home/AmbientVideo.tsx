"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/**
 * Muted looping video over its poster (hero reel). The poster is the server-
 * rendered image underneath, so the page paints and scores without the video.
 * The video is only attached once the page has loaded, while in view, and
 * never for reduced-motion or data-saver users. It fades in when it can play:
 * no layout shift. A pause button is always there (WCAG 2.2.2).
 */
export default function AmbientVideo({ mp4, webm, label }: { mp4?: string; webm?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || conn?.saveData) return;
    const start = () => setLoad(true);
    if (document.readyState === "complete") {
      const id = setTimeout(start, 300);
      return () => clearTimeout(id);
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!load || !video) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !paused) video.play().catch(() => {});
      else video.pause();
    });
    io.observe(video);
    return () => io.disconnect();
  }, [load, paused]);

  if (!load) return null;

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      setPaused(false);
      video.play().catch(() => {});
    } else {
      setPaused(true);
      video.pause();
    }
  };

  return (
    <>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
        tabIndex={-1}
        onPlaying={() => setPlaying(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-slower ${playing ? "opacity-100" : "opacity-0"}`}
      >
        {webm && <source src={webm} type="video/webm" />}
        {mp4 && <source src={mp4} type="video/mp4" />}
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? `Play ${label}` : `Pause ${label}`}
        className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-full bg-scrim/60 text-on-dark backdrop-blur transition-colors duration-base hover:bg-scrim/80"
      >
        {paused ? <Play aria-hidden className="h-4 w-4 fill-current" /> : <Pause aria-hidden className="h-4 w-4 fill-current" />}
      </button>
    </>
  );
}
