"use client";

import { OverviewCards } from "@/components/dashboard/OverviewCards";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { ProductionEfficiency } from "@/components/dashboard/ProductionEfficiency";
import { RecentOrders } from "@/components/dashboard/RecentOrders";
import { dashboardMetrics, productionOrders, factory } from "@/data/mock-data";
import { Building2, Factory } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-1">
            <Factory className="h-4 w-4" />
            <span>{factory.location}</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">{factory.name}</h1>
          <p className="text-sm text-gray-400 mt-0.5">
            Production efficiency: {factory.efficiency}% · Monthly capacity: {factory.capacity.toLocaleString()} units
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-medium">
          <Building2 className="h-3.5 w-3.5" />
          OMS v2 Enterprise
        </div>
      </div>

      {/* KPI Cards */}
      <OverviewCards metrics={dashboardMetrics} />

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueChart data={dashboardMetrics.revenueHistory} />
        </div>
        <ProductionEfficiency data={dashboardMetrics.ordersByStage} />
      </div>

      {/* Recent Orders Table */}
      <RecentOrders orders={productionOrders} />
    </div>
  );
}
