"use client";
import { useEffect, useState } from "react";
import { PROJECTS, type Project } from "@/lib/site";

const FILTERS = [
  { id: "all", label: "הכל" },
  { id: "home", label: "מגורים" },
  { id: "biz", label: "מסחרי" },
] as const;

export default function Projects() {
  const [f, setF] = useState<(typeof FILTERS)[number]["id"]>("all");
  const [open, setOpen] = useState<Project | null>(null);
  const list = PROJECTS.filter((p) => f === "all" || p.cat === f);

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
      <div className="filters" role="group" aria-label="סינון פרויקטים">
        {FILTERS.map((x) => (
          <button
            key={x.id}
            aria-pressed={f === x.id}
            onClick={() => setF(x.id)}
          >
            {x.label}
          </button>
        ))}
      </div>
      <ul className="proj-grid">
        {list.map((p) => (
          <li key={p.id} className="proj rv">
            <button
              className="proj-btn"
              onClick={() => setOpen(p)}
              aria-label={`הגדלת תמונה: ${p.title}`}
            >
              <img
                src={`/img/${p.img}-sm.webp`}
                srcSet={`/img/${p.img}-sm.webp 800w, /img/${p.img}.webp 1600w`}
                sizes="(max-width: 760px) 100vw, 50vw"
                alt={p.title}
                loading="lazy"
                decoding="async"
              />
              <span className="proj-cap">
                <span className="tag">
                  {p.cat === "home" ? "מגורים" : "מסחרי"}
                </span>
                <strong>{p.title}</strong>
                <span className="meta">
                  <span>{p.size}</span>
                  <span aria-hidden="true">·</span>
                  <span>{p.time}</span>
                </span>
                <q>{p.quote}</q>
              </span>
            </button>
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
