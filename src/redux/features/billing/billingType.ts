export interface InvoiceRecord {
  id: number | string;
  invoice_number: string;
  branch_id?: number;
  patient_id?: number;
  total_amount: number | string;
  discount?: number | string;
  payable_amount: number | string;
  payment_status: string;
  created_at?: string;
  patient?: { id: number; name: string };
}

export interface CreatePaymentRequest {
  invoice_id: number | string;
  amount: number;
  payment_method: string;
  transaction_id?: string;
}
