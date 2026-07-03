"use client";

import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { GitBranch, Activity } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-full max-w-md p-8 space-y-8">
        <div className="text-center">
          <Activity className="w-12 h-12 mx-auto text-primary mb-4" />
          <h1 className="text-2xl font-bold">LocalBrain Pulse</h1>
          <p className="text-muted-foreground mt-2">
            Your GitHub tells a story. We read it.
          </p>
        </div>

        <Button
          onClick={() => signIn("github", { callbackUrl: "/app/setup" })}
          className="w-full"
          size="lg"
        >
          <GitBranch className="w-5 h-5 mr-2" />
          Continue with GitHub
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          We only read your public activity. No code access required.
        </p>
      </div>
    </div>
  );
}
