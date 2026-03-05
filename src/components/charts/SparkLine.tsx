"use client";

import {
  AreaChart,
  Area,
  ResponsiveContainer,
} from "recharts";

type SparkLineProps = {
  data: number[];
  color?: string;
  height?: number;
  width?: number;
  className?: string;
};

export function SparkLine({
  data,
  color = "oklch(0.55 0.18 260)",
  height = 40,
  width = 100,
  className,
}: SparkLineProps) {
  const chartData = data.map((value, index) => ({ index, value }));

  return (
    <div className={className} style={{ width, height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 2, right: 2, left: 2, bottom: 2 }}>
          <defs>
            <linearGradient id={`spark-${color}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.3} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={1.5}
            fill={`url(#spark-${color})`}
            animationDuration={800}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
