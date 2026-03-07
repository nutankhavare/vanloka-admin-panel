export type OrgType = "OFFICE" | "INSTITUTION" | "MOTOR_DRIVING_SCHOOL";

export interface Organisation {
  id: number;
  name: string;
  type: OrgType;
  domain: string;
  regNumber: string;
  city: string;
  state: string;
  email?: string;
  phone?: string;
  address?: string;
  createdAt: string;
  status: "Active" | "Inactive";
}

export const initialOrganisations: Organisation[] = [
  {
    id: 1,
    name: "VANLOKA TECHNOLOGIES",
    type: "OFFICE",
    domain: "vanloka.localhost",
    regNumber: "UDYAM-73736637",
    city: "Belagavi",
    state: "Karnataka",
    email: "admin@vanloka.com",
    phone: "+91 9876543210",
    address: "123 Tech Park, Belagavi",
    createdAt: "2024-01-01",
    status: "Active",
  },

  {
    id: 2,
    name: "BELAGAVI PUBLIC SCHOOL",
    type: "INSTITUTION",
    domain: "bps.edu",
    regNumber: "SCH-112233",
    city: "Belagavi",
    state: "Karnataka",
    email: "admin@bps.edu",
    phone: "+91 9876500000",
    address: "School Road, Belagavi",
    createdAt: "2024-02-10",
    status: "Active",
  },

  {
    id: 3,
    name: "DRIVE SAFE ACADEMY",
    type: "MOTOR_DRIVING_SCHOOL",
    domain: "drivesafe.localhost",
    regNumber: "MDS-556677",
    city: "Hubli",
    state: "Karnataka",
    email: "contact@drivesafe.com",
    phone: "+91 9999999999",
    address: "NH Road, Hubli",
    createdAt: "2024-03-05",
    status: "Inactive",
  },

  {
    id: 4,
    name: "RAHUL_ORG",
    type: "OFFICE",
    domain: "rorgs.localhost",
    regNumber: "UDYAM-01010101",
    city: "Belagavi",
    state: "Karnataka",
    email: "rahul@rorgs.com",
    phone: "+91 9123456789",
    address: "MG Road, Belagavi",
    createdAt: "2024-02-10",
    status: "Active",
  },
];
export const ORG_TYPES: OrgType[] = [
  "OFFICE",
  "INSTITUTION",
  "MOTOR_DRIVING_SCHOOL",
];

export const ORG_TYPE_LABELS: Record<OrgType, string> = {
  OFFICE: "Office",
  INSTITUTION: "Institution",
  MOTOR_DRIVING_SCHOOL: "Motor Driving School",
};
