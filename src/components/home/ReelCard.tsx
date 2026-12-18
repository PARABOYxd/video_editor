"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import Img from "@/components/ui/Img";

const PLAY_EVENT = "reel:play";

/**
 * A 9:16 Reel: poster until tapped, then the video, muted (sound is a
 * separate button). Nothing is downloaded before the tap. Only one Reel plays
 * at a time, and a Reel scrolled out of view pauses.
 */
export default function ReelCard({ title, poster, mp4, webm }: { title: string; poster: string; mp4?: string; webm?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  // First tap: start muted (what browsers allow), straight from the tap.
  useEffect(() => {
    const video = ref.current;
    if (!started || !video) return;
    video.muted = true;
    video.play().catch(() => {});
  }, [started]);

  useEffect(() => {
    if (ref.current) ref.current.muted = muted;
  }, [muted]);

  // Pause when another Reel starts or this one leaves the screen.
  useEffect(() => {
    const video = ref.current;
    if (!started || !video) return;
    const onOther = (e: Event) => {
      if ((e as CustomEvent).detail !== video) video.pause();
    };
    const io = new IntersectionObserver(([e]) => !e.isIntersecting && video.pause(), { threshold: 0.25 });
    io.observe(video);
    window.addEventListener(PLAY_EVENT, onOther);
    return () => {
      io.disconnect();
      window.removeEventListener(PLAY_EVENT, onOther);
    };
  }, [started]);

  const toggle = () => {
    if (!started) return setStarted(true); // the video mounts, then plays (effect above)
    const video = ref.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div className="relative aspect-reel overflow-hidden rounded-lg bg-media">
      <Img src={poster} alt="" fill sizes="(min-width: 1024px) 240px, (min-width: 640px) 34vw, 62vw" className="object-cover" />
      {started && (
        <video
          ref={ref}
          muted
          loop
          playsInline
          poster={poster}
          onPlay={() => {
            setPlaying(true);
            window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: ref.current }));
          }}
          onPause={() => setPlaying(false)}
          className="absolute inset-0 h-full w-full object-cover"
        >
          {webm && <source src={webm} type="video/webm" />}
          {mp4 && <source src={mp4} type="video/mp4" />}
        </video>
      )}
      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? "Pause" : "Play"} Reel: ${title}`}
        className="group/play absolute inset-0 grid place-items-center"
      >
        <span
          className={`grid h-14 w-14 place-items-center rounded-full bg-surface/95 text-ink shadow-float transition-[opacity,scale] duration-base group-hover/play:scale-105 ${
            playing ? "opacity-0 group-focus-visible/play:opacity-100" : "opacity-100"
          }`}
        >
          {playing ? <Pause aria-hidden className="h-5 w-5 fill-current" /> : <Play aria-hidden className="ml-0.5 h-5 w-5 fill-current" />}
        </span>
      </button>
      {started && (
        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? `Turn sound on: ${title}` : `Turn sound off: ${title}`}
          aria-pressed={!muted}
          className="absolute right-2 top-2 grid h-11 w-11 place-items-center rounded-full bg-scrim/60 text-on-dark backdrop-blur"
        >
          {muted ? <VolumeX aria-hidden className="h-4 w-4" /> : <Volume2 aria-hidden className="h-4 w-4" />}
        </button>
      )}
    </div>
  );
}
