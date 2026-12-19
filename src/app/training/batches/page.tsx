"use client";

import { toast } from "sonner";
import { GovShell } from "@/components/layout/GovShell";
import { Badge, Button, Card, PageHeader } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import { MOCK_TRAINING_COURSES } from "@/data/mock/training";

export default function TrainingBatchesPage() {
  const locale = usePortalStore((s) => s.locale);
  const trainingBatches = usePortalStore((s) => s.trainingBatches);
  const updateBatchAttendance = usePortalStore((s) => s.updateBatchAttendance);
  const dict = getDictionary(locale);

  return (
    <GovShell mode="training">
      <PageHeader title={dict.nav.batches} />
      <div className="space-y-4">
        {trainingBatches.map((b) => {
          const course = MOCK_TRAINING_COURSES.find((c) => c.code === b.courseCode);
          return (
            <Card key={b.id} className="p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#112169]">{b.batchCode}</span>
                    <Badge variant={b.status === "ongoing" ? "green" : b.status === "extended" ? "amber" : "blue"}>
                      {b.status.toUpperCase()}
                    </Badge>
                  </div>
                  <h3 className="mt-1 text-sm font-bold text-slate-900">{tField(course?.name, locale)}</h3>
                  <p className="text-xs text-slate-600">{tField(b.venue, locale)} • {b.trainerName}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {locale === "hi" ? "नामांकित:" : "Enrolled:"} {b.enrolledCount}/{b.capacity} • {locale === "hi" ? "औसत उपस्थिति:" : "Avg Attendance:"} {b.attendanceAvgPct}%
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      updateBatchAttendance(b.id, Math.min(100, b.attendanceAvgPct + 2), "ongoing");
                      toast.success(locale === "hi" ? "उपस्थिति अद्यतन की गई।" : "Attendance updated.");
                    }}
                  >
                    +2% {locale === "hi" ? "उपस्थिति" : "Attendance"}
                  </Button>
                  <Button
                    size="sm"
                    variant="success"
                    onClick={() => {
                      updateBatchAttendance(b.id, b.attendanceAvgPct, "completed");
                      toast.success(locale === "hi" ? "बैच पूर्ण चिह्नित।" : "Batch marked completed.");
                    }}
                  >
                    {locale === "hi" ? "पूर्ण चिह्नित करें" : "Mark Completed"}
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </GovShell>
  );
}
