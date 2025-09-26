import { addDays, subDays } from "date-fns";

export type Property = {
  id: string;
  code: string;
  address: string;
  type: "Flat" | "HMO" | "Office" | "Retail" | "Warehouse";
  notes?: string;
};

export type Party = {
  id: string;
  name: string;
  address: string;
  type: "Landlord" | "Tenant";
  contactEmail: string;
  contactPhone?: string;
};

export type LeaseStatus = "Active" | "Gap" | "Overlap" | "Expiring" | "Upcoming";

export type Lease = {
  id: string;
  propertyCode: string;
  landlordId: string;
  tenantId: string;
  startDate: string;
  endDate: string;
  rent: number;
  rentFrequency: "Monthly" | "Quarterly" | "Yearly";
  notes?: string;
  status: LeaseStatus;
};

export type RentPayment = {
  id: string;
  leaseId: string;
  dueDate: string;
  amount: number;
  status: "Paid" | "Due" | "Overdue";
};

const today = new Date();

export const properties: Property[] = [
  {
    id: "prop-1",
    code: "P-001",
    address: "101 Ocean View, Brighton, BN1 1AA",
    type: "Flat",
    notes: "Sea-facing penthouse"
  },
  {
    id: "prop-2",
    code: "P-002",
    address: "25 High Street, London, W1F 8ZT",
    type: "Office",
    notes: "Creative studio"
  },
  {
    id: "prop-3",
    code: "P-003",
    address: "12 Riverside Walk, Manchester, M4 1DZ",
    type: "HMO"
  }
];

export const parties: Party[] = [
  {
    id: "party-1",
    name: "Blue Horizon Estates",
    address: "45 Fleet Street, London, EC4Y 1AA",
    type: "Landlord",
    contactEmail: "hello@bluehorizon.co.uk",
    contactPhone: "+44 20 7946 0123"
  },
  {
    id: "party-2",
    name: "Maple Lettings Ltd",
    address: "21 Market Road, Cambridge, CB1 2JD",
    type: "Landlord",
    contactEmail: "info@maplelettings.co.uk"
  },
  {
    id: "party-3",
    name: "Evergreen Wellness Spa",
    address: "22 Baker Street, London, W1U 3BW",
    type: "Tenant",
    contactEmail: "accounts@evergreenwellness.com",
    contactPhone: "+44 20 7000 1111"
  },
  {
    id: "party-4",
    name: "Northshore Architects",
    address: "50 Quayside, Newcastle, NE1 3DX",
    type: "Tenant",
    contactEmail: "finance@northshorearchitects.com"
  }
];

export const leases: Lease[] = [
  {
    id: "lease-1001",
    propertyCode: "P-001",
    landlordId: "party-1",
    tenantId: "party-3",
    startDate: subDays(today, 120).toISOString(),
    endDate: addDays(today, 240).toISOString(),
    rent: 4200,
    rentFrequency: "Monthly",
    status: "Active",
    notes: "Rent review due in 6 months"
  },
  {
    id: "lease-1002",
    propertyCode: "P-002",
    landlordId: "party-2",
    tenantId: "party-4",
    startDate: subDays(today, 400).toISOString(),
    endDate: subDays(today, 20).toISOString(),
    rent: 9500,
    rentFrequency: "Quarterly",
    status: "Expiring",
    notes: "Break clause exercised"
  },
  {
    id: "lease-1003",
    propertyCode: "P-002",
    landlordId: "party-2",
    tenantId: "party-3",
    startDate: addDays(today, 5).toISOString(),
    endDate: addDays(today, 365).toISOString(),
    rent: 10500,
    rentFrequency: "Quarterly",
    status: "Gap"
  },
  {
    id: "lease-1004",
    propertyCode: "P-003",
    landlordId: "party-1",
    tenantId: "party-4",
    startDate: subDays(today, 40).toISOString(),
    endDate: addDays(today, 60).toISOString(),
    rent: 2800,
    rentFrequency: "Monthly",
    status: "Overlap"
  },
  {
    id: "lease-1005",
    propertyCode: "P-003",
    landlordId: "party-1",
    tenantId: "party-3",
    startDate: subDays(today, 30).toISOString(),
    endDate: addDays(today, 120).toISOString(),
    rent: 2600,
    rentFrequency: "Monthly",
    status: "Overlap"
  }
];

export const rentPayments: RentPayment[] = [
  {
    id: "rent-1",
    leaseId: "lease-1001",
    dueDate: subDays(today, 15).toISOString(),
    amount: 4200,
    status: "Paid"
  },
  {
    id: "rent-2",
    leaseId: "lease-1001",
    dueDate: addDays(today, 15).toISOString(),
    amount: 4200,
    status: "Due"
  },
  {
    id: "rent-3",
    leaseId: "lease-1002",
    dueDate: subDays(today, 45).toISOString(),
    amount: 9500,
    status: "Overdue"
  }
];
