export type OrgType =
  | "OFFICE"
  | "INSTITUTION"
  | "MOTOR_DRIVING_SCHOOL"
  | "VENDOR";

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
  "VENDOR",
];

export const ORG_TYPE_LABELS: Record<OrgType, string> = {
  OFFICE: "Office",
  INSTITUTION: "Institution",
  MOTOR_DRIVING_SCHOOL: "Motor Driving School",
  VENDOR: "Vendor",
};

export interface MotorDrivingSchoolData {
  driving_school_name: string;
  license_number_rto: string;
  license_issue_date: string;
  license_expiry_date: string;
  udyam_msme_registration_no: string;
  registration_type: string;
  registration_number: string;
  registration_date: string;
  pan_number: string;
  gst_number: string;
  driving_school_phone: string;
  driving_school_email: string;
  domain: string;
  subscription_plan?: number;
  state?: string;
  district?: string;
  city?: string;
  address?: string;
  // File fields
  license_certificate_doc?: File;
  gst_certificate_doc?: File;
  pan_card_doc?: File;
  udyam_msme_certificate_doc?: File;
  registration_certificate_doc?: File;
  additional_doc?: File;
}

export interface OfficeData {
  organisation_name: string;
  organisation_type: string;
  registration_type: string;
  registration_number: string;
  registration_date: string;
  gst_number: string;
  pan_number: string;
  tan_number?: string;
  udyam_msme_registration_no: string;
  domain: string;
  subscription_plan?: number;
  state?: string;
  district?: string;
  city?: string;
  address?: string;
  number_of_employees?: number;
  number_of_vehicles?: number;
  number_of_travellers?: number;
  number_of_gps?: number;
  number_of_beacons?: number;
  shifts?: number;
  units_branches?: number;
  // File fields
  registration_certificate_doc?: File;
  gst_certificate_doc?: File;
  pan_card_doc?: File;
  udyam_msme_certificate_doc?: File;
  transport_policy_doc?: File;
  safety_sop_doc?: File;
  vendor_policy_doc?: File;
  driver_vetting_policy_doc?: File;
  insurance_certificate_doc?: File;
  subscription_agreement_doc?: File;
  additional_doc?: File;
}

export interface InstitutionData {
  institution_name: string;
  institution_type: string;
  registration_type: string;
  registration_number: string;
  registration_date: string;
  gst_number: string;
  pan_number: string;
  udyam_msme_registration_no: string;
  domain: string;
  subscription_plan?: number;
  state?: string;
  district?: string;
  city?: string;
  address?: string;
  number_of_students?: number;
  number_of_staff?: number;
  number_of_vehicles?: number;
  number_of_gps?: number;
  number_of_beacons?: number;
  // File fields
  registration_certificate_doc?: File;
  gst_certificate_doc?: File;
  pan_card_doc?: File;
  udyam_msme_certificate_doc?: File;
  transport_policy_doc?: File;
  safety_sop_doc?: File;
  vendor_policy_doc?: File;
  driver_vetting_policy_doc?: File;
  insurance_certificate_doc?: File;
  subscription_agreement_doc?: File;
  additional_doc?: File;
}

export interface OnboardingData {
  type: string;
  [key: string]: any;
}
