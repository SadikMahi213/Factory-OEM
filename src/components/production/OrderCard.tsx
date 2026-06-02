"use client";

import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import { STAGE_LABELS } from "@/types";
import type { ProductionOrder } from "@/types";
import { formatCurrency, getRiskColor } from "@/lib/utils";
import { Clock, AlertTriangle } from "lucide-react";

interface Props {
  order: ProductionOrder;
  isDragging?: boolean;
}

export function OrderCard({ order, isDragging }: Props) {
  return (
    <div
      className={`rounded-lg border bg-white p-4 transition-all ${
        isDragging
          ? "shadow-xl border-indigo-300 rotate-[2deg]"
          : "shadow-sm border-gray-200 hover:shadow-md hover:border-gray-300"
      } ${order.riskLevel === "high" ? "border-l-red-400 border-l-4" : order.riskLevel === "medium" ? "border-l-amber-400 border-l-4" : "border-l-emerald-400 border-l-4"}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-2">
        <div>
          <p className="text-sm font-semibold text-gray-900">{order.orderNumber}</p>
          <p className="text-xs text-gray-500 mt-0.5">{order.productType}</p>
        </div>
        <div className="flex items-center gap-1">
          {order.delayPredictionDays && order.delayPredictionDays > 0 && (
            <span className="text-xs text-amber-600 flex items-center gap-0.5 bg-amber-50 px-1.5 py-0.5 rounded">
              <Clock className="h-3 w-3" />
              +{order.delayPredictionDays}d
            </span>
          )}
        </div>
      </div>

      {/* Buyer & Merch */}
      <div className="flex items-center justify-between text-xs text-gray-400 mb-3">
        <span>{order.buyerName}</span>
        <span>{order.merchandiserName}</span>
      </div>

      {/* Progress */}
      <div className="mb-2">
        <div className="flex items-center justify-between text-xs mb-1">
          <span className="text-gray-500">{STAGE_LABELS[order.currentStage]}</span>
          <span className="font-medium text-gray-700">{order.stageProgress}%</span>
        </div>
        <ProgressBar value={order.stageProgress} size="sm" showLabel={false} />
        <div className="flex items-center justify-between text-xs text-gray-400 mt-1">
          <span>Daily: {order.dailyOutput}</span>
          <span>Target: {order.targetOutput}</span>
        </div>
      </div>

      {/* Bottleneck */}
      {order.bottleneck && (
        <div className="flex items-start gap-1.5 mt-2 pt-2 border-t border-gray-100">
          <AlertTriangle className="h-3 w-3 text-amber-500 mt-0.5 shrink-0" />
          <span className="text-[11px] text-amber-700 leading-tight">{order.bottleneck}</span>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-100">
        <span className="text-xs font-medium text-gray-900">{formatCurrency(order.totalValue)}</span>
        <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium border ${getRiskColor(order.riskLevel)}`}>
          {order.riskLevel.toUpperCase()}
        </span>
      </div>
    </div>
  );
}
