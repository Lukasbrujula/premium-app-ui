"use client";

import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";

type Column<T> = {
  key: keyof T;
  header: string;
  render?: (value: T[keyof T], row: T) => React.ReactNode;
  sortable?: boolean;
};

type DataTableProps<T> = {
  data: T[];
  columns: Column<T>[];
  className?: string;
};

type SortConfig<T> = {
  key: keyof T;
  direction: "asc" | "desc";
} | null;

export function DataTable<T extends Record<string, unknown>>({
  data,
  columns,
  className,
}: DataTableProps<T>) {
  const [sort, setSort] = useState<SortConfig<T>>(null);

  const sortedData = useMemo(() => {
    if (!sort) return data;

    return [...data].sort((a, b) => {
      const aVal = a[sort.key];
      const bVal = b[sort.key];

      if (aVal === bVal) return 0;
      if (aVal == null) return 1;
      if (bVal == null) return -1;

      const comparison = aVal < bVal ? -1 : 1;
      return sort.direction === "asc" ? comparison : -comparison;
    });
  }, [data, sort]);

  function toggleSort(key: keyof T) {
    setSort((prev) => {
      if (prev?.key !== key) return { key, direction: "asc" };
      if (prev.direction === "asc") return { key, direction: "desc" };
      return null;
    });
  }

  return (
    <div className={cn("overflow-x-auto rounded-[var(--radius-lg)] border border-border", className)}>
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-border bg-surface-overlay">
            {columns.map((col) => (
              <th
                key={String(col.key)}
                className={cn(
                  "px-4 py-3 font-medium text-text-secondary",
                  col.sortable && "cursor-pointer select-none hover:text-text-primary"
                )}
                onClick={() => col.sortable && toggleSort(col.key)}
              >
                <span className="flex items-center gap-1">
                  {col.header}
                  {sort?.key === col.key && (
                    <span className="text-xs">{sort.direction === "asc" ? "\u2191" : "\u2193"}</span>
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedData.map((row, i) => (
            <motion.tr
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.02 }}
              className="border-b border-border last:border-0 transition-colors hover:bg-surface-overlay"
            >
              {columns.map((col) => (
                <td key={String(col.key)} className="px-4 py-3 text-text-primary">
                  {col.render
                    ? col.render(row[col.key], row)
                    : String(row[col.key] ?? "")}
                </td>
              ))}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
