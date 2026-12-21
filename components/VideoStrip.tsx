"use client";
import { useEffect, useRef, useState } from "react";
import { IconPlay } from "./Icons";

type V = { src: string; poster: string; label: string };

/**
 * A row of vertical videos side by side. Each plays muted as a live preview while
 * in view; a tap opens it with sound and controls. Only one plays with sound.
 */
export default function VideoStrip({ items, sound = true }: { items: V[]; sound?: boolean }) {
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const [live, setLive] = useState<number | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Posters load only when the strip comes near the screen.
    const near = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const v = e.target as HTMLVideoElement;
          if (!v.poster) v.poster = v.dataset.poster!;
          near.unobserve(v);
        }),
      { rootMargin: "600px 0px" },
    );
    refs.current.forEach((v) => v && near.observe(v));
    if (reduce) return () => near.disconnect();
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          const v = e.target as HTMLVideoElement;
          if (v.dataset.live === "1") return;
          if (e.isIntersecting) {
            if (!v.src) v.src = v.dataset.src!;
            v.muted = true;
            v.play().catch(() => {});
          } else v.pause();
        }),
      { threshold: 0.35 },
    );
    refs.current.forEach((v) => v && io.observe(v));
    return () => {
      io.disconnect();
      near.disconnect();
    };
  }, []);

  const start = (i: number) => {
    refs.current.forEach((v, j) => {
      if (!v) return;
      if (j === i) {
        if (!v.src) v.src = v.dataset.src!;
        v.dataset.live = "1";
        v.currentTime = 0;
        v.muted = !sound ? true : false;
        v.controls = true;
        v.play().catch(() => {});
      } else {
        v.dataset.live = "";
        v.controls = false;
        v.muted = true;
      }
    });
    setLive(i);
  };

  return (
    <ul className="vstrip">
      {items.map((it, i) => (
        <li key={it.src} className={`vcard rv${live === i ? " is-live" : ""}`}>
          <video
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-src={it.src}
            data-poster={it.poster}
            muted
            loop={live !== i}
            playsInline
            preload="none"
            aria-label={it.label}
          />
          {live !== i && (
            <button className="vplay" onClick={() => start(i)} aria-label={`צפייה עם קול: ${it.label}`}>
              <span className="vplay-ic">
                <IconPlay size={22} />
              </span>
              <span className="vlabel">{it.label}</span>
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}
