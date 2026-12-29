export interface PatientRecord {
  id: number | string;
  name: string;
  gender: "Male" | "Female" | "Other" | string;
  date_of_birth?: string;
  blood_group?: string;
  phone: string;
  email: string;
  address?: string;
  emergency_contact?: string;
  created_at?: string;
  updated_at?: string;
}

export interface CreatePatientRequest {
  name: string;
  gender: string;
  date_of_birth?: string;
  blood_group?: string;
  phone: string;
  email: string;
  address?: string;
  emergency_contact?: string;
}
