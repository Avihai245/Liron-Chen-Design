"use client";
import { useEffect, useRef, useState } from "react";
import { IconPause, IconPlay } from "./Icons";

/*
 * The video tag is plain HTML with autoplay, muted and playsinline as real attributes, so the
 * browser starts it by itself while the page loads, with no script involved. React never touches it.
 */
const VIDEO = `<video class="hero-v" autoplay muted loop playsinline webkit-playsinline preload="auto" disablepictureinpicture disableremoteplayback><source media="(max-width: 760px)" src="/videos/hero-m2.mp4" type="video/mp4"><source src="/videos/hero-d2.mp4" type="video/mp4"></video>`;

/*
 * iPhone in low power mode refuses to autoplay any video. Then the same clip is shown as a moving
 * picture, which is allowed, until the first touch lets the real video start.
 */
const START = `(function(){var b=document.querySelector(".hero-media"),v=b&&b.querySelector("video");if(!v)return;v.muted=true;v.addEventListener("playing",function(){var i=b.querySelector("img");if(i)i.remove()});var go=window.__heroPlay=function(){if(!v.paused||b.dataset.off||document.documentElement.classList.contains("a11y-still"))return;var p=v.play();if(p&&p.catch)p.catch(function(e){if(e.name==="NotAllowedError"&&!b.dataset.off&&!b.querySelector("img")){var i=new Image();i.alt="";i.src="/img/hero-live.webp";b.appendChild(i)}})};go();v.addEventListener("canplay",go);["touchend","click","keydown","pageshow"].forEach(function(t){addEventListener(t,go,{passive:true})});document.addEventListener("visibilitychange",function(){if(!document.hidden)go()})})();`;

export default function HeroVideo() {
  const box = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  // Keep the button in step with the video, also when the accessibility menu stops it.
  useEffect(() => {
    const v = box.current?.querySelector("video");
    if (!v) return;
    const off = () => setPaused(true);
    const on = () => setPaused(false);
    v.addEventListener("pause", off);
    v.addEventListener("playing", on);
    return () => {
      v.removeEventListener("pause", off);
      v.removeEventListener("playing", on);
    };
  }, []);

  const stop = () => {
    const b = box.current;
    if (!b) return;
    b.dataset.off = "1";
    b.querySelector("img")?.remove();
    b.querySelector("video")?.pause();
    setPaused(true);
  };
  const toggle = () => {
    const b = box.current;
    if (!b) return;
    if (!paused) return stop();
    delete b.dataset.off;
    (window as unknown as { __heroPlay?: () => void }).__heroPlay?.();
    setPaused(false);
  };

  return (
    <>
      <div
        ref={box}
        className="hero-media"
        aria-hidden="true"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: VIDEO }}
      />
      <script dangerouslySetInnerHTML={{ __html: START }} />
      <button
        className="hero-pause"
        onClick={toggle}
        aria-label={paused ? "הפעלת סרטון הרקע" : "עצירת סרטון הרקע"}
      >
        {paused ? <IconPlay /> : <IconPause />}
      </button>
    </>
  );
}
