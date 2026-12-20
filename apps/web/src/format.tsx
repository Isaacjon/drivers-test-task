import type { Driver } from "./api";

export const dash = <span className="text-gray-400">-</span>;

export function fullName(driver: Driver) {
  return `${driver.firstName} ${driver.lastName}`.trim();
}

// "2024-04-18" -> "Apr 18, 2024". UTC so the date doesn't move a day back in US time zones.
export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    dateStyle: "medium",
    timeZone: "UTC",
  });
}
