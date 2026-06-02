"use client";

import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import { STAGE_LABELS } from "@/types";
import type { ProductionOrder } from "@/types";
import { formatCurrency, getRiskColor } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

interface Props {
  orders: ProductionOrder[];
}

export function RecentOrders({ orders }: Props) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <div>
          <h3 className="text-base font-semibold text-gray-900">Active Orders</h3>
          <p className="text-sm text-gray-400">{orders.length} orders in production</p>
        </div>
        <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
          View All <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left px-5 py-3 font-medium text-gray-400 text-xs uppercase tracking-wider">Order</th>
              <th className="text-left px-5 py-3 font-medium text-gray-400 text-xs uppercase tracking-wider">Product</th>
              <th className="text-left px-5 py-3 font-medium text-gray-400 text-xs uppercase tracking-wider">Buyer</th>
              <th className="text-left px-5 py-3 font-medium text-gray-400 text-xs uppercase tracking-wider">Stage</th>
              <th className="text-left px-5 py-3 font-medium text-gray-400 text-xs uppercase tracking-wider">Progress</th>
              <th className="text-left px-5 py-3 font-medium text-gray-400 text-xs uppercase tracking-wider">Value</th>
              <th className="text-left px-5 py-3 font-medium text-gray-400 text-xs uppercase tracking-wider">Risk</th>
            </tr>
          </thead>
          <tbody>
            {orders.slice(0, 7).map((order) => (
              <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                <td className="px-5 py-3.5">
                  <span className="font-medium text-gray-900">{order.orderNumber}</span>
                </td>
                <td className="px-5 py-3.5 text-gray-700">{order.productType}</td>
                <td className="px-5 py-3.5 text-gray-700">{order.buyerName}</td>
                <td className="px-5 py-3.5">
                  <Badge variant="info">{STAGE_LABELS[order.status]}</Badge>
                </td>
                <td className="px-5 py-3.5 min-w-[140px]">
                  <ProgressBar value={order.stageProgress} size="sm" />
                </td>
                <td className="px-5 py-3.5 text-gray-900 font-medium tabular-nums">
                  {formatCurrency(order.totalValue)}
                </td>
                <td className="px-5 py-3.5">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getRiskColor(order.riskLevel)}`}>
                    {order.riskLevel.charAt(0).toUpperCase() + order.riskLevel.slice(1)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
