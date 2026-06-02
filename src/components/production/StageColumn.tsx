"use client";

import { Droppable, Draggable } from "@hello-pangea/dnd";
import type { ProductionOrder, OrderStatus } from "@/types";
import { STAGE_LABELS } from "@/types";
import { OrderCard } from "./OrderCard";
import { getStageColor } from "@/lib/utils";

interface Props {
  stage: OrderStatus;
  orders: ProductionOrder[];
}

export function StageColumn({ stage, orders }: Props) {
  return (
    <div className="flex-shrink-0 w-[280px] flex flex-col bg-gray-100/80 rounded-xl border border-gray-200">
      {/* Column header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-200">
        <div className={`h-2.5 w-2.5 rounded-full ${getStageColor(stage)}`} />
        <h3 className="text-sm font-semibold text-gray-900">{STAGE_LABELS[stage]}</h3>
        <span className="ml-auto text-xs font-medium text-gray-400 bg-gray-200/60 px-2 py-0.5 rounded-full">
          {orders.length}
        </span>
      </div>

      {/* Droppable area */}
      <Droppable droppableId={stage}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex-1 p-3 space-y-3 min-h-[200px] overflow-y-auto transition-colors ${
              snapshot.isDraggingOver ? "bg-indigo-50/50" : ""
            }`}
          >
            {orders.map((order, index) => (
              <Draggable key={order.id} draggableId={order.id} index={index}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                  >
                    <OrderCard order={order} isDragging={snapshot.isDragging} />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
            {orders.length === 0 && (
              <div className="flex items-center justify-center h-20 text-xs text-gray-400 border-2 border-dashed border-gray-200 rounded-lg">
                No orders
              </div>
            )}
          </div>
        )}
      </Droppable>
    </div>
  );
}
