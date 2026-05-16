"use client";

import { useEffect, useState } from "react";
import { Shield } from "lucide-react";

interface Props {
  totalChanges: number;
  isResolving?: boolean;
}

export function GovernanceGauge({ totalChanges, isResolving }: Props) {
  const [score, setScore] = useState(98);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    if (totalChanges > 0 && !isResolving) {
      setAnimating(true);
      // Drop score based on issues
      const drop = Math.min(totalChanges * 5, 40);
      setScore(Math.max(98 - drop, 55));
      setTimeout(() => setAnimating(false), 500);
    } else if (totalChanges === 0 || isResolving) {
      setAnimating(true);
      setScore(98);
      setTimeout(() => setAnimating(false), 500);
    }
  }, [totalChanges, isResolving]);

  const color = score >= 90 ? "#22c55e" : score >= 70 ? "#f59e0b" : "#ef4444";
  const circumference = 2 * Math.PI * 28;
  const progress = (score / 100) * circumference;

  return (
    <div className="flex items-center gap-2">
      <div className="relative w-10 h-10">
        <svg className="w-10 h-10 -rotate-90" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="28" fill="none" stroke="#1e1e2a" strokeWidth="4" />
          <circle
            cx="32" cy="32" r="28" fill="none"
            stroke={color}
            strokeWidth="4"
            strokeDasharray={`${progress} ${circumference}`}
            strokeLinecap="round"
            className={`transition-all duration-700 ${animating ? "ease-out" : ""}`}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`text-[9px] font-bold transition-colors duration-300`} style={{ color }}>{score}</span>
        </div>
      </div>
      <div className="hidden lg:block">
        <div className="text-[9px] uppercase tracking-wider text-[#555]">Data Quality</div>
        <div className="text-[10px] font-medium" style={{ color }}>
          {score >= 90 ? "Healthy" : score >= 70 ? "Degraded" : "Critical"}
        </div>
      </div>
    </div>
  );
}
