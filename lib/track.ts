export const GTM_ID = "GTM-PR3D54L4";
export const THANKS_PATH = "/thank-you-page";

type DL = { dataLayer?: Record<string, unknown>[] };

/** Lead sent: push the event for GTM, remember where it came from, and go to the thank you page. */
export function goThanks(source: "top_form" | "bottom_form" | "whatsapp") {
  const w = window as unknown as DL;
  (w.dataLayer = w.dataLayer || []).push({
    event: "generate_lead",
    lead_source: source,
  });
  try {
    sessionStorage.setItem("liron-lead-source", source);
  } catch {}
  // Short pause so GTM can send the event before the page changes.
  setTimeout(() => window.location.assign(THANKS_PATH), 350);
}
