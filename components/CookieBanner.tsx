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
      aria-labelledby="ck-t"
    >
      <h2 id="ck-t">האתר משתמש בעוגיות</h2>
      {/* Two short paragraphs: one long block would become the page's largest text (LCP) on phones. */}
      <p>
        אנחנו משתמשים בעוגיות הכרחיות לתפעול האתר, ובאישורך גם בעוגיות סטטיסטיקה
        ושיווק לשיפור החוויה.
      </p>
      <p>
        אפשר לשנות את הבחירה בכל עת בתחתית הדף. לפרטים:{" "}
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
        </a>
        .
      </p>
      <div className="row">
        <button
          className="btn btn-solid btn-sm"
          onClick={() => {
            save("all");
            setShow(false);
          }}
        >
          אישור הכל
        </button>
        <button
          className="btn btn-ghost btn-sm"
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
