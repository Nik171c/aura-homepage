import { useSyncExternalStore } from "react";

const mobileQuery = window.matchMedia("(max-width: 768px)");

function subscribe(callback: () => void) {
  mobileQuery.addEventListener("change", callback);

  return () => {
    mobileQuery.removeEventListener("change", callback);
  };
}

function getSnapshot() {
  return mobileQuery.matches;
}

export function useMobile() {
  return useSyncExternalStore(subscribe, getSnapshot);
}
