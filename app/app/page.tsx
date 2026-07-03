"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BurnoutRing } from "@/components/dashboard/BurnoutRing";
import { StatCard } from "@/components/dashboard/StatCard";
import { WeeklyChart } from "@/components/dashboard/WeeklyChart";
import { ShareCard } from "@/components/share/ShareCard";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Share2, RefreshCw, Lightbulb, Sparkles } from "lucide-react";

interface Report {
  id: string;
  weekStart: string;
  burnoutRiskScore: number;
  burnoutRiskLevel: string;
  deepWorkScore: number;
  deepWorkPercent: number;
  totalCommits: number;
  totalPrs: number;
  totalReviews: number;
  commitQualityScore: number;
  peakHour: number;
  weekendCommits: number;
  lateNightCommits: number;
  aiSummary: string;
  aiCoachAdvice: string;
  topLanguages: Array<{ lang: string; percent: number }>;
}

export default function DashboardPage() {
  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [regenerating, setRegenerating] = useState(false);

  useEffect(() => {
    fetchReport();
  }, []);

  async function fetchReport() {
    try {
      const now = new Date();
      const monday = new Date(now);
      monday.setDate(now.getDate() - now.getDay() + 1);
      const weekStart = monday.toISOString().split("T")[0];

      const res = await fetch(`/api/reports/${weekStart}`);
      if (res.ok) {
        const data = await res.json();
        setReport(data);
      }
    } catch (error) {
      console.error("Failed to fetch report:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSync() {
    setSyncing(true);
    try {
      const syncRes = await fetch("/api/github/sync", { method: "POST" });
      if (syncRes.ok) {
        await fetch("/api/reports/generate", { method: "POST" });
      }
      await fetchReport();
    } catch (error) {
      console.error("Sync failed:", error);
    } finally {
      setSyncing(false);
    }
  }

  async function handleRegenerate() {
    setRegenerating(true);
    try {
      await fetch("/api/reports/generate", { method: "POST" });
      await fetchReport();
    } catch (error) {
      console.error("Regenerate failed:", error);
    } finally {
      setRegenerating(false);
    }
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-8 bg-muted animate-pulse rounded w-48" />
        <div className="grid gap-4 md:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 bg-muted animate-pulse rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <Sparkles className="w-12 h-12 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-bold mb-2">No data yet</h2>
        <p className="text-muted-foreground mb-4">
          Connect your GitHub and sync your first week of data
        </p>
        <Button onClick={handleSync} disabled={syncing}>
          <RefreshCw className={`w-4 h-4 mr-2 ${syncing ? "animate-spin" : ""}`} />
          Sync GitHub
        </Button>
      </div>
    );
  }

  const dailyData = [
    { day: "Mon", commits: Math.floor(report.totalCommits * 0.18) },
    { day: "Tue", commits: Math.floor(report.totalCommits * 0.22) },
    { day: "Wed", commits: Math.floor(report.totalCommits * 0.2) },
    { day: "Thu", commits: Math.floor(report.totalCommits * 0.15) },
    { day: "Fri", commits: Math.floor(report.totalCommits * 0.12) },
    { day: "Sat", commits: Math.floor(report.totalCommits * 0.08) },
    { day: "Sun", commits: Math.floor(report.totalCommits * 0.05) },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Week of {report.weekStart}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleSync} disabled={syncing}>
            <RefreshCw className={`w-4 h-4 mr-2 ${syncing ? "animate-spin" : ""}`} />
            Sync
          </Button>
          <Dialog>
            <DialogTrigger render={<Button />}>
              <Share2 className="w-4 h-4 mr-2" />
              Share my week
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Share your week</DialogTitle>
              </DialogHeader>
              <ShareCard
                username="developer"
                weekStart={report.weekStart}
                burnoutRiskScore={report.burnoutRiskScore}
                deepWorkPercent={report.deepWorkPercent}
                totalCommits={report.totalCommits}
                topLanguages={report.topLanguages}
              />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <BurnoutRing score={report.burnoutRiskScore} level={report.burnoutRiskLevel} />
        <StatCard
          title="Deep Work Score"
          value={`${report.deepWorkPercent}%`}
          description={`Score: ${report.deepWorkScore}`}
        />
        <StatCard
          title="Total Commits"
          value={report.totalCommits}
          description={`${report.totalPrs} PRs • ${report.totalReviews} reviews`}
        />
        <StatCard
          title="Commit Quality"
          value={report.commitQualityScore}
          badge={report.commitQualityScore >= 70 ? "Good" : "Needs Work"}
          badgeVariant={report.commitQualityScore >= 70 ? "default" : "secondary"}
        />
      </div>

      <WeeklyChart dailyData={dailyData} trendData={[{ week: "This Week", burnoutRisk: report.burnoutRiskScore }]} />

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <CardTitle className="text-sm">AI Summary</CardTitle>
            </div>
            {!report.aiSummary && (
              <Button variant="ghost" size="sm" onClick={handleRegenerate} disabled={regenerating} className="text-xs h-7">
                <RefreshCw className={`w-3 h-3 mr-1 ${regenerating ? "animate-spin" : ""}`} />
                Re-generate
              </Button>
            )}
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {report.aiSummary || "Save your LLM API key in Settings, then click Re-generate to get an AI summary."}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-yellow-500" />
              <CardTitle className="text-sm">Coach Tip</CardTitle>
            </div>
            {!report.aiCoachAdvice && (
              <Button variant="ghost" size="sm" onClick={handleRegenerate} disabled={regenerating} className="text-xs h-7">
                <RefreshCw className={`w-3 h-3 mr-1 ${regenerating ? "animate-spin" : ""}`} />
                Re-generate
              </Button>
            )}
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {report.aiCoachAdvice || "Save your LLM API key in Settings, then click Re-generate to get coaching advice."}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
