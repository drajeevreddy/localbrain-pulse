import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { healthReports, profiles } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  const { reportId } = await req.json();

  const report = await db.query.healthReports.findFirst({
    where: eq(healthReports.id, reportId),
  });

  if (!report) {
    return NextResponse.json({ error: "Report not found" }, { status: 404 });
  }

  const profile = await db.query.profiles.findFirst({
    where: eq(profiles.userId, report.userId),
  });

  return NextResponse.json({
    username: profile?.githubUsername || "developer",
    weekStart: report.weekStart,
    burnoutRiskScore: report.burnoutRiskScore,
    burnoutRiskLevel: report.burnoutRiskLevel,
    deepWorkPercent: report.deepWorkPercent,
    totalCommits: report.totalCommits,
    topLanguages: report.topLanguages,
    aiSummary: report.aiSummary,
  });
}
