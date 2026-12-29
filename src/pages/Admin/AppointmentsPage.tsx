import React, { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/mediflow/PageHeader";
import { SearchInput } from "@/components/mediflow/SearchInput";
import { ColumnDef, DataTable } from "@/components/mediflow/DataTable";
import { StatusBadge } from "@/components/mediflow/StatusBadge";
import { FormDialog } from "@/components/mediflow/FormDialog";
import { mockAppointments } from "@/services/mockData";
import { Appointment, AppointmentStatus } from "@/types/mediflow";
import { useGetAppointmentsQuery } from "@/redux/features/appointments/appointmentApi";

const AppointmentsPage: React.FC = () => {
  useGetAppointmentsQuery();
  const [appointments, setAppointments] =
    useState<Appointment[]>(mockAppointments);
  const [tab, setTab] = useState<string>("ALL");
  const [search, setSearch] = useState("");
  const [openNew, setOpenNew] = useState(false);

  const [patientName, setPatientName] = useState("");
  const [doctorName, setDoctorName] = useState("Dr. Sarah Jenkins");
  const [department, setDepartment] = useState("Cardiology");
  const [date, setDate] = useState("2026-12-30");
  const [time, setTime] = useState("11:30 AM");

  const filtered = useMemo(() => {
    return appointments.filter((apt) => {
      const matchesTab = tab === "ALL" || apt.status === tab;
      const matchesSearch =
        apt.patientName.toLowerCase().includes(search.toLowerCase()) ||
        apt.doctorName.toLowerCase().includes(search.toLowerCase()) ||
        apt.department.toLowerCase().includes(search.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [appointments, tab, search]);

  const handleStatusChange = (id: string, nextStatus: AppointmentStatus) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: nextStatus } : a))
    );
    toast.success(`Appointment marked as ${nextStatus}`);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) return;
    const newApt: Appointment = {
      id: `apt-${Date.now()}`,
      patientName,
      patientMrn: `MF-${Math.floor(10430 + Math.random() * 500)}`,
      doctorName,
      department,
      date,
      time,
      type: "Consultation",
      status: "Scheduled",
    };
    setAppointments((prev) => [newApt, ...prev]);
    toast.success(`Scheduled appointment for ${patientName}`);
    setPatientName("");
    setOpenNew(false);
  };

  const columns: ColumnDef<Appointment>[] = [
    {
      header: "Patient",
      cell: (a) => (
        <div>
          <p className="font-medium text-slate-900">{a.patientName}</p>
          <p className="text-xs text-slate-500">{a.patientMrn}</p>
        </div>
      ),
    },
    { header: "Physician", accessorKey: "doctorName" },
    { header: "Department", accessorKey: "department" },
    {
      header: "Schedule",
      cell: (a) => (
        <span>
          {a.date} • {a.time}
        </span>
      ),
    },
    {
      header: "Status",
      cell: (a) => <StatusBadge status={a.status} />,
    },
    {
      header: "Actions",
      className: "text-right",
      cell: (a) => (
        <div className="flex justify-end gap-1.5">
          {a.status === "Scheduled" && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleStatusChange(a.id, "Completed")}
              className="h-7 text-xs border-slate-200"
            >
              Complete
            </Button>
          )}
          {a.status !== "Cancelled" && a.status !== "Completed" && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => handleStatusChange(a.id, "Cancelled")}
              className="h-7 text-xs text-rose-600 hover:text-rose-700"
            >
              Cancel
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Appointments"
        description="Coordinate physician schedules, consultations, and diagnostic visits."
        actions={
          <Button
            onClick={() => setOpenNew(true)}
            className="bg-teal-600 text-white hover:bg-teal-700"
          >
            <Plus className="mr-1.5 h-4 w-4" />
            Schedule Appointment
          </Button>
        }
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList className="bg-slate-100">
            <TabsTrigger value="ALL">All</TabsTrigger>
            <TabsTrigger value="Scheduled">Scheduled</TabsTrigger>
            <TabsTrigger value="In Progress">In Progress</TabsTrigger>
            <TabsTrigger value="Completed">Completed</TabsTrigger>
          </TabsList>
        </Tabs>

        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search patient, doctor, department..."
          className="w-full sm:w-72"
        />
      </div>

      <DataTable
        data={filtered}
        columns={columns}
        keyExtractor={(a) => a.id}
      />

      <FormDialog
        open={openNew}
        onOpenChange={setOpenNew}
        title="Schedule Appointment"
        description="Book a new consultation or diagnostic slot."
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <Label>Patient Name</Label>
            <Input
              required
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder="e.g. Eleanor Vance"
              className="mt-1"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Doctor</Label>
              <Input
                value={doctorName}
                onChange={(e) => setDoctorName(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label>Department</Label>
              <Input
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label>Date</Label>
              <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label>Time</Label>
              <Input
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="mt-1"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpenNew(false)}>
              Cancel
            </Button>
            <Button type="submit" className="bg-teal-600 text-white hover:bg-teal-700">
              Confirm Booking
            </Button>
          </div>
        </form>
      </FormDialog>
    </div>
  );
};

export default AppointmentsPage;
