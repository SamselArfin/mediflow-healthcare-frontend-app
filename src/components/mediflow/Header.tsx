import React, { useState } from "react";
import { Menu, Search, LogOut, User, Settings } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Breadcrumb } from "./Breadcrumb";
import { NotificationPanel } from "./NotificationPanel";
import { mockNotifications } from "@/services/mockData";
import { NotificationItem } from "@/types/mediflow";
import { ROLE_LABELS, UserRole } from "@/types/roles";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface HeaderProps {
  onOpenMobileMenu: () => void;
  globalSearch: string;
  onGlobalSearchChange: (val: string) => void;
  currentRole?: UserRole;
  onRoleChange?: (role: UserRole) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenMobileMenu,
  globalSearch,
  onGlobalSearchChange,
  currentRole = "SUPER_ADMIN",
  onRoleChange,
}) => {
  const navigate = useNavigate();
  const [notifications, setNotifications] =
    useState<NotificationItem[]>(mockNotifications);

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleMarkRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-xs lg:px-6">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onOpenMobileMenu}
          className="lg:hidden h-9 w-9 text-slate-600"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </Button>
        <Breadcrumb />
      </div>

      <div className="flex items-center gap-2.5 sm:gap-3">
        {/* Role Switcher */}
        {onRoleChange && (
          <Select value={currentRole} onValueChange={(v) => onRoleChange(v as UserRole)}>
            <SelectTrigger className="h-9 w-[150px] bg-slate-50 border-slate-200 text-xs font-medium cursor-pointer">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-white border border-slate-200 shadow-lg">
              {(Object.keys(ROLE_LABELS) as UserRole[]).map((role) => (
                <SelectItem key={role} value={role} className="text-xs cursor-pointer">
                  {ROLE_LABELS[role]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}

        {/* Global Search */}
        <div className="relative hidden md:block w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            value={globalSearch}
            onChange={(e) => onGlobalSearchChange(e.target.value)}
            placeholder="Search patients, MRN, labs..."
            className="h-9 bg-slate-50 pl-9 text-sm border-slate-200 focus-visible:bg-white focus-visible:ring-teal-500"
          />
        </div>

        {/* Notifications */}
        <NotificationPanel
          notifications={notifications}
          onMarkAllRead={handleMarkAllRead}
          onMarkRead={handleMarkRead}
        />

        {/* User Profile Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex items-center gap-2.5 rounded-lg p-1 pr-2 hover:bg-slate-100 transition-colors"
            >
              <Avatar className="h-8 w-8 border border-teal-200 bg-teal-50">
                <AvatarFallback className="bg-teal-600 text-xs font-semibold text-white">
                  SJ
                </AvatarFallback>
              </Avatar>
              <div className="hidden text-left sm:block">
                <p className="text-xs font-semibold text-slate-800 leading-none">
                  Dr. Sarah Jenkins
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500 leading-none">
                  Chief Medical Officer
                </p>
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52 rounded-xl">
            <DropdownMenuLabel className="text-xs text-slate-500">
              Account
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => navigate("/admin-dashboard/settings")}
              className="cursor-pointer text-sm"
            >
              <User className="mr-2 h-4 w-4 text-slate-500" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => navigate("/admin-dashboard/settings")}
              className="cursor-pointer text-sm"
            >
              <Settings className="mr-2 h-4 w-4 text-slate-500" />
              Clinic Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => {
                localStorage.removeItem("mediflow_user");
                navigate("/login");
              }}
              className="cursor-pointer text-sm text-rose-600 focus:text-rose-600"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};
