"use client";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/site";
import { IconPhone } from "./Icons";

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Highlight the section in view
  useEffect(() => {
    const ids = NAV.map((n) => n.href.slice(1));
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) setActive("#" + e.target.id);
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("modal-open", open);
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  const go = () => setOpen(false);

  return (
    <>
      <header className={`hdr${solid || open ? " solid" : ""}`}>
        <div className="wrap hdr-in">
          <a
            href="#top"
            className="logo"
            aria-label="לירון חן, עיצוב פנים. חזרה לראש הדף"
            onClick={go}
          >
            <img src="/img/lwb.png" alt="" width={150} height={88} />
          </a>
          <nav className="nav" aria-label="ניווט בדף">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                aria-current={active === n.href ? "true" : undefined}
              >
                {n.label}
              </a>
            ))}
          </nav>
          <div className="hdr-cta">
            <a className="btn btn-ghost btn-sm hide-sm" href={SITE.phoneHref}>
              <IconPhone size={16} /> <span dir="ltr">{SITE.phone}</span>
            </a>
            <a className="btn btn-solid btn-sm" href="#form" onClick={go}>
              קבעו פגישה
            </a>
            <button
              className="burger"
              aria-label={open ? "סגירת תפריט" : "פתיחת תפריט"}
              aria-expanded={open}
              aria-controls="drawer"
              onClick={() => setOpen((o) => !o)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
      <div
        id="drawer"
        className={`drawer${open ? " open" : ""}`}
        aria-hidden={!open}
      >
        {NAV.map((n) => (
          <a
            key={n.href}
            className="dl"
            href={n.href}
            tabIndex={open ? 0 : -1}
            onClick={go}
          >
            {n.label}
          </a>
        ))}
        <div className="drawer-cta">
          <a
            className="btn btn-solid"
            href="#form"
            tabIndex={open ? 0 : -1}
            onClick={go}
          >
            לקביעת פגישת ייעוץ
          </a>
          <a
            className="btn btn-ghost"
            href={SITE.phoneHref}
            tabIndex={open ? 0 : -1}
          >
            <IconPhone size={17} /> <span dir="ltr">{SITE.phone}</span>
          </a>
        </div>
      </div>
    </>
  );
}
