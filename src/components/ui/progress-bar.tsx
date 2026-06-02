"use client";

import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  max?: number;
  size?: "sm" | "md" | "lg";
  color?: string;
  showLabel?: boolean;
  className?: string;
}

export function ProgressBar({
  value,
  max = 100,
  size = "md",
  color,
  showLabel = true,
  className,
}: ProgressBarProps) {
  const pct = Math.min((value / max) * 100, 100);
  const heights = { sm: "h-1.5", md: "h-2.5", lg: "h-3.5" };

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div
        className={cn("flex-1 rounded-full bg-gray-100 overflow-hidden", heights[size])}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
      >
        <div
          className={cn("h-full rounded-full transition-all duration-500", heights[size])}
          style={{
            width: `${pct}%`,
            backgroundColor: color ?? (pct >= 80 ? "#10b981" : pct >= 50 ? "#f59e0b" : "#ef4444"),
          }}
        />
      </div>
      {showLabel && (
        <span className="text-xs font-semibold text-gray-600 tabular-nums min-w-[3ch] text-right">
          {Math.round(pct)}%
        </span>
      )}
    </div>
  );
}
