export interface Driver {
  id: string;
  firstName: string;
  lastName: string;
  phone: string | null;
  email: string | null;
  state: string | null;
  status: string;
  hiredAt: string | null;
  truckNumber: string | null;
  yearsExperience: number | null;
  cdlExpiresAt: string | null;
  notes: string;
  issues: string[];
}
