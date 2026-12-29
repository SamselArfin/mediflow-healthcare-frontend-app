import React, { useMemo, useState } from "react";
import { Check, FileText, Printer, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/mediflow/PageHeader";
import { SearchInput } from "@/components/mediflow/SearchInput";
import { FilterDropdown } from "@/components/mediflow/FilterDropdown";
import { ColumnDef, DataTable } from "@/components/mediflow/DataTable";
import { StatusBadge } from "@/components/mediflow/StatusBadge";
import { FormDialog } from "@/components/mediflow/FormDialog";

type ReportStatus = "Draft" | "Pending Review" | "Approved" | "Rejected";

interface MedicalReport {
  id: string;
  reportNo: string;
  patientName: string;
  testName: string;
  reviewer: string;
  date: string;
  summary: string;
  status: ReportStatus;
}

const initialReports: MedicalReport[] = [
  {
    id: "rep-1",
    reportNo: "RPT-2026-411",
    patientName: "Eleanor Vance",
    testName: "Complete Blood Count (CBC)",
    reviewer: "Dr. Sarah Jenkins",
    date: "2026-12-29",
    summary: "Hemoglobin 13.4 g/dL, WBC 6.8 x10^9/L. All parameters within normal reference range.",
    status: "Approved",
  },
  {
    id: "rep-2",
    reportNo: "RPT-2026-412",
    patientName: "Marcus Sterling",
    testName: "Comprehensive Metabolic Panel (CMP)",
    reviewer: "Dr. Aris Thorne",
    date: "2026-12-29",
    summary: "Elevated fasting glucose (148 mg/dL). Recommend clinical correlation.",
    status: "Pending Review",
  },
  {
    id: "rep-3",
    reportNo: "RPT-2026-413",
    patientName: "Liam O'Connor",
    testName: "Chest X-Ray (PA & Lateral)",
    reviewer: "Dr. Elena Rostova",
    date: "2026-12-28",
    summary: "Clear lung fields, normal cardiomediastinal silhouette.",
    status: "Draft",
  },
];

const ReportsPage: React.FC = () => {
  const [reports, setReports] = useState<MedicalReport[]>(initialReports);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [preview, setPreview] = useState<MedicalReport | null>(null);

  const filtered = useMemo(() => {
    return reports.filter((r) => {
      const matchesSearch =
        r.reportNo.toLowerCase().includes(search.toLowerCase()) ||
        r.patientName.toLowerCase().includes(search.toLowerCase()) ||
        r.testName.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "ALL" || r.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [reports, search, statusFilter]);

  const updateStatus = (id: string, status: ReportStatus) => {
    setReports((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    toast.success(`Report marked as ${status}`);
  };

  const columns: ColumnDef<MedicalReport>[] = [
    {
      header: "Report #",
      cell: (r) => <span className="font-mono text-xs font-medium text-teal-700">{r.reportNo}</span>,
    },
    { header: "Patient", accessorKey: "patientName" },
    { header: "Diagnostic Test", accessorKey: "testName" },
    { header: "Reviewer", accessorKey: "reviewer" },
    { header: "Status", cell: (r) => <StatusBadge status={r.status} /> },
    {
      header: "Actions",
      className: "text-right",
      cell: (r) => (
        <div className="flex justify-end gap-1.5">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setPreview(r)}
            className="h-7 text-xs border-slate-200"
          >
            <FileText className="mr-1 h-3 w-3" /> Preview
          </Button>
          {r.status === "Pending Review" && (
            <>
              <Button
                size="sm"
                onClick={() => updateStatus(r.id, "Approved")}
                className="h-7 bg-emerald-600 text-xs text-white hover:bg-emerald-700"
              >
                <Check className="mr-1 h-3 w-3" /> Approve
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => updateStatus(r.id, "Rejected")}
                className="h-7 text-xs text-rose-600 hover:text-rose-700"
              >
                <X className="h-3 w-3" />
              </Button>
            </>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Medical Reports"
        description="Review, approve, and print diagnostic laboratory reports."
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search report #, patient, or test..."
          className="w-full sm:w-80"
        />
        <FilterDropdown
          value={statusFilter}
          onChange={setStatusFilter}
          options={[
            { label: "All Reports", value: "ALL" },
            { label: "Draft", value: "Draft" },
            { label: "Pending Review", value: "Pending Review" },
            { label: "Approved", value: "Approved" },
            { label: "Rejected", value: "Rejected" },
          ]}
        />
      </div>

      <DataTable data={filtered} columns={columns} keyExtractor={(r) => r.id} />

      <FormDialog
        open={Boolean(preview)}
        onOpenChange={(open) => !open && setPreview(null)}
        title={preview ? `Report ${preview.reportNo}` : "Report Preview"}
        description={preview ? `${preview.patientName} • ${preview.testName}` : ""}
      >
        {preview && (
          <div className="space-y-4">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 space-y-2">
              <div className="flex justify-between text-xs text-slate-500">
                <span>Date: {preview.date}</span>
                <span>Reviewer: {preview.reviewer}</span>
              </div>
              <p className="font-medium text-slate-900">Clinical Findings:</p>
              <p>{preview.summary}</p>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setPreview(null)}>
                Close
              </Button>
              {preview.status === "Approved" && (
                <Button
                  onClick={() => {
                    toast.success("Preparing printable PDF...");
                    window.print();
                  }}
                  className="bg-teal-600 text-white hover:bg-teal-700"
                >
                  <Printer className="mr-1.5 h-4 w-4" /> Print Report
                </Button>
              )}
            </div>
          </div>
        )}
      </FormDialog>
    </div>
  );
};

export default ReportsPage;
