import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Sidebar } from "@/components/mediflow/Sidebar";
import { Header } from "@/components/mediflow/Header";
import { UserRole } from "@/types/roles";

export const DashboardLayout: React.FC = () => {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");
  const [currentRole, setCurrentRole] = useState<UserRole>(() => {
    try {
      const saved = localStorage.getItem("mediflow_user");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.role) return parsed.role as UserRole;
      }
    } catch {
      // ignore parse errors
    }
    return "SUPER_ADMIN";
  });

  const handleRoleChange = (role: UserRole) => {
    setCurrentRole(role);
    if (role === "PATIENT") {
      navigate("/client-dashboard");
    } else {
      navigate("/admin-dashboard");
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block h-full">
        <Sidebar
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((prev) => !prev)}
          currentRole={currentRole}
        />
      </div>

      {/* Mobile Sidebar */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-64 p-0 bg-white">
          <Sidebar
            collapsed={false}
            onToggleCollapse={() => { }}
            onNavigate={() => setMobileOpen(false)}
            currentRole={currentRole}
          />
        </SheetContent>
      </Sheet>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header
          onOpenMobileMenu={() => setMobileOpen(true)}
          globalSearch={globalSearch}
          onGlobalSearchChange={setGlobalSearch}
          currentRole={currentRole}
          onRoleChange={handleRoleChange}
        />
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <div className="mx-auto max-w-7xl">
            <Outlet context={{ globalSearch }} />
          </div>
        </main>
      </div>
    </div>
  );
};
