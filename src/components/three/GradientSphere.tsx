"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import type { Mesh, ShaderMaterial } from "three";

type GradientSphereProps = {
  colorA?: string;
  colorB?: string;
  scale?: number;
  position?: [number, number, number];
};

const vertexShader = `
  varying vec2 vUv;
  varying vec3 vPosition;
  void main() {
    vUv = uv;
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vPosition;

  void main() {
    float mixFactor = (sin(vPosition.y * 2.0 + uTime * 0.5) + 1.0) * 0.5;
    vec3 color = mix(uColorA, uColorB, mixFactor);
    gl_FragColor = vec4(color, 0.85);
  }
`;

function hexToVec3(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  return [r, g, b];
}

export function GradientSphere({
  colorA = "#6366f1",
  colorB = "#8b5cf6",
  scale = 1.5,
  position = [0, 0, 0],
}: GradientSphereProps) {
  const meshRef = useRef<Mesh>(null);
  const materialRef = useRef<ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uColorA: { value: hexToVec3(colorA) },
      uColorB: { value: hexToVec3(colorB) },
      uTime: { value: 0 },
    }),
    [colorA, colorB]
  );

  useFrame((_, delta) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value += delta;
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.1;
    }
  });

  return (
    <mesh ref={meshRef} scale={scale} position={position}>
      <sphereGeometry args={[1, 64, 64]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  );
}
