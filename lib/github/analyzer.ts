interface Commit {
  sha: string;
  message: string;
  timestamp: string;
  additions: number;
  deletions: number;
  files_changed: number;
}

interface PR {
  title: string;
  body: string;
  merged_at: string | null;
  additions: number;
  deletions: number;
  comments: number;
}

interface Review {
  pr_id: number;
  body: string;
  submitted_at: string;
  state: string;
}

export interface AnalysisResult {
  // Burnout
  burnoutRiskScore: number;
  burnoutRiskLevel: string;
  burnoutFactors: Array<{ factor: string; weight: number; detail: string }>;

  // Deep work
  deepWorkScore: number;
  deepWorkPercent: number;
  shallowWorkPercent: number;

  // Activity
  totalCommits: number;
  totalPrs: number;
  totalReviews: number;
  peakHour: number;
  weekendCommits: number;
  lateNightCommits: number;

  // Quality
  commitQualityScore: number;
  prQualityScore: number;
  avgCommitMessageLength: number;

  // Top languages
  topLanguages: Array<{ lang: string; percent: number }>;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function isDeepWork(commit: Commit): boolean {
  return commit.additions > 50 && commit.files_changed <= 3 && commit.message.length > 20;
}

export function analyzeWeek(
  commits: Commit[],
  prs: PR[],
  reviews: Review[],
  languages: Record<string, number>
): AnalysisResult {
  const totalCommits = commits.length;
  const totalPrs = prs.length;
  const totalReviews = reviews.length;

  // Time analysis
  const hourCounts: Record<number, number> = {};
  let weekendCommits = 0;
  let lateNightCommits = 0;

  for (const commit of commits) {
    const date = new Date(commit.timestamp);
    const hour = date.getHours();
    const day = date.getDay();

    hourCounts[hour] = (hourCounts[hour] || 0) + 1;

    if (day === 0 || day === 6) weekendCommits++;
    if (hour >= 22 || hour < 6) lateNightCommits++;
  }

  const peakHour = Object.entries(hourCounts).reduce(
    (max, [hour, count]) => (count > max[1] ? [Number(hour), count] : max),
    [0, 0]
  )[0];

  // Burnout risk calculation
  const lateNightFactor = totalCommits > 0 ? (lateNightCommits / totalCommits) * 40 : 0;
  const weekendFactor = totalCommits > 0 ? (weekendCommits / totalCommits) * 30 : 0;
  const frequencyFactor = clamp(totalCommits / 50, 0, 1) * 30;
  const burnoutRiskScore = Math.round(lateNightFactor + weekendFactor + frequencyFactor);

  const burnoutFactors = [
    { factor: "Late-night commits", weight: Math.round(lateNightFactor), detail: `${lateNightCommits} commits after 10pm` },
    { factor: "Weekend activity", weight: Math.round(weekendFactor), detail: `${weekendCommits} commits on weekends` },
    { factor: "Commit frequency", weight: Math.round(frequencyFactor), detail: `${totalCommits} total commits` },
  ];

  let burnoutRiskLevel = "low";
  if (burnoutRiskScore >= 70) burnoutRiskLevel = "critical";
  else if (burnoutRiskScore >= 50) burnoutRiskLevel = "high";
  else if (burnoutRiskScore >= 30) burnoutRiskLevel = "medium";

  // Deep work calculation
  const deepCommits = commits.filter(isDeepWork);
  const deepWorkPercent = totalCommits > 0 ? deepCommits.length / totalCommits : 0;
  const deepWorkScore = Math.round(deepWorkPercent * 100);
  const shallowWorkPercent = 100 - deepWorkScore;

  // Commit quality
  const avgCommitMessageLength = totalCommits > 0
    ? Math.round(commits.reduce((sum, c) => sum + c.message.length, 0) / totalCommits)
    : 0;
  const hasBodyPercent = totalCommits > 0
    ? commits.filter(c => c.message.includes("\n")).length / totalCommits
    : 0;
  const commitQualityScore = Math.round(
    clamp(avgCommitMessageLength / 72, 0, 0.7) * 100 + hasBodyPercent * 30
  );

  // PR quality
  const avgPrLength = totalPrs > 0
    ? prs.reduce((sum, p) => sum + p.body.length, 0) / totalPrs
    : 0;
  const prQualityScore = Math.round(clamp(avgPrLength / 200, 0, 1) * 100);

  // Top languages
  const totalLangSize = Object.values(languages).reduce((sum, v) => sum + v, 0);
  const topLanguages = Object.entries(languages)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([lang, size]) => ({
      lang,
      percent: totalLangSize > 0 ? Math.round((size / totalLangSize) * 100) : 0,
    }));

  return {
    burnoutRiskScore,
    burnoutRiskLevel,
    burnoutFactors,
    deepWorkScore,
    deepWorkPercent: Math.round(deepWorkPercent * 100),
    shallowWorkPercent: Math.round(shallowWorkPercent),
    totalCommits,
    totalPrs,
    totalReviews,
    peakHour,
    weekendCommits,
    lateNightCommits,
    commitQualityScore,
    prQualityScore,
    avgCommitMessageLength,
    topLanguages,
  };
}
