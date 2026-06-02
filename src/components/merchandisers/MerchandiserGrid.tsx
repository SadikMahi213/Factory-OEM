"use client";

import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import type { Merchandiser, Task, ProductionOrder } from "@/types";
import { formatDate, getRiskColor } from "@/lib/utils";
import {
  UserCircle,
  Briefcase,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ListTodo,
} from "lucide-react";

interface Props {
  merchandisers: Merchandiser[];
  tasks: Task[];
  orders: ProductionOrder[];
}

export function MerchandiserGrid({ merchandisers, tasks, orders }: Props) {
  return (
    <div className="space-y-6">
      {/* Workload Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {merchandisers.map((m) => {
          const assignedOrders = orders.filter((o) => o.merchandiserId === m.id);
          const overdueTasks = tasks.filter((t) => t.assignedTo === m.id && t.status === "overdue");
          const pendingTasks = tasks.filter((t) => t.assignedTo === m.id && t.status === "pending");

          return (
            <div key={m.id} className="rounded-xl border border-gray-200 bg-white p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-sm font-bold text-white">
                    {m.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{m.name}</p>
                    <p className="text-xs text-gray-400">{m.email}</p>
                  </div>
                </div>
              </div>

              {/* Workload bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-gray-500">Workload</span>
                  <span className={`font-medium ${
                    m.workload > 80 ? "text-red-600" : m.workload > 65 ? "text-amber-600" : "text-emerald-600"
                  }`}>{m.workload}%</span>
                </div>
                <ProgressBar value={m.workload} size="sm" />
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 mb-3">
                <div className="text-center p-2 rounded-lg bg-gray-50">
                  <Briefcase className="h-3.5 w-3.5 text-gray-400 mx-auto mb-0.5" />
                  <p className="text-sm font-bold text-gray-900">{m.assignedOrders}</p>
                  <p className="text-[10px] text-gray-400">Orders</p>
                </div>
                <div className="text-center p-2 rounded-lg bg-amber-50">
                  <Clock className="h-3.5 w-3.5 text-amber-500 mx-auto mb-0.5" />
                  <p className="text-sm font-bold text-amber-700">{m.overdueTasks}</p>
                  <p className="text-[10px] text-amber-500">Overdue</p>
                </div>
                <div className="text-center p-2 rounded-lg bg-emerald-50">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 mx-auto mb-0.5" />
                  <p className="text-sm font-bold text-emerald-700">{m.completedTasks}</p>
                  <p className="text-[10px] text-emerald-500">Done</p>
                </div>
              </div>

              {/* Assigned Orders */}
              <div>
                <p className="text-xs font-medium text-gray-500 mb-1.5">Assigned Orders</p>
                {assignedOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between py-1 text-xs">
                    <span className="text-gray-700">{order.orderNumber}</span>
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium border ${getRiskColor(order.riskLevel)}`}>
                      {order.riskLevel.toUpperCase()}
                    </span>
                  </div>
                ))}
              </div>

              {/* Skills */}
              <div className="mt-3 pt-3 border-t border-gray-100">
                <div className="flex flex-wrap gap-1">
                  {m.specialties.map((s) => (
                    <Badge key={s} variant="info">{s}</Badge>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Task List */}
      <div className="rounded-xl border border-gray-200 bg-white">
        <div className="px-5 py-4 border-b border-gray-100">
          <h3 className="text-base font-semibold text-gray-900">All Tasks</h3>
          <p className="text-sm text-gray-400">
            {tasks.filter((t) => t.status === "overdue").length} overdue ·{" "}
            {tasks.filter((t) => t.status === "pending").length} pending
          </p>
        </div>
        <div className="divide-y divide-gray-100">
          {tasks.map((task) => {
            const merch = merchandisers.find((m) => m.id === task.assignedTo);
            const isOverdue = task.status === "overdue";
            const isCompleted = task.status === "completed";

            return (
              <div key={task.id} className={`px-5 py-3.5 hover:bg-gray-50/50 transition-colors ${
                isOverdue ? "bg-red-50/30" : ""
              }`}>
                <div className="flex items-start gap-3">
                  <div className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                    isCompleted ? "bg-emerald-100" : isOverdue ? "bg-red-100" : "bg-gray-100"
                  }`}>
                    {isCompleted ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    ) : isOverdue ? (
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                    ) : (
                      <ListTodo className="h-4 w-4 text-gray-500" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-medium ${
                        isCompleted ? "text-gray-400 line-through" : "text-gray-900"
                      }`}>{task.title}</span>
                      <Badge variant={
                        isCompleted ? "success" : isOverdue ? "danger" : task.status === "in_progress" ? "info" : "default"
                      }>
                        {task.status.replace("_", " ")}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{task.description}</p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                      <span>Order: {task.orderId}</span>
                      <span>Due: {formatDate(task.dueDate)}</span>
                      {merch && <span>Assigned: {merch.name}</span>}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
