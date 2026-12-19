import { readFileSync } from "node:fs";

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

const file = new URL("../data/drivers.json", import.meta.url);

export const drivers: Driver[] = JSON.parse(readFileSync(file, "utf8"));
