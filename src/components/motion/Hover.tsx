"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import { type ReactNode } from "react";

type HoverProps = {
  children: ReactNode;
  scale?: number;
  lift?: number;
  className?: string;
} & Omit<HTMLMotionProps<"div">, "children">;

export function Hover({
  children,
  scale = 1.02,
  lift = -2,
  className,
  ...props
}: HoverProps) {
  return (
    <motion.div
      whileHover={{ y: lift, scale }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
