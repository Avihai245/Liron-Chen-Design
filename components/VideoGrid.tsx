"use client";
import { useEffect, useRef, useState } from "react";
import { IconPlay } from "./Icons";

type V = { src: string; poster: string; label: string };

/** A fixed grid of vertical videos. Muted previews play in view; a tap opens the full video with sound. */
export default function VideoGrid({
  items,
  two = false,
}: {
  items: V[];
  two?: boolean;
}) {
  const grid = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState<V | null>(null);

  useEffect(() => {
    const vids =
      grid.current?.querySelectorAll<HTMLVideoElement>("video") ?? [];
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    // iPhone plays a video by itself only when "muted" and "playsinline" are real attributes.
    const play = (v: HTMLVideoElement) => {
      v.muted = true;
      v.defaultMuted = true;
      v.setAttribute("muted", "");
      v.setAttribute("playsinline", "");
      v.play().catch(() => {});
    };
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting) {
            if (!v.poster) v.poster = v.dataset.poster!;
            if (reduce) return;
            if (!v.getAttribute("src")) {
              v.src = v.dataset.src!;
              v.addEventListener("canplay", () => play(v), { once: true });
            }
            play(v);
          } else v.pause();
        }),
      { rootMargin: "200px 0px", threshold: 0.01 },
    );
    // Low power mode holds autoplay until the visitor touches the page.
    const kick = () =>
      vids.forEach((v) => {
        if (v.getAttribute("src") && v.paused && !reduce) {
          const r = v.getBoundingClientRect();
          if (r.bottom > 0 && r.top < innerHeight) play(v);
        }
      });
    window.addEventListener("touchstart", kick, { passive: true });
    window.addEventListener("scroll", kick, { passive: true });
    vids.forEach((v) => io.observe(v));
    return () => {
      io.disconnect();
      window.removeEventListener("touchstart", kick);
      window.removeEventListener("scroll", kick);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("modal-open", !!open);
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  return (
    <>
      <ul ref={grid} className={`vgrid${two ? " two" : ""}`}>
        {items.map((it) => (
          <li key={it.src} className="rv">
            <button
              className="vcard"
              onClick={() => setOpen(it)}
              aria-label={`צפייה עם קול: ${it.label}`}
            >
              <video
                data-src={it.src.replace(/\.mp4$/, "-preview.mp4")}
                data-poster={it.poster}
                muted
                loop
                playsInline
                autoPlay
                preload="none"
                aria-hidden="true"
              />
              <span className="vov">
                <span className="vplay-ic">
                  <IconPlay size={22} />
                </span>
                <span className="vlabel">{it.label}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {open && (
        <div
          className="vmodal"
          role="dialog"
          aria-modal="true"
          aria-label={open.label}
          onClick={() => setOpen(null)}
        >
          <video
            src={open.src}
            poster={open.poster}
            controls
            autoPlay
            playsInline
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="lb-x"
            aria-label="סגירה"
            onClick={() => setOpen(null)}
          >
            ×
          </button>
        </div>
      )}
    </>
  );
}
