import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Activity,
  GitBranch,
  BarChart3,
  Share2,
  Zap,
  Shield,
  TrendingUp,
  ArrowRight,
  Check,
  Sparkles,
  Brain,
  Clock,
  Heart,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <Activity className="w-6 h-6 text-emerald-400" />
              <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            </div>
            <span className="text-lg font-bold tracking-tight">Pulse</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              How it Works
            </a>
            <Link href="/login">
              <Button size="sm" className="bg-white text-black hover:bg-white/90 font-medium">
                Sign in
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-b from-emerald-500/8 via-blue-500/5 to-transparent rounded-full blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-3xl" />
          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
              backgroundSize: "64px 64px",
            }}
          />
        </div>

        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-16">
            {/* Badge */}
            <div className="animate-fade-in-up inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm text-muted-foreground mb-8">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Free for all developers
            </div>

            {/* Headline */}
            <h1 className="animate-fade-in-up-delay-1 text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95] mb-6">
              <span className="text-foreground">Your GitHub</span>
              <br />
              <span className="text-gradient">tells a story.</span>
            </h1>

            {/* Subheadline */}
            <p className="animate-fade-in-up-delay-2 text-lg md:text-xl text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
              AI-powered developer health dashboard. Spot burnout before it hits.
              Measure your deep work. Build sustainable coding habits.
            </p>

            {/* CTAs */}
            <div className="animate-fade-in-up-delay-3 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/login">
                <Button
                  size="lg"
                  className="bg-white text-black hover:bg-white/90 font-semibold text-base px-8 h-12 rounded-xl group"
                >
                  <GitBranch className="w-4 h-4 mr-2" />
                  Connect GitHub
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 transition-transform" />
                </Button>
              </Link>
              <Link href="/app">
                <Button
                  variant="ghost"
                  size="lg"
                  className="text-muted-foreground hover:text-foreground font-medium text-base h-12 rounded-xl"
                >
                  See it in action
                </Button>
              </Link>
            </div>
          </div>

          {/* Mock Dashboard */}
          <div className="animate-float relative max-w-5xl mx-auto">
            {/* Glow behind dashboard */}
            <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/20 via-blue-500/20 to-purple-500/20 rounded-3xl blur-2xl opacity-50" />

            {/* Dashboard frame */}
            <div className="relative rounded-2xl border border-white/10 bg-[#0a0a0f] shadow-2xl overflow-hidden">
              {/* Title bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="flex-1 text-center text-xs text-muted-foreground/50 font-mono">
                  pulse.localbrain.in/app
                </div>
              </div>

              {/* Dashboard content */}
              <div className="p-6">
                {/* Header row */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center text-white font-bold text-sm">
                      D
                    </div>
                    <div>
                      <p className="font-semibold text-sm">developer</p>
                      <p className="text-xs text-muted-foreground">Week of Jan 6, 2025</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                    <div className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="text-emerald-400 text-xs font-medium">Healthy</span>
                  </div>
                </div>

                {/* Metric cards */}
                <div className="grid grid-cols-4 gap-3 mb-6">
                  {/* Burnout Ring */}
                  <div className="col-span-1 rounded-xl border border-white/5 bg-white/[0.02] p-4">
                    <p className="text-xs text-muted-foreground mb-3">Burnout Risk</p>
                    <div className="relative w-20 h-20 mx-auto">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="6" className="text-white/5" />
                        <circle
                          cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="6"
                          strokeDasharray="82 264" className="text-emerald-400"
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-xl font-bold text-emerald-400">23</span>
                        <span className="text-[10px] text-muted-foreground">/ 100</span>
                      </div>
                    </div>
                  </div>

                  {/* Deep Work */}
                  <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                    <p className="text-xs text-muted-foreground mb-1">Deep Work</p>
                    <p className="text-2xl font-bold text-blue-400 mb-3">67%</p>
                    <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <div className="h-full w-[67%] rounded-full bg-gradient-to-r from-blue-500 to-blue-400" />
                    </div>
                  </div>

                  {/* Commits */}
                  <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                    <p className="text-xs text-muted-foreground mb-1">Commits</p>
                    <p className="text-2xl font-bold mb-1">42</p>
                    <p className="text-[10px] text-emerald-400">+12% vs last week</p>
                  </div>

                  {/* Quality */}
                  <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                    <p className="text-xs text-muted-foreground mb-1">Quality</p>
                    <p className="text-2xl font-bold mb-1">85</p>
                    <p className="text-[10px] text-muted-foreground">Commit quality score</p>
                  </div>
                </div>

                {/* Chart row */}
                <div className="grid grid-cols-2 gap-3">
                  {/* Mini bar chart */}
                  <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                    <p className="text-xs text-muted-foreground mb-3">Commits by Day</p>
                    <div className="flex items-end gap-2 h-20">
                      {[35, 52, 45, 28, 20, 12, 8].map((h, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center gap-1">
                          <div
                            className="w-full rounded-t-sm bg-gradient-to-t from-blue-500/80 to-blue-400/60"
                            style={{ height: `${h}%` }}
                          />
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-2 mt-2">
                      {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                        <div key={i} className="flex-1 text-center text-[10px] text-muted-foreground/50">
                          {d}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* AI Summary */}
                  <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                    <div className="flex items-center gap-1.5 mb-3">
                      <Sparkles className="w-3 h-3 text-purple-400" />
                      <p className="text-xs text-muted-foreground">AI Summary</p>
                    </div>
                    <p className="text-xs text-muted-foreground/80 leading-relaxed">
                      You had a highly productive week with 42 commits across 3 repositories.
                      Your deep work score of 67% shows strong focus time, and the low burnout
                      risk of 23 means you&apos;re maintaining healthy boundaries. Keep this pace.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social proof / stats */}
      <section className="py-16 px-6 border-y border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-3xl font-bold text-foreground mb-1">2 min</p>
              <p className="text-sm text-muted-foreground">Setup time</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-foreground mb-1">100%</p>
              <p className="text-sm text-muted-foreground">Free forever</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-foreground mb-1">0</p>
              <p className="text-sm text-muted-foreground">Code access needed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm text-emerald-400 font-medium mb-3 tracking-wider uppercase">Capabilities</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything you need to code sustainably
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Deep analytics that go beyond commit counts. Understand your patterns,
              protect your energy, and do your best work.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Burnout Detection */}
            <div className="group rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.03] to-transparent p-6 hover:border-emerald-500/20 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-5 group-hover:bg-emerald-500/15 transition-colors">
                <Heart className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Burnout Detection</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Late-night commits, weekend work, coding frequency — we track the signals
                that predict burnout before you feel it.
              </p>
            </div>

            {/* Deep Work */}
            <div className="group rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.03] to-transparent p-6 hover:border-blue-500/20 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-5 group-hover:bg-blue-500/15 transition-colors">
                <Brain className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Deep Work Score</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                How much of your time is spent on focused, meaningful work vs. shallow
                task-switching? We measure it weekly.
              </p>
            </div>

            {/* AI Coaching */}
            <div className="group rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.03] to-transparent p-6 hover:border-purple-500/20 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mb-5 group-hover:bg-purple-500/15 transition-colors">
                <Sparkles className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="font-semibold text-lg mb-2">AI Career Coach</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Personalized coaching based on your actual data. Ask questions,
                get advice, and build better habits over time.
              </p>
            </div>

            {/* Code Quality */}
            <div className="group rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.03] to-transparent p-6 hover:border-amber-500/20 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center mb-5 group-hover:bg-amber-500/15 transition-colors">
                <Zap className="w-6 h-6 text-amber-400" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Commit Quality</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Message quality, PR review patterns, and code review engagement —
                track the craft behind the code.
              </p>
            </div>

            {/* Weekly Reports */}
            <div className="group rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.03] to-transparent p-6 hover:border-cyan-500/20 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-5 group-hover:bg-cyan-500/15 transition-colors">
                <BarChart3 className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Weekly Reports</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Beautiful weekly reports with trend analysis. See how your
                patterns evolve over months, not just days.
              </p>
            </div>

            {/* Share Cards */}
            <div className="group rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.03] to-transparent p-6 hover:border-pink-500/20 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-pink-500/10 flex items-center justify-center mb-5 group-hover:bg-pink-500/15 transition-colors">
                <Share2 className="w-6 h-6 text-pink-400" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Share Cards</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Generate beautiful share cards for social media. Show your team
                or community how you&apos;re doing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm text-emerald-400 font-medium mb-3 tracking-wider uppercase">Simple Setup</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Three steps. Two minutes.
            </h2>
          </div>

          <div className="space-y-8">
            {[
              {
                step: "01",
                title: "Connect GitHub",
                desc: "One-click OAuth. We only read your activity — commits, PRs, reviews. Never your code.",
                icon: GitBranch,
                color: "emerald",
              },
              {
                step: "02",
                title: "Get Your First Report",
                desc: "AI analyzes your coding patterns and generates a comprehensive health report instantly.",
                icon: BarChart3,
                color: "blue",
              },
              {
                step: "03",
                title: "Improve Every Week",
                desc: "Track trends, chat with your AI coach, and build sustainable coding habits over time.",
                icon: TrendingUp,
                color: "purple",
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-6 items-start">
                <div className={`flex-shrink-0 w-14 h-14 rounded-2xl bg-${item.color}-500/10 border border-${item.color}-500/20 flex items-center justify-center`}>
                  <item.icon className={`w-6 h-6 text-${item.color}-400`} />
                </div>
                <div className="pt-1">
                  <p className="text-xs text-muted-foreground mb-1 font-mono">Step {item.step}</p>
                  <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="relative">
            <div className="absolute -inset-8 bg-gradient-to-r from-emerald-500/10 via-blue-500/10 to-purple-500/10 rounded-3xl blur-2xl" />
            <div className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-12 md:p-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Start coding smarter today
              </h2>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                Join developers who are building sustainable careers.
                Your future self will thank you.
              </p>
              <Link href="/login">
                <Button
                  size="lg"
                  className="bg-white text-black hover:bg-white/90 font-semibold text-base px-10 h-13 rounded-xl"
                >
                  <GitBranch className="w-4 h-4 mr-2" />
                  Connect GitHub — It&apos;s Free
                </Button>
              </Link>
              <p className="text-xs text-muted-foreground/50 mt-4">
                No credit card required. No code access needed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Activity className="w-5 h-5 text-emerald-400" />
            <span className="font-bold text-sm">Pulse</span>
            <span className="text-xs text-muted-foreground">by LocalBrain</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="https://localbrain.in" className="hover:text-foreground transition-colors">
              LocalBrain
            </a>
            <a href="https://github.com" className="hover:text-foreground transition-colors">
              GitHub
            </a>
            <Link href="/login" className="hover:text-foreground transition-colors">
              Sign in
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
