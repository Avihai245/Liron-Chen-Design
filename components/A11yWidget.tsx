"use client";
import { useEffect, useRef, useState } from "react";
import { IconA11y } from "./Icons";

const TOGGLES: { id: string; label: string; group?: string }[] = [
  { id: "keys", label: "ניווט מקלדת מודגש" },
  { id: "still", label: "עצירת אנימציות" },
  { id: "mono", label: "מונוכרום", group: "color" },
  { id: "sepia", label: "ספיה", group: "color" },
  { id: "contrast", label: "ניגודיות גבוהה", group: "color" },
  { id: "by", label: "שחור צהוב", group: "color" },
  { id: "invert", label: "היפוך צבעים", group: "color" },
  { id: "headings", label: "הדגשת כותרות" },
  { id: "links", label: "הדגשת קישורים" },
  { id: "alt", label: "תיאור תמונות" },
  { id: "readable", label: "גופן קריא" },
  { id: "cursor", label: "סמן גדול" },
];
const KEY = "liron-a11y";

type State = { on: string[]; font: number; zoom: number };
const DEF: State = { on: [], font: 0, zoom: 100 };

function apply(s: State) {
  const h = document.documentElement;
  TOGGLES.forEach((t) =>
    h.classList.toggle("a11y-" + t.id, s.on.includes(t.id)),
  );
  h.style.fontSize = s.font ? `${100 + s.font * 12}%` : "";
  document.body.style.fontSize = s.font ? `${17 + s.font * 2}px` : "";
  (document.body.style as CSSStyleDeclaration & { zoom: string }).zoom =
    s.zoom !== 100 ? `${s.zoom}%` : "";
  document.querySelectorAll<HTMLImageElement>("img[alt]").forEach((img) => {
    if (s.on.includes("alt") && img.alt) img.title = img.alt;
    else img.removeAttribute("title");
  });
  if (s.on.includes("still"))
    document.querySelectorAll("video").forEach((v) => v.pause());
}

export default function A11yWidget() {
  const [open, setOpen] = useState(false);
  const [s, setS] = useState<State>(DEF);
  const panel = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      const v = localStorage.getItem(KEY);
      if (v) {
        const p = JSON.parse(v) as State;
        setS(p);
        apply(p);
      }
    } catch {}
  }, []);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen((o) => {
          if (o) btn.current?.focus();
          return false;
        });
      }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  useEffect(() => {
    if (open)
      panel.current?.querySelector<HTMLButtonElement>("button")?.focus();
  }, [open]);

  const update = (n: State) => {
    setS(n);
    apply(n);
    try {
      localStorage.setItem(KEY, JSON.stringify(n));
    } catch {}
  };
  const toggle = (id: string) => {
    const t = TOGGLES.find((x) => x.id === id)!;
    let on = s.on.includes(id) ? s.on.filter((x) => x !== id) : [...s.on, id];
    if (t.group && on.includes(id))
      on = on.filter(
        (x) => x === id || TOGGLES.find((y) => y.id === x)?.group !== t.group,
      );
    update({ ...s, on });
  };

  return (
    <>
      <button
        ref={btn}
        className="a11y-btn"
        aria-label="תפריט נגישות"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <IconA11y />
      </button>
      {open && (
        <div
          ref={panel}
          className="a11y-panel"
          role="dialog"
          aria-label="תפריט נגישות"
        >
          <button
            className="a11y-close"
            aria-label="סגירת תפריט נגישות"
            onClick={() => setOpen(false)}
          >
            ×
          </button>
          <h2>תפריט נגישות</h2>
          <div className="a11y-grid">
            <button
              onClick={() => update({ ...s, font: Math.min(s.font + 1, 4) })}
            >
              הגדלת גופן
            </button>
            <button
              onClick={() => update({ ...s, font: Math.max(s.font - 1, -2) })}
            >
              הקטנת גופן
            </button>
            <button
              aria-pressed={s.zoom === 200}
              onClick={() => update({ ...s, zoom: s.zoom === 200 ? 100 : 200 })}
            >
              הגדלת תצוגה 200%
            </button>
            <button
              aria-pressed={s.zoom === 70}
              onClick={() => update({ ...s, zoom: s.zoom === 70 ? 100 : 70 })}
            >
              הקטנת תצוגה 70%
            </button>
            {TOGGLES.map((t) => (
              <button
                key={t.id}
                aria-pressed={s.on.includes(t.id)}
                onClick={() => toggle(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="a11y-foot">
            <a
              href="#accessibility"
              onClick={() => {
                setOpen(false);
                window.dispatchEvent(
                  new CustomEvent("open-legal", { detail: "accessibility" }),
                );
              }}
            >
              הצהרת נגישות
            </a>
            <button onClick={() => update(DEF)}>איפוס הגדרות</button>
          </div>
        </div>
      )}
    </>
  );
}
