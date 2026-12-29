import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Activity,
  CalendarDays,
  FlaskConical,
  Plus,
  Users,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/mediflow/PageHeader";
import { StatCard } from "@/components/mediflow/StatCard";
import { StatusBadge } from "@/components/mediflow/StatusBadge";
import {
  departmentDistributionData,
  mockAppointments,
  mockLabOrders,
  monthlyDiagnosticData,
} from "@/services/mockData";
import { useGetDashboardOverviewQuery } from "@/redux/features/dashboard/dashboardApi";

const AdminDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { data: overview } = useGetDashboardOverviewQuery();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Clinical & Diagnostic Overview"
        description="Real-time operational metrics across patient care, lab diagnostics, and appointments."
        actions={
          <>
            <Button
              variant="outline"
              onClick={() => navigate("/admin-dashboard/appointments")}
              className="border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            >
              View Schedule
            </Button>
            <Button
              onClick={() => navigate("/admin-dashboard/patients")}
              className="bg-teal-600 text-white hover:bg-teal-700"
            >
              <Plus className="mr-1.5 h-4 w-4" />
              New Patient
            </Button>
          </>
        }
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Active Patients"
          value={overview?.totalPatients?.toLocaleString() ?? "1,284"}
          change="+12.4%"
          trend="up"
          icon={Users}
          accentColor="teal"
        />
        <StatCard
          title="Today's Appointments"
          value={overview?.todayAppointments?.toLocaleString() ?? "42"}
          change="+6.2%"
          trend="up"
          icon={CalendarDays}
          accentColor="blue"
        />
        <StatCard
          title="Pending Lab Orders"
          value={overview?.pendingReports?.toLocaleString() ?? "18"}
          change="-4.1%"
          trend="down"
          icon={FlaskConical}
          accentColor="amber"
        />
        <StatCard
          title="Critical Alerts"
          value="3"
          change="2 urgent"
          trend="neutral"
          icon={Activity}
          accentColor="rose"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="min-w-0 lg:col-span-2 rounded-xl border-slate-200 shadow-2xs">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold uppercase tracking-wider text-slate-700">
              Patient & Diagnostic Volume (6 Months)
            </CardTitle>
          </CardHeader>
          <CardContent className="h-64 sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyDiagnosticData}>
                <defs>
                  <linearGradient id="tealGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0d9488" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0284c7" stopOpacity={0.18} />
                    <stop offset="95%" stopColor="#0284c7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "10px",
                    border: "1px solid #e2e8f0",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="diagnostics"
                  name="Diagnostics"
                  stroke="#0d9488"
                  strokeWidth={2}
                  fill="url(#tealGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="patients"
                  name="Patients"
                  stroke="#0284c7"
                  strokeWidth={2}
                  fill="url(#blueGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="min-w-0 rounded-xl border-slate-200 shadow-2xs">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold uppercase tracking-wider text-slate-700">
              Department Load (%)
            </CardTitle>
          </CardHeader>
          <CardContent className="h-64 sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentDistributionData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                <XAxis type="number" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis
                  dataKey="name"
                  type="category"
                  stroke="#475569"
                  fontSize={12}
                  width={90}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "10px",
                    border: "1px solid #e2e8f0",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="value" name="Share %" fill="#0d9488" radius={[0, 6, 6, 0]} barSize={22} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="rounded-xl border-slate-200/80 shadow-xs">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-base font-semibold text-slate-900">
              Upcoming Appointments
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/admin-dashboard/appointments")}
              className="text-xs text-teal-600 hover:text-teal-700"
            >
              View all
            </Button>
          </CardHeader>
          <CardContent className="divide-y divide-slate-100">
            {mockAppointments.slice(0, 4).map((apt) => (
              <div key={apt.id} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    {apt.patientName}
                  </p>
                  <p className="text-xs text-slate-500">
                    {apt.department} • {apt.doctorName} • {apt.time}
                  </p>
                </div>
                <StatusBadge status={apt.status} />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="rounded-xl border-slate-200/80 shadow-xs">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-base font-semibold text-slate-900">
              Recent Lab & Diagnostic Orders
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/admin-dashboard/diagnostics")}
              className="text-xs text-teal-600 hover:text-teal-700"
            >
              View all
            </Button>
          </CardHeader>
          <CardContent className="divide-y divide-slate-100">
            {mockLabOrders.slice(0, 4).map((order) => (
              <div key={order.id} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    {order.testName}
                  </p>
                  <p className="text-xs text-slate-500">
                    {order.orderNumber} • {order.patientName}
                  </p>
                </div>
                <StatusBadge status={order.status} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
