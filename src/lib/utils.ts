import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat("en-US").format(num);
}

export function getRiskColor(level: string): string {
  switch (level) {
    case "low":
      return "text-emerald-600 bg-emerald-50 border-emerald-200";
    case "medium":
      return "text-amber-600 bg-amber-50 border-amber-200";
    case "high":
      return "text-red-600 bg-red-50 border-red-200";
    default:
      return "text-gray-600 bg-gray-50 border-gray-200";
  }
}

export function getRiskBg(level: string): string {
  switch (level) {
    case "low":
      return "bg-emerald-500";
    case "medium":
      return "bg-amber-500";
    case "high":
      return "bg-red-500";
    default:
      return "bg-gray-400";
  }
}

export function getStageColor(stage: string): string {
  switch (stage) {
    case "order_confirmed":
      return "bg-blue-500";
    case "fabric_sourcing":
      return "bg-indigo-500";
    case "cutting":
      return "bg-violet-500";
    case "printing":
      return "bg-purple-500";
    case "sewing":
      return "bg-pink-500";
    case "qc_inspection":
      return "bg-amber-500";
    case "packing":
      return "bg-orange-500";
    case "shipment_ready":
      return "bg-emerald-500";
    default:
      return "bg-gray-400";
  }
}
