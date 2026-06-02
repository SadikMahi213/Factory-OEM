"use client";

import { Badge } from "@/components/ui/badge";
import type { Shipment, ShipmentStatus } from "@/types";
import { formatDate } from "@/lib/utils";
import {
  Ship,
  Anchor,
  FileText,
  ClipboardList,
  ScrollText,
  Award,
  CheckCircle2,
  Clock,
  ArrowRight,
  Package,
  MapPin,
} from "lucide-react";

interface Props {
  shipments: Shipment[];
}

const statusConfig: Record<ShipmentStatus, { label: string; icon: React.ElementType; color: string; bg: string }> = {
  documentation: { label: "Documentation", icon: FileText, color: "text-blue-600", bg: "bg-blue-100" },
  container_loading: { label: "Container Loading", icon: Package, color: "text-indigo-600", bg: "bg-indigo-100" },
  departed: { label: "Departed", icon: Ship, color: "text-violet-600", bg: "bg-violet-100" },
  in_transit: { label: "In Transit", icon: Anchor, color: "text-purple-600", bg: "bg-purple-100" },
  arrived: { label: "Arrived", icon: MapPin, color: "text-emerald-600", bg: "bg-emerald-100" },
  cleared: { label: "Cleared", icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-100" },
};

const statusFlow: ShipmentStatus[] = [
  "documentation",
  "container_loading",
  "departed",
  "in_transit",
  "arrived",
  "cleared",
];

const docTypeIcons: Record<string, React.ElementType> = {
  invoice: FileText,
  packing_list: ClipboardList,
  bill_of_lading: ScrollText,
  certificate: Award,
};

const docTypeLabels: Record<string, string> = {
  invoice: "Commercial Invoice",
  packing_list: "Packing List",
  bill_of_lading: "Bill of Lading",
  certificate: "Certificate of Origin",
};

export function ShipmentTimeline({ shipments }: Props) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6">
        {shipments.map((shipment) => {
          const StatusIcon = statusConfig[shipment.status].icon;
          const currentIdx = statusFlow.indexOf(shipment.status);

          return (
            <div key={shipment.id} className="rounded-xl border border-gray-200 bg-white p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-start gap-4">
                  <div className={`h-12 w-12 rounded-xl ${statusConfig[shipment.status].bg} flex items-center justify-center`}>
                    <StatusIcon className={`h-6 w-6 ${statusConfig[shipment.status].color}`} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {shipment.orderNumber}
                    </h3>
                    <p className="text-sm text-gray-500">{shipment.buyerName}</p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                      <span>Container: {shipment.containerRef}</span>
                      <span>{shipment.incoterm}</span>
                      <span>{shipment.carrier}</span>
                    </div>
                  </div>
                </div>
                <Badge variant={
                  shipment.status === "departed" || shipment.status === "in_transit" ? "info" :
                  shipment.status === "arrived" || shipment.status === "cleared" ? "success" : "warning"
                }>
                  {statusConfig[shipment.status].label}
                </Badge>
              </div>

              {/* Route */}
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-5 bg-gray-50 rounded-lg px-4 py-2.5">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span>{shipment.originPort}</span>
                <ArrowRight className="h-3.5 w-3.5 text-gray-300" />
                <MapPin className="h-4 w-4 text-gray-400" />
                <span>{shipment.destinationPort}</span>
                <span className="text-gray-300 mx-2">|</span>
                <Clock className="h-3.5 w-3.5 text-gray-400" />
                <span>ETD: {formatDate(shipment.etd)}</span>
                <span className="text-gray-300">→</span>
                <span>ETA: {formatDate(shipment.eta)}</span>
              </div>

              {/* Status Timeline */}
              <div className="mb-5">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">Shipment Progress</p>
                <div className="flex items-center gap-1">
                  {statusFlow.map((s, idx) => {
                    const isCompleted = idx <= currentIdx;
                    const isCurrent = idx === currentIdx;
                    const config = statusConfig[s];
                    const Icon = config.icon;
                    return (
                      <div key={s} className="flex-1 flex items-center">
                        <div className={`flex items-center gap-1.5 ${
                          isCompleted ? "text-gray-900" : "text-gray-300"
                        }`}>
                          <div className={`h-7 w-7 rounded-full flex items-center justify-center ${
                            isCurrent ? `${config.bg} border-2 border-current` :
                            isCompleted ? config.bg : "bg-gray-100"
                          }`}>
                            <Icon className={`h-3.5 w-3.5 ${
                              isCompleted ? config.color : "text-gray-300"
                            }`} />
                          </div>
                          <span className={`text-[10px] font-medium hidden sm:inline ${
                            isCompleted ? "text-gray-700" : "text-gray-300"
                          }`}>{config.label}</span>
                        </div>
                        {idx < statusFlow.length - 1 && (
                          <div className={`flex-1 h-px mx-1 ${
                            idx < currentIdx ? "bg-indigo-400" : "bg-gray-200"
                          }`} />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Tracking Events */}
              <div className="mb-5">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">Tracking Events</p>
                <div className="space-y-3">
                  {shipment.trackingEvents.map((event, idx) => (
                    <div key={idx} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div className="h-3 w-3 rounded-full bg-indigo-500 border-2 border-white ring-1 ring-indigo-200" />
                        {idx < shipment.trackingEvents.length - 1 && (
                          <div className="w-px flex-1 bg-gray-200 my-1" />
                        )}
                      </div>
                      <div className="pb-1">
                        <p className="text-sm font-medium text-gray-900">{event.description}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{event.location} · {formatDate(event.date)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Documents */}
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">Shipping Documents</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {shipment.documents.map((doc) => {
                    const DocIcon = docTypeIcons[doc.type] || FileText;
                    return (
                      <div
                        key={doc.id}
                        className={`rounded-lg border p-3 ${
                          doc.status === "generated" || doc.status === "sent"
                            ? "border-emerald-200 bg-emerald-50/50"
                            : "border-gray-200 bg-gray-50"
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <DocIcon className={`h-4 w-4 mt-0.5 ${
                            doc.status === "generated" || doc.status === "sent"
                              ? "text-emerald-600" : "text-gray-400"
                          }`} />
                          <div>
                            <p className="text-xs font-medium text-gray-900">{docTypeLabels[doc.type]}</p>
                            <p className="text-[10px] text-gray-400 mt-0.5 capitalize">{doc.status}</p>
                          </div>
                          {doc.status === "sent" && (
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 ml-auto" />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
