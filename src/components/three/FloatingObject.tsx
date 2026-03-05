"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import type { Mesh } from "three";

type FloatingObjectProps = {
  geometry?: "torus" | "torusKnot" | "icosahedron" | "octahedron";
  color?: string;
  wireframe?: boolean;
  speed?: number;
  rotationIntensity?: number;
  floatIntensity?: number;
  scale?: number;
  position?: [number, number, number];
};

export function FloatingObject({
  geometry = "torusKnot",
  color = "#6366f1",
  wireframe = true,
  speed = 1.5,
  rotationIntensity = 0.3,
  floatIntensity = 0.5,
  scale = 1,
  position = [0, 0, 0],
}: FloatingObjectProps) {
  const meshRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.15;
    }
  });

  const geometryElement = {
    torus: <torusGeometry args={[1, 0.4, 32, 64]} />,
    torusKnot: <torusKnotGeometry args={[0.8, 0.3, 128, 32]} />,
    icosahedron: <icosahedronGeometry args={[1, 1]} />,
    octahedron: <octahedronGeometry args={[1, 0]} />,
  }[geometry];

  return (
    <Float speed={speed} rotationIntensity={rotationIntensity} floatIntensity={floatIntensity}>
      <mesh ref={meshRef} scale={scale} position={position}>
        {geometryElement}
        <meshStandardMaterial
          color={color}
          wireframe={wireframe}
          transparent
          opacity={wireframe ? 0.6 : 1}
        />
      </mesh>
    </Float>
  );
}
