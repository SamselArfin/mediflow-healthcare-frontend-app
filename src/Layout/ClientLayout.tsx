import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  Activity,
  CalendarDays,
  CreditCard,
  FileCheck2,
  LayoutDashboard,
  ListOrdered,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const patientNav = [
  { label: "Overview", to: "/client-dashboard", icon: LayoutDashboard, end: true },
  { label: "My Appointments", to: "/client-dashboard/appointments", icon: CalendarDays },
  { label: "Live Queue", to: "/client-dashboard/queue", icon: ListOrdered },
  { label: "Lab Reports", to: "/client-dashboard/reports", icon: FileCheck2 },
  { label: "Billing & Invoices", to: "/client-dashboard/billing", icon: CreditCard },
];

const PatientSidebar: React.FC<{
  collapsed: boolean;
  onToggle: () => void;
  onNavigate?: () => void;
}> = ({ collapsed, onToggle, onNavigate }) => (
  <aside
    className={cn(
      "flex h-full flex-col border-r border-slate-200 bg-white transition-all duration-200",
      collapsed ? "w-[72px]" : "w-64"
    )}
  >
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
              Patient Portal
            </span>
          </div>
        )}
      </div>
      <button
        type="button"
        onClick={onToggle}
        className="hidden lg:flex h-7 w-7 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700"
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
      </button>
    </div>

    <nav className="flex-1 space-y-1 p-3">
      {patientNav.map((item) => (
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
  </aside>
);

const ClientLayout: React.FC = () => {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("mediflow_user");
    navigate("/login");
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      <div className="hidden lg:block h-full">
        <PatientSidebar
          collapsed={collapsed}
          onToggle={() => setCollapsed((p) => !p)}
        />
      </div>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-64 p-0 bg-white">
          <PatientSidebar
            collapsed={false}
            onToggle={() => {}}
            onNavigate={() => setMobileOpen(false)}
          />
        </SheetContent>
      </Sheet>

      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 lg:px-6">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden h-9 w-9 text-slate-600"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
            <span className="text-sm font-semibold text-slate-800">
              Patient Health Portal
            </span>
          </div>

          <div className="flex items-center gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="flex items-center gap-2.5 rounded-lg p-1 pr-2 hover:bg-slate-100 transition-colors"
                >
                  <Avatar className="h-8 w-8 border border-teal-200 bg-teal-50">
                    <AvatarFallback className="bg-teal-600 text-xs font-semibold text-white">
                      EV
                    </AvatarFallback>
                  </Avatar>
                  <div className="hidden sm:block text-left">
                    <p className="text-xs font-semibold text-slate-800 leading-none">
                      Eleanor Vance
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500 leading-none">
                      MRN: MF-10421
                    </p>
                  </div>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52 rounded-xl border border-slate-200 bg-white shadow-xl">
                <DropdownMenuLabel className="text-xs text-slate-500">
                  Patient Account
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="cursor-pointer text-sm text-rose-600 focus:text-rose-600"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <div className="mx-auto max-w-6xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default ClientLayout;
