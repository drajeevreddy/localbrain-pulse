<div align="center">

# LocalBrain Pulse

### Your GitHub tells a story. We read it.

AI-powered developer health dashboard that analyzes your GitHub activity to detect burnout, measure deep work, and coach you toward sustainable coding habits.

**[Try it live →](https://pulse.localbrain.in)**

![LocalBrain Pulse Hero](assets/hero.png)

---

[![Deployed on Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?logo=vercel)](https://pulse.localbrain.in)
[![Built with Next.js](https://img.shields.io/badge/Built_with-Next.js_14-black?logo=next.js)](https://nextjs.org)
[![Database by Neon](https://img.shields.io/badge/Database_by-Neon-black)](https://neon.tech)
[![License MIT](https://img.shields.io/badge/License-MIT-green)](LICENSE)

</div>

---

## What is Pulse?

Most developer tools track *output* — lines of code, PRs merged, commits pushed. Pulse tracks *health*. It reads your GitHub activity and tells you the story behind the numbers: when you're hitting flow state, when you're burning out, and what to do about it.

## Features

- **Burnout Detection** — Analyzes late-night commits, weekend work, and coding frequency to spot burnout risk before you feel it
- **Deep Work Score** — Measures how much of your time is spent on focused, meaningful work vs. shallow task-switching
- **Commit Quality** — Tracks message quality, PR review patterns, and code review engagement
- **AI Career Coach** — Chat with an AI that knows your coding patterns and gives personalized, actionable advice
- **Weekly Reports** — Beautiful weekly reports with trend analysis over months
- **Share Cards** — Generate premium share cards for social media or team dashboards
- **Email Digests** — Weekly email summary delivered to your inbox every Monday
- **BYOK LLM** — Bring your own API key from Groq, NVIDIA NIM, Gemini, Mistral, and more (all have free tiers)

## How It Works

1. **Connect GitHub** — One-click OAuth. We only read your activity (commits, PRs, reviews). Never your code.
2. **Get Your First Report** — AI analyzes your coding patterns and generates a comprehensive health report instantly.
3. **Improve Every Week** — Track trends, chat with your AI coach, and build sustainable coding habits over time.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) + TypeScript |
| UI | shadcn/ui + Tailwind CSS |
| Charts | Recharts |
| Database | Neon (serverless PostgreSQL) |
| ORM | Drizzle ORM |
| Auth | NextAuth v5 (GitHub OAuth) |
| GitHub API | @octokit/rest |
| LLM | Multi-provider adapter (Groq, NVIDIA, Gemini, OpenRouter, Mistral, Together, Cohere, HuggingFace, Cerebras, Ollama) |
| Email | Resend |
| Share Cards | html-to-image |
| Deploy | Vercel |

## Getting Started

### Prerequisites

- Node.js 18+
- A [Neon](https://neon.tech) database (free tier)
- A [GitHub OAuth App](https://github.com/settings/developers)
- (Optional) A Groq API key for AI features ([free tier](https://console.groq.com))

### Setup

```bash
# Clone the repo
git clone https://github.com/drajeevreddy/localbrain-pulse.git
cd localbrain-pulse

# Install dependencies
npm install

# Copy env file and fill in your values
cp .env.example .env.local

# Push database schema
npx drizzle-kit push

# Start dev server
npm run dev
```

### Environment Variables

```env
# Database (Neon)
DATABASE_URL=postgresql://...

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=    # openssl rand -base64 32

# GitHub OAuth
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=

# Email (Resend)
RESEND_API_KEY=
RESEND_FROM_EMAIL=pulse@localbrain.in

# Encryption
ENCRYPTION_KEY=    # exactly 32 chars

# LLM (optional — users bring their own keys)
LLM_PROVIDER=groq
LLM_API_KEY=
```

See [`.env.example`](.env.example) for the full list.

### Deploy to Vercel

```bash
vercel --prod
```

Set the same environment variables in your Vercel dashboard.

## Project Structure

```
app/
  (auth)/login/        # GitHub OAuth login
  app/
    page.tsx           # Dashboard — stats, charts, AI summary
    reports/page.tsx   # Reports history with slide-over detail
    chat/page.tsx      # AI coach chat with streaming
    settings/page.tsx  # LLM config, email digest, GitHub connection
    setup/page.tsx     # Onboarding wizard
  api/
    auth/              # NextAuth GitHub OAuth
    github/sync/       # Fetch commits, PRs, reviews from GitHub
    reports/generate/  # Compute burnout, deep work, quality scores
    chat/              # AI coach chat endpoint
    settings/          # Save user preferences
    email/send/        # Weekly digest cron job
    share/card/        # Share card data endpoint
components/
  dashboard/           # BurnoutRing, StatCard, WeeklyChart
  share/ShareCard.tsx  # Premium Vercel-style share card
  chat/ChatWindow.tsx  # Full chat UI with quick prompts
  reports/ReportSheet.tsx
lib/
  db/                  # Drizzle schema + Neon connection
  github/              # Octokit client + score analyzer
  llm/                 # Multi-provider LLM adapter
  utils/               # Encryption, date helpers
```

## Scoring Algorithms

### Burnout Risk (0–100)

```
lateNightFactor  = (commits after 10pm / total) × 40
weekendFactor    = (weekend commits / total) × 30
frequencyFactor  = clamp(total / 50, 0, 1) × 30
burnoutRisk      = lateNightFactor + weekendFactor + frequencyFactor
```

### Deep Work Score (0–100)

A commit is "deep" if: `additions > 50`, `files_changed ≤ 3`, `message_length > 20`.

```
deepWorkPercent = deepCommits / totalCommits × 100
```

### Commit Quality (0–100)

```
avgMsgScore  = clamp(avgMessageLength / 72, 0, 0.7) × 100
bodyScore    = hasBody × 30
qualityScore = avgMsgScore + bodyScore
```

## Contributing

Contributions are welcome! Open an issue or submit a PR.

## License

MIT

---

<div align="center">

**Built by [LocalBrain](https://localbrain.in)**

</div>
