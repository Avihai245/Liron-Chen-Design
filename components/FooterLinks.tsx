"use client";
import { SITE } from "@/lib/site";

const open = (d: string) => (e: React.MouseEvent) => {
  e.preventDefault();
  window.dispatchEvent(new CustomEvent("open-legal", { detail: d }));
};

export default function FooterLinks() {
  return (
    <nav className="ftr-links" aria-label="מידע משפטי ויצירת קשר">
      <a href="#terms" onClick={open("terms")}>
        תקנון האתר
      </a>
      <a href="#privacy" onClick={open("privacy")}>
        מדיניות פרטיות
      </a>
      <a href="#accessibility" onClick={open("accessibility")}>
        הצהרת נגישות
      </a>
      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event("open-cookies"))}
      >
        הגדרות עוגיות
      </button>
      <a href={SITE.phoneHref}>
        חייגו עכשיו <span dir="ltr">{SITE.phone}</span>
      </a>
    </nav>
  );
}
