"use client";
import { useEffect, useRef, useState } from "react";
import { REVIEWS } from "@/lib/site";

export default function Reviews() {
  const track = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState<Record<number, boolean>>({});
  const [long, setLong] = useState<Record<number, boolean>>({});

  // Only reviews that are actually cut get a "read more" button.
  useEffect(() => {
    const measure = () =>
      setLong((prev) => {
        const next = { ...prev };
        track.current
          ?.querySelectorAll<HTMLElement>(".rev")
          .forEach((li, i) => {
            if (li.classList.contains("open")) return; // an open card keeps its button
            const p = li.querySelector("p");
            if (p) next[i] = p.scrollHeight > p.clientHeight + 2;
          });
        return next;
      });
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const move = (dir: 1 | -1) => {
    const t = track.current;
    if (!t) return;
    const card = t.querySelector("li");
    const w = card ? card.getBoundingClientRect().width + 24 : 360;
    // RTL: "next" moves toward the left (negative scrollLeft)
    t.scrollBy({ left: -dir * w, behavior: "smooth" });
  };
  return (
    <div className="revs">
      <ul
        className="rev-track"
        ref={track}
        tabIndex={0}
        aria-label="המלצות לקוחות"
      >
        {REVIEWS.map((r, i) => (
          <li key={r.name} className={`rev${open[i] ? " open" : ""}`}>
            <span className="rev-mark" aria-hidden="true">
              ”
            </span>
            <blockquote>
              <p id={`rev-t-${i}`}>{r.text}</p>
            </blockquote>
            {long[i] ? (
              <button
                type="button"
                className="rev-more"
                aria-expanded={!!open[i]}
                aria-controls={`rev-t-${i}`}
                onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}
              >
                {open[i] ? "סגור" : "קרא עוד"}
              </button>
            ) : (
              <span className="rev-more-space" aria-hidden="true" />
            )}
            <footer>
              <span className="av" aria-hidden="true">
                {r.name.charAt(0)}
              </span>
              <span>
                <strong>{r.name}</strong>
                <small>{r.place}</small>
              </span>
            </footer>
          </li>
        ))}
      </ul>
      <div className="rev-nav">
        <button onClick={() => move(-1)} aria-label="ההמלצה הקודמת">
          →
        </button>
        <button onClick={() => move(1)} aria-label="ההמלצה הבאה">
          ←
        </button>
      </div>
    </div>
  );
}
