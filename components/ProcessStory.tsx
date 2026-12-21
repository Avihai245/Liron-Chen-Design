"use client";
import { whenIdle } from "@/lib/idle";
import { useEffect, useRef, useState } from "react";
import { PROCESS } from "@/lib/site";

const IMGS = [
  { src: "/img/about-1-sm.webp", alt: "לירון חן בבית שעיצבה" },
  { src: "/img/g-02.webp", alt: "לירון חן בפינת אוכל שתכננה" },
  { src: "/img/p-hitower-sm.webp", alt: "סלון בדירת יוקרה במגדלי hi tower" },
  { src: "/img/g-07.webp", alt: "מטבח לבן עם משטח אבן ופליז" },
  { src: "/img/g-01.webp", alt: "לירון חן בלובי מגורים שעוצב ונמסר" },
];

/** Pinned scroll story: the photo cross-fades and each step of the process takes the stage. */
export default function ProcessStory() {
  const root = useRef<HTMLElement>(null);
  const [isStatic, setStatic] = useState(false);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.classList.contains("a11y-still")
    ) {
      setStatic(true);
      return;
    }
    let ctx: { revert: () => void } | undefined;
    whenIdle(async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.config({ ignoreMobileResize: true });
      ctx = gsap.context(() => {
        const n = PROCESS.length;
        const slides = gsap.utils.toArray<HTMLElement>(".slide");
        const texts = gsap.utils.toArray<HTMLElement>(".story-step");
        const bars = gsap.utils.toArray<HTMLElement>(".story-progress b");
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: ".story-pin",
            start: "top top",
            end: () => "+=" + window.innerHeight * n * 0.75,
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
          },
        });
        gsap.set(slides, { scale: 1.08 });
        for (let i = 0; i < n; i++) {
          tl.to(slides[i], { scale: 1, duration: 1 }, i);
          tl.to(bars[i], { scaleX: 1, duration: 1 }, i);
          if (i < n - 1) {
            tl.to(slides[i + 1], { opacity: 1, duration: 0.25 }, i + 0.8);
            tl.to(texts[i], { opacity: 0, y: -24, duration: 0.18 }, i + 0.78);
            tl.fromTo(
              texts[i + 1],
              { opacity: 0, y: 24 },
              { opacity: 1, y: 0, duration: 0.2 },
              i + 0.92,
            );
          }
        }
      }, root);
      ScrollTrigger.refresh();
    });
    return () => ctx?.revert();
  }, []);

  return (
    <section
      ref={root}
      id="process"
      className={`story${isStatic ? " static" : ""}`}
      aria-labelledby="pr-t"
    >
      <div className="wrap story-pin">
        <div className="story-media" aria-hidden={isStatic}>
          {IMGS.map((im, i) => (
            <div className="slide" key={im.src}>
              <img
                src={im.src}
                alt={i === 0 ? im.alt : ""}
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
        <div>
          <div className="story-head">
            <p className="eyebrow">איך זה עובד?</p>
            <h2 id="pr-t">תהליך העבודה שלנו</h2>
          </div>
          <div className="story-text">
            {PROCESS.map((s, i) => (
              <div
                className="story-step"
                key={s.title}
                aria-hidden={isStatic ? undefined : i > 0}
              >
                <span className="story-num">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <div className="story-progress" aria-hidden="true">
            {PROCESS.map((s) => (
              <i key={s.title}>
                <b />
              </i>
            ))}
          </div>
          <ol className="story-static">
            {PROCESS.map((s, i) => (
              <li key={s.title}>
                <span className="story-num">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
