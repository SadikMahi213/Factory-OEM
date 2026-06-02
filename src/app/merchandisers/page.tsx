"use client";

import { MerchandiserGrid } from "@/components/merchandisers/MerchandiserGrid";
import { merchandisers, tasks, productionOrders } from "@/data/mock-data";
import { UserCog } from "lucide-react";

export default function MerchandisersPage() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-1">
          <UserCog className="h-4 w-4" />
          <span>Merchandiser Management</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Merchandisers</h1>
        <p className="text-sm text-gray-400 mt-0.5">
          Workload balancing, task management, and order assignment tracking
        </p>
      </div>
      <MerchandiserGrid merchandisers={merchandisers} tasks={tasks} orders={productionOrders} />
    </div>
  );
}
