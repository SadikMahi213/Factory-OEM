"use client";

import { BuyerTable } from "@/components/buyers/BuyerTable";
import { buyers } from "@/data/mock-data";
import { Users } from "lucide-react";

export default function BuyersPage() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-1">
          <Users className="h-4 w-4" />
          <span>Buyer Management</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Buyers</h1>
        <p className="text-sm text-gray-400 mt-0.5">
          CRM-style buyer management with order history and communication logs
        </p>
      </div>
      <BuyerTable buyers={buyers} />
    </div>
  );
}
