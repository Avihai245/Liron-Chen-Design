"use client";
import { useEffect, useState } from "react";

const KEY = "liron-cookies";

function read(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}
function save(v: string) {
  try {
    localStorage.setItem(KEY, v);
  } catch {}
  window.dispatchEvent(new CustomEvent("cookie-consent", { detail: v }));
}

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!read()) {
      const t = setTimeout(() => setShow(true), 1200);
      return () => clearTimeout(t);
    }
  }, []);
  useEffect(() => {
    const o = () => setShow(true);
    window.addEventListener("open-cookies", o);
    return () => window.removeEventListener("open-cookies", o);
  }, []);

  if (!show) return null;
  return (
    <div
      className="cookie"
      role="dialog"
      aria-modal="false"
      aria-label="הודעת עוגיות"
    >
      <p>
        האתר משתמש בעוגיות.{" "}
        <a
          href="#privacy"
          onClick={(e) => {
            e.preventDefault();
            window.dispatchEvent(
              new CustomEvent("open-legal", { detail: "privacy" }),
            );
          }}
        >
          פרטים
        </a>
      </p>
      <div className="row">
        <button
          onClick={() => {
            save("all");
            setShow(false);
          }}
        >
          אישור
        </button>
        <button
          onClick={() => {
            save("essential");
            setShow(false);
          }}
        >
          הכרחיות בלבד
        </button>
      </div>
    </div>
  );
}
