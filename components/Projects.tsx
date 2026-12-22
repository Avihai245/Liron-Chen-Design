"use client";
import { useEffect, useState } from "react";
import { PROJECTS, type Project } from "@/lib/site";

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("modal-open", !!open);
    if (!open) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      const i = PROJECTS.indexOf(open);
      if (e.key === "ArrowLeft") setOpen(PROJECTS[(i + 1) % PROJECTS.length]);
      if (e.key === "ArrowRight")
        setOpen(PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length]);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  return (
    <>
      <ul className="proj-grid" tabIndex={0} aria-label="פרויקטים נבחרים">
        {PROJECTS.map((p) => (
          <li key={p.id} className="proj rv">
            <button
              className="proj-btn"
              onClick={() => setOpen(p)}
              aria-label={`הגדלת תמונה: ${p.title}`}
            >
              <img
                src={`/img/${p.img}-sm.webp`}
                srcSet={`/img/${p.img}-sm.webp 800w, /img/${p.img}.webp 1600w`}
                sizes="(max-width: 760px) 84vw, 50vw"
                alt={p.title}
                loading="lazy"
                decoding="async"
              />
            </button>
            <div className="proj-cap">
              <h3>{p.title}</h3>
              <p className="meta">
                {p.size} <span aria-hidden="true">·</span> {p.time}
              </p>
              <q>{p.quote}</q>
            </div>
          </li>
        ))}
      </ul>
      {open && (
        <div
          className="lb"
          role="dialog"
          aria-modal="true"
          aria-label={open.title}
          onClick={() => setOpen(null)}
        >
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={`/img/${open.img}.webp`} alt={open.title} />
            <figcaption>
              <strong>{open.title}</strong>
              <span>
                {open.size} · {open.time}
              </span>
              <q>{open.quote}</q>
            </figcaption>
          </figure>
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
