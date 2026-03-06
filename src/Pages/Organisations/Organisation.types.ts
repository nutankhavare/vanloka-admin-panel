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
    name: "RAHUL_ORG",
    type: "OFFICE",
    domain: "rorgs.localhost",
    regNumber: "UDYAM-01010101",
    city: "Belagavi",
    state: "Karnataka",
    email: "rahul@rorgs.com",
    phone: "+91 9123456789",
    address: "45 MG Road, Belagavi",
    createdAt: "2024-02-10",
    status: "Active",
  },
  {
    id: 3,
    name: "ROHIT_ORG",
    type: "OFFICE",
    domain: "dummy.localhost",
    regNumber: "UDYAM-01010102",
    city: "Belagavi",
    state: "Karnataka",
    email: "rohit@dummy.com",
    phone: "+91 9000000001",
    address: "78 Station Road, Belagavi",
    createdAt: "2024-03-05",
    status: "Inactive",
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
