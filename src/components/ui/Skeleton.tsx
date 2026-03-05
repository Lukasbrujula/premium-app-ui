import { cn } from "@/lib/cn";

type SkeletonProps = {
  className?: string;
  rounded?: boolean;
};

export function Skeleton({ className, rounded }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse bg-surface-overlay",
        rounded ? "rounded-full" : "rounded-[var(--radius-md)]",
        className
      )}
    />
  );
}
