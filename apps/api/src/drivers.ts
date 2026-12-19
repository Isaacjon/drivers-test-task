import { readFileSync } from "node:fs";

export const STATUSES = ["active", "onboarding", "terminated"] as const;
export type Status = (typeof STATUSES)[number];

export interface Driver {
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

// "name" sorts by last name, then first name.
export const SORT_FIELDS = [
  "name",
  "id",
  "firstName",
  "lastName",
  "phone",
  "email",
  "state",
  "status",
  "hiredAt",
  "truckNumber",
  "yearsExperience",
  "cdlExpiresAt",
  "notes",
] as const;
export type SortField = (typeof SORT_FIELDS)[number];

export const ORDERS = ["asc", "desc"] as const;
export type Order = (typeof ORDERS)[number];

export interface DriverQuery {
  search?: string;
  status?: Status;
  sort?: SortField;
  order?: Order;
}

const file = new URL("../data/drivers.json", import.meta.url);

export const drivers: Driver[] = JSON.parse(readFileSync(file, "utf8"));

function matchesSearch(driver: Driver, search: string): boolean {
  const name = `${driver.firstName} ${driver.lastName}`.toLowerCase();
  if (name.includes(search.toLowerCase())) return true;

  // Compare digits only, so "2502749" finds "(250) 274-9779".
  const digits = search.replace(/\D/g, "");
  return digits !== "" && driver.phone.replace(/\D/g, "").includes(digits);
}

type SortValue = string | number | null;

function sortValue(driver: Driver, field: SortField): SortValue {
  if (field === "name") return `${driver.lastName} ${driver.firstName}`.trim();
  return driver[field];
}

const isBlank = (value: SortValue) => value === null || value === "";

function compare(a: SortValue, b: SortValue): number {
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), "en", { numeric: true, sensitivity: "base" });
}

export function queryDrivers(list: Driver[], query: DriverQuery): Driver[] {
  let result = list;

  if (query.search) {
    const search = query.search;
    result = result.filter((d) => matchesSearch(d, search));
  }
  if (query.status) {
    result = result.filter((d) => d.status === query.status);
  }
  if (query.sort) {
    const field = query.sort;
    const direction = query.order === "desc" ? -1 : 1;
    result = [...result].sort((x, y) => {
      const a = sortValue(x, field);
      const b = sortValue(y, field);
      // Missing values go last in both directions.
      if (isBlank(a) || isBlank(b)) return Number(isBlank(a)) - Number(isBlank(b));
      return compare(a, b) * direction;
    });
  }

  return result;
}
