export interface DoctorRecord {
  id: number | string;
  branch_id?: number;
  user_id?: number;
  name: string;
  specialization: string;
  qualification: string;
  registration_no: string;
  consultation_fee: number | string;
  phone?: string;
  email?: string;
  is_active: boolean;
  branch?: { id: number; name: string };
}

export interface CreateDoctorRequest {
  branch_id: number;
  name: string;
  specialization: string;
  qualification: string;
  registration_no: string;
  consultation_fee: number;
  phone?: string;
  email?: string;
  is_active?: boolean;
}
