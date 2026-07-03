import { pgTable, uuid, text, boolean, date, jsonb, timestamp, integer, real, unique } from "drizzle-orm/pg-core";

export const profiles = pgTable("profiles", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("user_id").notNull().unique(),
  githubUsername: text("github_username"),
  githubAccessToken: text("github_access_token"),
  email: text("email"),
  emailDigestEnabled: boolean("email_digest_enabled").default(true),
  llmProvider: text("llm_provider"),
  llmApiKey: text("llm_api_key"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const githubSnapshots = pgTable("github_snapshots", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("user_id").notNull(),
  weekStart: date("week_start").notNull(),
  rawCommits: jsonb("raw_commits"),
  rawPrs: jsonb("raw_prs"),
  rawReviews: jsonb("raw_reviews"),
  languages: jsonb("languages"),
  pulledAt: timestamp("pulled_at").defaultNow(),
}, (t) => ({ unq: unique().on(t.userId, t.weekStart) }));

export const healthReports = pgTable("health_reports", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("user_id").notNull(),
  weekStart: date("week_start").notNull(),
  burnoutRiskScore: integer("burnout_risk_score"),
  burnoutRiskLevel: text("burnout_risk_level"),
  burnoutFactors: jsonb("burnout_factors"),
  deepWorkScore: integer("deep_work_score"),
  deepWorkPercent: real("deep_work_percent"),
  shallowWorkPercent: real("shallow_work_percent"),
  totalCommits: integer("total_commits"),
  totalPrs: integer("total_prs"),
  totalReviews: integer("total_reviews"),
  peakHour: integer("peak_hour"),
  weekendCommits: integer("weekend_commits"),
  lateNightCommits: integer("late_night_commits"),
  commitQualityScore: integer("commit_quality_score"),
  prQualityScore: integer("pr_quality_score"),
  avgCommitMessageLength: integer("avg_commit_message_length"),
  aiSummary: text("ai_summary"),
  aiCoachAdvice: text("ai_coach_advice"),
  topLanguages: jsonb("top_languages"),
  createdAt: timestamp("created_at").defaultNow(),
}, (t) => ({ unq: unique().on(t.userId, t.weekStart) }));

export const coachChats = pgTable("coach_chats", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("user_id").notNull(),
  messages: jsonb("messages").default([]),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const emailDigests = pgTable("email_digests", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("user_id").notNull(),
  reportId: uuid("report_id").notNull(),
  sentAt: timestamp("sent_at").defaultNow(),
  status: text("status").default("sent"),
});
