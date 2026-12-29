import React, { useMemo, useState } from "react";
import { LayoutGrid, List, Plus, Stethoscope } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageHeader } from "@/components/mediflow/PageHeader";
import { SearchInput } from "@/components/mediflow/SearchInput";
import { FilterDropdown } from "@/components/mediflow/FilterDropdown";
import { ColumnDef, DataTable } from "@/components/mediflow/DataTable";
import { StatusBadge } from "@/components/mediflow/StatusBadge";
import { FormDialog } from "@/components/mediflow/FormDialog";
import { useGetDoctorsQuery } from "@/redux/features/doctors/doctorApi";

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  qualification: string;
  registration_no: string;
  branch: string;
  consultation_fee: number;
  schedule: string;
  is_active: boolean;
}

const initialDoctors: Doctor[] = [
  {
    id: "doc-1",
    name: "Dr. Sarah Jenkins",
    specialization: "Cardiology",
    qualification: "MBBS, MD (Cardiology)",
    registration_no: "BMDC-A44210",
    branch: "Dhaka Central Diagnostic",
    consultation_fee: 1500,
    schedule: "Sun - Thu • 09:00 AM - 02:00 PM",
    is_active: true,
  },
  {
    id: "doc-2",
    name: "Dr. Aris Thorne",
    specialization: "Neurology",
    qualification: "MBBS, FCPS (Neurology)",
    registration_no: "BMDC-A38912",
    branch: "Banani Specialist Hub",
    consultation_fee: 1800,
    schedule: "Sat - Wed • 04:00 PM - 09:00 PM",
    is_active: true,
  },
  {
    id: "doc-3",
    name: "Dr. Elena Rostova",
    specialization: "General Medicine",
    qualification: "MBBS, MRCP",
    registration_no: "BMDC-A51204",
    branch: "Dhaka Central Diagnostic",
    consultation_fee: 1000,
    schedule: "Sun - Thu • 10:00 AM - 04:00 PM",
    is_active: true,
  },
  {
    id: "doc-4",
    name: "Dr. Marcus Cole",
    specialization: "Endocrinology",
    qualification: "MBBS, DEM, MD",
    registration_no: "BMDC-A49011",
    branch: "Chattogram Metro Lab",
    consultation_fee: 1400,
    schedule: "Mon - Fri • 03:00 PM - 08:00 PM",
    is_active: false,
  },
];

const DoctorsPage: React.FC = () => {
  useGetDoctorsQuery();
  const [doctors, setDoctors] = useState<Doctor[]>(initialDoctors);
  const [view, setView] = useState<"table" | "card">("table");
  const [search, setSearch] = useState("");
  const [specFilter, setSpecFilter] = useState("ALL");
  const [openAdd, setOpenAdd] = useState(false);

  const [name, setName] = useState("");
  const [specialization, setSpecialization] = useState("Cardiology");
  const [qualification, setQualification] = useState("");
  const [fee, setFee] = useState("1500");

  const filtered = useMemo(() => {
    return doctors.filter((d) => {
      const matchesSearch =
        d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.specialization.toLowerCase().includes(search.toLowerCase()) ||
        d.branch.toLowerCase().includes(search.toLowerCase());
      const matchesSpec =
        specFilter === "ALL" || d.specialization === specFilter;
      return matchesSearch && matchesSpec;
    });
  }, [doctors, search, specFilter]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setDoctors((prev) => [
      {
        id: `doc-${Date.now()}`,
        name,
        specialization,
        qualification: qualification || "MBBS, FCPS",
        registration_no: `BMDC-A${Math.floor(52000 + Math.random() * 900)}`,
        branch: "Dhaka Central Diagnostic",
        consultation_fee: Number(fee) || 1200,
        schedule: "Sun - Thu • 10:00 AM - 03:00 PM",
        is_active: true,
      },
      ...prev,
    ]);
    toast.success(`${name} added to doctor directory`);
    setName("");
    setQualification("");
    setOpenAdd(false);
  };

  const columns: ColumnDef<Doctor>[] = [
    {
      header: "Doctor",
      cell: (d) => (
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-50 text-sky-700">
            <Stethoscope className="h-4 w-4" />
          </div>
          <div>
            <p className="font-medium text-slate-900">{d.name}</p>
            <p className="text-xs text-slate-500">{d.qualification}</p>
          </div>
        </div>
      ),
    },
    { header: "Specialization", accessorKey: "specialization" },
    { header: "Branch", accessorKey: "branch" },
    {
      header: "Fee (BDT)",
      cell: (d) => (
        <span className="font-medium tabular-nums text-slate-900">
          ৳{d.consultation_fee.toLocaleString()}
        </span>
      ),
    },
    {
      header: "Status",
      cell: (d) => <StatusBadge status={d.is_active ? "Active" : "Cancelled"} />,
    },
  ];

  return (
    <div>
      <PageHeader
        title="Doctor Directory"
        description="Manage physicians, specializations, branch assignments, and consultation fees."
        actions={
          <Button
            onClick={() => setOpenAdd(true)}
            className="bg-teal-600 text-white hover:bg-teal-700"
          >
            <Plus className="mr-1.5 h-4 w-4" />
            Add Doctor
          </Button>
        }
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-2.5 sm:flex-row sm:items-center">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search doctor, specialization, branch..."
            className="w-full sm:w-72"
          />
          <FilterDropdown
            value={specFilter}
            onChange={setSpecFilter}
            options={[
              { label: "All Specializations", value: "ALL" },
              { label: "Cardiology", value: "Cardiology" },
              { label: "Neurology", value: "Neurology" },
              { label: "General Medicine", value: "General Medicine" },
              { label: "Endocrinology", value: "Endocrinology" },
            ]}
          />
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 self-start">
          <Button
            type="button"
            variant={view === "table" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setView("table")}
            className="h-7 px-2.5 text-xs"
          >
            <List className="mr-1 h-3.5 w-3.5" />
            Table
          </Button>
          <Button
            type="button"
            variant={view === "card" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setView("card")}
            className="h-7 px-2.5 text-xs"
          >
            <LayoutGrid className="mr-1 h-3.5 w-3.5" />
            Cards
          </Button>
        </div>
      </div>

      {view === "table" ? (
        <DataTable data={filtered} columns={columns} keyExtractor={(d) => d.id} />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((d) => (
            <Card key={d.id} className="rounded-xl border-slate-200 bg-white shadow-2xs">
              <CardContent className="p-5 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-slate-900">{d.name}</h3>
                    <p className="text-xs text-teal-700 font-medium">{d.specialization}</p>
                  </div>
                  <StatusBadge status={d.is_active ? "Active" : "Cancelled"} />
                </div>
                <p className="text-xs text-slate-500">{d.qualification} • {d.registration_no}</p>
                <div className="border-t border-slate-100 pt-3 text-xs text-slate-600 space-y-1">
                  <p><span className="font-medium text-slate-700">Branch:</span> {d.branch}</p>
                  <p><span className="font-medium text-slate-700">Schedule:</span> {d.schedule}</p>
                  <p><span className="font-medium text-slate-700">Fee:</span> ৳{d.consultation_fee.toLocaleString()}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <FormDialog
        open={openAdd}
        onOpenChange={setOpenAdd}
        title="Add New Doctor"
        description="Register a specialist physician to the MediFlow directory."
      >
        <form onSubmit={handleAdd} className="space-y-4">
          <div>
            <Label>Doctor Name</Label>
            <Input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Dr. Nadia Rahman"
              className="mt-1"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Specialization</Label>
              <Input
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label>Consultation Fee (BDT)</Label>
              <Input
                type="number"
                value={fee}
                onChange={(e) => setFee(e.target.value)}
                className="mt-1"
              />
            </div>
          </div>
          <div>
            <Label>Qualification</Label>
            <Input
              value={qualification}
              onChange={(e) => setQualification(e.target.value)}
              placeholder="MBBS, FCPS"
              className="mt-1"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpenAdd(false)}>
              Cancel
            </Button>
            <Button type="submit" className="bg-teal-600 text-white hover:bg-teal-700">
              Save Doctor
            </Button>
          </div>
        </form>
      </FormDialog>
    </div>
  );
};

export default DoctorsPage;
