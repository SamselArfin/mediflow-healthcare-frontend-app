import React, { useMemo, useState } from "react";
import { PageHeader } from "@/components/mediflow/PageHeader";
import { SearchInput } from "@/components/mediflow/SearchInput";
import { FilterDropdown } from "@/components/mediflow/FilterDropdown";
import { ColumnDef, DataTable } from "@/components/mediflow/DataTable";
import { StatusBadge } from "@/components/mediflow/StatusBadge";

interface AuditLog {
  id: string;
  userName: string;
  action: "CREATE" | "UPDATE" | "APPROVE" | "DELETE";
  entityType: string;
  entityId: string;
  previousValue: string;
  newValue: string;
  timestamp: string;
}

const mockAuditLogs: AuditLog[] = [
  {
    id: "aud-1",
    userName: "Dr. Sarah Jenkins",
    action: "APPROVE",
    entityType: "MedicalReport",
    entityId: "RPT-2026-411",
    previousValue: "Pending Review",
    newValue: "Approved",
    timestamp: "2026-12-29 12:15:04",
  },
  {
    id: "aud-2",
    userName: "Reception Desk",
    action: "CREATE",
    entityType: "Appointment",
    entityId: "APT-9042",
    previousValue: "—",
    newValue: "Scheduled (02:15 PM)",
    timestamp: "2026-12-29 11:42:19",
  },
  {
    id: "aud-3",
    userName: "Accounts Admin",
    action: "UPDATE",
    entityType: "Invoice",
    entityId: "INV-2026-091",
    previousValue: "Pending",
    newValue: "Paid (৳3,400)",
    timestamp: "2026-12-29 10:08:55",
  },
];

const AuditLogsPage: React.FC = () => {
  const [search, setSearch] = useState("");
  const [entityFilter, setEntityFilter] = useState("ALL");

  const filtered = useMemo(() => {
    return mockAuditLogs.filter((log) => {
      const matchesSearch =
        log.userName.toLowerCase().includes(search.toLowerCase()) ||
        log.entityId.toLowerCase().includes(search.toLowerCase());
      const matchesEntity =
        entityFilter === "ALL" || log.entityType === entityFilter;
      return matchesSearch && matchesEntity;
    });
  }, [search, entityFilter]);

  const columns: ColumnDef<AuditLog>[] = [
    { header: "Timestamp", accessorKey: "timestamp" },
    { header: "User", accessorKey: "userName" },
    {
      header: "Action",
      cell: (l) => <StatusBadge status={l.action === "APPROVE" ? "Completed" : l.action === "DELETE" ? "Critical" : "Scheduled"} />,
    },
    {
      header: "Entity",
      cell: (l) => (
        <span>
          {l.entityType} <span className="font-mono text-xs text-slate-500">({l.entityId})</span>
        </span>
      ),
    },
    { header: "Previous", accessorKey: "previousValue" },
    { header: "New Value", accessorKey: "newValue" },
  ];

  return (
    <div>
      <PageHeader
        title="Audit Logs"
        description="Immutable activity trail of clinical, diagnostic, and financial operations."
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search user or entity ID..."
          className="w-full sm:w-80"
        />
        <FilterDropdown
          value={entityFilter}
          onChange={setEntityFilter}
          options={[
            { label: "All Entities", value: "ALL" },
            { label: "MedicalReport", value: "MedicalReport" },
            { label: "Appointment", value: "Appointment" },
            { label: "Invoice", value: "Invoice" },
          ]}
        />
      </div>

      <DataTable data={filtered} columns={columns} keyExtractor={(l) => l.id} />
    </div>
  );
};

export default AuditLogsPage;
