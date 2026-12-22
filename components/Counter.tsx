"use client";
import { useEffect, useRef, useState } from "react";

/** Counts up from 0 when it comes into view (the hero numbers start as the page loads). */
export default function Counter({
  n,
  prefix = "",
  suffix,
}: {
  n: number;
  prefix?: string;
  suffix: string;
}) {
  const el = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(n);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setV(0);
    let raf = 0;
    let timer = 0;
    const run = () => {
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / 2000);
        setV(Math.round(n * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        io.disconnect();
        // Wait for the hero text to rise in, then count.
        timer = window.setTimeout(run, 500);
      },
      { threshold: 0.2 },
    );
    if (el.current) io.observe(el.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [n]);
  return (
    <span ref={el}>
      {prefix && <small>{prefix}</small>}
      <bdi dir="ltr">
        {v}
        {suffix}
      </bdi>
    </span>
  );
}
