"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

interface Props {
  data: { stage: string; count: number }[];
}

const COLORS = [
  "#6366f1", "#8b5cf6", "#a855f7", "#d946ef",
  "#ec4899", "#f59e0b", "#f97316", "#10b981",
];

export function ProductionEfficiency({ data }: Props) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <h3 className="text-base font-semibold text-gray-900 mb-1">Orders by Stage</h3>
      <p className="text-sm text-gray-400 mb-4">Current distribution across production pipeline</p>
      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={2}
              dataKey="count"
            >
              {data.map((_, idx) => (
                <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 mt-1">
        {data.map((item, idx) => (
          <div key={item.stage} className="flex items-center gap-2 text-xs">
            <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS[idx] }} />
            <span className="text-gray-600">{item.stage}</span>
            <span className="text-gray-900 font-medium ml-auto">{item.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
