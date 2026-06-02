"use client";

import { KanbanBoard } from "@/components/production/KanbanBoard";
import { Factory } from "lucide-react";

export default function ProductionPage() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-1">
          <Factory className="h-4 w-4" />
          <span>Production</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Production Pipeline</h1>
        <p className="text-sm text-gray-400 mt-0.5">
          Kanban-style production tracking with drag-and-drop status updates
        </p>
      </div>
      <KanbanBoard />
    </div>
  );
}
