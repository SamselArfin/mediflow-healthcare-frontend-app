import React from "react";
import { ChevronRight, Home } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const routeLabels: Record<string, string> = {
  "admin-dashboard": "Dashboard",
  patients: "Patients",
  appointments: "Appointments",
  diagnostics: "Lab & Diagnostics",
  billing: "Billing & Invoices",
  settings: "Settings",
};

export const Breadcrumb: React.FC = () => {
  const location = useLocation();
  const segments = location.pathname.split("/").filter(Boolean);

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500">
      <Link
        to="/admin-dashboard"
        className="flex items-center gap-1 hover:text-teal-600 transition-colors"
      >
        <Home className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">MediFlow</span>
      </Link>
      {segments.map((seg, idx) => {
        const path = "/" + segments.slice(0, idx + 1).join("/");
        const label = routeLabels[seg] ?? seg;
        const isLast = idx === segments.length - 1;

        return (
          <React.Fragment key={path}>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            {isLast ? (
              <span className="font-medium text-slate-800">{label}</span>
            ) : (
              <Link to={path} className="hover:text-teal-600 transition-colors">
                {label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
