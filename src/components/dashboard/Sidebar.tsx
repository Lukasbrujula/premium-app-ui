"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/cn";
import { type ReactNode } from "react";

type SidebarItem = {
  id: string;
  label: string;
  icon?: ReactNode;
  href?: string;
};

type SidebarProps = {
  items: SidebarItem[];
  activeItem?: string;
  onSelect?: (id: string) => void;
  header?: ReactNode;
  className?: string;
};

export function Sidebar({
  items,
  activeItem,
  onSelect,
  header,
  className,
}: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.aside
      animate={{ width: collapsed ? 64 : 256 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "flex h-full flex-col border-r border-border bg-surface-elevated",
        className
      )}
    >
      <div className="flex items-center justify-between p-4">
        <AnimatePresence>
          {!collapsed && header && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="overflow-hidden"
            >
              {header}
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={() => setCollapsed((prev) => !prev)}
          className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] text-text-secondary hover:bg-surface-overlay hover:text-text-primary"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            {collapsed ? (
              <path d="M6 4l4 4-4 4" />
            ) : (
              <path d="M10 4l-4 4 4 4" />
            )}
          </svg>
        </button>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-2">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelect?.(item.id)}
            className={cn(
              "relative flex items-center gap-3 rounded-[var(--radius-md)] px-3 py-2.5 text-sm font-medium transition-colors",
              activeItem === item.id
                ? "text-text-primary"
                : "text-text-secondary hover:text-text-primary hover:bg-surface-overlay"
            )}
          >
            {activeItem === item.id && (
              <motion.div
                layoutId="sidebar-active"
                className="absolute inset-0 rounded-[var(--radius-md)] bg-accent-subtle"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-3">
              {item.icon && <span className="flex-shrink-0">{item.icon}</span>}
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: "auto" }}
                    exit={{ opacity: 0, width: 0 }}
                    className="overflow-hidden whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
          </button>
        ))}
      </nav>
    </motion.aside>
  );
}
