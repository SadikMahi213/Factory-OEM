"use client";

import { RiskDashboard } from "@/components/delay-risk/RiskDashboard";
import { delayAlerts, productionOrders } from "@/data/mock-data";
import { AlertTriangle } from "lucide-react";

export default function DelayRiskPage() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-1">
          <AlertTriangle className="h-4 w-4" />
          <span>Risk Intelligence</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Delay Risk Intelligence</h1>
        <p className="text-sm text-gray-400 mt-0.5">
          Real-time risk scoring and predictive delay analysis across all production orders
        </p>
      </div>
      <RiskDashboard alerts={delayAlerts} orders={productionOrders} />
    </div>
  );
}
