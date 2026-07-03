"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ReportSheet } from "@/components/reports/ReportSheet";
import { Eye, ExternalLink } from "lucide-react";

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

export default function ReportsPage() {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    fetchReports();
  }, []);

  async function fetchReports() {
    try {
      const res = await fetch("/api/reports/list");
      if (res.ok) {
        const data = await res.json();
        setReports(data);
      }
    } catch (error) {
      console.error("Failed to fetch reports:", error);
    } finally {
      setLoading(false);
    }
  }

  function getBurnoutBadge(level: string | null) {
    if (!level) return <Badge variant="secondary">Unknown</Badge>;
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      low: "default",
      medium: "secondary",
      high: "destructive",
      critical: "destructive",
    };
    return <Badge variant={variants[level] || "secondary"}>{level}</Badge>;
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">Reports</h1>
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-muted animate-pulse rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Reports</h1>

      {reports.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No reports yet. Sync your GitHub to generate your first report.</p>
        </div>
      ) : (
        <div className="border rounded-lg">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="text-left p-3 text-sm font-medium">Week</th>
                <th className="text-left p-3 text-sm font-medium">Commits</th>
                <th className="text-left p-3 text-sm font-medium">Burnout Risk</th>
                <th className="text-left p-3 text-sm font-medium">Deep Work</th>
                <th className="text-left p-3 text-sm font-medium">Quality</th>
                <th className="text-right p-3 text-sm font-medium">View</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => (
                <tr key={report.id} className="border-b last:border-0 hover:bg-muted/50">
                  <td className="p-3 text-sm">{report.weekStart}</td>
                  <td className="p-3 text-sm">{report.totalCommits || 0}</td>
                  <td className="p-3">{getBurnoutBadge(report.burnoutRiskLevel)}</td>
                  <td className="p-3 text-sm">{report.deepWorkPercent || 0}%</td>
                  <td className="p-3 text-sm">{report.commitQualityScore || 0}</td>
                  <td className="p-3 text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSelectedReport(report);
                        setSheetOpen(true);
                      }}
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ReportSheet report={selectedReport} open={sheetOpen} onOpenChange={setSheetOpen} />
    </div>
  );
}
