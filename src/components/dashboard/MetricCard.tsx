"use client";

import { Card } from "@/components/ui/Card";
import { SparkLine } from "@/components/charts/SparkLine";
import { AnimatedCounter } from "@/components/charts/AnimatedCounter";
import { cn } from "@/lib/cn";

type MetricCardProps = {
  title: string;
  value: number;
  prefix?: string;
  suffix?: string;
  change?: number;
  sparkData?: number[];
  className?: string;
};

export function MetricCard({
  title,
  value,
  prefix,
  suffix,
  change,
  sparkData,
  className,
}: MetricCardProps) {
  const isPositive = change !== undefined && change >= 0;
  const changeColor = isPositive ? "text-success" : "text-destructive";

  return (
    <Card className={cn("flex flex-col gap-3", className)}>
      <span className="text-sm font-medium text-text-secondary">{title}</span>
      <div className="flex items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <AnimatedCounter
            value={value}
            prefix={prefix}
            suffix={suffix}
            className="font-display text-3xl font-bold tracking-tight text-text-primary"
          />
          {change !== undefined && (
            <span className={cn("text-sm font-medium", changeColor)}>
              {isPositive ? "+" : ""}
              {change}%
            </span>
          )}
        </div>
        {sparkData && (
          <SparkLine
            data={sparkData}
            color={isPositive ? "oklch(0.6 0.15 155)" : "oklch(0.55 0.2 25)"}
            height={36}
            width={80}
          />
        )}
      </div>
    </Card>
  );
}
