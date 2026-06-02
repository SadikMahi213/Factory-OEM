"use client";

import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import type { SampleOrder, ProductionOrder } from "@/types";
import { SAMPLE_TYPE_LABELS, STAGE_LABELS } from "@/types";
import { formatDate, getRiskColor } from "@/lib/utils";
import {
  FlaskConical,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Clock,
  ArrowRight,
  Lock,
  Unlock,
} from "lucide-react";

interface Props {
  samples: SampleOrder[];
  orders: ProductionOrder[];
}

const sampleStatusIcon = (status: string) => {
  switch (status) {
    case "approved":
      return <CheckCircle2 className="h-4 w-4 text-emerald-600" />;
    case "rejected":
      return <XCircle className="h-4 w-4 text-red-600" />;
    case "revision":
      return <RefreshCw className="h-4 w-4 text-amber-600" />;
    default:
      return <Clock className="h-4 w-4 text-gray-400" />;
  }
};

const sampleStatusBadge = (status: string) => {
  switch (status) {
    case "approved":
      return { variant: "success" as const, label: "Approved" };
    case "rejected":
      return { variant: "danger" as const, label: "Rejected" };
    case "revision":
      return { variant: "warning" as const, label: "Revision" };
    default:
      return { variant: "default" as const, label: "Pending" };
  }
};

export function SampleWorkflow({ samples, orders }: Props) {
  // Group samples by order
  const ordersWithSamples = orders.filter((o) => o.sampleRequired);

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <p className="text-sm text-gray-400">Total Samples</p>
          <p className="text-2xl font-bold text-gray-900">{samples.length}</p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
          <p className="text-sm text-emerald-600">Approved</p>
          <p className="text-2xl font-bold text-emerald-700">
            {samples.filter((s) => s.status === "approved").length}
          </p>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
          <p className="text-sm text-amber-600">Pending / Revision</p>
          <p className="text-2xl font-bold text-amber-700">
            {samples.filter((s) => s.status === "pending" || s.status === "revision").length}
          </p>
        </div>
        <div className="rounded-xl border border-red-200 bg-red-50/50 p-4">
          <p className="text-sm text-red-600">Rejected</p>
          <p className="text-2xl font-bold text-red-700">
            {samples.filter((s) => s.status === "rejected").length}
          </p>
        </div>
      </div>

      {/* Sample → Bulk Workflow */}
      <div className="rounded-xl border border-gray-200 bg-white">
        <div className="px-5 py-4 border-b border-gray-100">
          <h3 className="text-base font-semibold text-gray-900">Sample → Bulk Workflow</h3>
          <p className="text-sm text-gray-400">
            Bulk production is unlocked only after PP Sample approval
          </p>
        </div>
        <div className="divide-y divide-gray-100">
          {ordersWithSamples.map((order) => {
            const orderSamples = samples.filter((s) => s.orderId === order.id);
            const latestPP = orderSamples.find((s) => s.sampleType === "pp");
            const isUnlocked = order.bulkUnlocked;

            return (
              <div key={order.id} className="px-5 py-4 hover:bg-gray-50/50 transition-colors">
                <div className="flex items-start gap-4">
                  <div className={`h-10 w-10 rounded-lg flex items-center justify-center shrink-0 ${
                    isUnlocked ? "bg-emerald-100" : "bg-gray-100"
                  }`}>
                    {isUnlocked ? (
                      <Unlock className="h-5 w-5 text-emerald-600" />
                    ) : (
                      <Lock className="h-5 w-5 text-gray-400" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <div>
                        <span className="font-semibold text-gray-900">{order.orderNumber}</span>
                        <span className="text-gray-400 mx-2">·</span>
                        <span className="text-sm text-gray-600">{order.productType}</span>
                      </div>
                      {isUnlocked ? (
                        <Badge variant="success">Bulk Unlocked</Badge>
                      ) : (
                        <Badge variant="warning">Awaiting Approval</Badge>
                      )}
                    </div>

                    {/* Sample stages */}
                    <div className="flex items-center gap-2 mt-3">
                      {(["proto", "fit", "pp"] as const).map((type, idx) => {
                        const sample = orderSamples.find((s) => s.sampleType === type);
                        const status = sample?.status ?? "pending";
                        const isActive = status === "approved";
                        const isCurrent = idx === orderSamples.length;

                        return (
                          <div key={type} className="flex items-center gap-2">
                            <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border ${
                              isActive
                                ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                                : status === "revision"
                                ? "bg-amber-50 border-amber-200 text-amber-700"
                                : status === "rejected"
                                ? "bg-red-50 border-red-200 text-red-700"
                                : "bg-gray-50 border-gray-200 text-gray-400"
                            }`}>
                              {sampleStatusIcon(status)}
                              {SAMPLE_TYPE_LABELS[type]}
                            </div>
                            {idx < 2 && (
                              <ArrowRight className="h-3.5 w-3.5 text-gray-300" />
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Sample details */}
                    {orderSamples.length > 0 && (
                      <div className="mt-3 space-y-1.5">
                        {orderSamples.map((sample) => {
                          const sb = sampleStatusBadge(sample.status);
                          return (
                            <div key={sample.id} className="flex items-center gap-3 text-xs text-gray-500 pl-1">
                              <Badge variant={sb.variant}>{sb.label}</Badge>
                              <span>{SAMPLE_TYPE_LABELS[sample.sampleType]}</span>
                              <span>Requested: {formatDate(sample.requestDate)}</span>
                              {sample.approvalDate && (
                                <span>Approved: {formatDate(sample.approvalDate)}</span>
                              )}
                              {sample.comments && (
                                <span className="text-gray-400 italic">· {sample.comments}</span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* All Samples */}
      <div className="rounded-xl border border-gray-200 bg-white">
        <div className="px-5 py-4 border-b border-gray-100">
          <h3 className="text-base font-semibold text-gray-900">All Sample Orders</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-5 py-3 font-medium text-gray-400 text-xs uppercase">Sample ID</th>
                <th className="text-left px-5 py-3 font-medium text-gray-400 text-xs uppercase">Order</th>
                <th className="text-left px-5 py-3 font-medium text-gray-400 text-xs uppercase">Type</th>
                <th className="text-left px-5 py-3 font-medium text-gray-400 text-xs uppercase">Status</th>
                <th className="text-left px-5 py-3 font-medium text-gray-400 text-xs uppercase">Requested</th>
                <th className="text-left px-5 py-3 font-medium text-gray-400 text-xs uppercase">Approved</th>
              </tr>
            </thead>
            <tbody>
              {samples.map((sample) => {
                const sb = sampleStatusBadge(sample.status);
                return (
                  <tr key={sample.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="px-5 py-3 font-medium text-gray-900">{sample.id}</td>
                    <td className="px-5 py-3 text-gray-700">{sample.orderId}</td>
                    <td className="px-5 py-3">{SAMPLE_TYPE_LABELS[sample.sampleType]}</td>
                    <td className="px-5 py-3"><Badge variant={sb.variant}>{sb.label}</Badge></td>
                    <td className="px-5 py-3 text-gray-600">{formatDate(sample.requestDate)}</td>
                    <td className="px-5 py-3 text-gray-600">
                      {sample.approvalDate ? formatDate(sample.approvalDate) : "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
