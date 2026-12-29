import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Play,
  RotateCcw,
  SkipForward,
  Users,
  Volume2,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/mediflow/PageHeader";
import { StatCard } from "@/components/mediflow/StatCard";
import { StatusBadge } from "@/components/mediflow/StatusBadge";

type QueueStatus = "WAITING" | "CALLED" | "IN_PROGRESS" | "COMPLETED" | "SKIPPED";

interface QueueEntry {
  id: string;
  serial: number;
  patientName: string;
  mrn: string;
  appointmentTime: string;
  waitMinutes: number;
  status: QueueStatus;
}

const initialQueue: QueueEntry[] = [
  { id: "q-1", serial: 101, patientName: "Eleanor Vance", mrn: "MF-10421", appointmentTime: "09:30 AM", waitMinutes: 0, status: "COMPLETED" },
  { id: "q-2", serial: 102, patientName: "Marcus Sterling", mrn: "MF-10422", appointmentTime: "10:00 AM", waitMinutes: 12, status: "IN_PROGRESS" },
  { id: "q-3", serial: 103, patientName: "Liam O'Connor", mrn: "MF-10424", appointmentTime: "10:30 AM", waitMinutes: 18, status: "CALLED" },
  { id: "q-4", serial: 104, patientName: "Amara Patel", mrn: "MF-10425", appointmentTime: "11:00 AM", waitMinutes: 25, status: "WAITING" },
  { id: "q-5", serial: 105, patientName: "Daniel Kim", mrn: "MF-10426", appointmentTime: "11:30 AM", waitMinutes: 32, status: "WAITING" },
];

const QueuePage: React.FC = () => {
  const [queue, setQueue] = useState<QueueEntry[]>(initialQueue);
  const [patientView, setPatientView] = useState(false);

  const currentServing =
    queue.find((q) => q.status === "IN_PROGRESS")?.serial ??
    queue.find((q) => q.status === "CALLED")?.serial ??
    102;
  const waitingCount = queue.filter((q) => q.status === "WAITING" || q.status === "CALLED").length;
  const completedCount = queue.filter((q) => q.status === "COMPLETED").length;

  const updateStatus = (id: string, status: QueueStatus, label: string) => {
    setQueue((prev) => prev.map((q) => (q.id === id ? { ...q, status } : q)));
    toast.success(label);
  };

  const callNext = () => {
    const next = queue.find((q) => q.status === "WAITING");
    if (!next) {
      toast.info("No waiting patients in queue.");
      return;
    }
    updateStatus(next.id, "CALLED", `Called Serial #${next.serial} (${next.patientName})`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Live Patient Queue"
        description="Dr. Sarah Jenkins • Cardiology • Dhaka Central Diagnostic"
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={() => setPatientView((v) => !v)}
              className="border-slate-200 bg-white"
            >
              {patientView ? "Staff Controls" : "Patient Display"}
            </Button>
            {!patientView && (
              <Button onClick={callNext} className="bg-teal-600 text-white hover:bg-teal-700">
                <Volume2 className="mr-1.5 h-4 w-4" />
                Call Next Patient
              </Button>
            )}
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard title="Currently Serving" value={`#${currentServing}`} icon={Volume2} accentColor="teal" />
        <StatCard title="Waiting Patients" value={waitingCount} icon={Users} accentColor="amber" />
        <StatCard title="Completed Today" value={completedCount} icon={CheckCircle2} accentColor="blue" />
      </div>

      {patientView ? (
        <Card className="rounded-xl border-slate-200 bg-white shadow-xs">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-slate-900">
              Patient Queue Tracker (Live Display)
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-6 text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                Now Serving Serial
              </p>
              <p className="mt-2 text-5xl font-bold text-teal-900 tabular-nums">
                #{currentServing}
              </p>
              <p className="mt-2 text-sm text-teal-700">Room 204 • Cardiology</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Your Serial Number</span>
                <span className="font-semibold text-slate-900">#104</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Patients Ahead</span>
                <span className="font-semibold text-slate-900">{Math.max(0, waitingCount - 1)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Estimated Wait</span>
                <span className="font-semibold text-teal-700">~15 mins</span>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="rounded-xl border-slate-200 bg-white shadow-2xs">
          <CardContent className="divide-y divide-slate-100 p-0">
            {queue.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 font-mono text-sm font-bold text-slate-800">
                    #{item.serial}
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{item.patientName}</p>
                    <p className="text-xs text-slate-500">
                      {item.mrn} • {item.appointmentTime} •{" "}
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {item.waitMinutes}m wait
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={item.status} />
                  {item.status === "CALLED" && (
                    <Button
                      size="sm"
                      onClick={() => updateStatus(item.id, "IN_PROGRESS", `Started consultation for #${item.serial}`)}
                      className="h-7 bg-teal-600 text-xs text-white hover:bg-teal-700"
                    >
                      <Play className="mr-1 h-3 w-3" /> Start
                    </Button>
                  )}
                  {item.status === "IN_PROGRESS" && (
                    <Button
                      size="sm"
                      onClick={() => updateStatus(item.id, "COMPLETED", `Completed consultation for #${item.serial}`)}
                      className="h-7 bg-emerald-600 text-xs text-white hover:bg-emerald-700"
                    >
                      <CheckCircle2 className="mr-1 h-3 w-3" /> Complete
                    </Button>
                  )}
                  {(item.status === "WAITING" || item.status === "CALLED") && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateStatus(item.id, "SKIPPED", `Skipped #${item.serial}`)}
                      className="h-7 text-xs border-slate-200"
                    >
                      <SkipForward className="mr-1 h-3 w-3" /> Skip
                    </Button>
                  )}
                  {item.status === "SKIPPED" && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateStatus(item.id, "CALLED", `Recalled #${item.serial}`)}
                      className="h-7 text-xs border-slate-200"
                    >
                      <RotateCcw className="mr-1 h-3 w-3" /> Recall
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default QueuePage;
