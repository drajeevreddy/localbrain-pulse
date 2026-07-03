"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { BurnoutRing } from "@/components/dashboard/BurnoutRing";
import { StatCard } from "@/components/dashboard/StatCard";

interface Report {
  id: string;
  weekStart: string;
  burnoutRiskScore: number | null;
  burnoutRiskLevel: string | null;
  deepWorkScore: number | null;
  deepWorkPercent: number | null;
  totalCommits: number | null;
  totalPrs: number | null;
  totalReviews: number | null;
  commitQualityScore: number | null;
  aiSummary: string | null;
  aiCoachAdvice: string | null;
}

interface ReportSheetProps {
  report: Report | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ReportSheet({ report, open, onOpenChange }: ReportSheetProps) {
  if (!report) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Week of {report.weekStart}</SheetTitle>
          <SheetDescription>Your detailed health report</SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          <BurnoutRing
            score={report.burnoutRiskScore || 0}
            level={report.burnoutRiskLevel || "low"}
          />

          <div className="grid grid-cols-2 gap-4">
            <StatCard
              title="Deep Work"
              value={`${report.deepWorkPercent || 0}%`}
              description={`Score: ${report.deepWorkScore || 0}`}
            />
            <StatCard
              title="Commits"
              value={report.totalCommits || 0}
              description={`${report.totalPrs || 0} PRs`}
            />
          </div>

          <StatCard
            title="Commit Quality"
            value={report.commitQualityScore || 0}
            badge={report.commitQualityScore && report.commitQualityScore >= 70 ? "Good" : "Needs Work"}
            badgeVariant={report.commitQualityScore && report.commitQualityScore >= 70 ? "default" : "secondary"}
          />

          <Separator />

          {report.aiSummary && (
            <div>
              <h3 className="font-medium mb-2">AI Summary</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{report.aiSummary}</p>
            </div>
          )}

          {report.aiCoachAdvice && (
            <div>
              <h3 className="font-medium mb-2">Coach Advice</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{report.aiCoachAdvice}</p>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
