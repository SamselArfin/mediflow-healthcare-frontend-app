import React, { useMemo, useState } from "react";
import { CheckCircle2, DollarSign, Clock } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/mediflow/PageHeader";
import { StatCard } from "@/components/mediflow/StatCard";
import { SearchInput } from "@/components/mediflow/SearchInput";
import { FilterDropdown } from "@/components/mediflow/FilterDropdown";
import { ColumnDef, DataTable } from "@/components/mediflow/DataTable";
import { StatusBadge } from "@/components/mediflow/StatusBadge";
import { mockInvoices } from "@/services/mockData";
import { Invoice } from "@/types/mediflow";
import { useGetInvoicesQuery } from "@/redux/features/billing/billingApi";

const BillingPage: React.FC = () => {
  useGetInvoicesQuery();
  const [invoices, setInvoices] = useState<Invoice[]>(mockInvoices);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const filtered = useMemo(() => {
    return invoices.filter((inv) => {
      const matchesSearch =
        inv.invoiceNumber.toLowerCase().includes(search.toLowerCase()) ||
        inv.patientName.toLowerCase().includes(search.toLowerCase());
      const matchesStatus =
        statusFilter === "ALL" || inv.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [invoices, search, statusFilter]);

  const markPaid = (id: string) => {
    setInvoices((prev) =>
      prev.map((inv) => (inv.id === id ? { ...inv, status: "Paid" } : inv))
    );
    toast.success("Invoice marked as Paid");
  };

  const columns: ColumnDef<Invoice>[] = [
    {
      header: "Invoice #",
      cell: (inv) => (
        <span className="font-mono text-xs font-medium text-slate-800">
          {inv.invoiceNumber}
        </span>
      ),
    },
    { header: "Patient", accessorKey: "patientName" },
    { header: "Service", accessorKey: "service" },
    {
      header: "Amount",
      cell: (inv) => (
        <span className="font-semibold text-slate-900">
          ${inv.amount.toFixed(2)}
        </span>
      ),
    },
    { header: "Method", accessorKey: "paymentMethod" },
    {
      header: "Status",
      cell: (inv) => <StatusBadge status={inv.status} />,
    },
    {
      header: "Action",
      className: "text-right",
      cell: (inv) =>
        inv.status !== "Paid" ? (
          <Button
            size="sm"
            variant="outline"
            onClick={() => markPaid(inv.id)}
            className="h-7 text-xs border-slate-200"
          >
            Mark Paid
          </Button>
        ) : (
          <span className="text-xs text-emerald-600 font-medium">Settled</span>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Billing & Invoices"
        description="Monitor diagnostic revenue, insurance claims, and pending patient balances."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          title="Monthly Revenue"
          value="$68,900"
          change="+11.2%"
          trend="up"
          icon={DollarSign}
          accentColor="teal"
        />
        <StatCard
          title="Settled Invoices"
          value="142"
          change="+8.4%"
          trend="up"
          icon={CheckCircle2}
          accentColor="blue"
        />
        <StatCard
          title="Pending / Overdue"
          value="$1,310"
          change="2 accounts"
          trend="neutral"
          icon={Clock}
          accentColor="amber"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search invoice # or patient..."
          className="w-full sm:w-80"
        />
        <FilterDropdown
          value={statusFilter}
          onChange={setStatusFilter}
          options={[
            { label: "All Statuses", value: "ALL" },
            { label: "Paid", value: "Paid" },
            { label: "Pending", value: "Pending" },
            { label: "Overdue", value: "Overdue" },
          ]}
        />
      </div>

      <DataTable
        data={filtered}
        columns={columns}
        keyExtractor={(inv) => inv.id}
      />
    </div>
  );
};

export default BillingPage;
