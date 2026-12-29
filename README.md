# MediFlow – Healthcare & Diagnostic Management Platform (Frontend)

A modern, role-based healthcare & diagnostic management SaaS frontend built with **React, TypeScript, Vite, Tailwind CSS, shadcn/ui, and Redux Toolkit (RTK Query)**.

---

## Key Business Challenges Addressed

1. **Multi-Branch Patient & Doctor Management**: Centralized patient directory with unique MRNs, doctor specializations, and branch-wise assignments.
2. **Appointment & Double-Booking Prevention**: Structured appointment scheduling with status workflows (`Scheduled`, `In Progress`, `Completed`, `Cancelled`).
3. **Live Queue Tracking**: Real-time serial tracking (`WAITING`, `CALLED`, `IN_PROGRESS`, `COMPLETED`, `SKIPPED`) with both staff controls and a patient-facing queue display.
4. **Diagnostic Lab & Report Approval Workflow**: Lab order tracking and report review (`Draft`, `Pending Review`, `Approved`, `Rejected`) with printable PDF previews for approved reports.
5. **Billing, BDT Formatting & Audit Logs**: Invoice tracking in BDT (`৳`) and an immutable audit log trail of user actions.
6. **Role-Based Access Control (RBAC)**: Role-aware navigation and dedicated portals for 7 roles.

---

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 + shadcn/ui + Radix UI + Lucide Icons
- **State & API**: Redux Toolkit + RTK Query (`src/redux/features/`)
- **Forms & Validation**: React Hook Form + Zod
- **Charts**: Recharts

---

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
# Create a .env file in the project root:
VITE_API_ENDPOINT=https://api-mediflow-ten.vercel.app/api

# 3. Start development server
npm run dev

# 4. Production build & type check
npm run build

# 5. Lint check
npm run lint
```

---

## API Documentation

- **Swagger UI**: [https://api-mediflow-ten.vercel.app/api/docs](https://api-mediflow-ten.vercel.app/api/docs)
- **Base API URL**: `https://api-mediflow-ten.vercel.app/api`

---

## Demo Credentials

All demo accounts use the password: `mediflow123` (or select a role from the **Quick Demo Account** dropdown on `/login`).

| Role | Email | Default Route |
| :--- | :--- | :--- |
| **Super Admin** | `admin@mediflow.health` | `/admin-dashboard` |
| **Receptionist** | `reception@mediflow.health` | `/admin-dashboard` |
| **Doctor** | `doctor@mediflow.health` | `/admin-dashboard` |
| **Lab Technician** | `labtech@mediflow.health` | `/admin-dashboard/diagnostics` |
| **Lab Reviewer** | `reviewer@mediflow.health` | `/admin-dashboard/diagnostics` |
| **Accountant** | `accounts@mediflow.health` | `/admin-dashboard/billing` |
| **Patient** | `patient@mediflow.health` | `/client-dashboard` |

---

## Folder Structure

```text
src/
├── components/mediflow/   # Reusable UI primitives (DataTable, StatCard, FormDialog, etc.)
├── components/ui/         # shadcn/ui & Radix primitives
├── Layout/                # DashboardLayout, AdminLayout, ClientLayout
├── pages/                 # Auth, Admin, and Patient Portal pages
├── redux/                 # store, baseApi, and features/<module>/{Type,Api}.ts
├── routes/                # React Router configuration
├── services/              # Centralized mock fallback data
└── types/                 # Shared TypeScript interfaces & role matrix
```
