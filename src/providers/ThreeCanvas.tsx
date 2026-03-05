"use client";

import { Canvas, type CanvasProps } from "@react-three/fiber";
import { Environment, Preload } from "@react-three/drei";
import { Suspense, type ReactNode } from "react";

type ThreeCanvasProps = {
  children: ReactNode;
  className?: string;
} & Partial<CanvasProps>;

export function ThreeCanvas({ children, className, ...props }: ThreeCanvasProps) {
  return (
    <Canvas
      className={className}
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      {...props}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <Environment preset="city" />
        {children}
        <Preload all />
      </Suspense>
    </Canvas>
  );
}
