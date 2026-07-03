"use client";

import { useRef } from "react";
import { toPng } from "html-to-image";
import { Button } from "@/components/ui/button";
import { Download, Share2, Activity } from "lucide-react";

interface ShareCardProps {
  username: string;
  weekStart: string;
  burnoutRiskScore: number;
  deepWorkPercent: number;
  totalCommits: number;
  topLanguages: Array<{ lang: string; percent: number }>;
}

export function ShareCard({
  username,
  weekStart,
  burnoutRiskScore,
  deepWorkPercent,
  totalCommits,
  topLanguages,
}: ShareCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const getBurnoutColor = () => {
    if (burnoutRiskScore >= 70) return { text: "#f87171", bg: "rgba(248,113,113,0.12)", ring: "#f87171" };
    if (burnoutRiskScore >= 50) return { text: "#fb923c", bg: "rgba(251,146,60,0.12)", ring: "#fb923c" };
    if (burnoutRiskScore >= 30) return { text: "#facc15", bg: "rgba(250,204,21,0.12)", ring: "#facc15" };
    return { text: "#4ade80", bg: "rgba(74,222,128,0.12)", ring: "#4ade80" };
  };

  const burnout = getBurnoutColor();
  const circumference = 2 * Math.PI * 36;
  const burnoutDash = (burnoutRiskScore / 100) * circumference;
  const deepDash = (deepWorkPercent / 100) * circumference;

  const handleDownload = async () => {
    if (!cardRef.current) return;
    const dataUrl = await toPng(cardRef.current, { quality: 0.95, pixelRatio: 2 });
    const link = document.createElement("a");
    link.download = `pulse-${username}-${weekStart}.png`;
    link.href = dataUrl;
    link.click();
  };

  return (
    <div className="space-y-4">
      <div
        ref={cardRef}
        className="w-[440px] overflow-hidden"
        style={{
          background: "linear-gradient(145deg, #0a0a0f 0%, #111118 50%, #0d0d14 100%)",
          borderRadius: "16px",
          border: "1px solid rgba(255,255,255,0.06)",
          boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.03)",
        }}
      >
        {/* Top gradient accent line */}
        <div
          className="h-[1px] w-full"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(74,222,128,0.4), rgba(59,130,246,0.4), rgba(168,85,247,0.4), transparent)",
          }}
        />

        <div className="p-7">
          {/* Header */}
          <div className="flex items-center justify-between mb-7">
            <div className="flex items-center gap-3.5">
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center text-white font-semibold text-sm"
                style={{
                  background: "linear-gradient(135deg, #6366f1, #a855f7, #ec4899)",
                  boxShadow: "0 0 20px rgba(139,92,246,0.3)",
                }}
              >
                {username[0].toUpperCase()}
              </div>
              <div>
                <p className="text-white font-semibold text-[15px] tracking-tight">{username}</p>
                <p className="text-[#666] text-xs mt-0.5 font-mono">{weekStart}</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full" style={{ background: burnout.bg, border: `1px solid ${burnout.text}22` }}>
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: burnout.text }} />
              <span className="text-[11px] font-medium" style={{ color: burnout.text }}>
                {burnoutRiskScore <= 30 ? "Healthy" : burnoutRiskScore <= 50 ? "Moderate" : "High Risk"}
              </span>
            </div>
          </div>

          {/* Metrics row with SVG rings */}
          <div className="grid grid-cols-3 gap-5 mb-7">
            {/* Burnout ring */}
            <div className="flex flex-col items-center">
              <div className="relative w-[82px] h-[82px] mb-2">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 82 82">
                  <circle cx="41" cy="41" r="36" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="5" />
                  <circle
                    cx="41" cy="41" r="36" fill="none"
                    stroke={burnout.ring}
                    strokeWidth="5"
                    strokeDasharray={`${burnoutDash} ${circumference}`}
                    strokeLinecap="round"
                    style={{ filter: `drop-shadow(0 0 6px ${burnout.text}40)` }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xl font-bold text-white leading-none">{burnoutRiskScore}</span>
                  <span className="text-[9px] text-[#555] mt-0.5">/100</span>
                </div>
              </div>
              <span className="text-[11px] text-[#666] font-medium">Burnout</span>
            </div>

            {/* Deep work ring */}
            <div className="flex flex-col items-center">
              <div className="relative w-[82px] h-[82px] mb-2">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 82 82">
                  <circle cx="41" cy="41" r="36" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="5" />
                  <circle
                    cx="41" cy="41" r="36" fill="none"
                    stroke="#60a5fa"
                    strokeWidth="5"
                    strokeDasharray={`${deepDash} ${circumference}`}
                    strokeLinecap="round"
                    style={{ filter: "drop-shadow(0 0 6px rgba(96,165,250,0.3))" }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xl font-bold text-white leading-none">{deepWorkPercent}<span className="text-sm">%</span></span>
                </div>
              </div>
              <span className="text-[11px] text-[#666] font-medium">Deep Work</span>
            </div>

            {/* Commits */}
            <div className="flex flex-col items-center">
              <div className="relative w-[82px] h-[82px] mb-2 flex items-center justify-center">
                <div
                  className="w-full h-full rounded-full flex items-center justify-center"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.04)",
                  }}
                >
                  <span className="text-2xl font-bold text-white">{totalCommits}</span>
                </div>
              </div>
              <span className="text-[11px] text-[#666] font-medium">Commits</span>
            </div>
          </div>

          {/* Languages */}
          {topLanguages.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[11px] text-[#555] font-medium uppercase tracking-wider">Languages</span>
              </div>
              <div className="flex gap-1.5">
                {topLanguages.slice(0, 4).map((lang, i) => {
                  const colors = ["#60a5fa", "#a78bfa", "#f472b6", "#fb923c"];
                  return (
                    <div
                      key={lang.lang}
                      className="flex items-center gap-1.5 px-2.5 py-1 rounded-md"
                      style={{
                        background: `${colors[i]}10`,
                        border: `1px solid ${colors[i]}20`,
                      }}
                    >
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: colors[i] }} />
                      <span className="text-[11px] font-medium text-white">{lang.lang}</span>
                      <span className="text-[10px] text-[#666]">{lang.percent}%</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Footer */}
          <div
            className="pt-5 flex items-center justify-between"
            style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}
          >
            <div className="flex items-center gap-2">
              <Activity className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-[12px] font-semibold text-[#888] tracking-tight">Pulse</span>
              <span className="text-[11px] text-[#444]">by LocalBrain</span>
            </div>
            <span className="text-[10px] text-[#333] font-mono">pulse.localbrain.in</span>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-2">
        <Button
          onClick={handleDownload}
          className="flex-1 bg-white text-black hover:bg-white/90 font-medium"
        >
          <Download className="w-4 h-4 mr-2" />
          Download PNG
        </Button>
        <Button
          variant="outline"
          onClick={() => navigator.clipboard.writeText(window.location.href)}
          className="border-white/10 hover:bg-white/5"
        >
          <Share2 className="w-4 h-4 mr-2" />
          Copy Link
        </Button>
      </div>
    </div>
  );
}
