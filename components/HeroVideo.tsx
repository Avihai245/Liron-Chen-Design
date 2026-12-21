"use client";
import { useEffect, useRef, useState } from "react";
import { IconPause, IconPlay } from "./Icons";

export default function HeroVideo() {
  const d = useRef<HTMLVideoElement>(null);
  const m = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    // iOS only autoplays a video that is muted as an attribute; React sets just the property.
    const mobile = window.matchMedia("(max-width: 760px)").matches;
    const v = mobile ? m.current : d.current;
    const other = mobile ? d.current : m.current;
    other?.removeAttribute("autoplay");
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      setPaused(true);
      return;
    }
    const src = mobile ? "/videos/hero-mobile.mp4" : "/videos/hero-desktop.mp4";
    if (!v.currentSrc) {
      v.src = src;
      v.load();
    }
    const tryPlay = () => v.play().catch(() => {});
    tryPlay();
    v.addEventListener("loadeddata", tryPlay, { once: true });
    // Low power mode blocks autoplay until the first touch or scroll.
    const kick = () => {
      if (v.paused) tryPlay();
    };
    const opts = { once: true, passive: true } as const;
    window.addEventListener("touchstart", kick, opts);
    window.addEventListener("scroll", kick, opts);
    document.addEventListener("visibilitychange", kick);
    return () => {
      window.removeEventListener("touchstart", kick);
      window.removeEventListener("scroll", kick);
      document.removeEventListener("visibilitychange", kick);
    };
  }, []);

  const toggle = () => {
    const vs = [d.current, m.current];
    if (paused) vs.forEach((v) => v?.play().catch(() => {}));
    else vs.forEach((v) => v?.pause());
    setPaused(!paused);
  };

  return (
    <>
      <div className="hero-media" aria-hidden="true">
        <video
          ref={d}
          className="d"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source
            src="/videos/hero-desktop.mp4"
            type="video/mp4"
            media="(min-width: 761px)"
          />
        </video>
        <video
          ref={m}
          className="m"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source
            src="/videos/hero-mobile.mp4"
            type="video/mp4"
            media="(max-width: 760px)"
          />
        </video>
      </div>
      <button
        className="hero-pause"
        onClick={toggle}
        aria-label={paused ? "הפעלת סרטון הרקע" : "עצירת סרטון הרקע"}
      >
        {paused ? <IconPlay /> : <IconPause />}
      </button>
    </>
  );
}
