import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { getDb } from "@/lib/db";
import { healthReports, profiles } from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { reportId } = await req.json();
  const db = getDb();

  const report = await db.query.healthReports.findFirst({
    where: and(
      eq(healthReports.id, reportId),
      eq(healthReports.userId, session.user.id),
    ),
  });

  if (!report) {
    return NextResponse.json({ error: "Report not found" }, { status: 404 });
  }

  const profile = await db.query.profiles.findFirst({
    where: eq(profiles.userId, session.user.id),
  });

  return NextResponse.json({
    username: profile?.githubUsername || "developer",
    weekStart: report.weekStart,
    burnoutRiskScore: report.burnoutRiskScore,
    burnoutRiskLevel: report.burnoutRiskLevel,
    deepWorkPercent: report.deepWorkPercent,
    totalCommits: report.totalCommits,
    topLanguages: report.topLanguages,
  });
}
