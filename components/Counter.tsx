"use client";
import { useEffect, useRef, useState } from "react";

export default function Counter({ n, suffix }: { n: number; suffix: string }) {
  const el = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(n);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setV(0);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (t: number) => {
          const p = Math.min(1, (t - t0) / 1400);
          setV(Math.round(n * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    if (el.current) io.observe(el.current);
    return () => io.disconnect();
  }, [n]);
  return (
    <span ref={el} dir="ltr">
      {v}
      {suffix}
    </span>
  );
}
