"use client";

import { useEffect, useRef } from "react";

type Props = { src: string; poster?: string; className?: string };

/*
  A muted, looping background video. Browsers only autoplay muted video, and the
  `muted` attribute alone is not always applied after hydration, so the video is
  muted and started from code as well.
*/
export default function AutoplayVideo({ src, poster, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = () => video.play().catch(() => {});
    if (video.readyState >= 2) start();
    else video.addEventListener("canplay", start, { once: true });
    return () => video.removeEventListener("canplay", start);
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
