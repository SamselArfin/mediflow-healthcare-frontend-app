import React from "react";
import { LucideIcon, TrendingDown, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  trend?: "up" | "down" | "neutral";
  icon: LucideIcon;
  accentColor?: "teal" | "blue" | "amber" | "rose";
}

const accentStyles = {
  teal: "bg-teal-50 text-teal-600 border-teal-100",
  blue: "bg-sky-50 text-sky-600 border-sky-100",
  amber: "bg-amber-50 text-amber-600 border-amber-100",
  rose: "bg-rose-50 text-rose-600 border-rose-100",
};

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  trend = "neutral",
  icon: Icon,
  accentColor = "teal",
}) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs transition-colors hover:border-slate-300">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            {title}
          </p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">
            {value}
          </p>
        </div>
        <div
          className={cn(
            "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border",
            accentStyles[accentColor]
          )}
        >
          <Icon className="h-4 w-4" />
        </div>
      </div>
      {change && (
        <div className="mt-3 flex items-center gap-1.5 text-xs">
          {trend === "up" && (
            <span className="inline-flex items-center gap-0.5 font-medium text-emerald-600">
              <TrendingUp className="h-3.5 w-3.5" />
              {change}
            </span>
          )}
          {trend === "down" && (
            <span className="inline-flex items-center gap-0.5 font-medium text-rose-600">
              <TrendingDown className="h-3.5 w-3.5" />
              {change}
            </span>
          )}
          {trend === "neutral" && (
            <span className="font-medium text-slate-600">{change}</span>
          )}
          <span className="text-slate-400">vs last month</span>
        </div>
      )}
    </div>
  );
};
