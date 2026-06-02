"use client";

import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: number;
  icon?: React.ReactNode;
  className?: string;
}

export function KPICard({ title, value, subtitle, trend, icon, className }: KPICardProps) {
  const isPositive = trend !== undefined && trend >= 0;
  const isNegative = trend !== undefined && trend < 0;

  return (
    <div className={cn("rounded-xl border border-gray-200 bg-white p-5 transition-all hover:shadow-md hover:border-gray-300", className)}>
      <div className="flex items-start justify-between mb-3">
        <span className="text-sm font-medium text-gray-500 tracking-wide uppercase">{title}</span>
        {icon && (
          <div className="h-9 w-9 rounded-lg bg-gray-50 flex items-center justify-center text-gray-600">
            {icon}
          </div>
        )}
      </div>
      <div className="flex items-end gap-3">
        <span className="text-3xl font-bold text-gray-900 tracking-tight">{value}</span>
        {trend !== undefined && (
          <span
            className={cn(
              "flex items-center gap-1 text-sm font-medium px-1.5 py-0.5 rounded-md",
              isPositive && "text-emerald-700 bg-emerald-50",
              isNegative && "text-red-700 bg-red-50"
            )}
          >
            {isPositive ? <TrendingUp className="size-[14px]" /> : <TrendingDown className="size-[14px]" />}
            {Math.abs(trend)}%
          </span>
        )}
      </div>
      {subtitle && <p className="mt-1 text-sm text-gray-400">{subtitle}</p>}
    </div>
  );
}
