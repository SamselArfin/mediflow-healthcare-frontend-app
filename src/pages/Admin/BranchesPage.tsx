import React, { useMemo, useState } from "react";
import { Building2, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageHeader } from "@/components/mediflow/PageHeader";
import { SearchInput } from "@/components/mediflow/SearchInput";
import { FilterDropdown } from "@/components/mediflow/FilterDropdown";
import { ColumnDef, DataTable } from "@/components/mediflow/DataTable";
import { StatusBadge } from "@/components/mediflow/StatusBadge";
import { FormDialog } from "@/components/mediflow/FormDialog";
import {
  useCreateBranchMutation,
  useGetBranchesQuery,
  useUpdateBranchMutation,
} from "@/redux/features/branches/branchApi";

interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  is_active: boolean;
}

const initialBranches: Branch[] = [
  {
    id: "br-1",
    name: "Dhaka Central Diagnostic",
    address: "House 14, Road 6, Dhanmondi, Dhaka",
    phone: "+880 1711-000111",
    email: "dhaka@mediflow.health",
    is_active: true,
  },
  {
    id: "br-2",
    name: "Banani Specialist Hub",
    address: "Plot 22, Kemal Ataturk Ave, Banani, Dhaka",
    phone: "+880 1711-000222",
    email: "banani@mediflow.health",
    is_active: true,
  },
  {
    id: "br-3",
    name: "Chattogram Metro Lab",
    address: "98 O.R. Nizam Road, Chattogram",
    phone: "+880 1711-000333",
    email: "ctg@mediflow.health",
    is_active: false,
  },
];

const BranchesPage: React.FC = () => {
  const { data: apiBranches } = useGetBranchesQuery();
  const [createBranch] = useCreateBranchMutation();
  const [updateBranch] = useUpdateBranchMutation();
  const [localBranches, setLocalBranches] = useState<Branch[]>(initialBranches);
  const branches: Branch[] =
    apiBranches && apiBranches.length > 0
      ? apiBranches.map((b) => ({
          id: String(b.id),
          name: b.name,
          address: b.address,
          phone: b.phone,
          email: b.email,
          is_active: b.is_active,
        }))
      : localBranches;
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [openAdd, setOpenAdd] = useState(false);

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const filtered = useMemo(() => {
    return branches.filter((b) => {
      const matchesSearch =
        b.name.toLowerCase().includes(search.toLowerCase()) ||
        b.address.toLowerCase().includes(search.toLowerCase());
      const matchesStatus =
        statusFilter === "ALL" ||
        (statusFilter === "ACTIVE" && b.is_active) ||
        (statusFilter === "INACTIVE" && !b.is_active);
      return matchesSearch && matchesStatus;
    });
  }, [branches, search, statusFilter]);

  const toggleStatus = async (id: string) => {
    const target = branches.find((b) => b.id === id);
    try {
      await updateBranch({ id, data: { is_active: !target?.is_active } }).unwrap();
    } catch {
      setLocalBranches((prev) =>
        prev.map((b) => (b.id === id ? { ...b, is_active: !b.is_active } : b))
      );
    }
    toast.success("Branch status updated");
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      await createBranch({ name, address, phone, email, is_active: true }).unwrap();
    } catch {
      setLocalBranches((prev) => [
        {
          id: `br-${Date.now()}`,
          name,
          address,
          phone,
          email,
          is_active: true,
        },
        ...prev,
      ]);
    }
    toast.success(`Added branch: ${name}`);
    setName("");
    setAddress("");
    setPhone("");
    setEmail("");
    setOpenAdd(false);
  };

  const columns: ColumnDef<Branch>[] = [
    {
      header: "Branch",
      cell: (b) => (
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
            <Building2 className="h-4 w-4" />
          </div>
          <div>
            <p className="font-medium text-slate-900">{b.name}</p>
            <p className="text-xs text-slate-500">{b.address}</p>
          </div>
        </div>
      ),
    },
    { header: "Phone", accessorKey: "phone" },
    { header: "Email", accessorKey: "email" },
    {
      header: "Status",
      cell: (b) => (
        <StatusBadge status={b.is_active ? "Active" : "Cancelled"} />
      ),
    },
    {
      header: "Action",
      className: "text-right",
      cell: (b) => (
        <Button
          size="sm"
          variant="outline"
          onClick={() => toggleStatus(b.id)}
          className="h-7 text-xs border-slate-200"
        >
          {b.is_active ? "Deactivate" : "Activate"}
        </Button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Branch Management"
        description="Manage diagnostic centers, clinic locations, and operational status."
        actions={
          <Button
            onClick={() => setOpenAdd(true)}
            className="bg-teal-600 text-white hover:bg-teal-700"
          >
            <Plus className="mr-1.5 h-4 w-4" />
            Add Branch
          </Button>
        }
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search branch name or address..."
          className="w-full sm:w-80"
        />
        <FilterDropdown
          value={statusFilter}
          onChange={setStatusFilter}
          options={[
            { label: "All Branches", value: "ALL" },
            { label: "Active", value: "ACTIVE" },
            { label: "Inactive", value: "INACTIVE" },
          ]}
        />
      </div>

      <DataTable
        data={filtered}
        columns={columns}
        keyExtractor={(b) => b.id}
      />

      <FormDialog
        open={openAdd}
        onOpenChange={setOpenAdd}
        title="Add New Branch"
        description="Register a new MediFlow diagnostic or clinic branch."
      >
        <form onSubmit={handleAdd} className="space-y-4">
          <div>
            <Label>Branch Name</Label>
            <Input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Uttara Diagnostic Hub"
              className="mt-1"
            />
          </div>
          <div>
            <Label>Address</Label>
            <Input
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Sector 7, Uttara, Dhaka"
              className="mt-1"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Phone</Label>
              <Input
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+880 1711-000444"
                className="mt-1"
              />
            </div>
            <div>
              <Label>Email</Label>
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="uttara@mediflow.health"
                className="mt-1"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpenAdd(false)}>
              Cancel
            </Button>
            <Button type="submit" className="bg-teal-600 text-white hover:bg-teal-700">
              Save Branch
            </Button>
          </div>
        </form>
      </FormDialog>
    </div>
  );
};

export default BranchesPage;
