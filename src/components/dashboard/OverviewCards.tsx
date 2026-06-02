"use client";

import { KPICard } from "@/components/ui/kpi-card";
import { Package, TrendingUp, AlertTriangle, DollarSign, Users, Activity } from "lucide-react";
import type { DashboardMetrics } from "@/types";
import { formatCurrency, formatNumber } from "@/lib/utils";

interface Props {
  metrics: DashboardMetrics;
}

export function OverviewCards({ metrics }: Props) {
  const cards = [
    {
      title: "Active Orders",
      value: metrics.activeOrders,
      subtitle: `${metrics.onTrackOrders} on track · ${metrics.delayRiskOrders} at risk`,
      trend: 8.3,
      icon: <Package className="h-4.5 w-4.5" />,
    },
    {
      title: "Monthly Revenue",
      value: formatCurrency(metrics.monthlyRevenue),
      subtitle: "Current month",
      trend: metrics.revenueTrend,
      icon: <DollarSign className="h-4.5 w-4.5" />,
    },
    {
      title: "Total Buyers",
      value: metrics.totalBuyers,
      subtitle: "6 active · 1 inactive",
      trend: 20,
      icon: <Users className="h-4.5 w-4.5" />,
    },
    {
      title: "Production Efficiency",
      value: `${metrics.productionEfficiency}%`,
      subtitle: `${metrics.delayRiskOrders} orders flagged`,
      trend: metrics.efficiencyTrend,
      icon: <Activity className="h-4.5 w-4.5" />,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <KPICard key={card.title} {...card} />
      ))}
    </div>
  );
}
