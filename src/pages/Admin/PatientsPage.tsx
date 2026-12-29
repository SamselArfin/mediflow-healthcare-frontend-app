import React, { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PageHeader } from "@/components/mediflow/PageHeader";
import { SearchInput } from "@/components/mediflow/SearchInput";
import { FilterDropdown } from "@/components/mediflow/FilterDropdown";
import { ColumnDef, DataTable } from "@/components/mediflow/DataTable";
import { StatusBadge } from "@/components/mediflow/StatusBadge";
import { Pagination } from "@/components/mediflow/Pagination";
import { FormDialog } from "@/components/mediflow/FormDialog";
import { ConfirmDialog } from "@/components/mediflow/ConfirmDialog";
import { mockPatients } from "@/services/mockData";
import { Patient } from "@/types/mediflow";
import {
  useCreatePatientMutation,
  useDeletePatientMutation,
  useGetPatientsQuery,
} from "@/redux/features/patients/patientApi";

const patientSchema = z.object({
  name: z.string().min(2, "Full name is required"),
  age: z.coerce.number().min(1).max(120),
  gender: z.enum(["Male", "Female", "Other"]),
  phone: z.string().min(6, "Phone is required"),
  email: z.string().email("Valid email required"),
  bloodGroup: z.string().min(1, "Blood group is required"),
  assignedDoctor: z.string().min(2, "Assigned doctor is required"),
});

type PatientFormValues = z.infer<typeof patientSchema>;

const PAGE_SIZE = 5;

const PatientsPage: React.FC = () => {
  const { data: apiPatients } = useGetPatientsQuery();
  const [createPatient] = useCreatePatientMutation();
  const [deletePatientApi] = useDeletePatientMutation();

  const [localPatients, setLocalPatients] = useState<Patient[]>(mockPatients);
  const patients: Patient[] =
    apiPatients && apiPatients.length > 0
      ? apiPatients.map((p) => ({
          id: String(p.id),
          mrn: `MF-${p.id}`,
          name: p.name,
          age: 35,
          gender: (p.gender as "Male" | "Female" | "Other") ?? "Other",
          phone: p.phone,
          email: p.email,
          bloodGroup: p.blood_group ?? "O+",
          assignedDoctor: "Dr. Sarah Jenkins",
          lastVisit: p.created_at?.slice(0, 10) ?? "2026-12-29",
          status: "Active",
        }))
      : localPatients;
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [page, setPage] = useState(1);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Patient | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<PatientFormValues>({
    resolver: zodResolver(patientSchema),
    defaultValues: {
      gender: "Female",
      bloodGroup: "O+",
      assignedDoctor: "Dr. Sarah Jenkins",
    },
  });

  const filtered = useMemo(() => {
    return patients.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.mrn.toLowerCase().includes(search.toLowerCase()) ||
        p.assignedDoctor.toLowerCase().includes(search.toLowerCase());
      const matchesStatus =
        statusFilter === "ALL" || p.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [patients, search, statusFilter]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const onSubmit = async (values: PatientFormValues) => {
    const newPatient: Patient = {
      id: `pat-${Date.now()}`,
      mrn: `MF-${Math.floor(10500 + Math.random() * 900)}`,
      name: values.name,
      age: values.age,
      gender: values.gender,
      phone: values.phone,
      email: values.email,
      bloodGroup: values.bloodGroup,
      assignedDoctor: values.assignedDoctor,
      lastVisit: new Date().toISOString().slice(0, 10),
      status: "Active",
    };
    try {
      await createPatient({
        name: values.name,
        gender: values.gender,
        blood_group: values.bloodGroup,
        phone: values.phone,
        email: values.email,
      }).unwrap();
    } catch {
      setLocalPatients((prev) => [newPatient, ...prev]);
    }
    toast.success(`Patient ${values.name} registered (${newPatient.mrn})`);
    reset();
    setIsAddOpen(false);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deletePatientApi(deleteTarget.id).unwrap();
    } catch {
      setLocalPatients((prev) => prev.filter((p) => p.id !== deleteTarget.id));
    }
    toast.success(`Removed ${deleteTarget.name} from directory`);
    setDeleteTarget(null);
  };

  const columns: ColumnDef<Patient>[] = [
    {
      header: "MRN",
      cell: (p) => (
        <span className="font-mono text-xs font-medium text-teal-700">
          {p.mrn}
        </span>
      ),
    },
    {
      header: "Patient",
      cell: (p) => (
        <div>
          <p className="font-medium text-slate-900">{p.name}</p>
          <p className="text-xs text-slate-500">
            {p.age} yrs • {p.gender} • {p.bloodGroup}
          </p>
        </div>
      ),
    },
    { header: "Assigned Doctor", accessorKey: "assignedDoctor" },
    { header: "Last Visit", accessorKey: "lastVisit" },
    {
      header: "Status",
      cell: (p) => <StatusBadge status={p.status} />,
    },
    {
      header: "Actions",
      className: "text-right",
      cell: (p) => (
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setDeleteTarget(p)}
          className="h-8 w-8 text-slate-400 hover:text-rose-600"
          aria-label={`Delete ${p.name}`}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Patient Directory"
        description="Manage patient records, medical record numbers (MRN), and care assignments."
        actions={
          <Button
            onClick={() => setIsAddOpen(true)}
            className="bg-teal-600 text-white hover:bg-teal-700"
          >
            <Plus className="mr-1.5 h-4 w-4" />
            Register Patient
          </Button>
        }
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={search}
          onChange={(val) => {
            setSearch(val);
            setPage(1);
          }}
          placeholder="Search by name, MRN, or doctor..."
          className="w-full sm:w-80"
        />
        <FilterDropdown
          value={statusFilter}
          onChange={(val) => {
            setStatusFilter(val);
            setPage(1);
          }}
          options={[
            { label: "All Statuses", value: "ALL" },
            { label: "Active", value: "Active" },
            { label: "Critical", value: "Critical" },
            { label: "Pending", value: "Pending" },
            { label: "Discharged", value: "Discharged" },
          ]}
        />
      </div>

      <DataTable
        data={paginated}
        columns={columns}
        keyExtractor={(p) => p.id}
      />

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
        totalItems={filtered.length}
        pageSize={PAGE_SIZE}
      />

      <FormDialog
        open={isAddOpen}
        onOpenChange={setIsAddOpen}
        title="Register New Patient"
        description="Enter patient demographics and primary physician assignment."
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <Label>Full Name</Label>
              <Input {...register("name")} placeholder="e.g. Clara Oswald" className="mt-1" />
              {errors.name && (
                <p className="mt-1 text-xs text-rose-600">{errors.name.message}</p>
              )}
            </div>
            <div>
              <Label>Age</Label>
              <Input type="number" {...register("age")} placeholder="34" className="mt-1" />
            </div>
            <div>
              <Label>Gender</Label>
              <Select
                defaultValue="Female"
                onValueChange={(v) => setValue("gender", v as "Male" | "Female" | "Other")}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Female">Female</SelectItem>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Phone</Label>
              <Input {...register("phone")} placeholder="+1 (555) 010-2030" className="mt-1" />
            </div>
            <div>
              <Label>Blood Group</Label>
              <Input {...register("bloodGroup")} placeholder="O+" className="mt-1" />
            </div>
            <div className="col-span-2">
              <Label>Email</Label>
              <Input {...register("email")} placeholder="patient@example.com" className="mt-1" />
            </div>
            <div className="col-span-2">
              <Label>Assigned Doctor</Label>
              <Input {...register("assignedDoctor")} className="mt-1" />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" className="bg-teal-600 text-white hover:bg-teal-700">
              Save Patient
            </Button>
          </div>
        </form>
      </FormDialog>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Remove Patient Record"
        description={`Are you sure you want to remove ${deleteTarget?.name} (${deleteTarget?.mrn})? This action cannot be undone.`}
        confirmLabel="Remove"
        variant="danger"
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default PatientsPage;
