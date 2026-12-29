export interface LabOrderRecord {
  id: number | string;
  branch_id?: number;
  patient_id?: number;
  appointment_id?: number;
  ordered_by?: number;
  order_date?: string;
  status: string;
  patient?: { id: number; name: string };
  items?: Array<{
    id: number;
    lab_test?: { id: number; name: string; category: string; price: number };
    result?: string;
    result_status?: string;
  }>;
}

export interface CreateLabOrderRequest {
  branch_id: number;
  patient_id: number;
  appointment_id?: number;
  test_ids: number[];
}
