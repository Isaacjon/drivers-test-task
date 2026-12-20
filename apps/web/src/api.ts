import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { Driver } from "../../api/src/drivers";

export type { Driver };

export async function fetchDrivers(
  filters: Record<string, string>,
  signal: AbortSignal,
): Promise<Driver[]> {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value) query.set(key, value);
  }

  const res = await fetch(`/api/drivers?${query}`, { signal });
  if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
  return res.json();
}

export function useDrivers(filters: Record<string, string>) {
  return useQuery({
    queryKey: ["drivers", filters],
    queryFn: ({ signal }) => fetchDrivers(filters, signal),
    // Keep showing the old rows while the next filter loads.
    placeholderData: keepPreviousData,
  });
}
