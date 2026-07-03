import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { profiles, githubSnapshots } from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";
import { createOctokit, fetchWeeklyData } from "@/lib/github/client";
import { decrypt } from "@/lib/utils/encrypt";
import { getCurrentWeekStart, getCurrentWeekEnd, formatDate } from "@/lib/utils/dates";

export async function POST(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const allProfiles = await db.query.profiles.findMany();
  const results = [];

  for (const profile of allProfiles) {
    if (!profile.githubAccessToken) continue;

    try {
      const accessToken = decrypt(profile.githubAccessToken);
      const octokit = createOctokit(accessToken);

      const weekStart = getCurrentWeekStart();
      const weekEnd = getCurrentWeekEnd();
      const weekStartStr = formatDate(weekStart);

      const data = await fetchWeeklyData(octokit, weekStart, weekEnd);

      const existing = await db.query.githubSnapshots.findFirst({
        where: and(
          eq(githubSnapshots.userId, profile.userId),
          eq(githubSnapshots.weekStart, weekStartStr)
        ),
      });

      if (existing) {
        await db
          .update(githubSnapshots)
          .set({
            rawCommits: data.rawCommits,
            rawPrs: data.rawPrs,
            rawReviews: data.rawReviews,
            languages: data.languages,
            pulledAt: new Date(),
          })
          .where(eq(githubSnapshots.id, existing.id));
      } else {
        await db.insert(githubSnapshots).values({
          userId: profile.userId,
          weekStart: weekStartStr,
          rawCommits: data.rawCommits,
          rawPrs: data.rawPrs,
          rawReviews: data.rawReviews,
          languages: data.languages,
        });
      }

      results.push({ userId: profile.userId, status: "synced", commits: data.rawCommits.length });
    } catch (error) {
      console.error(`Sync failed for ${profile.userId}:`, error);
      results.push({ userId: profile.userId, status: "failed" });
    }
  }

  return NextResponse.json({ results });
}
