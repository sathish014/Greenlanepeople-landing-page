"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const COL = { green: 0x16a36a, purple: 0x7654d6, teal: 0x20b7b0, white: 0xffffff };
const RAD = 2.4;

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
const ll = (lat: number, lon: number, r = RAD) => {
  const p = ((90 - lat) * Math.PI) / 180, t = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(-r * Math.sin(p) * Math.cos(t), r * Math.cos(p), r * Math.sin(p) * Math.sin(t));
};

// lat, lon, colour, HQ?
const SITES: [number, number, number, boolean][] = [
  [50.72, 4.61, COL.green, true], [59.43, 24.75, COL.teal, true], [12.92, 79.13, COL.purple, true],
  [51.5, -0.12, COL.white, false], [25.2, 55.27, COL.white, false], [1.35, 103.8, COL.white, false],
  [-1.29, 36.82, COL.white, false], [40.71, -74, COL.white, false], [-33.87, 151.2, COL.white, false], [52.52, 13.4, COL.white, false],
];
const ROUTES = [[0, 1], [0, 2], [1, 2], [0, 3], [0, 9], [2, 4], [2, 5], [0, 6], [3, 7], [5, 8], [1, 9]];

function atmosphereTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const x = c.getContext("2d")!;
  const g = x.createRadialGradient(128, 128, 70, 128, 128, 128);
  g.addColorStop(0, "rgba(32,183,176,0)");
  g.addColorStop(0.62, "rgba(32,183,176,.35)");
  g.addColorStop(0.8, "rgba(118,84,214,.18)");
  g.addColorStop(1, "rgba(118,84,214,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

function GlobeScene({ reduce }: { reduce: boolean }) {
  const G = useRef<THREE.Group>(null);
  const mx = useRef(0);

  useEffect(() => {
    const on = (e: PointerEvent) => (mx.current = e.clientX / window.innerWidth - 0.5);
    window.addEventListener("pointermove", on);
    return () => window.removeEventListener("pointermove", on);
  }, []);

  const dots = useMemo(() => fibSphere(2200, RAD), []);
  const atm = useMemo(() => atmosphereTexture(), []);
  const pins = useMemo(() => {
    let r = 0;
    return SITES.map(([la, lo, c, hq]) => ({ p: ll(la, lo), c, hq, ringIdx: hq ? r++ : -1 }));
  }, []);
  const arcs = useMemo(
    () =>
      ROUTES.map(([a, b], i) => {
        const A = ll(SITES[a][0], SITES[a][1]), B = ll(SITES[b][0], SITES[b][1]);
        const mid = A.clone().add(B).multiplyScalar(0.5);
        mid.normalize().multiplyScalar(RAD + A.distanceTo(B) * 0.45);
        const pts = new THREE.QuadraticBezierCurve3(A, mid, B).getPoints(80);
        const geo = new THREE.BufferGeometry().setFromPoints(pts);
        geo.setDrawRange(0, 0);
        const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: [COL.green, COL.teal, COL.purple][i % 3], transparent: true, opacity: 0.9 }));
        return { geo, pts, line, off: i * 0.37 };
      }),
    [],
  );
  const arcDots = useRef<(THREE.Mesh | null)[]>([]);
  const rings = useRef<(THREE.Mesh | null)[]>([]);
  const baseY = useMemo(() => {
    const f = ll(35, 40).normalize();
    return Math.atan2(-f.x, f.z);
  }, []);

  useFrame(({ clock, camera, size }) => {
    camera.position.z = size.width < 520 ? 12 : 10.2;
    const t = reduce ? 6 : clock.elapsedTime;
    if (G.current) G.current.rotation.y = baseY + Math.sin(t * 0.18) * 0.7 + mx.current * 0.3;
    arcs.forEach((a, i) => {
      const cyc = (t * 0.32 + a.off) % 2.6, n = a.pts.length, dot = arcDots.current[i];
      if (cyc < 1.6) {
        const k = Math.floor(Math.min(cyc, 1) * n);
        a.geo.setDrawRange(0, k);
        if (dot) { dot.position.copy(a.pts[Math.min(k, n - 1)]); dot.visible = cyc < 1; }
      } else {
        const k = Math.floor((cyc - 1.6) * n);
        a.geo.setDrawRange(k, n - k);
        if (dot) dot.visible = false;
      }
    });
    rings.current.forEach((r, i) => {
      if (!r) return;
      const ph = (t * 0.8 + i * 0.3) % 1;
      r.scale.setScalar(1 + ph * 1.6);
      (r.material as THREE.MeshBasicMaterial).opacity = 1 - ph;
    });
  });

  return (
    <>
      <sprite scale={[RAD * 2.7, RAD * 2.7, 1]} position={[0, 0, -0.5]} renderOrder={-1}>
        <spriteMaterial map={atm} transparent depthWrite={false} />
      </sprite>
      <group ref={G} rotation={[0.35, 0, 0.2]}>
        <mesh>
          <sphereGeometry args={[RAD * 0.985, 64, 64]} />
          <meshBasicMaterial color={0x0e2e4f} transparent opacity={0.9} />
        </mesh>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[dots, 3]} />
          </bufferGeometry>
          <pointsMaterial color={0xffffff} size={0.028} transparent opacity={0.6} />
        </points>
        {[-60, -30, 0, 30, 60].map((l) => (
          <mesh key={l} rotation={[Math.PI / 2, 0, 0]} position={[0, RAD * Math.sin((l * Math.PI) / 180), 0]}>
            <torusGeometry args={[RAD * Math.cos((l * Math.PI) / 180) * 1.002, 0.004, 6, 160]} />
            <meshBasicMaterial color={COL.teal} transparent opacity={0.25} />
          </mesh>
        ))}
        {pins.map(({ p, c, hq, ringIdx }, i) => (
          <group key={i}>
            <mesh position={p}>
              <sphereGeometry args={[hq ? 0.07 : 0.045, 16, 16]} />
              <meshBasicMaterial color={c} />
            </mesh>
            {hq && (
              <mesh
                ref={(el: THREE.Mesh | null) => {
                  rings.current[ringIdx] = el;
                  if (el) el.lookAt(0, 0, 0);
                }}
                position={p.clone().multiplyScalar(1.01)}
              >
                <ringGeometry args={[0.1, 0.13, 32]} />
                <meshBasicMaterial color={c} transparent side={THREE.DoubleSide} />
              </mesh>
            )}
          </group>
        ))}
        {arcs.map((a, i) => (
          <group key={i}>
            <primitive object={a.line} />
            <mesh ref={(el: THREE.Mesh | null) => { arcDots.current[i] = el; }}>
              <sphereGeometry args={[0.035, 10, 10]} />
              <meshBasicMaterial color={0xffffff} />
            </mesh>
          </group>
        ))}
      </group>
    </>
  );
}

export default function Globe({ active, reduce }: { active: boolean; reduce: boolean }) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 10.2], fov: 36 }}
      gl={{ antialias: true, alpha: true }}
      frameloop={active && !reduce ? "always" : "demand"}
      aria-label="Rotating 3D globe with animated connections between Belgium, Estonia, India and other markets"
      role="img"
    >
      <GlobeScene reduce={reduce} />
    </Canvas>
  );
}
