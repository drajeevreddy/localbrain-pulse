import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { getDb } from "@/lib/db";
import { profiles } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { encrypt } from "@/lib/utils/encrypt";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = getDb();
  const body = await req.json();
  const { emailDigest, email, llmProvider, llmApiKey } = body;

  const existing = await db.query.profiles.findFirst({
    where: eq(profiles.userId, session.user.id),
  });

  const encryptedKey = llmApiKey ? encrypt(llmApiKey) : null;

  if (!existing) {
    await db.insert(profiles).values({
      userId: session.user.id,
      email: email || null,
      emailDigestEnabled: emailDigest ?? true,
      llmProvider: llmProvider || null,
      llmApiKey: encryptedKey,
    });
  } else {
    await db
      .update(profiles)
      .set({
        email: email || existing.email,
        emailDigestEnabled: emailDigest ?? existing.emailDigestEnabled,
        llmProvider: llmProvider ?? existing.llmProvider,
        ...(llmApiKey !== undefined && { llmApiKey: encryptedKey }),
      })
      .where(eq(profiles.userId, session.user.id));
  }

  return NextResponse.json({ success: true });
}

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = getDb();
  const profile = await db.query.profiles.findFirst({
    where: eq(profiles.userId, session.user.id),
  });

  return NextResponse.json({
    emailDigest: profile?.emailDigestEnabled ?? true,
    email: profile?.email || "",
    llmProvider: profile?.llmProvider || "",
    llmApiKey: profile?.llmApiKey ? "••••••••" : "",
  });
}
