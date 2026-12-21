/** Run fn once the page has loaded and the main thread is idle, so scroll effects never compete with first paint. */
export function whenIdle(fn: () => void) {
  const go = () => {
    const ric = (
      window as unknown as {
        requestIdleCallback?: (f: () => void, o?: { timeout: number }) => void;
      }
    ).requestIdleCallback;
    if (ric) ric(fn, { timeout: 2500 });
    else setTimeout(fn, 200);
  };
  if (document.readyState === "complete") go();
  else window.addEventListener("load", go, { once: true });
}
