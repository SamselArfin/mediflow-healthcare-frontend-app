import React, { useMemo, useState } from "react";
import { Plus } from "lucide-react";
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
import { mockLabOrders } from "@/services/mockData";
import { LabOrder, LabOrderStatus } from "@/types/mediflow";
import { useGetLabOrdersQuery } from "@/redux/features/lab/labApi";

const DiagnosticsPage: React.FC = () => {
  useGetLabOrdersQuery();
  const [orders, setOrders] = useState<LabOrder[]>(mockLabOrders);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [openNew, setOpenNew] = useState(false);
  const [patientName, setPatientName] = useState("");
  const [testName, setTestName] = useState("");

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const matchesSearch =
        o.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
        o.patientName.toLowerCase().includes(search.toLowerCase()) ||
        o.testName.toLowerCase().includes(search.toLowerCase());
      const matchesCat =
        categoryFilter === "ALL" || o.category === categoryFilter;
      return matchesSearch && matchesCat;
    });
  }, [orders, search, categoryFilter]);

  const advanceStatus = (id: string, nextStatus: LabOrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: nextStatus } : o))
    );
    toast.success(`Lab order updated to ${nextStatus}`);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !testName.trim()) return;
    const newOrder: LabOrder = {
      id: `lab-${Date.now()}`,
      orderNumber: `LAB-${Math.floor(8830 + Math.random() * 100)}`,
      patientName,
      testName,
      category: "Biochemistry",
      orderedBy: "Dr. Sarah Jenkins",
      orderedAt: "2026-12-29 12:40",
      turnaroundTime: "4 hrs",
      status: "Pending",
    };
    setOrders((prev) => [newOrder, ...prev]);
    toast.success(`Created lab order ${newOrder.orderNumber}`);
    setPatientName("");
    setTestName("");
    setOpenNew(false);
  };

  const columns: ColumnDef<LabOrder>[] = [
    {
      header: "Order #",
      cell: (o) => (
        <span className="font-mono text-xs font-medium text-sky-700">
          {o.orderNumber}
        </span>
      ),
    },
    {
      header: "Test & Category",
      cell: (o) => (
        <div>
          <p className="font-medium text-slate-900">{o.testName}</p>
          <p className="text-xs text-slate-500">{o.category}</p>
        </div>
      ),
    },
    { header: "Patient", accessorKey: "patientName" },
    { header: "Ordered By", accessorKey: "orderedBy" },
    { header: "TAT", accessorKey: "turnaroundTime" },
    {
      header: "Status",
      cell: (o) => <StatusBadge status={o.status} />,
    },
    {
      header: "Action",
      className: "text-right",
      cell: (o) =>
        o.status !== "Completed" ? (
          <Button
            size="sm"
            variant="outline"
            onClick={() => advanceStatus(o.id, "Completed")}
            className="h-7 text-xs border-slate-200"
          >
            Mark Complete
          </Button>
        ) : (
          <span className="text-xs text-slate-400">Finalized</span>
        ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Lab & Diagnostics"
        description="Track specimen collection, diagnostic processing, and turnaround times."
        actions={
          <Button
            onClick={() => setOpenNew(true)}
            className="bg-teal-600 text-white hover:bg-teal-700"
          >
            <Plus className="mr-1.5 h-4 w-4" />
            New Lab Order
          </Button>
        }
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search order #, patient, or test..."
          className="w-full sm:w-80"
        />
        <FilterDropdown
          value={categoryFilter}
          onChange={setCategoryFilter}
          options={[
            { label: "All Categories", value: "ALL" },
            { label: "Biochemistry", value: "Biochemistry" },
            { label: "Hematology", value: "Hematology" },
            { label: "Radiology", value: "Radiology" },
            { label: "Microbiology", value: "Microbiology" },
          ]}
        />
      </div>

      <DataTable
        data={filtered}
        columns={columns}
        keyExtractor={(o) => o.id}
      />

      <FormDialog
        open={openNew}
        onOpenChange={setOpenNew}
        title="Create Lab Order"
        description="Request a new diagnostic panel or imaging study."
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <Label>Patient Name</Label>
            <Input
              required
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder="e.g. Marcus Sterling"
              className="mt-1"
            />
          </div>
          <div>
            <Label>Test Name</Label>
            <Input
              required
              value={testName}
              onChange={(e) => setTestName(e.target.value)}
              placeholder="e.g. Thyroid Function Panel (TSH)"
              className="mt-1"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpenNew(false)}>
              Cancel
            </Button>
            <Button type="submit" className="bg-teal-600 text-white hover:bg-teal-700">
              Submit Order
            </Button>
          </div>
        </form>
      </FormDialog>
    </div>
  );
};

export default DiagnosticsPage;
