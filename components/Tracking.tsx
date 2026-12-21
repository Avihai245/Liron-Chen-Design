"use client";
import { useEffect } from "react";
import { GTM_ID } from "@/lib/track";
import { whenIdle } from "@/lib/idle";

type W = Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };

const GRANTED = {
  ad_storage: "granted",
  ad_user_data: "granted",
  ad_personalization: "granted",
  analytics_storage: "granted",
};

/**
 * Google Tag Manager with Consent Mode v2: everything starts denied and is granted
 * only when the visitor accepts all cookies in the banner.
 */
export default function Tracking() {
  useEffect(() => {
    const w = window as W;
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
    w.gtag("js", new Date());
    let choice: string | null = null;
    try {
      choice = localStorage.getItem("liron-cookies");
    } catch {}
    w.gtag("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
      wait_for_update: 500,
    });
    if (choice === "all") w.gtag("consent", "update", GRANTED);

    const onConsent = (e: Event) => {
      const v = (e as CustomEvent<string>).detail;
      w.gtag!(
        "consent",
        "update",
        v === "all"
          ? GRANTED
          : {
              ad_storage: "denied",
              ad_user_data: "denied",
              ad_personalization: "denied",
              analytics_storage: "denied",
            },
      );
      w.dataLayer!.push({ event: "cookie_consent_update", cookie_choice: v });
    };
    window.addEventListener("cookie-consent", onConsent);

    whenIdle(() => {
      if (document.getElementById("gtm-js")) return;
      w.dataLayer!.push({ "gtm.start": Date.now(), event: "gtm.js" });
      const s = document.createElement("script");
      s.id = "gtm-js";
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
      document.head.appendChild(s);
    });
    return () => window.removeEventListener("cookie-consent", onConsent);
  }, []);
  return null;
}
