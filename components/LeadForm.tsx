"use client";
import { useState } from "react";
import { PROJECT_TYPES } from "@/lib/site";

type Props = { id: string; cta?: string; title?: string; sub?: string };

export default function LeadForm({ id, cta = "דברו איתי", title, sub }: Props) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [err, setErr] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const data = Object.fromEntries(new FormData(f).entries()) as Record<
      string,
      string
    >;
    const mark = (name: string) => {
      const el =
        name === "projectType"
          ? f.querySelector(".types")
          : f.elements.namedItem(name);
      if (el instanceof HTMLElement) el.setAttribute("aria-invalid", "true");
    };
    f.querySelectorAll("[aria-invalid]").forEach((x) =>
      x.removeAttribute("aria-invalid"),
    );
    const phone = (data.phone || "").replace(/[^\d+]/g, "");
    if (!data.name?.trim()) {
      mark("name");
      return setErr("נא למלא שם מלא");
    }
    if (phone.replace(/\D/g, "").length < 9) {
      mark("phone");
      return setErr("נא למלא מספר טלפון תקין");
    }
    if (!/^\S+@\S+\.\S+$/.test(data.email || "")) {
      mark("email");
      return setErr("נא למלא כתובת מייל תקינה");
    }
    if (!data.projectType) {
      mark("projectType");
      return setErr("נא לבחור את סוג הפרויקט");
    }
    if (!data.city?.trim()) {
      mark("city");
      return setErr("נא למלא את מיקום הפרויקט");
    }
    if (!data.consent) return setErr("נא לאשר את מדיניות הפרטיות");
    setErr("");
    setState("sending");
    try {
      const r = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, form: id }),
      });
      if (!r.ok) throw new Error();
      setState("done");
    } catch {
      setState("idle");
      setErr("משהו השתבש בשליחה. אפשר לנסות שוב או להתקשר.");
    }
  }

  if (state === "done")
    return (
      <div className="form-card form-done" role="status">
        <h3>תודה, הפרטים התקבלו!</h3>
        <p>נחזור אליכם בהקדם לשיחת ייעוץ קצרה.</p>
      </div>
    );

  const f = (n: string) => `${id}-${n}`;
  return (
    <form className="form-card" onSubmit={submit} noValidate>
      {title && (
        <div className="form-head">
          <span className="lt-orn" aria-hidden="true">
            <i />
          </span>
          <h3 className="lt">{title}</h3>
          {sub && <p>{sub}</p>}
        </div>
      )}
      <div className="form-grid">
        <div className="field">
          <label htmlFor={f("name")}>שם מלא *</label>
          <input id={f("name")} name="name" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor={f("phone")}>מספר טלפון *</label>
          <input
            id={f("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            dir="ltr"
          />
        </div>
        <div className="field">
          <label htmlFor={f("email")}>כתובת מייל *</label>
          <input
            id={f("email")}
            name="email"
            type="email"
            autoComplete="email"
            required
            dir="ltr"
          />
        </div>
        <div className="field">
          <label htmlFor={f("city")}>מיקום הפרויקט (עיר) *</label>
          <input
            id={f("city")}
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
                window.dispatchEvent(
                  new CustomEvent("open-legal", { detail: "privacy" }),
                );
              }}
            >
              מדיניות הפרטיות
            </a>{" "}
            של האתר.
          </span>
        </label>
        <div className="full form-foot">
          <button
            className="btn btn-gold"
            type="submit"
            disabled={state === "sending"}
          >
            {state === "sending" ? "שולח..." : cta}{" "}
            <span aria-hidden="true">←</span>
          </button>
          <p
            className={`form-msg${err ? " err" : ""}`}
            role="alert"
            aria-live="polite"
          >
            {err}
          </p>
        </div>
        <p className="full secure">
          הנתונים שלכם מאובטחים ולא יועברו לצד שלישי.
        </p>
      </div>
    </form>
  );
}
