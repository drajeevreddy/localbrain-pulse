import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { githubSnapshots, healthReports, profiles } from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";
import { analyzeWeek } from "@/lib/github/analyzer";
import { callLLM } from "@/lib/llm/adapter";
import { getCurrentWeekStart, formatDate } from "@/lib/utils/dates";
import { decrypt } from "@/lib/utils/encrypt";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let weekStart = formatDate(getCurrentWeekStart());
  try {
    const body = await req.json();
    if (body?.weekStart) weekStart = body.weekStart;
  } catch {}

  const snapshot = await db.query.githubSnapshots.findFirst({
    where: and(
      eq(githubSnapshots.userId, session.user.id),
      eq(githubSnapshots.weekStart, weekStart)
    ),
  });

  if (!snapshot) {
    return NextResponse.json({ error: "No snapshot found for this week" }, { status: 404 });
  }

  const commits = (snapshot.rawCommits as any[]) || [];
  const prs = (snapshot.rawPrs as any[]) || [];
  const reviews = (snapshot.rawReviews as any[]) || [];
  const languages = (snapshot.languages as Record<string, number>) || {};

  const analysis = analyzeWeek(commits, prs, reviews, languages);

  let aiSummary = "";
  let aiCoachAdvice = "";

  // Get user's LLM settings from profile
  const profile = await db.query.profiles.findFirst({
    where: eq(profiles.userId, session.user.id),
  });

  const llmProvider = profile?.llmProvider || process.env.LLM_PROVIDER;
  const rawKey = profile?.llmApiKey || process.env.LLM_API_KEY;
  const llmApiKey = rawKey && profile?.llmApiKey ? decrypt(rawKey) : rawKey;

  if (llmProvider && llmApiKey) {
    try {
      const summaryPrompt = [
        { role: "system", content: "You are a developer health coach. Be specific, warm, and data-driven. Do not be generic." },
        { role: "user", content: `Write a 3-4 sentence summary of this developer's week. Data: ${JSON.stringify({
          totalCommits: analysis.totalCommits,
          burnoutRisk: analysis.burnoutRiskScore,
          deepWorkScore: analysis.deepWorkScore,
          peakHour: analysis.peakHour,
          lateNightCommits: analysis.lateNightCommits,
          weekendCommits: analysis.weekendCommits,
          topLanguages: analysis.topLanguages,
        })}. Output only the summary paragraph. No headers.` },
      ];

      const coachPrompt = [
        { role: "system", content: "You are a career coach for developers. Give actionable, personalized advice." },
        { role: "user", content: `Based on these scores, give 2-3 sentences of personalized coaching advice: ${JSON.stringify({
          burnoutRisk: analysis.burnoutRiskScore,
          burnoutLevel: analysis.burnoutRiskLevel,
          deepWorkScore: analysis.deepWorkScore,
          commitQuality: analysis.commitQualityScore,
          lateNightCommits: analysis.lateNightCommits,
          weekendCommits: analysis.weekendCommits,
        })}. Be specific and actionable.` },
      ];

      const [summary, advice] = await Promise.all([
        callLLM(summaryPrompt, {
          provider: llmProvider as any,
          apiKey: llmApiKey,
        }),
        callLLM(coachPrompt, {
          provider: llmProvider as any,
          apiKey: llmApiKey,
        }),
      ]);

      aiSummary = summary;
      aiCoachAdvice = advice;
    } catch (error) {
      console.error("LLM call failed:", error);
    }
  }

  const existing = await db.query.healthReports.findFirst({
    where: and(
      eq(healthReports.userId, session.user.id),
      eq(healthReports.weekStart, weekStart)
    ),
  });

  const reportData = {
    userId: session.user.id,
    weekStart,
    burnoutRiskScore: analysis.burnoutRiskScore,
    burnoutRiskLevel: analysis.burnoutRiskLevel,
    burnoutFactors: analysis.burnoutFactors,
    deepWorkScore: analysis.deepWorkScore,
    deepWorkPercent: analysis.deepWorkPercent,
    shallowWorkPercent: analysis.shallowWorkPercent,
    totalCommits: analysis.totalCommits,
    totalPrs: analysis.totalPrs,
    totalReviews: analysis.totalReviews,
    peakHour: analysis.peakHour,
    weekendCommits: analysis.weekendCommits,
    lateNightCommits: analysis.lateNightCommits,
    commitQualityScore: analysis.commitQualityScore,
    prQualityScore: analysis.prQualityScore,
    avgCommitMessageLength: analysis.avgCommitMessageLength,
    aiSummary,
    aiCoachAdvice,
    topLanguages: analysis.topLanguages,
  };

  if (existing) {
    await db.update(healthReports).set(reportData).where(eq(healthReports.id, existing.id));
  } else {
    await db.insert(healthReports).values(reportData);
  }

  return NextResponse.json(reportData);
}
