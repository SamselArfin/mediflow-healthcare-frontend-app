import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "../App";
import NotFound from "../pages/NotFound";
import Login from "@/pages/Login";
import ForgotPassword from "@/pages/ForgotPassword";
import ResetPassword from "@/pages/ResetPassword";
import Signup from "@/pages/Signup";

import AdminLayout from "@/Layout/AdminLayout";

import AdminDashboardPage from "@/pages/Admin/AdminDashboardPage";
import BranchesPage from "@/pages/Admin/BranchesPage";
import PatientsPage from "@/pages/Admin/PatientsPage";
import DoctorsPage from "@/pages/Admin/DoctorsPage";
import AppointmentsPage from "@/pages/Admin/AppointmentsPage";
import QueuePage from "@/pages/Admin/QueuePage";
import DiagnosticsPage from "@/pages/Admin/DiagnosticsPage";
import ReportsPage from "@/pages/Admin/ReportsPage";
import BillingPage from "@/pages/Admin/BillingPage";
import AuditLogsPage from "@/pages/Admin/AuditLogsPage";
import SettingsPage from "@/pages/Admin/SettingsPage";
import ClientDashboardPage from "@/pages/Client/ClientDashboardPage";
import ClientLayout from "@/Layout/ClientLayout";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Navigate to="/admin-dashboard" replace />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/forgot-password",
        element: <ForgotPassword />,
      },
      {
        path: "/reset-password",
        element: <ResetPassword />,
      },
      {
        path: "/signup",
        element: <Signup />,
      },
    ],
  },

  /* Client Dashboard */
  {
    path: "/client-dashboard",
    element: <ClientLayout />,
    children: [
      { index: true, element: <ClientDashboardPage /> },
      { path: "dashboard", element: <ClientDashboardPage /> },
      { path: "appointments", element: <AppointmentsPage /> },
      { path: "queue", element: <QueuePage /> },
      { path: "reports", element: <ReportsPage /> },
      { path: "billing", element: <BillingPage /> },
    ],
  },

  /* Admin Dashboard */
  {
    path: "/admin-dashboard",
    element: (
      // <AdminRoute>
      <AdminLayout />
      // </AdminRoute>
    ),
    children: [
      { index: true, element: <AdminDashboardPage /> },
      { path: "dashboard", element: <AdminDashboardPage /> },
      { path: "branches", element: <BranchesPage /> },
      { path: "patients", element: <PatientsPage /> },
      { path: "doctors", element: <DoctorsPage /> },
      { path: "appointments", element: <AppointmentsPage /> },
      { path: "queue", element: <QueuePage /> },
      { path: "diagnostics", element: <DiagnosticsPage /> },
      { path: "reports", element: <ReportsPage /> },
      { path: "billing", element: <BillingPage /> },
      { path: "audit-logs", element: <AuditLogsPage /> },
      { path: "settings", element: <SettingsPage /> },
    ],
  },

  {
    path: "*",
    element: <NotFound />,
  },
]);

export default routes;
