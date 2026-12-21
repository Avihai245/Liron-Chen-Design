"use client";
import { useEffect } from "react";
import { SITE } from "@/lib/site";
import { IconWhatsapp, IconCalendar } from "./Icons";

type LenisLike = {
  raf: (t: number) => void;
  destroy: () => void;
  stop: () => void;
  start: () => void;
  scrollTo: (
    t: string | number | HTMLElement,
    o?: { offset?: number; immediate?: boolean },
  ) => void;
};

/** Reveal-on-scroll, smooth scroll with anchor links, and the mobile action bar. */
export default function Effects({ bar = true }: { bar?: boolean }) {
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const els = document.querySelectorAll<HTMLElement>(".rv:not(.in)");
    if (reduce) {
      els.forEach((e) => e.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((e) => io.observe(e));
    // Cards added later (project filter) also reveal
    const mo = new MutationObserver(() =>
      document
        .querySelectorAll<HTMLElement>(".rv:not(.in)")
        .forEach((e) => io.observe(e)),
    );
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let lenis: LenisLike | null = null;
    let id = 0;
    let mo: MutationObserver | null = null;
    const offset = () =>
      -((document.querySelector(".hdr") as HTMLElement)?.offsetHeight ?? 70) +
      1;

    // In-page anchors: smooth when Lenis runs, native otherwise, always below the header.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest(
        "a[href^='#']",
      ) as HTMLAnchorElement | null;
      if (!a) return;
      const h = a.getAttribute("href")!;
      if (h === "#privacy" || h === "#terms" || h === "#accessibility") return;
      const t = h === "#top" ? document.body : document.querySelector(h);
      if (!t) return;
      e.preventDefault();
      // Layout position, so a reveal transform still in progress doesn't shift the landing spot.
      let y = 0;
      for (
        let el: HTMLElement | null = t as HTMLElement;
        el;
        el = el.offsetParent as HTMLElement | null
      )
        y += el.offsetTop;
      y =
        h === "#top" ? 0 : Math.max(0, y + offset() - (h === "#form" ? 12 : 0));
      if (lenis) lenis.scrollTo(y);
      else window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
      if (h !== "#top") (t as HTMLElement).setAttribute("tabindex", "-1");
      setTimeout(
        () => (t as HTMLElement).focus?.({ preventScroll: true }),
        700,
      );
    };
    document.addEventListener("click", onClick);

    // Touch screens keep native scrolling; Lenis is for wheel and trackpad.
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!reduce && fine)
      (async () => {
        const [{ default: Lenis }, { ScrollTrigger }] = await Promise.all([
          import("lenis"),
          import("gsap/ScrollTrigger"),
        ]);
        lenis = new Lenis({
          lerp: 0.1,
          smoothWheel: true,
        }) as unknown as LenisLike;
        (lenis as unknown as { on: (e: string, f: () => void) => void }).on(
          "scroll",
          ScrollTrigger.update,
        );
        const loop = (t: number) => {
          lenis!.raf(t);
          id = requestAnimationFrame(loop);
        };
        id = requestAnimationFrame(loop);
        mo = new MutationObserver(() => {
          if (document.documentElement.classList.contains("modal-open"))
            lenis!.stop();
          else lenis!.start();
        });
        mo.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ["class"],
        });
      })();
    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(id);
      mo?.disconnect();
      lenis?.destroy();
    };
  }, []);

  useEffect(() => {
    const bar = document.querySelector(".mobile-bar");
    const on = () =>
      bar?.classList.toggle("show", window.scrollY > window.innerHeight * 0.6);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  if (!bar) return null;
  return (
    <>
      <div className="fab">
        <a
          className="wa"
          href={SITE.whatsappHref}
          target="_blank"
          rel="noopener"
          aria-label="שליחת הודעת וואטסאפ ללירון"
        >
          <IconWhatsapp size={26} />
        </a>
      </div>
      <div className="mobile-bar">
        <a
          className="wa-b"
          href={SITE.whatsappHref}
          target="_blank"
          rel="noopener"
        >
          <IconWhatsapp size={18} /> וואטסאפ
        </a>
        <a className="r" href="#form">
          <IconCalendar size={19} /> קבעו פגישה
        </a>
      </div>
    </>
  );
}
