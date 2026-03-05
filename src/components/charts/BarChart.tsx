"use client";

import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type DataPoint = {
  name: string;
  value: number;
  [key: string]: string | number;
};

type BarChartProps = {
  data: DataPoint[];
  dataKey?: string;
  height?: number;
  barColor?: string;
  radius?: number;
  className?: string;
};

export function BarChart({
  data,
  dataKey = "value",
  height = 300,
  barColor = "oklch(0.55 0.18 260)",
  radius = 6,
  className,
}: BarChartProps) {
  return (
    <div className={className}>
      <ResponsiveContainer width="100%" height={height}>
        <RechartsBarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="oklch(0.85 0.005 260)"
            vertical={false}
          />
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "oklch(0.5 0.01 260)" }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "oklch(0.5 0.01 260)" }}
          />
          <Tooltip
            contentStyle={{
              background: "oklch(1 0 0)",
              border: "1px solid oklch(0.9 0.005 260)",
              borderRadius: "var(--radius-md)",
              boxShadow: "var(--shadow-md)",
              fontSize: 13,
            }}
          />
          <Bar
            dataKey={dataKey}
            fill={barColor}
            radius={[radius, radius, 0, 0]}
            animationDuration={1000}
            animationEasing="ease-out"
          />
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  );
}
