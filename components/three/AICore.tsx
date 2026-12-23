"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function fibSphere(n: number, r: number) {
  const a = new Float32Array(n * 3), g = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2, rr = Math.sqrt(1 - y * y), th = g * i;
    a[i * 3] = Math.cos(th) * rr * r;
    a[i * 3 + 1] = y * r;
    a[i * 3 + 2] = Math.sin(th) * rr * r;
  }
  return a;
}

function Core({ reduce }: { reduce: boolean }) {
  const group = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Mesh>(null);
  const ring1 = useRef<THREE.Group>(null);
  const ring2 = useRef<THREE.Group>(null);
  const dots = useMemo(() => fibSphere(420, 1.75), []);
  const ringPts = useMemo(() => {
    const n = 90, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const t = (i / n) * Math.PI * 2;
      a[i * 3] = Math.cos(t) * 2.2;
      a[i * 3 + 2] = Math.sin(t) * 2.2;
    }
    return a;
  }, []);

  useFrame((state, dt) => {
    if (reduce) return;
    const { pointer } = state;
    if (group.current) {
      group.current.rotation.y += dt * 0.25;
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, pointer.y * 0.4, 0.05);
      group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, -pointer.x * 0.3, 0.05);
    }
    if (shell.current) shell.current.rotation.y -= dt * 0.4;
    if (ring1.current) ring1.current.rotation.y += dt * 0.9;
    if (ring2.current) ring2.current.rotation.y -= dt * 0.6;
  });

  return (
    <Float speed={reduce ? 0 : 1.6} rotationIntensity={0.4} floatIntensity={0.8}>
      <group ref={group}>
        <mesh>
          <icosahedronGeometry args={[1, 8]} />
          <MeshDistortMaterial color="#7654D6" emissive="#20B7B0" emissiveIntensity={0.35} roughness={0.15} metalness={0.4} distort={0.38} speed={reduce ? 0 : 2.2} />
        </mesh>
        <mesh ref={shell}>
          <icosahedronGeometry args={[1.45, 1]} />
          <meshBasicMaterial color="#7FE0BC" wireframe transparent opacity={0.35} />
        </mesh>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[dots, 3]} />
          </bufferGeometry>
          <pointsMaterial color="#ffffff" size={0.025} transparent opacity={0.55} sizeAttenuation />
        </points>
        <group ref={ring1} rotation={[0.5, 0, 0.3]}>
          <points>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[ringPts, 3]} />
            </bufferGeometry>
            <pointsMaterial color="#20B7B0" size={0.06} transparent opacity={0.9} />
          </points>
          <mesh position={[2.2, 0, 0]}>
            <sphereGeometry args={[0.09, 16, 16]} />
            <meshBasicMaterial color="#16A36A" />
          </mesh>
        </group>
        <group ref={ring2} rotation={[-0.6, 0, -0.4]} scale={0.85}>
          <points>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[ringPts, 3]} />
            </bufferGeometry>
            <pointsMaterial color="#B7A7F0" size={0.05} transparent opacity={0.8} />
          </points>
          <mesh position={[-2.2, 0, 0]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

export default function AICore({ active, reduce }: { active: boolean; reduce: boolean }) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6.2], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      frameloop={active && !reduce ? "always" : "demand"}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 4, 4]} intensity={60} color="#20B7B0" />
      <pointLight position={[-4, -2, 3]} intensity={40} color="#7654D6" />
      <directionalLight position={[0, 5, 5]} intensity={1.2} />
      <Core reduce={reduce} />
    </Canvas>
  );
}
