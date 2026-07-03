"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Check, GitBranch, Mail, Cpu, Loader2 } from "lucide-react";

const steps = [
  { id: 1, title: "Welcome", icon: GitBranch },
  { id: 2, title: "Email", icon: Mail },
  { id: 3, title: "LLM Setup", icon: Cpu },
  { id: 4, title: "Sync", icon: Check },
];

export default function SetupPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [emailDigest, setEmailDigest] = useState(true);
  const [email, setEmail] = useState("");
  const [llmProvider, setLlmProvider] = useState("groq");
  const [llmApiKey, setLlmApiKey] = useState("");
  const [syncing, setSyncing] = useState(false);

  async function handleComplete() {
    if (step < 4) {
      setStep(step + 1);
      return;
    }

    setSyncing(true);
    try {
      await fetch("/api/github/sync", { method: "POST" });
      await fetch("/api/reports/generate", { method: "POST" });
      router.push("/app");
    } catch (error) {
      console.error("Setup failed:", error);
    } finally {
      setSyncing(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-lg space-y-6">
        <div className="flex justify-center gap-2">
          {steps.map((s) => (
            <div
              key={s.id}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step >= s.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}
            >
              {step > s.id ? <Check className="w-4 h-4" /> : s.id}
            </div>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{steps[step - 1].title}</CardTitle>
          </CardHeader>
          <CardContent>
            {step === 1 && (
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  Welcome to LocalBrain Pulse! We'll analyze your GitHub activity to help you
                  understand your coding patterns and avoid burnout.
                </p>
                <p className="text-sm text-muted-foreground">
                  We only read your public activity. No code access required.
                </p>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="email-digest">Enable weekly email digest</Label>
                  <Switch id="email-digest" checked={emailDigest} onCheckedChange={setEmailDigest} />
                </div>
                {emailDigest && (
                  <div className="space-y-2">
                    <Label htmlFor="email">Email address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                )}
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Choose an LLM provider to generate AI-powered insights. Groq offers a free tier.
                </p>
                <div className="space-y-2">
                  <Label htmlFor="provider">Provider</Label>
                  <select
                    id="provider"
                    value={llmProvider}
                    onChange={(e) => setLlmProvider(e.target.value)}
                    className="w-full p-2 border rounded-md bg-background"
                  >
                    <option value="groq">Groq (Free)</option>
                    <option value="nvidia">NVIDIA NIM</option>
                    <option value="openrouter">OpenRouter</option>
                    <option value="gemini">Google Gemini</option>
                    <option value="mistral">Mistral</option>
                    <option value="ollama">Ollama (Local)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="api-key">API Key (optional)</Label>
                  <Input
                    id="api-key"
                    type="password"
                    placeholder="Paste your API key"
                    value={llmApiKey}
                    onChange={(e) => setLlmApiKey(e.target.value)}
                  />
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4 text-center">
                <p className="text-muted-foreground">
                  Ready to sync your first week of GitHub data!
                </p>
                {syncing && (
                  <div className="flex items-center justify-center gap-2 text-primary">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Syncing your GitHub data...</span>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <Button onClick={handleComplete} className="w-full" disabled={syncing}>
          {step < 4 ? "Continue" : syncing ? "Syncing..." : "Start Syncing"}
        </Button>
      </div>
    </div>
  );
}
