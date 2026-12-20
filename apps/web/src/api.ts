import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { Driver } from "@drivers/types";

export type { Driver };

async function getJson<T>(url: string, signal: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal });
  if (!res.ok) {
    // The API sends { error: "..." } for 400 and 404.
    const body = await res.json().catch(() => null);
    throw new Error(body?.error ?? `Request failed with status ${res.status}`);
  }
  return res.json();
}

export function useDrivers(filters: Record<string, string>) {
  const query = new URLSearchParams(Object.entries(filters).filter(([, value]) => value));
  return useQuery({
    queryKey: ["drivers", filters],
    queryFn: ({ signal }) => getJson<Driver[]>(`/api/drivers?${query}`, signal),
    // Keep showing the old rows while the next filter loads.
    placeholderData: keepPreviousData,
  });
}

// `initial` is the row from the list, so the panel opens right away
// and the details request only refreshes it.
export function useDriver(id: string, initial?: Driver) {
  return useQuery({
    queryKey: ["driver", id],
    queryFn: ({ signal }) => getJson<Driver>(`/api/drivers/${encodeURIComponent(id)}`, signal),
    placeholderData: initial,
  });
}
