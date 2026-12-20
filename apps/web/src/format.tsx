import type { Driver } from "./api";

export const dash = <span className="text-gray-400">-</span>;

export function fullName(driver: Driver) {
  return `${driver.firstName} ${driver.lastName}`.trim();
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
