// Coordinates the scroll position on page load.
//
// The project cards load after the page renders, so the page is briefly shorter than it
// will be. If the browser restores the old scroll position (or jumps to the URL hash)
// during that time, it lands in the wrong section, and the header then rewrites the hash
// to match that wrong section. So: remember the hash the page was opened with, turn off
// the browser's own scroll restoration, scroll ourselves once the cards are in, and only
// then let the header keep the hash in sync.

export const initialHash = window.location.hash;

if ("scrollRestoration" in history) history.scrollRestoration = "manual";

let ready = false;
const listeners = new Set();

/** Scroll to the section from the initial URL hash, then let hash syncing start. Safe to call twice. */
export function finishInitialScroll() {
  if (ready) return;
  const id = initialHash.slice(1);
  const target = id && id !== "about" ? document.getElementById(id) : null;
  // "instant" so the CSS smooth scrolling doesn't animate through other sections on load.
  if (target) target.scrollIntoView({ behavior: "instant" });
  ready = true;
  listeners.forEach((fn) => fn());
  listeners.clear();
}

/** Calls fn once the initial scroll is done (immediately if it already is). Returns an unsubscribe. */
export function onInitialScrollDone(fn) {
  if (ready) {
    fn();
    return () => {};
  }
  listeners.add(fn);
  return () => listeners.delete(fn);
}
