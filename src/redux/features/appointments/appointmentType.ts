export interface AppointmentRecord {
  id: number | string;
  branch_id?: number;
  patient_id?: number;
  doctor_id?: number;
  appointment_date: string;
  appointment_time: string;
  status: string;
  reason?: string;
  patient?: { id: number; name: string };
  doctor?: { id: number; name: string; specialization?: string };
  branch?: { id: number; name: string };
}

export interface CreateAppointmentRequest {
  branch_id: number;
  patient_id: number;
  doctor_id: number;
  appointment_date: string;
  appointment_time: string;
  reason?: string;
}
