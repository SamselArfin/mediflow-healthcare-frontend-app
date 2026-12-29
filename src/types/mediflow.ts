export type PatientStatus = "Active" | "Discharged" | "Critical" | "Pending";
export type AppointmentStatus = "Scheduled" | "In Progress" | "Completed" | "Cancelled";
export type LabOrderStatus = "Pending" | "Sample Collected" | "Processing" | "Completed" | "Urgent";
export type InvoiceStatus = "Paid" | "Pending" | "Overdue" | "Refunded";

export interface Patient {
  id: string;
  mrn: string;
  name: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  phone: string;
  email: string;
  bloodGroup: string;
  assignedDoctor: string;
  lastVisit: string;
  status: PatientStatus;
}

export interface Appointment {
  id: string;
  patientName: string;
  patientMrn: string;
  doctorName: string;
  department: string;
  date: string;
  time: string;
  type: "Consultation" | "Follow-up" | "Diagnostic" | "Emergency";
  status: AppointmentStatus;
}

export interface LabOrder {
  id: string;
  orderNumber: string;
  patientName: string;
  testName: string;
  category: "Hematology" | "Biochemistry" | "Radiology" | "Microbiology" | "Pathology";
  orderedBy: string;
  orderedAt: string;
  turnaroundTime: string;
  status: LabOrderStatus;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  patientName: string;
  service: string;
  amount: number;
  date: string;
  paymentMethod: "Card" | "Insurance" | "Cash" | "Bank Transfer";
  status: InvoiceStatus;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
  type: "info" | "warning" | "success" | "urgent";
}
