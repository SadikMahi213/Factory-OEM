"use client";

import { ShipmentTimeline } from "@/components/shipments/ShipmentTimeline";
import { shipments } from "@/data/mock-data";
import { Ship } from "lucide-react";

export default function ShipmentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-1">
          <Ship className="h-4 w-4" />
          <span>Export & Shipment</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Shipment Tracking</h1>
        <p className="text-sm text-gray-400 mt-0.5">
          End-to-end shipment tracking with document management and timeline
        </p>
      </div>
      <ShipmentTimeline shipments={shipments} />
    </div>
  );
}
