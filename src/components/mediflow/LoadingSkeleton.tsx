import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export const LoadingSkeleton: React.FC<{ rows?: number }> = ({ rows = 5 }) => {
  return (
    <div className="space-y-3 rounded-xl border border-slate-200/80 bg-white p-5">
      <Skeleton className="h-5 w-1/3" />
      <div className="space-y-2.5 pt-2">
        {Array.from({ length: rows }).map((_, i) => (
          <Skeleton key={i} className="h-10 w-full" />
        ))}
      </div>
    </div>
  );
};
