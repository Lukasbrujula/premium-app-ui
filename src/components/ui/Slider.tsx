"use client";

import { motion, useMotionValue, useTransform } from "motion/react";
import { useRef, useEffect } from "react";
import { cn } from "@/lib/cn";

type SliderProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  className?: string;
  label?: string;
};

export function Slider({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  className,
  label,
}: SliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const percentage = ((value - min) / (max - min)) * 100;

  const width = useTransform(x, () => `${percentage}%`);

  useEffect(() => {
    if (trackRef.current) {
      const trackWidth = trackRef.current.offsetWidth;
      x.set((percentage / 100) * trackWidth);
    }
  }, [percentage, x]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const newValue = Number(e.target.value);
    const stepped = Math.round(newValue / step) * step;
    onChange(Math.min(max, Math.max(min, stepped)));
  }

  return (
    <div className={cn("relative w-full", className)}>
      {label && <span className="sr-only">{label}</span>}
      <div
        ref={trackRef}
        className="relative h-2 w-full rounded-full bg-surface-overlay"
      >
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-accent"
          style={{ width }}
        />
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={handleChange}
        aria-label={label}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
      />
    </div>
  );
}
