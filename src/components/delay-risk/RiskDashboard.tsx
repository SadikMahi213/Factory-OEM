"use client";

import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import { STAGE_LABELS } from "@/types";
import type { DelayAlert, ProductionOrder } from "@/types";
import { getRiskColor, formatDate } from "@/lib/utils";
import { AlertTriangle, Clock, Shield } from "lucide-react";

interface Props {
  alerts: DelayAlert[];
  orders: ProductionOrder[];
}

export function RiskDashboard({ alerts, orders }: Props) {
  const highRisk = alerts.filter((a) => a.riskLevel === "high").length;
  const medRisk = alerts.filter((a) => a.riskLevel === "medium").length;
  const avgRiskScore = Math.round(
    alerts.reduce((sum, a) => sum + a.riskScore, 0) / alerts.length
  );

  // Orders with risk data for the table
  const riskOrders = orders
    .filter((o) => o.riskLevel !== "low")
    .sort((a, b) => b.riskScore - a.riskScore);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-red-200 bg-red-50/50 p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-lg bg-red-100 flex items-center justify-center">
              <AlertTriangle className="h-5 w-5 text-red-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-red-700">{highRisk}</p>
              <p className="text-sm text-red-600">High Risk Orders</p>
            </div>
          </div>
          <p className="text-xs text-red-500">Requires immediate management attention</p>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-lg bg-amber-100 flex items-center justify-center">
              <Clock className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-amber-700">{medRisk}</p>
              <p className="text-sm text-amber-600">At Risk Orders</p>
            </div>
          </div>
          <p className="text-xs text-amber-500">Monitor closely — intervention may be needed</p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-lg bg-indigo-100 flex items-center justify-center">
              <Shield className="h-5 w-5 text-indigo-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{avgRiskScore}</p>
              <p className="text-sm text-gray-500">Avg Risk Score</p>
            </div>
          </div>
          <div className="mt-2">
            <ProgressBar
              value={avgRiskScore}
              color={avgRiskScore > 60 ? "#ef4444" : avgRiskScore > 30 ? "#f59e0b" : "#10b981"}
              size="sm"
            />
          </div>
        </div>
      </div>

      {/* Alert Feed */}
      <div className="rounded-xl border border-gray-200 bg-white">
        <div className="px-5 py-4 border-b border-gray-100">
          <h3 className="text-base font-semibold text-gray-900">Active Delay Alerts</h3>
          <p className="text-sm text-gray-400">{alerts.length} unresolved alerts</p>
        </div>
        <div className="divide-y divide-gray-100">
          {alerts.map((alert) => (
            <div key={alert.id} className="px-5 py-4 hover:bg-gray-50/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${
                  alert.riskLevel === "high" ? "bg-red-100" : "bg-amber-100"
                }`}>
                  <AlertTriangle className={`h-4 w-4 ${
                    alert.riskLevel === "high" ? "text-red-600" : "text-amber-600"
                  }`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-gray-900">{alert.orderNumber}</span>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getRiskColor(alert.riskLevel)}`}>
                      Score: {alert.riskScore}
                    </span>
                    <Badge variant={alert.riskLevel === "high" ? "danger" : "warning"}>
                      +{alert.predictedDelayDays}d predicted
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{alert.reason}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span>Stage: {STAGE_LABELS[alert.stage]}</span>
                    <span>Flagged: {formatDate(alert.flaggedAt)}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Risk Table */}
      <div className="rounded-xl border border-gray-200 bg-white">
        <div className="px-5 py-4 border-b border-gray-100">
          <h3 className="text-base font-semibold text-gray-900">Risk Assessment — All Orders</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-5 py-3 font-medium text-gray-400 text-xs uppercase">Order</th>
                <th className="text-left px-5 py-3 font-medium text-gray-400 text-xs uppercase">Product</th>
                <th className="text-left px-5 py-3 font-medium text-gray-400 text-xs uppercase">Stage</th>
                <th className="text-left px-5 py-3 font-medium text-gray-400 text-xs uppercase">Risk Score</th>
                <th className="text-left px-5 py-3 font-medium text-gray-400 text-xs uppercase">Predicted Delay</th>
                <th className="text-left px-5 py-3 font-medium text-gray-400 text-xs uppercase">Level</th>
              </tr>
            </thead>
            <tbody>
              {riskOrders.map((order) => (
                <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                  <td className="px-5 py-3 font-medium text-gray-900">{order.orderNumber}</td>
                  <td className="px-5 py-3 text-gray-700">{order.productType}</td>
                  <td className="px-5 py-3">
                    <Badge variant="info">{STAGE_LABELS[order.status]}</Badge>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-20">
                        <ProgressBar value={order.riskScore} size="sm" showLabel={false} />
                      </div>
                      <span className="text-xs font-medium text-gray-700">{order.riskScore}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    {order.delayPredictionDays ? (
                      <span className="text-amber-600 font-medium">{order.delayPredictionDays} days</span>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>
                  <td className="px-5 py-3">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getRiskColor(order.riskLevel)}`}>
                      {order.riskLevel.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
