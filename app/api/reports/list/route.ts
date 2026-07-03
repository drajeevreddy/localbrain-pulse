import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { healthReports } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const reports = await db.query.healthReports.findMany({
    where: eq(healthReports.userId, session.user.id),
    orderBy: [desc(healthReports.weekStart)],
  });

  return NextResponse.json(reports);
}
