import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { profiles, healthReports, emailDigests } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";
import { Resend } from "resend";

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY not set");
  return new Resend(key);
}

export async function POST(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const usersWithDigest = await db.query.profiles.findMany({
    where: eq(profiles.emailDigestEnabled, true),
  });

  const results = [];

  for (const user of usersWithDigest) {
    if (!user.email) continue;

    const latestReport = await db.query.healthReports.findFirst({
      where: eq(healthReports.userId, user.userId),
      orderBy: [desc(healthReports.weekStart)],
    });

    if (!latestReport) continue;

    try {
      await getResend().emails.send({
        from: process.env.RESEND_FROM_EMAIL || "pulse@localbrain.in",
        to: user.email,
        subject: `Your Dev Health Report — Week of ${latestReport.weekStart}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h1 style="color: #1a1a2e;">Your Dev Health Report</h1>
            <p style="color: #666;">Week of ${latestReport.weekStart}</p>
            
            <div style="background: #f8f9fa; border-radius: 12px; padding: 20px; margin: 20px 0;">
              <h2 style="margin: 0 0 10px 0;">Burnout Risk: ${latestReport.burnoutRiskScore}/100</h2>
              <div style="background: ${latestReport.burnoutRiskLevel === 'high' || latestReport.burnoutRiskLevel === 'critical' ? '#fee2e2' : '#dcfce7'}; border-radius: 8px; padding: 10px; text-align: center; font-weight: bold; color: ${latestReport.burnoutRiskLevel === 'high' || latestReport.burnoutRiskLevel === 'critical' ? '#dc2626' : '#16a34a'};">
                ${latestReport.burnoutRiskLevel?.toUpperCase()}
              </div>
            </div>

            <div style="background: #f8f9fa; border-radius: 12px; padding: 20px; margin: 20px 0;">
              <h2 style="margin: 0 0 10px 0;">Deep Work: ${latestReport.deepWorkPercent}%</h2>
              <div style="background: #e5e7eb; border-radius: 8px; height: 20px; overflow: hidden;">
                <div style="background: #3b82f6; height: 100%; width: ${latestReport.deepWorkPercent}%;"></div>
              </div>
            </div>

            ${latestReport.aiSummary ? `
              <div style="background: #f8f9fa; border-radius: 12px; padding: 20px; margin: 20px 0;">
                <h2 style="margin: 0 0 10px 0;">AI Summary</h2>
                <p style="color: #333; line-height: 1.6;">${latestReport.aiSummary}</p>
              </div>
            ` : ''}

            <a href="${process.env.NEXTAUTH_URL || 'https://pulse.localbrain.in'}/app/reports" style="display: inline-block; background: #3b82f6; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; margin: 20px 0;">
              View Full Report
            </a>

            <p style="color: #999; font-size: 12px; margin-top: 40px;">
              LocalBrain Pulse — Your GitHub tells a story. We read it.
            </p>
          </div>
        `,
      });

      await db.insert(emailDigests).values({
        userId: user.userId,
        reportId: latestReport.id,
        status: "sent",
      });

      results.push({ userId: user.userId, status: "sent" });
    } catch (error) {
      console.error(`Email failed for ${user.userId}:`, error);
      results.push({ userId: user.userId, status: "failed" });
    }
  }

  return NextResponse.json({ results });
}
