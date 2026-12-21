"use client";
import { useEffect, useRef, useState } from "react";
import { PROJECT_TYPES } from "@/lib/site";
import { goThanks } from "@/lib/track";
import { IconWhatsapp } from "./Icons";

const WA_NUMBER = "972545666076";

/** Every WhatsApp link on the page opens this short form first, then WhatsApp with the details filled in. */
export default function WaModal() {
  const [open, setOpen] = useState(false);
  const [err, setErr] = useState("");
  const card = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest(
        "a[href^='https://wa.me']",
      ) as HTMLAnchorElement | null;
      if (!a || a.closest(".wam")) return;
      e.preventDefault();
      back.current = a;
      setErr("");
      setOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.classList.add("modal-open");
    const el = card.current!;
    // On touch screens focus the dialog, not a field, so the keyboard doesn't jump up and hide it.
    if (window.matchMedia("(pointer: coarse)").matches)
      setTimeout(() => el.focus({ preventScroll: true }), 50);
    else el.querySelector<HTMLInputElement>("input")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab") return;
      const f = [
        ...el.querySelectorAll<HTMLElement>("button, input, a[href]"),
      ].filter((x) => !x.hasAttribute("disabled"));
      const first = f[0];
      const last = f[f.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      root.classList.remove("modal-open");
      back.current?.focus?.();
    };
  }, [open]);

  if (!open) return null;

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const d = Object.fromEntries(new FormData(f).entries()) as Record<
      string,
      string
    >;
    f.querySelectorAll("[aria-invalid]").forEach((x) =>
      x.removeAttribute("aria-invalid"),
    );
    const bad = (sel: string, msg: string) => {
      f.querySelector(sel)?.setAttribute("aria-invalid", "true");
      setErr(msg);
    };
    if (!d.name?.trim()) return bad("[name=name]", "נא למלא שם מלא");
    if ((d.phone || "").replace(/\D/g, "").length < 9)
      return bad("[name=phone]", "נא למלא מספר טלפון תקין");
    if (!d.city?.trim()) return bad("[name=city]", "נא למלא את מיקום הפרויקט");
    if (!d.projectType) return bad(".types", "נא לבחור את סוג הפרויקט");
    if (!d.consent) return bad("[name=consent]", "נא לאשר את מדיניות הפרטיות");

    const text =
      `היי לירון, הגעתי מדף הנחיתה ואשמח לשמוע פרטים.\n` +
      `שם: ${d.name.trim()}\nטלפון: ${d.phone.trim()}\nמיקום הפרויקט: ${d.city.trim()}\nסוג הפרויקט: ${d.projectType}`;
    // Open WhatsApp inside the click, so the browser doesn't block it.
    window.open(
      `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener",
    );
    fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...d, form: "whatsapp" }),
      keepalive: true,
    }).catch(() => {});
    setOpen(false);
    goThanks("whatsapp");
  }

  return (
    <div
      className="wam"
      onClick={(e) => e.target === e.currentTarget && setOpen(false)}
    >
      <div
        ref={card}
        className="wam-card"
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="wam-t"
        aria-describedby="wam-d"
      >
        <button
          type="button"
          className="wam-x"
          aria-label="סגירה"
          onClick={() => setOpen(false)}
        >
          ×
        </button>
        <div className="wam-head">
          <span className="wam-ic" aria-hidden="true">
            <IconWhatsapp size={24} />
          </span>
          <div>
            <h2 id="wam-t">שיחת וואטסאפ עם לירון</h2>
            <p id="wam-d">כמה פרטים קצרים, ונפתח לכם שיחה ישירה.</p>
          </div>
        </div>
        <form onSubmit={submit} noValidate>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="wam-name">שם מלא *</label>
              <input id="wam-name" name="name" autoComplete="name" required />
            </div>
            <div className="field">
              <label htmlFor="wam-phone">מספר טלפון *</label>
              <input
                id="wam-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                dir="ltr"
                required
              />
            </div>
            <div className="field full">
              <label htmlFor="wam-city">מיקום הפרויקט (עיר) *</label>
              <input
                id="wam-city"
                name="city"
                autoComplete="address-level2"
                required
              />
            </div>
            <fieldset className="field full types">
              <legend>סוג הפרויקט *</legend>
              <div className="chips">
                {PROJECT_TYPES.map((t) => (
                  <label key={t} className="chip">
                    <input type="radio" name="projectType" value={t} />
                    <span>{t}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="check full">
              <input type="checkbox" name="consent" value="yes" required />
              <span>
                קראתי ואני מאשר/ת את{" "}
                <a
                  href="#privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    setOpen(false);
                    window.dispatchEvent(
                      new CustomEvent("open-legal", { detail: "privacy" }),
                    );
                  }}
                >
                  מדיניות הפרטיות
                </a>
              </span>
            </label>
          </div>
          <p className="wam-err" role="alert" aria-live="assertive">
            {err}
          </p>
          <button type="submit" className="wam-go">
            <IconWhatsapp size={22} /> התחל שיחת וואטסאפ
          </button>
        </form>
      </div>
    </div>
  );
}
