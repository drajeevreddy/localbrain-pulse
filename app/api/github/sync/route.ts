import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { profiles, githubSnapshots } from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";
import { createOctokit, fetchWeeklyData } from "@/lib/github/client";
import { encrypt, decrypt } from "@/lib/utils/encrypt";
import { getCurrentWeekStart, getCurrentWeekEnd, formatDate } from "@/lib/utils/dates";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const profile = await db.query.profiles.findFirst({
    where: eq(profiles.userId, session.user.id),
  });

  if (!profile?.githubAccessToken) {
    return NextResponse.json({ error: "GitHub not connected" }, { status: 400 });
  }

  const accessToken = decrypt(profile.githubAccessToken);
  const octokit = createOctokit(accessToken);

  const weekStart = getCurrentWeekStart();
  const weekEnd = getCurrentWeekEnd();
  const weekStartStr = formatDate(weekStart);

  const data = await fetchWeeklyData(octokit, weekStart, weekEnd);

  const existing = await db.query.githubSnapshots.findFirst({
    where: and(
      eq(githubSnapshots.userId, session.user.id),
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
      userId: session.user.id,
      weekStart: weekStartStr,
      rawCommits: data.rawCommits,
      rawPrs: data.rawPrs,
      rawReviews: data.rawReviews,
      languages: data.languages,
    });
  }

  return NextResponse.json({
    success: true,
    weekStart: weekStartStr,
    commits: data.rawCommits.length,
    prs: data.rawPrs.length,
    reviews: data.rawReviews.length,
  });
}
