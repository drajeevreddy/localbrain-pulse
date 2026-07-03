"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface BurnoutRingProps {
  score: number;
  level: string;
}

export function BurnoutRing({ score, level }: BurnoutRingProps) {
  const getColor = () => {
    if (level === "critical") return "text-red-500";
    if (level === "high") return "text-orange-500";
    if (level === "medium") return "text-yellow-500";
    return "text-green-500";
  };

  const getBgColor = () => {
    if (level === "critical") return "bg-red-500/10";
    if (level === "high") return "bg-orange-500/10";
    if (level === "medium") return "bg-yellow-500/10";
    return "bg-green-500/10";
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Burnout Risk</CardTitle>
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${getBgColor()} ${getColor()}`}>
          {level?.toUpperCase()}
        </span>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-center">
          <div className={`relative w-32 h-32 ${getBgColor()} rounded-full flex items-center justify-center`}>
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                className="text-muted"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeDasharray={`${score * 2.51} 251`}
                className={getColor()}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-3xl font-bold ${getColor()}`}>{score}</span>
              <span className="text-xs text-muted-foreground">/ 100</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
