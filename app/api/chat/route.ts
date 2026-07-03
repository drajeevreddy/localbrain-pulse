import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { healthReports, coachChats, profiles } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";
import { callLLM } from "@/lib/llm/adapter";
import { decrypt } from "@/lib/utils/encrypt";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { message, chatId } = await req.json();

  if (!message || typeof message !== "string" || message.length > 2000) {
    return NextResponse.json({ error: "Invalid message" }, { status: 400 });
  }

  const recentReports = await db.query.healthReports.findMany({
    where: eq(healthReports.userId, session.user.id),
    orderBy: [desc(healthReports.weekStart)],
    limit: 4,
  });

  const reportContext = recentReports.map(r => ({
    week: r.weekStart,
    burnoutRisk: r.burnoutRiskScore,
    deepWork: r.deepWorkScore,
    commits: r.totalCommits,
    prs: r.totalPrs,
    quality: r.commitQualityScore,
    summary: r.aiSummary,
  }));

  const messages = [
    {
      role: "system",
      content: `You are a developer health coach for LocalBrain Pulse. You have access to the user's last 4 weeks of data: ${JSON.stringify(reportContext)}. Be warm, specific, and actionable. Use the data to personalize advice. Keep responses concise.`,
    },
    { role: "user", content: message },
  ];

  // Get user's LLM settings from profile
  const profile = await db.query.profiles.findFirst({
    where: eq(profiles.userId, session.user.id),
  });

  const llmProvider = profile?.llmProvider || process.env.LLM_PROVIDER;
  const rawKey = profile?.llmApiKey || process.env.LLM_API_KEY;
  const llmApiKey = rawKey && profile?.llmApiKey ? decrypt(rawKey) : rawKey;

  if (llmProvider && llmApiKey) {
    try {
      const response = await callLLM(messages, {
        provider: llmProvider as any,
        apiKey: llmApiKey,
      });

      let chat;
      if (chatId) {
        chat = await db.query.coachChats.findFirst({
          where: eq(coachChats.id, chatId),
        });
      }

      const newMessages = [
        ...(chat?.messages as any[] || []),
        { role: "user", content: message, timestamp: new Date().toISOString() },
        { role: "assistant", content: response, timestamp: new Date().toISOString() },
      ];

      if (chat) {
        await db.update(coachChats).set({
          messages: newMessages,
          updatedAt: new Date(),
        }).where(eq(coachChats.id, chatId));
      } else {
        const [newChat] = await db.insert(coachChats).values({
          userId: session.user.id,
          messages: newMessages,
        }).returning();
        chat = newChat;
      }

      return NextResponse.json({ response, chatId: chat?.id });
    } catch (error) {
      console.error("Chat LLM error:", error);
      return NextResponse.json({ error: "Failed to generate response" }, { status: 500 });
    }
  }

  return NextResponse.json({ response: "LLM provider not configured. Please set up your API key in Settings.", chatId });
}
