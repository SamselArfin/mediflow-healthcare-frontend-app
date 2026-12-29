export type UserRole =
  | "SUPER_ADMIN"
  | "RECEPTIONIST"
  | "DOCTOR"
  | "LAB_TECHNICIAN"
  | "LAB_REVIEWER"
  | "ACCOUNTANT"
  | "PATIENT";

export const ROLE_LABELS: Record<UserRole, string> = {
  SUPER_ADMIN: "Super Admin",
  RECEPTIONIST: "Receptionist",
  DOCTOR: "Doctor",
  LAB_TECHNICIAN: "Lab Technician",
  LAB_REVIEWER: "Lab Reviewer",
  ACCOUNTANT: "Accountant",
  PATIENT: "Patient Portal",
};

export const ROLE_ALLOWED_PATHS: Record<UserRole, string[]> = {
  SUPER_ADMIN: [
    "/admin-dashboard",
    "/admin-dashboard/branches",
    "/admin-dashboard/patients",
    "/admin-dashboard/doctors",
    "/admin-dashboard/appointments",
    "/admin-dashboard/queue",
    "/admin-dashboard/diagnostics",
    "/admin-dashboard/reports",
    "/admin-dashboard/billing",
    "/admin-dashboard/audit-logs",
    "/admin-dashboard/settings",
  ],
  RECEPTIONIST: [
    "/admin-dashboard",
    "/admin-dashboard/patients",
    "/admin-dashboard/doctors",
    "/admin-dashboard/appointments",
    "/admin-dashboard/queue",
    "/admin-dashboard/billing",
  ],
  DOCTOR: [
    "/admin-dashboard",
    "/admin-dashboard/patients",
    "/admin-dashboard/appointments",
    "/admin-dashboard/queue",
    "/admin-dashboard/reports",
  ],
  LAB_TECHNICIAN: [
    "/admin-dashboard",
    "/admin-dashboard/diagnostics",
    "/admin-dashboard/reports",
  ],
  LAB_REVIEWER: [
    "/admin-dashboard",
    "/admin-dashboard/diagnostics",
    "/admin-dashboard/reports",
  ],
  ACCOUNTANT: [
    "/admin-dashboard",
    "/admin-dashboard/billing",
    "/admin-dashboard/audit-logs",
  ],
  PATIENT: ["/client-dashboard"],
};
