import type { Driver } from "../../api/src/drivers";

export type { Driver };

export async function fetchDrivers(signal: AbortSignal): Promise<Driver[]> {
  const res = await fetch("/api/drivers", { signal });
  if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
  return res.json();
}
