"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
  };
}

/** The current URL hash without the "#". Empty on the server. */
export function useHash() {
  return useSyncExternalStore(
    subscribe,
    () => window.location.hash.slice(1),
    () => "",
  );
}

/** Swap the hash without adding a history entry or scrolling. */
export function replaceHash(hash: string) {
  window.history.replaceState(window.history.state, "", `#${hash}`);
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}
