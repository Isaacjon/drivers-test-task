import type { Driver } from "@drivers/types";
import { STATUSES, type Status } from "./drivers.js";

export interface RawDriver {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string | null;
  state: string | null;
  status: string;
  hiredAt: string;
  truckNumber: string | null;
  yearsExperience: number;
  cdlExpiresAt: string;
  notes: string;
}

function blankToNull(value: string | null): string | null {
  const trimmed = value?.trim() ?? "";
  return trimmed === "" ? null : trimmed;
}

// Accepts YYYY-MM-DD and DD/MM/YYYY, returns YYYY-MM-DD or null.
function parseDate(value: string): string | null {
  const trimmed = value.trim();
  const dmy = trimmed.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (dmy) return `${dmy[3]}-${dmy[2]}-${dmy[1]}`;
  return /^\d{4}-\d{2}-\d{2}$/.test(trimmed) ? trimmed : null;
}

function cleanDriver(raw: RawDriver, today: string): Driver {
  const issues: string[] = [];

  const firstName = raw.firstName.trim();
  const lastName = raw.lastName.trim();
  if (!firstName) issues.push("Missing first name");
  if (!lastName) issues.push("Missing last name");

  const status = raw.status.trim().toLowerCase();
  if (!STATUSES.includes(status as Status)) issues.push(`Unknown status "${status}"`);

  const phone = blankToNull(raw.phone);
  if (!phone) issues.push("Missing phone");
  else if (!/^\(\d{3}\) \d{3}-\d{4}$/.test(phone)) issues.push("Phone number looks invalid");

  const email = blankToNull(raw.email);
  if (!email) issues.push("Missing email");

  const state = blankToNull(raw.state);
  if (!state) issues.push("Missing state");

  const hiredAt = parseDate(raw.hiredAt);
  if (!raw.hiredAt.trim()) issues.push("Missing hire date");
  else if (!hiredAt) issues.push(`Invalid hire date "${raw.hiredAt}"`);
  else if (hiredAt > today) issues.push("Hire date is in the future");

  const cdlExpiresAt = parseDate(raw.cdlExpiresAt);
  if (!cdlExpiresAt) issues.push("Missing CDL expiry date");
  else if (cdlExpiresAt < today && status !== "terminated") issues.push("CDL expired");

  const yearsExperience = raw.yearsExperience >= 0 ? raw.yearsExperience : null;
  if (yearsExperience === null) issues.push(`Invalid years of experience (${raw.yearsExperience})`);

  const truck = blankToNull(raw.truckNumber);
  const truckNumber = truck?.toUpperCase() === "N/A" ? null : truck;
  if (!truckNumber && status === "active") issues.push("No truck assigned");

  return {
    id: raw.id,
    firstName,
    lastName,
    phone,
    email,
    state,
    status,
    hiredAt,
    truckNumber,
    yearsExperience,
    cdlExpiresAt,
    notes: raw.notes.trim(),
    issues,
  };
}

export function cleanDrivers(raw: RawDriver[]): Driver[] {
  const today = new Date().toISOString().slice(0, 10);
  const drivers = raw.map((r) => cleanDriver(r, today));

  for (const driver of drivers) {
    if (!driver.truckNumber || driver.status === "terminated") continue;
    const others = drivers.filter(
      (d) => d !== driver && d.truckNumber === driver.truckNumber && d.status !== "terminated",
    );
    if (others.length > 0) {
      driver.issues.push(`Truck ${driver.truckNumber} is also assigned to ${others.map((d) => d.id).join(", ")}`);
    }
  }

  return drivers;
}
