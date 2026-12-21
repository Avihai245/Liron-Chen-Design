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
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting) {
            if (!v.poster) v.poster = v.dataset.poster!;
            if (reduce) return;
            if (!v.src) v.src = v.dataset.src!;
            v.play().catch(() => {});
          } else v.pause();
        }),
      { rootMargin: "200px 0px", threshold: 0.01 },
    );
    vids.forEach((v) => io.observe(v));
    return () => io.disconnect();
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
                data-src={it.src}
                data-poster={it.poster}
                muted
                loop
                playsInline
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
