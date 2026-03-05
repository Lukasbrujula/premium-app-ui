"use client";

import { ThreeCanvas } from "@/providers/ThreeCanvas";
import { type ReactNode } from "react";

type SceneProps = {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

export function Scene({ children, className, style }: SceneProps) {
  return (
    <div className={className} style={{ position: "relative", ...style }}>
      <ThreeCanvas
        style={{ position: "absolute", inset: 0 }}
        camera={{ position: [0, 0, 5], fov: 45 }}
      >
        {children}
      </ThreeCanvas>
    </div>
  );
}
