"use client";
import { useRef } from "react";
import { REVIEWS } from "@/lib/site";

export default function Reviews() {
  const track = useRef<HTMLUListElement>(null);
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
        {REVIEWS.map((r) => (
          <li key={r.name} className="rev">
            <span className="rev-mark" aria-hidden="true">
              ”
            </span>
            <blockquote>
              <p>{r.text}</p>
            </blockquote>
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
