"use client";

import { SampleWorkflow } from "@/components/samples/SampleWorkflow";
import { sampleOrders, productionOrders } from "@/data/mock-data";
import { FlaskConical } from "lucide-react";

export default function SamplesPage() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-1">
          <FlaskConical className="h-4 w-4" />
          <span>Sample Management</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Sample → Bulk Workflow</h1>
        <p className="text-sm text-gray-400 mt-0.5">
          Proto → Fit → PP Sample approval workflow. Bulk production unlocks after PP approval.
        </p>
      </div>
      <SampleWorkflow samples={sampleOrders} orders={productionOrders} />
    </div>
  );
}
