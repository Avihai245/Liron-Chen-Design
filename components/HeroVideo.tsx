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
    // The inline script below already set the source while the page was still loading;
    // this is the fallback if it did not run.
    const src = mobile ? "/videos/hero-mobile.mp4" : "/videos/hero-desktop.mp4";
    const tryPlay = () => v.play().catch(() => {});
    if (!v.getAttribute("src")) {
      v.src = src;
      v.load();
    }
    v.addEventListener("loadeddata", tryPlay, { once: true });
    tryPlay();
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
          muted
          loop
          playsInline
          preload="none"
        ></video>
        <video
          ref={m}
          className="m"
          muted
          loop
          playsInline
          preload="none"
        ></video>
      </div>
      {/* Starts the right video as soon as the HTML is parsed, without waiting for the page's scripts. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;var m=matchMedia("(max-width: 760px)").matches;var v=document.querySelector(".hero-media ."+(m?"m":"d"));if(!v)return;v.muted=true;v.setAttribute("muted","");v.setAttribute("playsinline","");v.setAttribute("autoplay","");v.preload="auto";v.src=m?"/videos/hero-mobile.mp4":"/videos/hero-desktop.mp4";var p=v.play();if(p&&p.catch)p.catch(function(){})}catch(e){}})();`,
        }}
      />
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
