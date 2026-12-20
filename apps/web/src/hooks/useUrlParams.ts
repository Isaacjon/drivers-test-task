import { useSyncExternalStore } from "react";

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// The URL is the state: every component reading it gets the same params,
// and a reload or a shared link opens the same view.
export function useUrlParams() {
  const search = useSyncExternalStore(subscribe, () => window.location.search);
  const params = new URLSearchParams(search);

  function updateParams(changes: Record<string, string | null>) {
    const next = new URLSearchParams(window.location.search);
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }

    const query = next.toString();
    window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
    listeners.forEach((listener) => listener());
  }

  return [params, updateParams] as const;
}
