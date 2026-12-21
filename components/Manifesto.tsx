"use client";
import { whenIdle } from "@/lib/idle";
import { useEffect, useRef } from "react";

/** A statement whose words light up one by one while scrolling. */
export default function Manifesto({
  eyebrow,
  text,
  sig,
}: {
  eyebrow: string;
  text: string;
  sig?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let kill: (() => void) | undefined;
    whenIdle(async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      gsap.registerPlugin(ScrollTrigger);
      const ws = ref.current!.querySelectorAll(".w");
      const tw = gsap.to(ws, {
        opacity: 1,
        stagger: 0.08,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 75%",
          end: "bottom 50%",
          scrub: 0.6,
        },
      });
      kill = () => {
        tw.scrollTrigger?.kill();
        tw.kill();
      };
    });
    return () => kill?.();
  }, []);

  return (
    <section className="manifesto" aria-label={eyebrow}>
      <div ref={ref} className="wrap">
        <p className="eyebrow c">{eyebrow}</p>
        <p className="big">
          {text.split(" ").map((w, i) => (
            <span key={i} className="w">
              {w}{" "}
            </span>
          ))}
        </p>
        {sig && <p className="sig">{sig}</p>}
      </div>
    </section>
  );
}
