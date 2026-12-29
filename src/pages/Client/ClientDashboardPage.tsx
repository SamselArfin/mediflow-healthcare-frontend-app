import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Activity,
  CalendarDays,
  Clock,
  CreditCard,
  Download,
  FileCheck2,
  LogOut,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/mediflow/StatCard";
import { StatusBadge } from "@/components/mediflow/StatusBadge";

const ClientDashboardPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white px-4 py-3 lg:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-sm font-bold text-slate-900">MediFlow Patient Portal</span>
              <span className="block text-[11px] text-slate-500">MRN: MF-10421 • Eleanor Vance</span>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate("/admin-dashboard")}
            className="border-slate-200 text-xs"
          >
            <LogOut className="mr-1.5 h-3.5 w-3.5" />
            Switch to Staff View
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 p-4 lg:p-8">
        <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-5">
          <h1 className="text-xl font-semibold text-slate-900">Welcome back, Eleanor Vance</h1>
          <p className="mt-1 text-sm text-slate-600">
            Track your live consultation queue, upcoming appointments, approved lab reports, and invoices.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="My Queue Serial" value="#104" change="2 ahead" trend="neutral" icon={Clock} accentColor="teal" />
          <StatCard title="Upcoming Visits" value="1" icon={CalendarDays} accentColor="blue" />
          <StatCard title="Approved Reports" value="2" icon={FileCheck2} accentColor="teal" />
          <StatCard title="Outstanding Due" value="৳0" icon={CreditCard} accentColor="amber" />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card className="rounded-xl border-slate-200 bg-white shadow-2xs">
            <CardHeader>
              <CardTitle className="text-sm font-semibold uppercase tracking-wider text-slate-700">
                Approved Medical Reports
              </CardTitle>
            </CardHeader>
            <CardContent className="divide-y divide-slate-100">
              <div className="flex items-center justify-between py-3 first:pt-0">
                <div>
                  <p className="text-sm font-medium text-slate-900">Complete Blood Count (CBC)</p>
                  <p className="text-xs text-slate-500">RPT-2026-411 • Approved by Dr. Sarah Jenkins</p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => toast.success("Downloading RPT-2026-411.pdf")}
                  className="h-8 text-xs border-slate-200"
                >
                  <Download className="mr-1.5 h-3.5 w-3.5" /> PDF
                </Button>
              </div>
              <div className="flex items-center justify-between py-3 last:pb-0">
                <div>
                  <p className="text-sm font-medium text-slate-900">Lipid Profile</p>
                  <p className="text-xs text-slate-500">RPT-2026-389 • Approved by Dr. Sarah Jenkins</p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => toast.success("Downloading RPT-2026-389.pdf")}
                  className="h-8 text-xs border-slate-200"
                >
                  <Download className="mr-1.5 h-3.5 w-3.5" /> PDF
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-xl border-slate-200 bg-white shadow-2xs">
            <CardHeader>
              <CardTitle className="text-sm font-semibold uppercase tracking-wider text-slate-700">
                My Appointments
              </CardTitle>
            </CardHeader>
            <CardContent className="divide-y divide-slate-100">
              <div className="flex items-center justify-between py-3 first:pt-0">
                <div>
                  <p className="text-sm font-medium text-slate-900">Cardiology Consultation</p>
                  <p className="text-xs text-slate-500">Dr. Sarah Jenkins • 2026-12-30 • 10:30 AM</p>
                </div>
                <StatusBadge status="Scheduled" />
              </div>
              <div className="flex items-center justify-between py-3 last:pb-0">
                <div>
                  <p className="text-sm font-medium text-slate-900">Follow-up Review</p>
                  <p className="text-xs text-slate-500">Dr. Sarah Jenkins • 2026-12-20 • 09:30 AM</p>
                </div>
                <StatusBadge status="Completed" />
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default ClientDashboardPage;
