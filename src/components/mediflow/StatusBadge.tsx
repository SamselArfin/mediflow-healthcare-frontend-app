import React from "react";
import { cn } from "@/lib/utils";

const statusStyles: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Paid: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Scheduled: "bg-sky-50 text-sky-700 border-sky-200",
  "In Progress": "bg-sky-50 text-sky-700 border-sky-200",
  Processing: "bg-sky-50 text-sky-700 border-sky-200",
  "Sample Collected": "bg-teal-50 text-teal-700 border-teal-200",
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  Discharged: "bg-slate-100 text-slate-700 border-slate-200",
  Critical: "bg-rose-50 text-rose-700 border-rose-200",
  Urgent: "bg-rose-50 text-rose-700 border-rose-200",
  Overdue: "bg-rose-50 text-rose-700 border-rose-200",
  Cancelled: "bg-slate-100 text-slate-500 border-slate-200",
  Refunded: "bg-slate-100 text-slate-600 border-slate-200",
};

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  className,
}) => {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
        statusStyles[status] ?? "bg-slate-100 text-slate-700 border-slate-200",
        className
      )}
    >
      {status}
    </span>
  );
};
