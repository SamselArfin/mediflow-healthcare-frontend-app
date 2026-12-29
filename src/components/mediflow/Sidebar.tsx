import React from "react";
import { NavLink } from "react-router-dom";
import {
  Activity,
  Building2,
  CalendarDays,
  CreditCard,
  FileCheck2,
  FlaskConical,
  LayoutDashboard,
  ListOrdered,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ROLE_ALLOWED_PATHS, UserRole } from "@/types/roles";

export const navItems = [
  { label: "Overview", to: "/admin-dashboard", icon: LayoutDashboard, end: true },
  { label: "Branches", to: "/admin-dashboard/branches", icon: Building2 },
  { label: "Patients", to: "/admin-dashboard/patients", icon: Users },
  { label: "Doctors", to: "/admin-dashboard/doctors", icon: Stethoscope },
  { label: "Appointments", to: "/admin-dashboard/appointments", icon: CalendarDays },
  { label: "Live Queue", to: "/admin-dashboard/queue", icon: ListOrdered },
  { label: "Lab & Diagnostics", to: "/admin-dashboard/diagnostics", icon: FlaskConical },
  { label: "Medical Reports", to: "/admin-dashboard/reports", icon: FileCheck2 },
  { label: "Billing", to: "/admin-dashboard/billing", icon: CreditCard },
  { label: "Audit Logs", to: "/admin-dashboard/audit-logs", icon: ShieldCheck },
  { label: "Settings", to: "/admin-dashboard/settings", icon: Settings },
];

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  onNavigate?: () => void;
  currentRole?: UserRole;
}

export const Sidebar: React.FC<SidebarProps> = ({
  collapsed,
  onToggleCollapse,
  onNavigate,
  currentRole = "SUPER_ADMIN",
}) => {
  const allowed = ROLE_ALLOWED_PATHS[currentRole] ?? ROLE_ALLOWED_PATHS.SUPER_ADMIN;
  const visibleItems = navItems.filter((item) => allowed.includes(item.to));
  return (
    <aside
      className={cn(
        "flex h-full flex-col border-r border-slate-200/80 bg-white transition-all duration-200",
        collapsed ? "w-[72px]" : "w-64"
      )}
    >
      {/* Brand */}
      <div className="flex h-16 items-center justify-between border-b border-slate-100 px-4">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white shadow-xs">
            <Activity className="h-5 w-5" />
          </div>
          {!collapsed && (
            <div className="leading-tight">
              <span className="block text-base font-bold tracking-tight text-slate-900">
                MediFlow
              </span>
              <span className="block text-[11px] font-medium text-teal-600">
                Diagnostic SaaS
              </span>
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={onToggleCollapse}
          className="hidden lg:flex h-7 w-7 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <PanelLeftOpen className="h-4 w-4" />
          ) : (
            <PanelLeftClose className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-3">
        {visibleItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-slate-100 text-slate-900 font-semibold"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                collapsed && "justify-center px-2"
              )
            }
            title={collapsed ? item.label : undefined}
          >
            <item.icon className="h-4 w-4 shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Footer status */}
      {!collapsed && (
        <div className="m-3 rounded-xl border border-slate-200/80 bg-slate-50 p-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-xs font-medium text-slate-700">
              HL7 / FHIR Sync Ready
            </span>
          </div>
          <p className="mt-1 text-[11px] text-slate-500">
            Mock data mode active
          </p>
        </div>
      )}
    </aside>
  );
};
