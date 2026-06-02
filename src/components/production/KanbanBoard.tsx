"use client";

import { useState, useCallback } from "react";
import { DragDropContext, type DropResult } from "@hello-pangea/dnd";
import type { ProductionOrder, OrderStatus } from "@/types";
import { PRODUCTION_STAGES } from "@/types";
import { StageColumn } from "./StageColumn";
import { productionOrders } from "@/data/mock-data";

export function KanbanBoard() {
  const [orders, setOrders] = useState<ProductionOrder[]>(productionOrders);

  const getOrdersByStage = useCallback(
    (stage: OrderStatus) => {
      return orders
        .filter((o) => o.status === stage)
        .sort((a, b) => b.stageProgress - a.stageProgress);
    },
    [orders]
  );

  const onDragEnd = useCallback((result: DropResult) => {
    const { source, destination, draggableId } = result;

    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    setOrders((prev) =>
      prev.map((order) => {
        if (order.id === draggableId) {
          return {
            ...order,
            status: destination.droppableId as OrderStatus,
            stageProgress: Math.min(
              order.stageProgress + 10,
              100
            ),
            currentStage: destination.droppableId as OrderStatus,
          };
        }
        return order;
      })
    );
  }, []);

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      <div className="flex items-center justify-between mb-4 px-1">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Production Pipeline</h2>
          <p className="text-sm text-gray-400">Drag orders between stages to update status</p>
        </div>
        <div className="flex items-center gap-3 text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> On Track
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-amber-500" /> At Risk
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-red-500" /> Delayed
          </span>
        </div>
      </div>
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {PRODUCTION_STAGES.map((stage) => (
            <StageColumn key={stage} stage={stage} orders={getOrdersByStage(stage)} />
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}
